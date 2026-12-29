/**
 * Starting content. Editable afterwards in /admin.
 * Company facts and three featured projects: 2026 trade magazine profile supplied by the client.
 * Contract awards: public agency records (Caltrans bid results, city council records).
 * No invented stats, ratings or reviews. No equipment brands, dealers or affiliated companies.
 */
export const siteSettings = {
  businessName: 'Cen-Cal Construction',
  legalName: 'J.L. Plank, Inc., doing business as Cen-Cal Construction',
  phoneDisplay: '(661) 399-3759',
  phoneDial: '+16613993759',
  street: '31207 Denbeste Court',
  cityLine: 'Shafter, CA 93263',
  licenseCA: '962895',
  licenseNV: '0089714',
  linkedin: 'https://www.linkedin.com/company/cen-cal-construction/',
  notificationEmail: 'wylan@clickandmortar.team',
}

export const homePage = {
  heroHeading: 'Civil construction, from the subgrade up',
  heroBody: 'Grading, paving, concrete and demolition on roads, highways and streets throughout California.',
  stages: [
    { label: 'Subgrade', text: 'Native soil is cut, filled and compacted to grade.' },
    { label: 'Treated soil', text: 'Cement and water are mixed into the soil, which sets into a hard, concrete-like layer.' },
    { label: 'Base', text: 'Crushed rock is placed and rolled to carry the load.' },
    { label: 'Pavement', text: 'Asphalt goes down, with concrete curb, gutter and sidewalk alongside.' },
    { label: 'Open road', text: 'The finished road is striped and opened to traffic.' },
  ],
  introHeading: 'A general engineering contractor working statewide',
  introBody:
    'Cen-Cal Construction builds and rebuilds the surfaces people drive, ride and walk on. The company was founded in Bakersfield in 2011, is headquartered in Shafter, and performs public works and private site work throughout California.',
  figures: [
    { value: '$50 million', label: 'Largest project size the company can take on' },
    { value: '125 to 150', label: 'Projects completed in a typical year' },
    { value: '100 to 125', label: 'Employees' },
    { value: '2011', label: 'Founded in Bakersfield' },
  ],
  workHeading: 'Where we work',
  workBody: 'Recent and current projects for California cities and the state highway system.',
  companyHeading: 'Built in Kern County, one project at a time',
  companyBody:
    'The first jobs were worth $100,000 or less. Within about five years the company was working across half the state, and a few years later across all of it.\n\nToday it employs 100 to 125 people and runs from its headquarters in Shafter.',
  bidHeading: 'Bidding a project?',
  bidBody: 'Send plans, a bid invitation or a question about scope, and it goes to our office in Shafter.',
  metaTitle: 'Cen-Cal Construction | General engineering contractor, California',
  metaDescription:
    'Grading, paving, concrete and demolition for roads, highways, streets and sites throughout California. Headquartered in Shafter. CA License 962895.',
}

export const aboutPage = {
  heading: 'The company',
  intro:
    'Cen-Cal Construction is a general engineering contractor. It grades, paves, forms and clears the ground for roads, highways, streets and sites throughout California.',
  storyHeading: 'From Kern County to the whole state',
  storyBody:
    'Jason Plank started the company in Bakersfield in 2011. He had worked in the field and as a superintendent for California road builders, and he wanted to stay close to home and family.\n\nThere was no outside financing. The first contracts were worth $100,000 or less, almost all of them in Kern County. Within about five years the company was working across roughly half of California, and a couple of years after that it was taking projects throughout the state.\n\nToday it employs 100 to 125 people, completes 125 to 150 projects in a typical year and can take on projects of up to $50 million.',
  leaderName: 'Jason Plank',
  leaderRole: 'President and founder',
  leaderBody:
    'Jason holds the company’s California Class A general engineering and specialty licenses, along with Class A and B licenses in Nevada.',
  baseHeading: 'Shafter headquarters',
  baseBody:
    'The company runs from Shafter, northwest of Bakersfield in the southern San Joaquin Valley, with the Central Coast, the Sierra foothills and Southern California all within reach.',
  metaTitle: 'About | Cen-Cal Construction',
  metaDescription:
    'Founded in Bakersfield in 2011 and headquartered in Shafter, Cen-Cal Construction is a general engineering contractor working throughout California.',
}

