export interface KpiStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface MachineRow {
  category: 'Machining' | 'EDM' | 'Moulding' | 'Finishing';
  equipment: string;
  quantity: string;
  primaryWork: string;
  scheduleNote: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  examples: string;
  iconName: 'settings' | 'car' | 'train' | 'zap' | 'compass';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const KPI_STATS: KpiStat[] = [
  { value: '1995', label: 'Established in Vadodara', sublabel: 'Makarpura GIDC Industrial Estate' },
  { value: '6', label: 'Manufacturing divisions', sublabel: 'Machining, EDM, Tooling & Inspection' },
  { value: '4', label: 'VMC machines', sublabel: 'Plus 2 CNC turning machines*' },
  { value: '5', label: 'Wire-cut EDM machines', sublabel: 'Plus 3 EDM sparking & 3 moulding*' },
];

export const ENGINEERING_ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Integrated machine shop & toolroom',
    description:
      'VMC, CNC turning, wire-cut EDM, EDM sparking, surface grinding, DRO milling, and plastic injection moulding operate under one roof in Makarpura GIDC.',
  },
  {
    number: '02',
    title: 'Drawing-led feasibility before cutting steel',
    description:
      'Every enquiry is reviewed directly against your part drawing, material grade, geometry, and inspection requirements before confirming the process route.',
  },
  {
    number: '03',
    title: 'In-house tooling supporting production moulding',
    description:
      'Plastic injection moulds, rubber moulds, cutting and bending tools, jigs, and fixtures are built alongside our 100T, 160T, and 200T moulding capability.',
  },
  {
    number: '04',
    title: 'Dedicated dimensional inspection instruments',
    description:
      'Parts and tooling are checked with a Vision Measuring Machine (VMM-CMM), digital height gauge, micrometer, vernier caliper, and calibrated mechanical gauges.',
  },
];

export const WORKFLOW_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Inquiry & drawing',
    description:
      'Share your component drawing, required metal or resin grade, expected quantity, and target timeline on WhatsApp or email.',
  },
  {
    number: '02',
    title: 'Process & DFM review',
    description:
      'Our engineering team evaluates part geometry, tolerances, and machine availability across VMC, EDM, tooling, or moulding.',
  },
  {
    number: '03',
    title: 'Machining / moulding & inspection',
    description:
      'Production proceeds to the agreed requirements with in-process dimensional checks using digital instruments and VMM-CMM.',
  },
  {
    number: '04',
    title: 'Dispatch & support',
    description:
      'Final verification, delivery coordination, and ongoing discussion for repeat batch orders or follow-on tooling requirements.',
  },
];

export const MACHINE_PARK: MachineRow[] = [
  {
    category: 'Machining',
    equipment: 'VMC Machines',
    quantity: '4',
    primaryWork: 'Vertical machining and precision job work',
    scheduleNote: 'BFW & Cosmos in 2025 schedule (3 in schedule; 4 in current profile)',
  },
  {
    category: 'Machining',
    equipment: 'CNC Turning',
    quantity: '2',
    primaryWork: 'Turning work for engineering components',
    scheduleNote: 'LMW in 2025 schedule (1 in schedule; 2 in current profile)',
  },
  {
    category: 'EDM',
    equipment: 'Wire-Cut Machines',
    quantity: '5',
    primaryWork: 'Wire-cut job work and precision toolmaking',
    scheduleNote: 'Electronica & Hi Tech listed in 2025 schedule',
  },
  {
    category: 'EDM',
    equipment: 'EDM Sparking',
    quantity: '3',
    primaryWork: 'Spark erosion and precision tooling',
    scheduleNote: 'Electronica; Joemars / Cosmos listed in 2025 schedule',
  },
  {
    category: 'Moulding',
    equipment: 'Injection Moulding',
    quantity: '3',
    primaryWork: 'Plastic injection moulding job work',
    scheduleNote: '2025 schedule specifies 100T, 160T, and 200T machines',
  },
  {
    category: 'Finishing',
    equipment: 'Surface Grinding',
    quantity: '2',
    primaryWork: 'Flat grinding support for toolroom work',
    scheduleNote: 'Listed in company profile',
  },
  {
    category: 'Machining',
    equipment: 'DRO Milling',
    quantity: '1',
    primaryWork: 'Conventional milling and toolroom support',
    scheduleNote: 'Electronica listed in 2025 schedule',
  },
  {
    category: 'Machining',
    equipment: 'Shaping Machines',
    quantity: '2',
    primaryWork: 'Toolroom and general engineering shaping',
    scheduleNote: 'Listed in company profile',
  },
  {
    category: 'Machining',
    equipment: 'Drill Machine',
    quantity: '1',
    primaryWork: 'Drilling and secondary shop support',
    scheduleNote: 'Listed in company profile',
  },
];

