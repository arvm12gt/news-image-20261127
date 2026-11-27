// content.ts — the day's news, researched at build time on 27 Nov 2026.
// Every story was reported on 27 November 2026 (morning roundups and wire
// updates); all events fall after 13 November 2026. Each item carries the
// outlet that reported it as its credibility mark.

export interface Story {
  n: number; // map-pin / list number
  place: string; // dateline, short
  head: string; // headline, uppercase
  sub: string; // one-line deck, uppercase
  src: string; // reporting outlet (credibility mark)
  scene: string; // illustration key
}

export const BIG: Story[] = [
  {
    n: 1,
    place: 'BANGKOK',
    head: 'REFINERY IN FLAMES',
    sub: 'BLAST AT BANGCHAK PLANT INJURES 9, FOUR CRITICALLY. RESIDENTS EVACUATED AS BLACK SMOKE TOWERS OVER THE CITY. ALL UNITS SHUT.',
    src: 'AP / CNN',
    scene: 'bangkok',
  },
  {
    n: 2,
    place: 'CAIRO',
    head: 'TANKER INFERNO: 31 DEAD',
    sub: 'FUEL TANKER OVERTURNS ON THE RING ROAD AT RUSH HOUR. FIRE ENGULFS 27 VEHICLES. DRIVER DETAINED AFTER CONFESSION.',
    src: 'REUTERS / AP',
    scene: 'cairo',
  },
  {
    n: 3,
    place: 'NEW YORK',
    head: "MACY'S PARADE: FIRST POSTPONEMENT IN 100 YEARS",
    sub: '100TH PARADE MOVED TO SATURDAY AS A NOREASTER BEARS DOWN. GUSTS TO 60 MPH. BALLOONS DEFLATED AFTER INFLATION.',
    src: 'REUTERS / NBC',
    scene: 'macys',
  },
];

export const MED: Story[] = [
  {
    n: 4,
    place: 'HORMUZ',
    head: '3 TANKERS HIT MINES, BURNING',
    sub: 'IRGC SAYS VESSELS STRUCK MINES DESPITE US ESCORT.',
    src: 'AFP',
    scene: 'hormuz',
  },
  {
    n: 5,
    place: 'PYONGYANG',
    head: 'KIM VOWS MORE NUKES',
    sub: 'EXPANSION VOWED, TRUMP OVERTURE IGNORED.',
    src: 'AP',
    scene: 'kim',
  },
  {
    n: 6,
    place: 'WASHINGTON',
    head: 'TRUMP: 25% TARIFF ON INDIA',
    sub: 'PROPOSED AFTER TWO TRADE PROBES.',
    src: 'REUTERS',
    scene: 'tariff',
  },
  {
    n: 7,
    place: 'BEIJING',
    head: 'PAKISTANI ASTRONAUT FLIES',
    sub: 'FIRST FOREIGNER ON A CHINESE SPACE MISSION.',
    src: 'XINHUA',
    scene: 'shenzhou',
  },
  {
    n: 8,
    place: 'WASHINGTON',
    head: 'SPACEX CLEARED: 1M SATELLITES',
    sub: 'NOD FOR ORBITAL DATA CENTRES.',
    src: 'FCC / AP',
    scene: 'spacex',
  },
  {
    n: 9,
    place: 'CALIFORNIA',
    head: 'KING TIDES BATTER COAST',
    sub: 'HUGE WAVES FLOOD BEACHFRONTS.',
    src: 'AP',
    scene: 'kingtide',
  },
  {
    n: 10,
    place: 'WASHINGTON',
    head: 'THANKSGIVING STORM SOAKS US',
    sub: 'RAIN, WIND AND FLOODS ON THE HOLIDAY.',
    src: 'AP',
    scene: 'storm',
  },
  {
    n: 11,
    place: 'BRUSSELS',
    head: 'EU WEIGHS 1.6T EURO BUDGET',
    sub: 'SEVEN-YEAR PLAN PLUS UKRAINE AID.',
    src: 'REUTERS',
    scene: 'eu',
  },
  {
    n: 12,
    place: 'JAKARTA',
    head: '13 DEAD IN ILLEGAL GOLD MINE',
    sub: 'RESCUERS HUNT FOR TRAPPED WORKERS.',
    src: 'AP',
    scene: 'mine',
  },
  {
    n: 13,
    place: 'SYDNEY',
    head: 'WILDFIRES RAZE ISLAND HOMES',
    sub: 'BLAZES SWEEP AUSTRALIAN ISLAND.',
    src: 'AP',
    scene: 'wildfire',
  },
];

// One-line items for the ticker list. head is the full line as printed.
export interface Ticker {
  n: number;
  line: string;
  src: string;
}