type Service = { slug: string; title: string; order: number; summary: string; intro: string; body: string; scope: string[] }
export const services: Service[] = [
  {
    slug: 'grading', title: 'Grading', order: 1,
    summary: 'Excavation, earthwork and subgrade for roads and sites.',
    intro: 'Every road is only as good as the ground under it. Grading sets the elevation, drainage and strength of everything that follows.',
    body: 'Crews excavate, fill, shape and compact native soil to the lines and grades on the plans, then prepare it to carry pavement.\n\nWhere the design calls for it, cement is mixed into the existing soil and activated with water. It sets into a hard, concrete-like layer beneath the pavement. This method was used on the Riggin Avenue widening in Visalia.',
    scope: ['Roadway excavation and embankment', 'Subgrade preparation and compaction', 'Cement-treated subgrade', 'Aggregate base', 'Excavation and backfill for utilities and irrigation', 'Fine grading in medians, under overpasses and along buildings'],
  },
  {
    slug: 'paving', title: 'Paving', order: 2,
    summary: 'Asphalt pavement for highways, city streets and parking lots.',
    intro: 'New pavement, widening and full reconstruction, from neighborhood streets to state highways.',
    body: 'Paving crews place and compact asphalt over prepared base, matching existing roadways, gutters and structures.\n\nMuch of this work happens on roads that stay in use. The Riggin Avenue widening placed about 13,000 tons of asphalt along 1.5 miles of a main Visalia thoroughfare.',
    scope: ['Highway and arterial paving', 'Road widening', 'Street reconstruction and rehabilitation', 'Parking lots and private site paving', 'Pavement removal and replacement'],
  },
  {
    slug: 'concrete', title: 'Concrete', order: 3,
    summary: 'Curb, gutter, sidewalk, ramps and driveways.',
    intro: 'The concrete along a road moves water off it and gives people a safe way to walk beside it.',
    body: 'Crews form and place curb, gutter, sidewalk, driveways and curb ramps, usually along streets where homes and businesses stay open.\n\nThe Lake Isabella pedestrian improvements put this work throughout the town, together with the reconstruction of neighborhood roads.',
    scope: ['Curb and gutter', 'Sidewalk', 'Curb ramps', 'Driveways and approaches', 'Medians and islands'],
  },
  {
    slug: 'demolition', title: 'Demolition', order: 4,
    summary: 'Removal of pavement, concrete and existing improvements.',
    intro: 'Most road projects begin by taking something out, often a few feet from traffic, buildings or live utilities.',
    body: 'Crews break and remove pavement, concrete and existing improvements, then clear the way for grading.\n\nAt Garces Circle in Bakersfield, the old roadway had concrete beneath the asphalt. Both were removed, in tight areas around medians and under the overpass, before the circle was rebuilt.',
    scope: ['Asphalt and concrete pavement removal', 'Curb, gutter, sidewalk and driveway removal', 'Median and island removal', 'Selective demolition in confined areas', 'Site clearing ahead of grading'],
  },
]

