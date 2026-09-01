/* ============================================================
   NIRMAAN — shared mock/demo dataset.
   This is a static prototype: all "live" data below is simulated
   client-side so the site works with zero backend on GitHub Pages.
   ============================================================ */

const NIRMAAN_DATA = {

  // Active hazard zones across India (demo coordinates)
  hazards: [
    { id:'HZ-104', type:'flood', name:'Brahmaputra Basin — Majuli overflow', lat:26.95, lng:94.20, severity:'critical', radiusKm:18, updated:'6 min ago' },
    { id:'HZ-098', type:'wildfire', name:'Bandipur forest fire front', lat:11.66, lng:76.63, severity:'critical', radiusKm:9, updated:'12 min ago' },
    { id:'HZ-112', type:'flood', name:'Kosi embankment breach risk', lat:25.93, lng:86.98, severity:'warning', radiusKm:14, updated:'22 min ago' },
    { id:'HZ-087', type:'cyclone', name:'Cyclone Ashani — landfall corridor', lat:17.68, lng:83.22, severity:'critical', radiusKm:40, updated:'4 min ago' },
    { id:'HZ-121', type:'seismic', name:'Uttarkashi aftershock zone', lat:30.73, lng:78.45, severity:'warning', radiusKm:12, updated:'1 hr ago' },
    { id:'HZ-095', type:'flood', name:'Yamuna high-flow — Delhi floodplain', lat:28.65, lng:77.25, severity:'watch', radiusKm:8, updated:'34 min ago' },
    { id:'HZ-130', type:'wildfire', name:'Similipal buffer zone fire', lat:21.62, lng:86.32, severity:'watch', radiusKm:6, updated:'2 hr ago' }
  ],

  // Evacuation corridors as polyline waypoints
  corridors: [
    { id:'EC-1', name:'Majuli → Jorhat mainland route', points:[[26.95,94.20],[26.80,94.15],[26.75,94.22]] },
    { id:'EC-2', name:'Bandipur → Gundlupet safe zone', points:[[11.66,76.63],[11.80,76.70],[11.81,76.69]] },
    { id:'EC-3', name:'Visakhapatnam coastal → inland shelter', points:[[17.68,83.22],[17.72,83.10],[17.75,82.95]] }
  ],

  // Shelters / relief resources
  shelters: [
    { id:'SH-01', name:'Jorhat Govt. College Relief Camp', type:'shelter', lat:26.75,lng:94.22, capacity:800, occupied:612, status:'operational' },
    { id:'SH-02', name:'Gundlupet Community Hall', type:'shelter', lat:11.81,lng:76.69, capacity:300, occupied:298, status:'nearly full' },
    { id:'SH-03', name:'Visakhapatnam Port Trust Grounds', type:'shelter', lat:17.75,lng:82.95, capacity:1500, occupied:940, status:'operational' },
    { id:'SH-04', name:'Patna Civil Hospital Medical Outpost', type:'medical', lat:25.61,lng:85.14, capacity:150, occupied:97, status:'operational' },
    { id:'SH-05', name:'Delhi ITO Flood Relief Center', type:'shelter', lat:28.63,lng:77.24, capacity:600, occupied:410, status:'operational' },
    { id:'SH-06', name:'Cuttack Blood Bank — Reserve Unit', type:'blood', lat:20.46,lng:85.88, capacity:0, occupied:0, status:'operational' },
    { id:'SH-07', name:'Rudraprayag Food Distribution Point', type:'food', lat:30.28,lng:78.98, capacity:0, occupied:0, status:'operational' }
  ],

  // Crowdsourced citizen reports (admin verification queue)
  reports: [
    { id:'RPT-2291', type:'Road washed out', lat:26.78, lng:94.19, reporter:'Anonymous', status:'pending', flagged:false, time:'09:14', desc:'NH15 bridge approach submerged near Majuli ghat.' },
    { id:'RPT-2290', type:'Fire spotted', lat:11.70, lng:76.60, reporter:'Anonymous', status:'verified', flagged:false, time:'09:02', desc:'Flames visible on ridge, strong wind pushing north.' },
    { id:'RPT-2289', type:'Trapped family', lat:25.95, lng:86.95, reporter:'Anonymous', status:'dispatched', flagged:false, time:'08:47', desc:'Family of 4 on rooftop, water rising, need boat.' },
    { id:'RPT-2288', type:'Fire spotted', lat:11.69, lng:76.61, reporter:'Anonymous', status:'duplicate', flagged:true, time:'08:44', desc:'Possible duplicate of RPT-2290, same ridge line.' },
    { id:'RPT-2287', type:'Structural collapse', lat:30.72, lng:78.46, reporter:'Anonymous', status:'verified', flagged:false, time:'08:20', desc:'Partial wall collapse, one lane blocked.' },
    { id:'RPT-2286', type:'Medical emergency', lat:17.70, lng:83.18, reporter:'Anonymous', status:'dispatched', flagged:false, time:'08:05', desc:'Elderly resident needs insulin, cut off by flooding.' }
  ],

  // Sensor telemetry (river level / seismic / weather)
  sensors: [
    { id:'SNS-RV-04', label:'Brahmaputra @ Majuli', kind:'River level', value:'+2.4m', trend:'rising', danger:true },
    { id:'SNS-RV-11', label:'Kosi @ Birpur', kind:'River level', value:'+1.1m', trend:'rising', danger:false },
    { id:'SNS-RV-06', label:'Yamuna @ ITO', kind:'River level', value:'+0.6m', trend:'steady', danger:false },
    { id:'SNS-SM-02', label:'Uttarkashi cluster', kind:'Seismic', value:'M3.1', trend:'aftershock', danger:false },
    { id:'SNS-WX-09', label:'Cyclone Ashani core', kind:'Wind speed', value:'132 km/h', trend:'rising', danger:true },
    { id:'SNS-WX-14', label:'Bandipur RH / wind', kind:'Fire weather', value:'18% RH', trend:'rising', danger:true }
  ],

  // Incident tickets for triage & allocation engine
  incidents: [
    { id:'INC-551', title:'Rooftop rescue — Kosi floodplain', priority:'critical', unit:'NDRF Team 4 (Patna)', eta:'22 min', status:'en route' },
    { id:'INC-550', title:'Firebreak reinforcement — Bandipur south', priority:'critical', unit:'Forest Fire Unit 2', eta:'8 min', status:'en route' },
    { id:'INC-549', title:'Medical evac — insulin shortage', priority:'high', unit:'118 Ambulance, Vizag', eta:'14 min', status:'dispatched' },
    { id:'INC-548', title:'Structural inspection — Uttarkashi', priority:'medium', unit:'PWD Rapid Team', eta:'40 min', status:'queued' },
    { id:'INC-547', title:'Boat deployment — Majuli ghat', priority:'high', unit:'SDRF Assam Unit 1', eta:'—', status:'on scene' }
  ],

  // Field responder tasks (mobile app)
  tasks: [
    { id:'TSK-31', title:'Rooftop rescue, family of 4', zone:'Kosi / Birpur sector', priority:'critical', blocked:'NH57 flooded — reroute via embankment road', status:'active' },
    { id:'TSK-30', title:'Deliver oxygen cylinders to outpost', zone:'Patna medical corridor', priority:'high', blocked:null, status:'active' },
    { id:'TSK-29', title:'Census sweep — relief camp block C', zone:'Jorhat Govt. College', priority:'medium', blocked:null, status:'queued' },
    { id:'TSK-28', title:'Firebreak cutting, ridge line 2', zone:'Bandipur south', priority:'critical', blocked:'Access road closed — active fire 400m', status:'queued' }
  ],

  // Missing / found persons registry
  persons: [
    { id:'MP-4471', name:'Anita Rani, 34', status:'found', location:'Jorhat Relief Camp', linkedTo:'Family group MP-4470', time:'2 hr ago' },
    { id:'MP-4470', name:'Rakesh Rani, 8', status:'found', location:'Jorhat Relief Camp', linkedTo:'Family group MP-4471', time:'2 hr ago' },
    { id:'MP-4468', name:'Unidentified male, ~60', status:'searching', location:'Last seen: Kosi embankment', linkedTo:'—', time:'5 hr ago' },
    { id:'MP-4465', name:'Priya S., 27', status:'searching', location:'Last seen: Bandipur trailhead', linkedTo:'—', time:'9 hr ago' },
    { id:'MP-4460', name:'Group of 6, Meghwal family', status:'found', location:'Vizag Port Trust shelter', linkedTo:'Registered together', time:'1 day ago' }
  ],

  // Logistics / inventory across warehouses
  inventory: [
    { item:'Emergency ration kits', warehouse:'Guwahati Central', qty:4200, unit:'kits', status:'ok' },
    { item:'Oxygen cylinders (D-type)', warehouse:'Patna Medical Depot', qty:86, unit:'units', status:'low' },
    { item:'Water purification tabs', warehouse:'Vizag Coastal Store', qty:15000, unit:'tabs', status:'ok' },
    { item:'Rescue boats (inflatable)', warehouse:'Guwahati Central', qty:11, unit:'boats', status:'critical' },
    { item:'Fire retardant (bulk)', warehouse:'Mysuru Forest Depot', qty:3200, unit:'litres', status:'ok' },
    { item:'Tents (family, 6-person)', warehouse:'Bhubaneswar Store', qty:540, unit:'tents', status:'ok' },
    { item:'Blood units (O-neg)', warehouse:'Cuttack Blood Bank', qty:22, unit:'units', status:'low' }
  ]
};
