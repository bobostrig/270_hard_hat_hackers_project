(() => {
  const frame = document.getElementById('app');
  const results = document.getElementById('results');
  const summary = document.getElementById('summary');
  const runtimeErrors = [];
  let app;
  let doc;

  frame.addEventListener('load', () => {
    app = frame.contentWindow;
    doc = frame.contentDocument;
    app.addEventListener('error', event => runtimeErrors.push(event.message || 'window error'));
    app.addEventListener('unhandledrejection', event => runtimeErrors.push(String(event.reason)));
    runSuite().catch(error => {
      summary.textContent = `Runner error: ${error.message}`;
      summary.className = 'summary fail';
    });
  }, { once: true });

  const inputIds = ['travelers','budget','flex','hotel-rate','hotel-rooms','hotel-nights','activity-cost','fuel-mpg','gas-price'];
  const cases = [];
  const add = (id, inputs, expected, setup, check, verify) => cases.push({ id, inputs, expected, setup, check, verify });
  const field = id => doc.getElementById(id);
  const text = id => field(id).textContent.trim();
  const set = (id, value, type) => {
    const element = field(id);
    element.value = String(value);
    element.dispatchEvent(new app.Event(type || 'input', { bubbles: true }));
  };
  const submit = () => field('trip-form').dispatchEvent(new app.Event('submit', { bubbles: true, cancelable: true }));
  const contains = (value, part) => value.includes(part);
  const checkText = (id, part) => contains(text(id), part);
  const completeCosts = (budget = '1736') => {
    set('travelers', '2');
    set('hotel-rate', '125');
    set('hotel-rooms', '2');
    set('activity-cost', '35');
    set('fuel-mpg', '20');
    set('gas-price', '5');
    set('budget', budget);
  };
  const state = () => field('budget-progress').dataset.state;
  const reset = () => {
    frame.style.width = '100%';
    const values = {
      from: 'Salt Lake City, UT', to: 'San Francisco, CA',
      depart: '2027-05-14', return: '2027-05-18',
      travelers: '1', budget: '1800', flex: '45',
      'hotel-rate': '', 'hotel-rooms': '', 'hotel-nights': '',
      'activity-cost': '', 'fuel-mpg': '25', 'gas-price': '4'
    };
    field('hotel-nights-mode').value = 'automatic';
    field('hotel-nights-mode').dispatchEvent(new app.Event('change', { bubbles: true }));
    Object.keys(values).forEach(id => {
      field(id).value = values[id];
      field(id).dispatchEvent(new app.Event('input', { bubbles: true }));
    });
    doc.querySelectorAll('#interests-menu input').forEach(input => {
      input.checked = ['food','museum','waterfront'].includes(input.value);
    });
    field('interests-menu').dispatchEvent(new app.Event('change', { bubbles: true }));
    doc.querySelector('.choose-airport[data-kind="departure"][data-code="SLC"]')?.click();
    doc.querySelector('.choose-airport[data-kind="arrival"][data-code="SFO"]')?.click();
    field('hotel-pref').value = 'Walkable, mid-range';
    field('from').dataset.selected = '';
    field('to').dataset.selected = '';
  };

  add('T01', 'Default valid trip; submit', '4 nights, 1 traveler, trip results updated',
    () => submit(),
    () => `${text('results-meta')} | ${text('form-feedback')}`,
    actual => contains(actual, '4 nights · 1 traveler') && contains(actual, 'Trip details updated'));
  add('T02', 'Traveler count empty; submit', 'Input defaults to 1; summary says 1 traveler',
    () => { set('travelers',''); submit(); },
    () => `${field('travelers').value} | ${text('results-meta')}`,
    actual => actual.startsWith('1 | ') && contains(actual, '1 traveler'));
  add('T03', 'Travelers = 0; submit', 'Rejected with positive whole-number message',
    () => { set('travelers','0'); submit(); },
    () => `${text('travelers-error')} | invalid=${field('travelers').getAttribute('aria-invalid')}`,
    actual => contains(actual, 'positive whole-number') && contains(actual, 'invalid=true'));
  add('T04', 'Travelers = -2; submit', 'Rejected with traveler validation error',
    () => { set('travelers','-2'); submit(); },
    () => text('travelers-error'),
    actual => contains(actual, 'positive whole-number'));
  add('T05', 'Travelers = 1.5; submit', 'Rejected as fractional count',
    () => { set('travelers','1.5'); submit(); },
    () => text('travelers-error'),
    actual => contains(actual, 'positive whole-number'));
  add('T06', 'Travelers = 9007199254740992; submit', 'Unsafe integer rejected',
    () => { set('travelers','9007199254740992'); submit(); },
    () => text('travelers-error'),
    actual => contains(actual, 'positive whole-number'));
  add('T07', 'Departure city blank; submit', 'Departure city required error',
    () => { set('from',''); submit(); },
    () => text('from-error'),
    actual => contains(actual, 'departure city'));
  add('T08', 'Destination blank; submit', 'Destination required error',
    () => { set('to',''); submit(); },
    () => text('to-error'),
    actual => contains(actual, 'destination city'));
  add('T09', 'Departure date blank; submit', 'Departure date required error',
    () => { set('depart',''); submit(); },
    () => text('depart-error'),
    actual => contains(actual, 'departure date'));
  add('T10', 'Return date blank; submit', 'Return date required error',
    () => { set('return',''); submit(); },
    () => text('return-error'),
    actual => contains(actual, 'return date'));
  add('T11', 'Return date equals departure date', 'Rejected; return must be later',
    () => { set('return','2027-05-14'); submit(); },
    () => text('return-error'),
    actual => contains(actual, 'must be after'));
  add('T12', 'Return date before departure date', 'Rejected; return must be later',
    () => { set('return','2027-05-13'); submit(); },
    () => text('return-error'),
    actual => contains(actual, 'must be after'));
  add('T13', '2027-03-13 through 2027-03-15', '2 hotel nights across spring DST boundary',
    () => { set('depart','2027-03-13'); set('return','2027-03-15'); },
    () => text('hotel-nights-summary'),
    actual => contains(actual, '2 nights'));
  add('T14', '2027-11-06 through 2027-11-08', '2 hotel nights across fall DST boundary',
    () => { set('depart','2027-11-06'); set('return','2027-11-08'); },
    () => text('hotel-nights-summary'),
    actual => contains(actual, '2 nights'));
  add('T15', '2028-02-28 through 2028-03-01', '2 valid nights across leap day',
    () => { set('depart','2028-02-28'); set('return','2028-03-01'); },
    () => text('hotel-nights-summary'),
    actual => contains(actual, '2 nights'));
  add('T16', 'Automatic nights; change return to 2027-05-20', 'Hotel stay updates to 6 nights',
    () => { set('hotel-rate','100'); set('hotel-rooms','1'); set('return','2027-05-20'); },
    () => `${text('hotel-nights-summary')} | ${text('hotel-cost-line')}`,
    actual => contains(actual, '6 nights') && contains(actual, '$600.00 USD'));
  add('T17', 'Budget = -1; submit', 'Rejected as negative USD amount',
    () => { set('budget','-1'); submit(); },
    () => text('budget-error'),
    actual => contains(actual, 'non-negative budget'));
  add('T18', 'Complete estimate; budget = $0', 'Valid zero budget; over-budget state, percentage unavailable',
    () => { completeCosts('0'); submit(); },
    () => `${state()} | ${text('budget-progress-value')} | ${text('budget-display')}`,
    actual => actual.startsWith('over |') && contains(actual, 'Percentage unavailable'));
  add('T19', 'Complete estimate; budget blank', 'No budget comparison; estimate remains complete',
    () => { completeCosts(''); submit(); },
    () => `${state()} | ${text('budget-display')} | ${text('group-cost-title')}`,
    actual => contains(actual, 'No group budget entered') && contains(actual, 'Estimated total · complete'));
  add('T20', 'Airport flexibility = -1; submit', 'Rejected as negative miles',
    () => { set('flex','-1'); submit(); },
    () => text('flex-error'),
    actual => contains(actual, 'non-negative distance'));
  add('T21', 'Airport flexibility = 0', 'Accepted; second departure airport excluded',
    () => { set('flex','0'); },
    () => doc.querySelector('.airport-pair').textContent,
    actual => contains(actual,'SLC') && !contains(actual,'PVU'));
  add('T22', 'Airport flexibility = 50 miles', 'PVU option within 48-mile route sample appears',
    () => { set('flex','50'); },
    () => doc.querySelector('.airport-pair').textContent,
    actual => contains(actual,'PVU'));
  add('T23', 'Hotel rate = -1; submit', 'Rejected as negative USD rate',
    () => { set('hotel-rate','-1'); submit(); },
    () => text('hotel-rate-error'),
    actual => contains(actual, 'non-negative hotel rate'));
  add('T24', 'Hotel rate = $0; 2 rooms', 'Explicit zero hotel component is known',
    () => { set('hotel-rate','0'); set('hotel-rooms','2'); },
    () => `${text('hotel-cost-line')} | ${text('hotel-cost-source')}`,
    actual => contains(actual,'$0.00 USD') && !contains(actual,'incomplete'));
  add('T25', 'Hotel rooms = 0', 'Rejected as invalid room count',
    () => { set('hotel-rooms','0'); submit(); },
    () => text('hotel-rooms-error'),
    actual => contains(actual, 'positive whole number of rooms'));
  add('T26', 'Hotel rooms = 1.5', 'Rejected as fractional room count',
    () => { set('hotel-rooms','1.5'); submit(); },
    () => text('hotel-rooms-error'),
    actual => contains(actual, 'positive whole number of rooms'));
  add('T27', 'Hotel rate $100; rooms blank', 'Hotel component unavailable, never treated as zero',
    () => { set('hotel-rate','100'); },
    () => text('hotel-cost-line'),
    actual => actual === 'Unavailable');
  add('T28', 'Activity cost = $0 per traveler', 'Explicit zero activity cost is known',
    () => { set('activity-cost','0'); },
    () => `${text('activity-cost-line')} | ${text('activity-cost-source')}`,
    actual => contains(actual,'$0.00 USD') && !contains(actual,'incomplete'));
  add('T29', 'Activity cost = -1; submit', 'Rejected as negative activity amount',
    () => { set('activity-cost','-1'); submit(); },
    () => text('activity-cost-error'),
    actual => contains(actual, 'non-negative activity cost'));
  add('T30', 'Fuel economy = 0 MPG; submit', 'Rejected; minimum 0.01 MPG',
    () => { set('fuel-mpg','0'); submit(); },
    () => text('fuel-mpg-error'),
    actual => contains(actual, 'at least 0.01 MPG'));
  add('T31', 'Fuel economy = -1 MPG; submit', 'Rejected as below minimum',
    () => { set('fuel-mpg','-1'); submit(); },
    () => text('fuel-mpg-error'),
    actual => contains(actual, 'at least 0.01 MPG'));
  add('T32', 'Gas price = $0 per gallon', 'Valid zero gas price produces $0 fuel',
    () => { set('gas-price','0'); },
    () => text('fuel-cost-line'),
    actual => actual === '$0.00 USD');
  add('T33', 'Gas price = -1; submit', 'Rejected as negative gas price',
    () => { set('gas-price','-1'); submit(); },
    () => text('gas-price-error'),
    actual => contains(actual, 'non-negative gas price'));
  add('T34', 'Fuel economy blank; submit', 'Required fuel assumption error shown',
    () => { set('fuel-mpg',''); submit(); },
    () => text('fuel-mpg-error'),
    actual => contains(actual, 'at least 0.01 MPG'));
  add('T35', 'Hotel rate 1e308; 2 rooms; 4 nights', 'Overflowed hotel product unavailable; estimate incomplete',
    () => { set('hotel-rate','1e308'); set('hotel-rooms','2'); },
    () => `${text('hotel-cost-line')} | ${text('group-cost-title')}`,
    actual => contains(actual,'Unavailable') && contains(actual,'incomplete'));
  add('T36', 'Activity rate 1e308; 2 travelers', 'Overflowed activity product unavailable',
    () => { set('travelers','2'); set('activity-cost','1e308'); },
    () => `${text('activity-cost-line')} | ${text('group-cost-title')}`,
    actual => contains(actual,'Unavailable') && contains(actual,'incomplete'));
  add('T37', 'Set date to invalid 2027-02-30', 'Invalid native date is cleared and required error shown',
    () => { set('depart','2027-02-30'); submit(); },
    () => `${field('depart').value} | ${text('depart-error')}`,
    actual => actual.startsWith(' | ') && contains(actual,'departure date'));

  add('T38', '1 traveler, SLC to SFO', 'Flight group cost = $328 USD',
    () => {},
    () => text('flight-cost-line'),
    actual => actual === '$328.00 USD');
  add('T39', '2 travelers, $328 sample fare each', 'Flight group cost = $656 USD',
    () => { set('travelers','2'); },
    () => text('flight-cost-line'),
    actual => actual === '$656.00 USD');
  add('T40', '3 travelers, $328 sample fare each', 'Flight group cost = $984 USD',
    () => { set('travelers','3'); },
    () => text('flight-cost-line'),
    actual => actual === '$984.00 USD');
  add('T41', '40 route miles; 25 MPG; $4/gallon', 'Shared fuel = 40 ÷ 25 × 4 = $6.40 USD',
    () => {},
    () => text('fuel-cost-line'),
    actual => actual === '$6.40 USD');
  add('T42', '40 miles; 25 MPG; $5/gallon', 'Fuel = $8.00 USD',
    () => { set('gas-price','5'); },
    () => text('fuel-cost-line'),
    actual => actual === '$8.00 USD');
  add('T43', '40 miles; 20 MPG; $4/gallon', 'Fuel = $8.00 USD',
    () => { set('fuel-mpg','20'); },
    () => text('fuel-cost-line'),
    actual => actual === '$8.00 USD');
  add('T44', '$125/night; 2 rooms; automatic 4 nights', 'Hotel = 125 × 2 × 4 = $1,000 USD',
    () => { set('hotel-rate','125'); set('hotel-rooms','2'); },
    () => text('hotel-cost-line'),
    actual => actual === '$1000.00 USD');
  add('T45', '$125/night; 2 rooms; manual 3 nights', 'Hotel = $750 USD',
    () => { set('hotel-rate','125'); set('hotel-rooms','2'); set('hotel-nights-mode','manual','change'); set('hotel-nights','3'); },
    () => text('hotel-cost-line'),
    actual => actual === '$750.00 USD');
  add('T46', 'Manual 3 nights; change trip to 6 nights', 'Manual hotel cost remains $750 USD',
    () => { set('hotel-rate','125'); set('hotel-rooms','2'); set('hotel-nights-mode','manual','change'); set('hotel-nights','3'); set('return','2027-05-20'); },
    () => `${text('hotel-nights-summary')} | ${text('hotel-cost-line')}`,
    actual => contains(actual,'3 nights') && contains(actual,'$750.00 USD'));
  add('T47', 'Automatic mode; return changed to May 20', 'Hotel = $1,500 USD for 6 nights',
    () => { set('hotel-rate','125'); set('hotel-rooms','2'); set('return','2027-05-20'); },
    () => `${text('hotel-nights-summary')} | ${text('hotel-cost-line')}`,
    actual => contains(actual,'6 nights') && contains(actual,'$1500.00 USD'));
  add('T48', '$35 activity/traveler; 2 travelers', 'Activities = $70 USD',
    () => { set('travelers','2'); set('activity-cost','35'); },
    () => text('activity-cost-line'),
    actual => actual === '$70.00 USD');
  add('T49', '$0 activity/traveler; 2 travelers', 'Activities = known $0 USD',
    () => { set('travelers','2'); set('activity-cost','0'); },
    () => text('activity-cost-line'),
    actual => actual === '$0.00 USD');
  add('T50', '2 travelers; $125 × 2 × 4 hotel; $35 × 2 activity; 20 MPG; $5 gas', 'Group total = $1,736 USD',
    () => { completeCosts('1736'); submit(); },
    () => text('group-total'),
    actual => actual === '$1736.00 USD');
  add('T51', '4 travelers; same $10 shared fuel', 'Fuel remains $10, not multiplied by travelers',
    () => { completeCosts('3000'); set('travelers','4'); submit(); },
    () => `${text('fuel-cost-line')} | ${text('group-total')}`,
    actual => actual.startsWith('$10.00 USD |') && actual.endsWith('$2462.00 USD'));
  add('T52', '2 travelers; complete $1,736 group estimate', 'Average = $868 per traveler',
    () => { completeCosts('1736'); submit(); },
    () => text('traveler-total'),
    actual => actual === '$868.00 USD');

  add('T53', 'Complete $1,736 estimate; budget $2,000', '$264 remaining; 86.8% used',
    () => { completeCosts('2000'); submit(); },
    () => `${state()} | ${text('budget-progress-value')} | ${text('budget-display')}`,
    actual => actual.startsWith('under | 86.8%') && contains(actual,'$264.00 USD'));
  add('T54', 'Complete $1,736 estimate; budget $1,736', 'Exact budget; 100.0% used; $0 remaining',
    () => { completeCosts('1736'); submit(); },
    () => `${state()} | ${text('budget-progress-value')} | ${text('budget-display')}`,
    actual => actual.startsWith('exact | 100.0%') && contains(actual,'$0.00 USD remaining'));
  add('T55', 'Complete $1,736 estimate; budget $1,600', '$136 over budget; 108.5% used',
    () => { completeCosts('1600'); submit(); },
    () => `${state()} | ${text('budget-progress-value')} | ${text('budget-display')}`,
    actual => actual.startsWith('over | 108.5%') && contains(actual,'$136.00 USD'));
  add('T56', 'Complete estimate; budget $0', 'Over-budget state; percentage unavailable instead of divide-by-zero',
    () => { completeCosts('0'); submit(); },
    () => `${state()} | ${text('budget-progress-value')} | ${text('budget-display')}`,
    actual => actual.startsWith('over | Percentage unavailable') && contains(actual,'$0.00 USD budget'));
  add('T57', 'Budget left blank', 'No group budget entered; no comparison fabricated',
    () => { completeCosts(''); submit(); },
    () => text('budget-display'),
    actual => contains(actual,'No group budget entered'));
  add('T58', 'Hotel/activity missing; budget $1,800', 'Incomplete state; no definitive remaining/over amount',
    () => { set('budget','1800'); submit(); },
    () => `${state()} | ${text('budget-progress-copy')} | ${text('budget-display')}`,
    actual => actual.startsWith('incomplete |') && contains(actual,'not calculated'));
  add('T59', 'Hotel/activity blank; SLC-SFO fare and fuel available', 'Available subtotal $334.40 USD; incomplete',
    () => { submit(); },
    () => `${text('subtotal-line')} | ${text('group-cost-title')}`,
    actual => actual.startsWith('$334.40 USD |') && contains(actual,'incomplete'));

  add('T60', 'Choose OAK arrival airport', 'Fare updates to $356; sample route/fuel updates to $9.28',
    () => { doc.querySelector('.choose-airport[data-kind="arrival"][data-code="OAK"]').click(); },
    () => `${doc.querySelector('.choose-airport[data-kind="arrival"][data-code="OAK"]').textContent} | ${text('flight-cost-line')} | ${text('fuel-cost-line')}`,
    actual => contains(actual,'Selected') && contains(actual,'$356.00 USD') && contains(actual,'$9.28 USD'));
  add('T61', 'Choose PVU departure airport', 'Fare fallback labeled; route/fuel update to $19.52',
    () => { set('flex','50'); doc.querySelector('.choose-airport[data-kind="departure"][data-code="PVU"]').click(); },
    () => `${text('flight-cost-label')} | ${text('fuel-cost-line')}`,
    actual => contains(actual,'best-guess sample') && contains(actual,'$19.52 USD'));
  add('T62', 'Flexibility = 0 miles', 'Second departure option hidden',
    () => { set('flex','0'); },
    () => doc.querySelector('.airport-pair').textContent,
    actual => !contains(actual,'PVU'));
  add('T63', 'Flexibility = 50 miles', 'PVU within configured 48-mile sample appears',
    () => { set('flex','50'); },
    () => doc.querySelector('.airport-pair').textContent,
    actual => contains(actual,'PVU'));
  add('T64', 'Unknown destination Atlantis, Unknown', 'Airport placeholder explicitly marked best guess',
    () => { set('to','Atlantis, Unknown'); },
    () => doc.querySelector('.airport-pair').textContent,
    actual => contains(actual,'GUESS') && contains(actual,'not verified'));
  add('T65', 'Default SLC–SFO and SLC–OAK pairs', 'Lowest displayed sample is $328; not market-wide',
    () => {},
    () => text('cheapest-note'),
    actual => contains(actual,'$328 USD') && contains(actual,'not a live or market-wide fare'));
  add('T66', 'Destination Seattle, WA', 'Seattle activities/hotel/banner/headings remain consistent',
    () => { set('to','Seattle, WA'); },
    () => `${text('results-heading')} | ${doc.querySelector('.destination h3').textContent} | ${doc.querySelector('#hotel-suggestions').textContent} | ${doc.querySelector('#activity-suggestions').textContent}`,
    actual => contains(actual,'Seattle, here you come') && contains(actual,'Seattle') && contains(actual,'Seattle Sample Inn') && contains(actual,'Pike Place Market'));
  add('T67', 'Destination London, United Kingdom; submit', 'Country suffix normalized; London activities and title shown',
    () => { set('to','London, United Kingdom'); submit(); },
    () => `${text('results-heading')} | ${doc.querySelector('.destination h3').textContent} | ${doc.querySelector('#activity-suggestions').textContent}`,
    actual => contains(actual,'London, here you come') && contains(actual,'London') && contains(actual,'Tower of London'));
  add('T68', 'Unsupported Reykjavik, Iceland', 'Unavailable notice, no unrelated recommendations, destination search links',
    () => { set('to','Reykjavik, Iceland'); },
    () => `${text('activity-suggestions')} | ${[...doc.querySelectorAll('#activity-suggestions a')].map(a=>a.href).join(' ')}`,
    actual => contains(actual,'Destination activities unavailable') && contains(actual,'Reykjavik') && !contains(actual,'Ferry Building') && contains(actual,'google.com/search'));
  add('T69', 'San Francisco; select Museums only', 'Museum-related recommendations; no food-only Ferry Building',
    () => {
      doc.querySelectorAll('#interests-menu input').forEach(input => { input.checked = input.value === 'museum'; });
      field('interests-menu').dispatchEvent(new app.Event('change', { bubbles: true }));
    },
    () => text('activity-suggestions'),
    actual => contains(actual,'San Francisco Museum of Modern Art') && !contains(actual,'Ferry Building Marketplace'));
  add('T70', 'San Francisco; clear all interests', 'All five destination catalog items shown',
    () => {
      doc.querySelectorAll('#interests-menu input').forEach(input => { input.checked = false; });
      field('interests-menu').dispatchEvent(new app.Event('change', { bubbles: true }));
    },
    () => text('activity-suggestions'),
    actual => ['Ferry Building Marketplace','Alcatraz Island','Painted Ladies'].every(name=>contains(actual,name)));
  add('T71', 'Choose San Francisco $120 sample hotel', 'Input populated; fictional sample attribution retained',
    () => { doc.querySelector('#hotel-suggestions button').click(); },
    () => `${field('hotel-rate').value} | ${text('hotel-cost-source')}`,
    actual => actual.startsWith('120 | Fictional sample'));
  add('T72', 'Choose sample then edit rate to $125', 'Attribution changes to user-entered assumption',
    () => { doc.querySelector('#hotel-suggestions button').click(); set('hotel-rate','125'); },
    () => text('hotel-cost-source'),
    actual => actual === 'User-entered assumption · incomplete');
  add('T73', 'Choose sample hotel then change destination to Seattle', 'Stale sample rate cleared; Seattle sample hotel offered',
    () => { doc.querySelector('#hotel-suggestions button').click(); set('to','Seattle, WA'); },
    () => `${field('hotel-rate').value} | ${text('hotel-suggestions')}`,
    actual => actual.startsWith(' |') && contains(actual,'Seattle Sample Inn'));
  add('T74', 'Activity recommendations', 'Descriptions, attraction links, and unavailable admission statement included',
    () => {},
    () => `${doc.querySelectorAll('#activity-suggestions .activity-description').length} descriptions; ${doc.querySelectorAll('#activity-suggestions a').length} links; ${contains(text('activity-suggestions'),'Admission unavailable')}`,
    actual => actual.startsWith('3 descriptions; 3 links; true'));
  add('T75', 'App at 375 CSS pixels', 'No horizontal document overflow',
    () => { frame.style.width = '375px'; },
    () => `${doc.documentElement.clientWidth}px client; ${doc.documentElement.scrollWidth}px document`,
    actual => Number(actual.match(/(\d+)px client/)[1]) >= Number(actual.match(/(\d+)px document/)[1]));
  add('T76', 'App at 320 CSS pixels', 'No horizontal document overflow',
    () => { frame.style.width = '320px'; },
    () => `${doc.documentElement.clientWidth}px client; ${doc.documentElement.scrollWidth}px document`,
    actual => Number(actual.match(/(\d+)px client/)[1]) >= Number(actual.match(/(\d+)px document/)[1]));
  add('T77', 'After interactions, JavaScript runtime errors', 'No app window errors or unhandled rejections',
    () => {},
    () => runtimeErrors.length ? runtimeErrors.join('; ') : 'No errors recorded',
    actual => actual === 'No errors recorded');
  add('T78', 'Manual hotel nights selected; nights blank', 'Search rejected with positive whole-number night error',
    () => { set('hotel-rate','100'); set('hotel-rooms','1'); set('hotel-nights-mode','manual','change'); set('hotel-nights',''); submit(); },
    () => text('hotel-nights-error'),
    actual => contains(actual,'positive whole number of hotel nights'));
  add('T79', 'Manual hotel nights = 0', 'Search rejected; zero stay nights invalid',
    () => { set('hotel-nights-mode','manual','change'); set('hotel-nights','0'); submit(); },
    () => text('hotel-nights-error'),
    actual => contains(actual,'positive whole number of hotel nights'));
  add('T80', 'Manual hotel nights = 1.5', 'Search rejected; fractional night count invalid',
    () => { set('hotel-nights-mode','manual','change'); set('hotel-nights','1.5'); submit(); },
    () => text('hotel-nights-error'),
    actual => contains(actual,'positive whole number of hotel nights'));
  add('T81', 'Destination Paris, France', 'Paris catalog, hotel, heading and banner match',
    () => { set('to','Paris, France'); submit(); },
    () => `${text('results-heading')} | ${doc.querySelector('.destination h3').textContent} | ${text('hotel-suggestions')} | ${text('activity-suggestions')}`,
    actual => contains(actual,'Paris, here you come') && contains(actual,'Paris Sample Inn') && contains(actual,'Louvre Museum') && !contains(actual,'San Francisco'));
  add('T82', 'Destination Tokyo, Japan', 'Tokyo catalog and destination-specific content shown',
    () => { set('to','Tokyo, Japan'); submit(); },
    () => `${text('results-heading')} | ${text('activity-suggestions')}`,
    actual => contains(actual,'Tokyo, here you come') && contains(actual,'Meiji Shrine') && !contains(actual,'Ferry Building'));
  add('T83', 'Destination Sydney, Australia', 'Sydney catalog and destination-specific content shown',
    () => { set('to','Sydney, Australia'); submit(); },
    () => `${text('results-heading')} | ${text('activity-suggestions')}`,
    actual => contains(actual,'Sydney, here you come') && contains(actual,'Harbour Bridge') && !contains(actual,'Alcatraz Island'));
  add('T84', 'Destination Miami, FL', 'Miami catalog, hotel and banner match',
    () => { set('to','Miami, FL'); submit(); },
    () => `${text('results-heading')} | ${text('hotel-suggestions')} | ${text('activity-suggestions')}`,
    actual => contains(actual,'Miami, here you come') && contains(actual,'Miami Sample Inn') && contains(actual,'Vizcaya Museum and Gardens'));
  add('T85', 'San Francisco; Food & dining only', 'Food recommendations shown without museum-only item',
    () => {
      doc.querySelectorAll('#interests-menu input').forEach(input => { input.checked = input.value === 'food'; });
      field('interests-menu').dispatchEvent(new app.Event('change', { bubbles: true }));
    },
    () => text('activity-suggestions'),
    actual => contains(actual,'Ferry Building Marketplace') && !contains(actual,'San Francisco Museum of Modern Art'));
  add('T86', 'Seattle; Live music only', 'Music-related Seattle activity shown',
    () => {
      set('to','Seattle, WA');
      doc.querySelectorAll('#interests-menu input').forEach(input => { input.checked = input.value === 'music'; });
      field('interests-menu').dispatchEvent(new app.Event('change', { bubbles: true }));
    },
    () => text('activity-suggestions'),
    actual => contains(actual,'Museum of Pop Culture'));
  add('T87', 'Airport directory search = SFO', 'Search returns the matching San Francisco airport',
    () => { set('airport-search','SFO'); },
    () => text('airport-results'),
    actual => contains(actual,'San Francisco International Airport') && contains(actual,'SFO'));
  add('T88', 'Choose SFO from directory results', 'Selected airport populates a trip city field',
    () => { set('airport-search','SFO'); doc.querySelector('#airport-results button').click(); },
    () => `${field('from').value} | ${doc.querySelector('.airport-pair').textContent}`,
    actual => contains(actual,'San Francisco') && contains(actual,'SFO'));
  add('T89', 'Unknown destination with no curated airport match', 'Generic fare and fuel remain labeled best guesses',
    () => { set('to','Atlantis, Unknown'); },
    () => `${text('flight-cost-label')} | ${text('fuel-cost-line')}`,
    actual => contains(actual,'best-guess sample') && contains(actual,'Best guess:'));
  add('T90', 'Unsupported destination hotel suggestions', 'No fictional city-specific listing is fabricated',
    () => { set('to','Reykjavik, Iceland'); },
    () => text('hotel-suggestions'),
    actual => contains(actual,'No sample hotels are available for this destination'));

  async function runSuite() {
    let passed = 0;
    for (const test of cases) {
      reset();
      let actual = '';
      let pass = false;
      try {
        test.setup();
        actual = String(test.check());
        pass = test.verify(actual);
      } catch (error) {
        actual = `Runner/app exception: ${error.message}`;
      }
      const row = document.createElement('tr');
      row.innerHTML = `<td class="case-id">${test.id}</td><td></td><td></td><td></td><td class="${pass?'pass':'fail'}">${pass?'PASS':'FAIL'}</td>`;
      row.children[1].textContent = test.inputs;
      row.children[2].textContent = test.expected;
      row.children[3].textContent = actual;
      results.append(row);
      if (pass) passed++;
    }
    summary.textContent = `${passed}/${cases.length} passed; ${cases.length-passed} failed. ${runtimeErrors.length} runtime error(s) recorded.`;
    summary.className = `summary ${passed === cases.length ? 'pass' : 'fail'}`;
    window.validationResults = cases.map((test,index) => ({
      id:test.id,
      inputs:test.inputs,
      expected:test.expected,
      observed:results.rows[index].cells[3].textContent,
      status:results.rows[index].cells[4].textContent
    }));
  }
})();