type Project = {
  slug: string; title: string; order: number; featured: boolean; place: string; owner?: string; when: string
  status: 'complete' | 'awarded'; lat: number; lng: number; services: string[]; summary: string; body?: string; facts?: { label: string; value: string }[]
}
export const projects: Project[] = [
  {
    slug: 'riggin-avenue-widening', title: 'Riggin Avenue widening', order: 1, featured: true, place: 'Visalia', owner: 'City of Visalia',
    when: 'January to September 2025', status: 'complete', lat: 36.357, lng: -119.31, services: ['demolition', 'grading', 'paving', 'concrete'],
    summary: 'Removal, replacement and widening of 1.5 miles of a main thoroughfare in the City of Visalia.',
    body: 'The project replaced and widened about 1.5 miles of Riggin Avenue, one of Visalia’s main thoroughfares.\n\nWork began with the removal of curbs, sidewalks, driveways, curb ramps and islands, and excavation for irrigation and telecommunications lines. The new roadway was then built up in layers: a cement-treated subgrade, several thousand tons of aggregate base and approximately 13,000 tons of asphalt.\n\nThe avenue is an active public street, so heavy roadway production and detailed work along its edges had to be planned together.',
    facts: [{ label: 'Length', value: '1.5 miles' }, { label: 'Asphalt', value: '13,000 tons' }, { label: 'Built', value: 'January to September 2025' }],
  },
  {
    slug: 'garces-circle', title: 'Garces Circle reconstruction', order: 2, featured: true, place: 'Bakersfield',
    when: 'April 2024 to May 2025', status: 'complete', lat: 35.387, lng: -119.019, services: ['demolition', 'grading', 'paving'],
    summary: 'Complete removal and rebuilding of Bakersfield’s historic traffic circle.',
    body: 'Garces Circle is a historic roundabout and memorial, and one of the best-known traffic features in Bakersfield. The project removed it completely and built it again.\n\nThe scope covered demolition, grading, underground work, boring, irrigation, preparation for new landscaping, and roadway paving. The existing road had concrete beneath the asphalt, so the full section came out before the new one went in.\n\nMuch of the demolition and grading took place in tight areas around the medians and beneath the overpass.',
    facts: [{ label: 'Scope', value: 'Full removal and rebuild' }, { label: 'Setting', value: 'Under and around an overpass' }, { label: 'Built', value: 'April 2024 to May 2025' }],
  },
  {
    slug: 'lake-isabella-pedestrian-improvements', title: 'Lake Isabella pedestrian improvements', order: 3, featured: true, place: 'Lake Isabella',
    when: 'August 2025 to June 2026', status: 'complete', lat: 35.618, lng: -118.473, services: ['demolition', 'paving', 'concrete'],
    summary: 'New sidewalks, curb ramps and rebuilt neighborhood roads throughout the town.',
    body: 'This project spread across the town of Lake Isabella in the Kern River Valley. Most of it was built for people on foot: new sidewalk, curb and gutter, driveways and curb ramps.\n\nSome neighborhood roads were removed and fully reconstructed as part of the same contract.\n\nThe work ran along existing streets, close to homes and driveways, so crews worked in short, confined stretches.',
    facts: [{ label: 'Focus', value: 'Pedestrian access' }, { label: 'Extent', value: 'Throughout the town' }, { label: 'Built', value: 'August 2025 to June 2026' }],
  },
  { slug: 'state-route-223-arvin', title: 'State Route 223 improvements', order: 4, featured: false, place: 'Arvin', owner: 'Caltrans', when: '2026', status: 'awarded', lat: 35.209, lng: -118.83, services: [], summary: 'State highway construction in and near Arvin, from Comanche Drive to King Street.' },
  { slug: 'grover-beach-street-rehabilitation', title: 'Measure K-14 street rehabilitation', order: 5, featured: false, place: 'Grover Beach', owner: 'City of Grover Beach', when: '2026', status: 'awarded', lat: 35.121, lng: -120.621, services: [], summary: 'Street rehabilitation under the city’s Measure K-14 program.' },
  { slug: 'paso-robles-street-reconstruction', title: 'Neighborhood street reconstruction', order: 6, featured: false, place: 'Paso Robles', owner: 'City of Paso Robles', when: 'June to July 2025', status: 'complete', lat: 35.627, lng: -120.691, services: [], summary: 'Full reconstruction of neighborhood streets under the city’s street improvement plan.' },
]