export const INSPECTION_INSTRUMENTS = [
  { name: 'Vision Measuring Machine (VMM-CMM)', type: 'Non-contact dimensional inspection' },
  { name: 'Digital Height Gauge', type: 'Digital measuring instrument' },
  { name: 'Digital Micrometer', type: 'Digital measuring instrument' },
  { name: 'Digital Vernier Caliper', type: 'Digital measuring instrument' },
  { name: 'Feeler Gauge', type: 'Mechanical & precision gauge' },
  { name: 'Pin Gauge', type: 'Mechanical & precision gauge' },
  { name: 'Slip Gauge', type: 'Mechanical & precision gauge' },
  { name: 'Thread Gauge', type: 'Mechanical & precision gauge' },
  { name: 'Radius Gauge', type: 'Mechanical & precision gauge' },
] as const;

export const MATERIALS_SUMMARY = [
  {
    category: 'Metal Components',
    application: 'Precision engineering, VMC/CNC machining, wire-cut, and EDM job work',
    note: 'Specific metal or alloy grade reviewed per enquiry',
  },
  {
    category: 'Plastic Components',
    application: 'Injection moulded parts and engineered plastic components',
    note: 'Specific resin and grade reviewed per enquiry',
  },
  {
    category: 'Rubber (Tooling Only)',
    application: 'Custom rubber moulds engineered to drawing',
    note: 'Tooling manufacture only; material grade confirmed per enquiry',
  },
] as const;

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: 'engineering',
    title: 'Engineering businesses',
    description:
      'Custom parts, moulds, dies, tooling, precision job work, jigs, and fixtures built to drawing specifications.',
    examples: 'Precision job work, tooling, jigs & fixtures',
    iconName: 'settings',
  },
  {
    id: 'automotive',
    title: 'Automotive applications',
    description:
      'Engineered metal and plastic components alongside customer-specific tooling for automotive requirements.',
    examples: 'Machined brackets, tooling & moulded parts',
    iconName: 'car',
  },
  {
    id: 'rail',
    title: 'Rail industry',
    description:
      'Heavy components, custom engineering parts, and rugged production fixtures for rail applications.',
    examples: 'Heavy engineered components & fixtures',
    iconName: 'train',
  },
  {
    id: 'electrical',
    title: 'Electrical & industrial',
    description:
      'Precision job work, custom housings, moulds, and production tooling for industrial and electrical firms.',
    examples: 'Enclosures, insulating moulds & die parts',
    iconName: 'zap',
  },
  {
    id: 'research',
    title: 'Research & advanced engineering',
    description:
      'Drawing-led precision components, including components used by space research centres.',
    examples: 'Close-tolerance custom machined components',
    iconName: 'compass',
  },
];

export const MAJOR_CLIENTS = [
  'BANCO PRODUCTS INDIA LIMITED',
  'SCHNEIDER ELECTRICALS PVT LTD',
  'RAYCHEM RPG PVT LTD',
  'SAFARI INDUSTRIES',
  'PAKONA ENGINEERS',
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What does Rahul Industries manufacture?',
    answer:
      'Rahul Industries manufactures plastic injection moulds, rubber moulds, cutting and bending tools, jigs, fixtures, and precision engineering components, along with VMC, CNC turning, wire-cut EDM, EDM sparking, toolroom grinding, and plastic injection moulding job work.',
  },
  {
    question: 'What machines are listed in the company profile?',
    answer:
      'The current company-profile presentation lists 4 VMC machines, 5 wire-cut machines, 3 EDM sparking machines, 3 injection moulding machines, 2 CNC turning machines, 2 surface grinding machines, 2 shaping machines, 1 DRO milling machine, and 1 drill machine. Current machine availability is confirmed for each enquiry.',
  },
  {
    question: 'What injection moulding machine tonnages are available?',
    answer:
      'The 2025 equipment schedule identifies 100T, 160T, and 200T injection moulding machines. Please share your component drawing, resin grade, and expected quantity so our team can confirm current machine availability and tonnage suitability.',
  },
  {
    question: 'What measuring instruments are used for inspection?',
    answer:
      'Inspection equipment listed in the company profile includes a Vision Measuring Machine (VMM-CMM), digital height gauge, digital micrometer, digital vernier caliper, feeler gauge, pin gauge, slip gauge, thread gauge, and radius gauge.',
  },
  {
    question: 'What should I include with an enquiry or RFQ?',
    answer:
      'Include the service required, a component drawing or CAD file (preferred formats can be confirmed during review), material or resin grade, expected batch or monthly quantity, target delivery date, and any special tolerance or inspection notes.',
  },
  {
    question: 'Where is Rahul Industries located and what areas do you serve?',
    answer:
      'Our works are located at 336/35/1A, GIDC Industrial Estate, Makarpura, Vadodara, Gujarat 390010, India, and we serve engineering and industrial customers across India.',
  },
];