export const TICKER: Ticker[] = [
  { n: 14, line: 'RAMAPHOSA WINS COURT BID TO OVERTURN IMPEACHMENT REPORT', src: 'AP' },
  { n: 15, line: 'GAZA: ISRAELI STRIKE KILLS HAMAS SECURITY OFFICIAL, FAMILY', src: 'AP' },
  { n: 16, line: 'GAZA JOURNALIST KILLED IN STRIKE WINS RORY PECK PRIZE', src: 'NDTV' },
  { n: 17, line: 'RUSSIAN STRIKES ON UKRAINE KILL 5, KNOCK OUT POWER', src: 'REUTERS' },
  { n: 18, line: 'UKRAINE AND RUSSIA EXCHANGE REMAINS OF FALLEN SOLDIERS', src: 'AP' },
  { n: 19, line: 'NATO CHIEF RUTTE PRAISES TRUMP FOR TESTING PUTIN', src: 'REUTERS' },
  { n: 20, line: 'SAUDIS DOWN MISSILES TARGETING RIYADH AGAIN', src: 'AFP' },
  { n: 21, line: 'GERMANY EXPANDS RETURN PLAN FOR SYRIANS, BIGGER BONUSES', src: 'REUTERS' },
  { n: 22, line: 'INDIA OPPOSITION MARCHES NATIONWIDE OVER VOTE CLAIMS', src: 'PTI' },
  { n: 23, line: 'JAPAN WARNS CHINA SHIPS OFF DISPUTED ISLANDS', src: 'AP' },
  { n: 24, line: 'MYANMAR REJECTS PARTS OF ICJ RULING', src: 'AP' },
  { n: 25, line: 'HONG KONG WARNS AGAINST DISORDER ON FIRE ANNIVERSARY', src: 'AP' },
  { n: 26, line: 'DEPARDIEU TO STAND TRIAL ON RAPE CHARGE, LAWYER SAYS', src: 'AFP' },
  { n: 27, line: 'NEPAL TO DECLARE 213 MISSING INDIANS PRESUMED DEAD', src: 'PTI' },
  { n: 28, line: 'EBOLA IN DR CONGO PASSES 12,000 CONFIRMED CASES', src: 'WHO' },
  { n: 29, line: 'MUSK: EVERY US CHILD TO GET 2 SPACEX SHARES, ABOUT $18B', src: 'BLOOMBERG' },
  { n: 30, line: 'NVIDIA HALTS SERVER SHIPMENTS TO 4 SE ASIAN STATES', src: 'REUTERS' },
  { n: 31, line: 'IBM ENDS US VISA SPONSORSHIP FOR STAFF', src: 'ET' },
  { n: 32, line: 'INDIA NSE VALUATION HITS RECORD RS 5.88 LAKH CRORE', src: 'ET' },
  { n: 33, line: 'INDIA MARKS CONSTITUTION DAY; CABINET BACKS PROJECTS', src: 'PTI' },
  { n: 34, line: 'CHESS: GUKESH DRAWS GAME 2 VS SINDAROV, DEFENCE ON', src: 'PTI' },
  { n: 35, line: 'SINNER OUT OF AUSTRALIAN OPEN 2027 WITH KNEE INJURY', src: 'AP' },
  { n: 36, line: 'UK STUDY: LESS SEX, MORE SEXTING AMONG YOUTH', src: 'BBC' },
  { n: 37, line: 'POPE LAUNCHES INITIATIVE FOR PRISON MINISTRY', src: 'VATICAN' },
  { n: 38, line: 'TRUMP TO VISIT ARIZONA DEC 4 FOR TSMC GROUNDBREAKING', src: 'AP' },
  { n: 39, line: 'TANKER CARRYING DIESEL CAPSIZES OFF IBIZA', src: 'AP' },
  { n: 40, line: 'US ARMY DETONATES LEAD-EXPLOSIVES STOCKPILE IN IOWA', src: 'AP' },
  { n: 41, line: 'HASINA EX-AIDE ARRESTED IN DHAKA BEFORE PLANNED RETURN', src: 'AFP' },
  { n: 42, line: 'PAKISTAN COURT DELAYS VERDICT IN IMRAN KHAN SISTER CASE', src: 'AP' },
  { n: 43, line: 'CHINA: INDIA BORDER SITUATION GENERALLY STABLE', src: 'REUTERS' },
  { n: 44, line: 'VANCE SERVES TURKEY TO US TROOPS ON THANKSGIVING', src: 'AP' },
];

// Numbered map pins: [lon, lat] of the story's place.
export const PINS: Array<{ n: number; lon: number; lat: number }> = [
  { n: 1, lon: 100.5, lat: 13.7 }, // Bangkok
  { n: 2, lon: 31.2, lat: 30.0 }, // Cairo
  { n: 3, lon: -74.0, lat: 40.7 }, // New York
  { n: 4, lon: 56.5, lat: 26.5 }, // Hormuz
  { n: 5, lon: 125.7, lat: 39.0 }, // Pyongyang
  { n: 6, lon: 77.2, lat: 28.6 }, // New Delhi
  { n: 7, lon: 116.4, lat: 39.9 }, // Beijing
  { n: 8, lon: -122.0, lat: 37.0 }, // California
  { n: 9, lon: 4.35, lat: 50.8 }, // Brussels
  { n: 10, lon: 106.8, lat: -6.2 }, // Jakarta
  { n: 11, lon: 151.2, lat: -33.8 }, // Sydney
  { n: 12, lon: 15.3, lat: -4.3 }, // Kinshasa
];

export const TOTAL_STORIES = BIG.length + MED.length + TICKER.length; // 44
export const ILLUSTRATED = BIG.length + MED.length; // 13
