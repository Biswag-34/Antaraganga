import mapping from './programme-map.json';
export type Programme = {
  id: string;
  title: string;
  asset: string;
  cover: string;
  source_document: string;
  note: string;
  heading: string;
  need: string;
  scope: string[];
  budget: number | null;
  budgetConfirmed?: boolean;
  category: string;
  disclosure?: string;
  proposalLabel?: string;
  urgent?: boolean;
  fundingStatus: 'unconfirmed';
  statusUpdatedAt: string | null;
};
const details: Record<
  string,
  Omit<
    Programme,
    | 'id'
    | 'title'
    | 'asset'
    | 'cover'
    | 'source_document'
    | 'note'
    | 'fundingStatus'
    | 'statusUpdatedAt'
  >
> = {
  it: {
    heading: 'Connected systems. More connected care.',
    need: 'Reliable digital systems help registration, records and clinical teams work together.',
    scope: [
      'Hospital management and electronic records',
      'Registration, laboratory and pharmacy workflows',
      'Secure connectivity, backup and staff training',
    ],
    budget: 1200000,
    category: 'Hospital systems',
  },
  mobility: {
    heading: 'Support mobility. Strengthen independence.',
    need: 'Accessible equipment can support safe movement, dignity and everyday participation.',
    scope: [
      'Wheelchairs and patient mobility aids',
      'Safe transfers and assisted movement',
      'Equipment access and caregiver support',
    ],
    budget: 300000,
    category: 'Rehabilitation',
  },
  reception: {
    heading: 'A welcoming start to every care journey.',
    need: 'Clear registration and administration help families navigate their hospital visit.',
    scope: [
      'Reception and registration furniture',
      'Administration equipment',
      'Patient guidance and record workflows',
    ],
    budget: 1000000,
    category: 'Hospital systems',
  },
  ambulance: {
    heading: 'Connecting people to timely care.',
    need: 'Appropriately equipped and staffed transport can support referrals and transfers.',
    scope: [
      'Advanced ambulance vehicle',
      'Monitoring and emergency-support equipment',
      'Safe transport and referral readiness',
    ],
    budget: 2500000,
    category: 'Critical care',
    disclosure:
      'The source states ₹25 lakh, while its listed items total ₹27 lakh. This ₹2 lakh discrepancy needs reconciliation before a funding commitment.',
  },
  emergency: {
    heading: 'Support the first moments of care.',
    need: 'A prepared emergency and casualty area supports assessment, stabilisation and referral.',
    scope: [
      'Emergency assessment and treatment equipment',
      'Patient monitoring and support',
      'Clinical workflow and readiness',
    ],
    budget: 900000,
    category: 'Critical care',
    urgent: true,
  },
  dialysis: {
    heading: 'Bring dialysis closer to rural families.',
    need: 'A local service can reduce the burden of travel for ongoing treatment.',
    scope: [
      'Three haemodialysis machines and three beds or recliners',
      'RO water treatment, reliable power and essential infrastructure',
      'Patient monitoring, emergency support and furniture',
    ],
    budget: 1250000,
    category: 'Critical care',
  },
  rehab: {
    heading: 'More movement. More independence.',
    need: 'Repeated therapy and supervised exercise can be difficult to access far from home.',
    scope: [
      'Physiotherapy and exercise equipment',
      'Balance, gait training and mobility systems',
      'Rehabilitation tools and treatment furniture',
    ],
    budget: 1250000,
    category: 'Rehabilitation',
  },
  wound: {
    heading: 'A clearer pathway for wound care.',
    need: 'The proposed centre brings together care for diabetic foot ulcers, chronic wounds and neuropathy in rural Kolar.',
    scope: [
      'Minor operation theatre and podiatry equipment',
      'Vacuum-assisted wound therapy and advanced dressings',
      'External offloading and therapeutic footwear',
    ],
    budget: 2000000,
    budgetConfirmed: true,
    category: 'Critical care',
  },
  ct: {
    heading: 'Strengthen access to diagnostic imaging.',
    need: 'Locally accessible imaging can support assessment and clinical decision-making.',
    scope: [
      'Proposed 32-slice CT scanner',
      'Technical planning and procurement specifications',
      'Commissioning, training and service planning',
    ],
    budget: null,
    category: 'Diagnostics',
    disclosure:
      'The previous CT proposal used a ₹1.50 crore planning allocation for a different scanner configuration. Pricing for the proposed 32-slice scanner is pending confirmation.',
    proposalLabel: 'Download previous CT proposal',
  },
  carm: {
    heading: 'Support image-guided surgery closer to home.',
    need: 'Real-time imaging can support selected orthopaedic and trauma procedures, including fracture fixation.',
    scope: [
      'Mobile C-Arm fluoroscopy system and imaging display',
      'Digital image storage and radiation protection planning',
      'Delivery, commissioning and staff training',
    ],
    budget: 12500000,
    budgetConfirmed: true,
    category: 'Diagnostics',
  },
  xray: {
    heading: 'A clearer picture. Closer to home.',
    need: 'Local digital radiography can support timely assessment for trauma, orthopaedic and chest conditions, as well as routine diagnosis.',
    scope: [
      '500 mA digital X-ray machine and digital radiography detector',
      'Radiology workstation for image review and reporting',
      'Lead shielding, safety setup, installation and calibration',
    ],
    budget: 4500000,
    budgetConfirmed: true,
    category: 'Diagnostics',
    disclosure:
      'The ₹45 lakh standalone allocation covers the five listed components. Individual prices and any additional site works require confirmation through quotations.',
  },
  lab: {
    heading: 'Better access to essential diagnostics.',
    need: 'A local diagnostic laboratory can support the care pathway with appropriate investigations.',
    scope: [
      'Diagnostic laboratory equipment',
      'Sample and reporting workflows',
      'Quality, training and procurement planning',
    ],
    budget: 2000000,
    category: 'Diagnostics',
  },
  ot: {
    heading: 'Help build the foundations of surgical care.',
    need: 'An equipped operation theatre can help rural patients access essential general, orthopaedic and emergency surgery closer to home.',
    scope: [
      'Anaesthesia workstations, electric tables, surgical lights and patient monitors',
      'Portable X-ray with a ₹15 lakh allocation, operating microscope and surgical instruments',
      'Electrocautery, suction, laparoscopic sets, autoclave and ETO sterilisation',
    ],
    budget: 8680000,
    budgetConfirmed: true,
    category: 'Critical care',
    disclosure:
      'The ₹86.80 lakh budget covers core equipment. The budget table lists a ₹15 lakh portable X-ray, while parts of the proposal describe C-Arm imaging. Confirm the imaging specification before procurement. Building works and theatre infrastructure require separate estimates.',
  },
  icu: {
    heading: 'Support care when people need it most.',
    need: 'Critical care depends on trained teams, monitoring, equipment and continuity of support.',
    scope: [
      'Intensive care beds and monitoring',
      'Ventilation and emergency-support systems',
      'Clinical readiness and equipment training',
    ],
    budget: 10250000,
    category: 'Critical care',
  },
  opd: {
    heading: 'A first point of care for rural families.',
    need: 'Accessible outpatient care can help people seek assessment and navigate further treatment.',
    scope: [
      'Outpatient consultation spaces and equipment',
      'Patient assessment and clinical workflows',
      'Furniture, support and referral pathways',
    ],
    budget: 1000000,
    category: 'Hospital systems',
  },
};
export const programmes: Programme[] = mapping.map((p) => ({
  ...p,
  ...details[p.id],
  fundingStatus: 'unconfirmed',
  statusUpdatedAt: null,
}));
export const getProgramme = (id: string) => programmes.find((p) => p.id === id);
export const money = (amount: number) =>
  amount >= 10000000
    ? `₹${(amount / 10000000).toFixed(2)} crore`
    : `₹${(amount / 100000).toFixed(2)} lakh`;
export const enquiryUrl = (interest: string, type = 'partnership') =>
  `/contact?type=${type}&interest=${encodeURIComponent(interest)}`;
