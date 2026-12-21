import type { FaqItem } from './company';

export interface MediaAsset {
  sm: string;
  lg: string;
  alt: string;
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain';
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  bullets: string[];
  image: MediaAsset;
}

export interface ServiceMachine {
  name: string;
  quantity: string;
  primaryWork: string;
  note: string;
  image: MediaAsset;
}

export interface ComponentTile {
  name: string;
  category: string;
  summary: string;
  points: string[];
  image: MediaAsset;
}

export interface ServiceDefinition {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  cardDescription: string;
  capacityHighlight: string;
  typicalParts: string;
  primaryProcess: string;
  iconName: 'cpu' | 'zap' | 'wrench' | 'layers' | 'cog' | 'scan';
  heroImage: MediaAsset;
  seoTitle: string;
  seoDescription: string;
  overviewParagraphs: string[];
  specChips: string[];
  keyCapabilities: string[];
  workflowSteps: WorkflowStage[];
  machines: ServiceMachine[];
  components: ComponentTile[];
  materials: string[];
  inspectionHighlights: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

const IMG = {
  heroVmc: {
    sm: '/images/hero-vmc-sm.webp',
    lg: '/images/hero-vmc-lg.webp',
    alt: 'Precision CNC vertical machining center milling solid steel',
    width: 1440,
    height: 810,
  },
  vmcCnc: {
    sm: '/images/vmc-cnc-sm.webp',
    lg: '/images/vmc-cnc-lg.webp',
    alt: 'Modern VMC machining center and CNC turning bay at Rahul Industries',
    width: 960,
    height: 640,
  },
  cncTurning: {
    sm: '/images/cnc-turning-sm.webp',
    lg: '/images/cnc-turning-lg.webp',
    alt: 'Enclosed horizontal CNC turning lathe machining a stepped stainless steel shaft',
    width: 960,
    height: 640,
  },
  wireCut: {
    sm: '/images/wire-cut-edm-sm.webp',
    lg: '/images/wire-cut-edm-lg.webp',
    alt: 'Brass wire-cut EDM machine cutting an intricate hardened steel die profile',
    width: 960,
    height: 640,
  },
  edmSparking: {
    sm: '/images/edm-sparking-sm.webp',
    lg: '/images/edm-sparking-lg.webp',
    alt: 'Die-sinking EDM sparking machine with copper electrode inside steel mould cavity',
    width: 960,
    height: 640,
  },
  mouldsTooling: {
    sm: '/images/moulds-tooling-sm.webp',
    lg: '/images/moulds-tooling-lg.webp',
    alt: 'Precision CNC-machined steel plastic injection mould base with cavity inserts and guide pillars',
    width: 960,
    height: 640,
  },
  injectionMoulding: {
    sm: '/images/injection-moulding-sm.webp',
    lg: '/images/injection-moulding-lg.webp',
    alt: 'Horizontal plastic injection moulding machine with engineered moulded housings',
    width: 960,
    height: 640,
  },
  surfaceGrinding: {
    sm: '/images/surface-grinding-sm.webp',
    lg: '/images/surface-grinding-lg.webp',
    alt: 'Precision horizontal surface grinding machine finishing a flat hardened steel die plate',
    width: 960,
    height: 640,
  },
  droMilling: {
    sm: '/images/dro-milling-sm.webp',
    lg: '/images/dro-milling-lg.webp',
    alt: 'Vertical turret DRO milling machine machining a slotted steel fixture base plate',
    width: 960,
    height: 640,
  },
  workholding: {
    sm: '/images/workholding-fixture-sm.webp',
    lg: '/images/workholding-fixture-lg.webp',
    alt: 'Precision workholding fixture and clamping jig with dial test indicator on VMC table',
    width: 960,
    height: 640,
  },
  qualityVmm: {
    sm: '/images/quality-vmm-sm.webp',
    lg: '/images/quality-vmm-lg.webp',
    alt: 'Optical Vision Measuring Machine (VMM-CMM) inspecting a stainless steel flange with digital micrometer',
    width: 960,
    height: 640,
  },
  partsPackshot: {
    sm: '/images/parts-packshot-sm.webp',
    lg: '/images/parts-packshot-lg.webp',
    alt: 'Assorted precision machined metal brackets, shafts, flange, die insert, and plastic moulded housings',
    width: 960,
    height: 640,
  },
  partBrackets: {
    sm: '/images/part-brackets.webp',
    lg: '/images/part-brackets.webp',
    alt: 'CNC-milled aluminum mounting brackets with counterbores and slots',
    width: 600,
    height: 400,
    fit: 'contain' as const,
  },
  partShafts: {
    sm: '/images/part-shafts.webp',
    lg: '/images/part-shafts.webp',
    alt: 'CNC-turned stepped stainless steel shafts, bushes, and sleeves',
    width: 600,
    height: 400,
    fit: 'contain' as const,
  },
  partFlange: {
    sm: '/images/part-flange.webp',
    lg: '/images/part-flange.webp',
    alt: 'Precision machined steel bolt-circle flange component',
    width: 600,
    height: 400,
    fit: 'contain' as const,
  },
  partDieInsert: {
    sm: '/images/part-die-insert.webp',
    lg: '/images/part-die-insert.webp',
    alt: 'Wire-cut hardened steel press tool die insert and aperture plate',
    width: 600,
    height: 400,
    fit: 'contain' as const,
  },
  partHousings: {
    sm: '/images/part-housings.webp',
    lg: '/images/part-housings.webp',
    alt: 'Injection-moulded matte dark grey engineered plastic industrial housings',
    width: 600,
    height: 400,
    fit: 'contain' as const,
  },
} as const;

export const SERVICES: ServiceDefinition[] = [
  {
    slug: 'vmc-cnc-machining',
    index: '01',
    title: 'VMC & CNC Machining',
    shortTitle: 'VMC & CNC',
    category: 'PRECISION MACHINING',
    tagline: 'Drawing-led vertical machining and CNC turning for engineered components.',
    cardDescription:
      'Custom metal and plastic component machining on 4 VMC and 2 CNC turning machines, supported by DRO milling and grinding.',
    capacityHighlight: '4 VMC · 2 CNC Turning',
    typicalParts: 'Precision brackets, flanges, turned shafts, housing blocks, fixture plates',
    primaryProcess: 'Vertical machining & CNC turning',
    iconName: 'cpu',
    heroImage: IMG.vmcCnc,
    seoTitle: 'VMC & CNC Machining in Vadodara | Rahul Industries',
    seoDescription:
      'Precision VMC machining and CNC turning job work in Makarpura GIDC, Vadodara. 4 VMC and 2 CNC turning machines for drawing-led metal and plastic components.',
    overviewParagraphs: [
      'Rahul Industries undertakes VMC and CNC turning job work for custom engineering components. The current company-profile presentation lists four VMC machines and two CNC turning machines, supported by DRO milling, surface grinding, shaping, and drilling equipment.',
      'Every component’s geometry, material grade, batch quantity, and inspection requirements are reviewed directly against your drawing before confirming machining strategy and delivery schedule.',
    ],
    specChips: ['4 VMC Machines', '2 CNC Turning Machines', 'BFW · Cosmos · LMW', 'VMM-CMM Inspection Support'],
    keyCapabilities: [
      'Component and engineering drawing review',
      'VMC vertical milling and CNC turning job work',
      'Dimensional checks against customer requirements',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Drawing & specification review',
        description:
          'We review your engineering drawing, datum references, material grade, quantity, and inspection notes to verify feasibility.',
        bullets: [
          'Check critical features, pockets, and bore callouts',
          'Confirm raw material supply scope and delivery schedule',
        ],
        image: IMG.partsPackshot,
      },
      {
        step: '02',
        title: 'Process & CAM planning',
        description:
          'Toolpaths, machine routing, and clamping sequences are planned across VMC, CNC turning, and supporting toolroom machines.',
        bullets: [
          'Select appropriate cutting sequence for geometry and finish',
          'Balance machining stages across available VMC and lathe capacity',
        ],
        image: IMG.heroVmc,
      },
      {
        step: '03',
        title: 'Workholding & fixture setup',
        description:
          'Rigid setups and custom locating fixtures are prepared to hold repeatable alignment during milling and turning operations.',
        bullets: [
          'Dialled setups referenced directly to part datums',
          'Dedicated in-house jigs and fixtures when batch repeatability matters',
        ],
        image: IMG.workholding,
      },
      {
        step: '04',
        title: 'Precision VMC & CNC machining',
        description:
          'Parts are machined on vertical machining centers and CNC turning lathes with periodic tool-wear and offset monitoring.',
        bullets: [
          'Supports metal and engineered plastic job work',
          'Coordinated with DRO milling, drilling, and surface grinding as required',
        ],
        image: IMG.vmcCnc,
      },
      {
        step: '05',
        title: 'Dimensional inspection',
        description:
          'Machined parts are verified against drawing requirements using digital instruments, gauges, and VMM-CMM where specified.',
        bullets: [
          'Digital height gauge, micrometer, and vernier caliper checks',
          'Pin, thread, feeler, slip, and radius gauge verification',
        ],
        image: IMG.qualityVmm,
      },
      {
        step: '06',
        title: 'Deburring, packing & dispatch',
        description:
          'Finished components are cleaned, checked for handling protection, and coordinated for dispatch across Vadodara, Gujarat, and India.',
        bullets: [
          'Final count and packing aligned to component sensitivity',
          'Follow-on batch scheduling discussed directly with our team',
        ],
        image: IMG.cncTurning,
      },
    ],
    machines: [
      {
        name: 'VMC Machines',
        quantity: '4 Units',
        primaryWork: 'Vertical machining & precision job work',
        note: 'BFW and Cosmos listed in 2025 schedule (3 in schedule; 4 in current presentation).',
        image: IMG.vmcCnc,
      },
      {
        name: 'CNC Turning',
        quantity: '2 Units',
        primaryWork: 'Turning work for engineering components',
        note: 'LMW listed in 2025 schedule (1 in schedule; 2 in current presentation).',
        image: IMG.cncTurning,
      },
      {
        name: 'DRO Milling & Support',
        quantity: '1 Unit',
        primaryWork: 'Milling, drilling & secondary preparation',
        note: 'Electronica DRO milling plus 2 shaping & 1 drill machine in profile.',
        image: IMG.droMilling,
      },
    ],
    components: [
      {
        name: 'Machined Mounting Brackets & Blocks',
        category: 'VMC Job Work',
        summary: 'Custom milled steel, alloy, and engineered plastic blocks built to customer drawings.',
        points: ['Multi-face milling & hole patterns', 'Counterbores and precision slots'],
        image: IMG.partBrackets,
      },
      {
        name: 'Turned Shafts, Bushes & Sleeves',
        category: 'CNC Turning',
        summary: 'Concentric cylindrical engineering parts produced on CNC turning machines.',
        points: ['Stepped diameters and grooves', 'Thread and shoulder verification'],
        image: IMG.partShafts,
      },
      {
        name: 'Precision Flanges & Plates',
        category: 'Machined Assemblies',
        summary: 'Flat-referenced plates and mating flanges aligned with VMC and grinding support.',
        points: ['Bolt-circle alignment checks', 'Surface-ground mating faces where needed'],
        image: IMG.partFlange,
      },
      {
        name: 'Electrical & Industrial Housings',
        category: 'Custom Parts',
        summary: 'Enclosure bodies, terminal blocks, and structural components for OEM equipment.',
        points: ['Pocket and rib machining', 'Dimensional inspection per enquiry'],
        image: IMG.partHousings,
      },
      {
        name: 'Heavy Rail & Fixture Components',
        category: 'Industrial Sector',
        summary: 'Custom engineered parts and clamping elements for rail and heavy machinery applications.',
        points: ['Robust steel component machining', 'Built to supplied CAD/drawing'],
        image: IMG.workholding,
      },
      {
        name: 'Research & Instrument Parts',
        category: 'Advanced Engineering',
        summary: 'Drawing-led custom components, including parts supplied for space research centres.',
        points: ['Careful datum inspection', 'Verified with VMM-CMM where requested'],
        image: IMG.qualityVmm,
      },
    ],
    materials: [
      'Metal & alloy engineering grades (confirmed by enquiry)',
      'Engineered plastic components (resin grade reviewed per drawing)',
      'Tool steels for die, mould, and fixture machining',
    ],
    inspectionHighlights: [
      'Vision Measuring Machine (VMM-CMM) for non-contact checks',
      'Digital height gauge, digital micrometer, and vernier caliper',
      'Pin, thread, feeler, slip, and radius gauges',
    ],
    faqs: [
      {
        question: 'How many VMC and CNC turning machines does Rahul Industries operate?',
        answer:
          'The current company-profile presentation lists 4 VMC machines and 2 CNC turning machines (the 2025 schedule noted 3 VMCs—BFW and Cosmos—and 1 LMW CNC turning machine). Current machine availability is confirmed when quoting.',
      },
      {
        question: 'Do you accept single-piece or prototype job work alongside batch orders?',
        answer:
          'Yes, enquiries are reviewed individually against your drawing, material, and expected quantity. Share your target batch size so we can confirm scheduling.',
      },
      {
        question: 'What details should I send for a VMC or CNC turning quotation?',
        answer:
          'Please send the engineering drawing or CAD file, required metal or plastic grade, quantity, target delivery date, and any critical tolerance or inspection requirements.',
      },
      {
        question: 'Can machined components be inspected on a VMM-CMM?',
        answer:
          'Yes, our company profile lists a Vision Measuring Machine (VMM-CMM) alongside digital micrometers, calipers, height gauge, and mechanical gauges. Job-specific inspection requirements are confirmed at enquiry.',
      },
    ],
    relatedSlugs: ['wire-cut-edm-sparking', 'moulds-dies-jigs-fixtures', 'toolroom-grinding-machining', 'quality-dimensional-inspection'],
  },
  {
    slug: 'wire-cut-edm-sparking',
    index: '02',
    title: 'Wire Cut & EDM Sparking',
    shortTitle: 'Wire Cut & EDM',
    category: 'EDM & PRECISION PROFILES',
    tagline: 'Intricate internal profiles, hardened tooling cuts, and spark erosion.',
    cardDescription:
      '5 wire-cut EDM and 3 EDM sparking machines delivering sharp profiles, die cavities, and precision tooling support.',
    capacityHighlight: '5 Wire-Cut · 3 EDM Sparking',
    typicalParts: 'Die inserts, punch profiles, internal splines, mould cavities, sharp corners',
    primaryProcess: 'Wire-cut EDM & die-sinking sparking',
    iconName: 'zap',
    heroImage: IMG.wireCut,
    seoTitle: 'Wire Cut & EDM Sparking in Vadodara | Rahul Industries',
    seoDescription:
      'Dedicated wire-cut EDM (5 machines) and EDM sparking (3 machines) job work in Makarpura GIDC, Vadodara for dies, moulds, punches, and intricate steel profiles.',
    overviewParagraphs: [
      'Rahul Industries operates five wire-cut machines and three EDM sparking machines at its Makarpura GIDC works. Combined with in-house VMC machining, milling, and grinding, these processes support precision components, moulds, dies, and fixtures.',
      'The team evaluates every profile’s geometry, internal corner radius, material hardness, and dimensional requirements before confirming the wire-cut or spark-erosion process route.',
    ],
    specChips: ['5 Wire-Cut Machines', '3 EDM Sparking Machines', 'Electronica · Hi Tech', 'Joemars · Cosmos'],
    keyCapabilities: [
      'Wire-cut profile job work',
      'EDM sparking for precision tooling',
      'Integrated toolroom and inspection support',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Profile & hardness evaluation',
        description:
          'Component drawings are checked for narrow slots, internal corners, wall thickness, start-hole access, and hardened steel specifications.',
        bullets: [
          'Review sharp corner and taper requirements',
          'Plan electrode geometry for blind cavities and ribs',
        ],
        image: IMG.partDieInsert,
      },
      {
        step: '02',
        title: 'Datum preparation & grinding',
        description:
          'Workpieces are squared and prepared with surface grinding or milling so clamping faces align cleanly to wire-cut datums.',
        bullets: [
          'Parallel reference faces prepared prior to sparking',
          'Electrode machining coordinated on VMC / toolroom machines',
        ],
        image: IMG.surfaceGrinding,
      },
      {
        step: '03',
        title: 'Wire-cut EDM profiling',
        description:
          'Taut brass-wire erosion produces intricate through-profiles, die apertures, punches, and slots with minimal mechanical cutting force.',
        bullets: [
          '5 wire-cut machines supporting simultaneous job schedules',
          'Controlled flushing and profile stability on hardened steels',
        ],
        image: IMG.wireCut,
      },
      {
        step: '04',
        title: 'EDM sparking for blind cavities',
        description:
          'Three EDM sparking machines handle blind ribs, mould pockets, fine corners, and deep recesses unreachable by rotary milling.',
        bullets: [
          'Electronica, Joemars, and Cosmos listed in 2025 schedule',
          'Matched directly with in-house mould and die manufacturing',
        ],
        image: IMG.edmSparking,
      },
      {
        step: '05',
        title: 'Optical & gauge inspection',
        description:
          'Critical profile geometry, hole pitch, and clearance fits are verified with non-contact VMM-CMM and precision gauges.',
        bullets: [
          'Optical profile checks on intricate die contours',
          'Pin, slip, feeler, and radius gauge verification',
        ],
        image: IMG.qualityVmm,
      },
    ],
    machines: [
      {
        name: 'Wire-Cut EDM Machines',
        quantity: '5 Units',
        primaryWork: 'Wire-cut job work and precision toolmaking',
        note: 'Electronica and Hi Tech listed in 2025 equipment schedule.',
        image: IMG.wireCut,
      },
      {
        name: 'EDM Sparking Machines',
        quantity: '3 Units',
        primaryWork: 'Spark erosion and precision cavity tooling',
        note: 'Electronica; Joemars / Cosmos listed in 2025 schedule.',
        image: IMG.edmSparking,
      },
      {
        name: 'Surface Grinding Support',
        quantity: '2 Units',
        primaryWork: 'Datum squaring and punch/die finishing',
        note: 'In-house finishing support directly alongside EDM section.',
        image: IMG.surfaceGrinding,
      },
    ],
    components: [
      {
        name: 'Press Tool Die Inserts',
        category: 'Wire-Cut EDM',
        summary: 'Hardened steel die plates and aperture inserts with crisp edges.',
        points: ['Consistent punch-to-die clearance', 'Multi-station toolroom accuracy'],
        image: IMG.partDieInsert,
      },
      {
        name: 'Precision Punches & Strippers',
        category: 'Wire-Cut EDM',
        summary: 'Matched profile punches and stripper plates cut directly to drawing.',
        points: ['Clean straight flanks', 'Hardened alloy compatibility'],
        image: IMG.wireCut,
      },
      {
        name: 'Mould Cavity & Core Inserts',
        category: 'EDM Sparking',
        summary: 'Deep narrow ribs, blind slots, and sharp-cornered cavities for injection moulds.',
        points: ['Spark-eroded features VMC cannot reach', 'Integrated with toolroom fitting'],
        image: IMG.edmSparking,
      },
      {
        name: 'Internal Splines & Gear Profiles',
        category: 'Wire-Cut EDM',
        summary: 'Intricate internal tooth profiles, keyways, and custom mechanical contours.',
        points: ['Zero radial cutting deflection', 'Optical inspection available'],
        image: IMG.partFlange,
      },
      {
        name: 'Fine Slotted Engineering Parts',
        category: 'Precision Job Work',
        summary: 'Custom conductive metal components requiring tight slots or thin ribs.',
        points: ['Minimal thermal distortion', 'Confirmed material review per job'],
        image: IMG.partBrackets,
      },
      {
        name: 'Fixture Locating Elements',
        category: 'Tooling Support',
        summary: 'Accurate mating locators, nests, and reference blocks for industrial fixtures.',
        points: ['Ground datum reference faces', 'Repeatable assembly alignment'],
        image: IMG.workholding,
      },
    ],
    materials: [
      'Electrically conductive metals and hardened tool steels (grade confirmed per enquiry)',
      'Custom die/mould blocks prepared in-house prior to wire-cut or sparking',
    ],
    inspectionHighlights: [
      'VMM-CMM optical profile checking for fine contours',
      'Pin gauges, slip gauges, and feeler gauges for slot/clearance verification',
      'Digital micrometer and height gauge for thickness and pitch',
    ],
    faqs: [
      {
        question: 'How many wire-cut and EDM sparking machines do you have?',
        answer:
          'Rahul Industries lists 5 wire-cut EDM machines (Electronica and Hi Tech in the 2025 schedule) and 3 EDM sparking machines (Electronica, Joemars / Cosmos in the 2025 schedule).',
      },
      {
        question: 'What types of jobs are best suited to wire-cut EDM?',
        answer:
          'Wire-cut EDM is well suited to intricate through-profiles, hardened die plates, punches, stripper plates, keyways, internal contours, and fine slots where conventional milling cutters cannot reach or would leave oversized corner radii.',
      },
      {
        question: 'When should I choose EDM sparking instead of wire-cut?',
        answer:
          'EDM sparking (die-sinking) is used for blind cavities, deep narrow mould ribs, sharp internal pocket corners, and closed geometries that do not pass completely through the workpiece.',
      },
      {
        question: 'Can you handle machining, grinding, and EDM together for a single tool?',
        answer:
          'Yes. Because VMC machining, surface grinding, DRO milling, wire-cut, and EDM sparking are all located at our Makarpura GIDC facility, multi-process tooling parts are handled under one roof.',
      },
    ],
    relatedSlugs: ['moulds-dies-jigs-fixtures', 'vmc-cnc-machining', 'toolroom-grinding-machining', 'quality-dimensional-inspection'],
  },
  {
    slug: 'moulds-dies-jigs-fixtures',
    index: '03',
    title: 'Moulds, Dies, Jigs & Fixtures',
    shortTitle: 'Moulds & Tooling',
    category: 'CUSTOM TOOLROOM',
    tagline: 'Custom plastic injection moulds, rubber moulds, press tools, jigs, and fixtures.',
    cardDescription:
      'End-to-end toolroom manufacture combining VMC, wire-cut, EDM sparking, grinding, and inspection instruments.',
    capacityHighlight: 'Custom Toolroom',
    typicalParts: 'Injection moulds, rubber moulds, cutting/bending tools, checking & welding fixtures',
    primaryProcess: 'Custom tool & die manufacturing',
    iconName: 'wrench',
    heroImage: IMG.mouldsTooling,
    seoTitle: 'Moulds, Dies, Jigs & Fixtures in Vadodara | Rahul Industries',
    seoDescription:
      'Custom plastic injection moulds, rubber moulds, cutting and bending tools, jigs, and fixtures manufactured in Makarpura GIDC, Vadodara with in-house VMC and EDM.',
    overviewParagraphs: [
      'Rahul Industries manufactures custom plastic injection moulds, rubber moulds, cutting and bending tools, jigs, and fixtures tailored to each customer’s engineering requirement.',
      'The toolroom brings VMC machining, wire-cut EDM, EDM sparking, DRO milling, surface grinding, shaping, and dimensional measuring instruments together so tooling moves smoothly from concept to verified component trial.',
    ],
    specChips: ['Plastic Injection Moulds', 'Rubber Moulds (Tooling)', 'Cutting & Bending Tools', 'Jigs & Fixtures'],
    keyCapabilities: [
      'Plastic injection moulds and rubber moulds',
      'Cutting and bending tools',
      'Custom jigs, fixtures, and precision components',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Part drawing & tooling concept',
        description:
          'We evaluate part geometry, parting lines, wall sections, ejection strategy, material shrinkage, and production volume requirements.',
        bullets: [
          'Review injection moulding machine tonnage compatibility',
          'Confirm rubber mould or press-tool construction requirements',
        ],
        image: IMG.partsPackshot,
      },
      {
        step: '02',
        title: 'Core, cavity & insert machining',
        description:
          'Mould bases, plates, cores, cavities, and fixture frames are machined on VMC, CNC turning, and DRO milling equipment.',
        bullets: [
          'Datum alignment held across mating plates and pillars',
          'Surface grinding prepares precise shut-off and bedding faces',
        ],
        image: IMG.mouldsTooling,
      },
      {
        step: '03',
        title: 'Wire-cut & EDM finishing',
        description:
          'Intricate insert pockets, ejector holes, sharp corners, and fine rib profiles are cut using 5 wire-cut and 3 EDM sparking machines.',
        bullets: [
          'Tight clearances between punches, dies, and core inserts',
          'Sharp feature reproduction for industrial and electrical parts',
        ],
        image: IMG.edmSparking,
      },
      {
        step: '04',
        title: 'Toolroom fitting & assembly',
        description:
          'Components are hand-fitted, aligned on guide pillars, and verified for smooth actuation, ejection, and clamping engagement.',
        bullets: [
          'Checking datum repeatability on jigs and fixtures',
          'Matched mating tolerances confirmed before trial',
        ],
        image: IMG.workholding,
      },
      {
        step: '05',
        title: 'Inspection & handover support',
        description:
          'Tooling dimensions are checked with VMM-CMM and gauges, with in-house plastic moulding presses available for injection mould trials.',
        bullets: [
          'Verification aligned to customer drawing and sample check',
          'Ongoing maintenance or modification discussed per project',
        ],
        image: IMG.qualityVmm,
      },
    ],
    machines: [
      {
        name: 'VMC & CNC Toolroom Base',
        quantity: '4 VMC · 2 CNC',
        primaryWork: 'Core, cavity, plate, and round insert machining',
        note: 'Core machining backbone supporting custom mould bases and fixtures.',
        image: IMG.vmcCnc,
      },
      {
        name: 'Wire-Cut & EDM Section',
        quantity: '5 WC · 3 EDM',
        primaryWork: 'Die apertures, punch clearances & fine cavity features',
        note: 'Complete in-house spark erosion and wire profiling capacity.',
        image: IMG.wireCut,
      },
      {
        name: 'Grinding, Milling & Shaping',
        quantity: '2 Gr · 1 Mill · 2 Sh',
        primaryWork: 'Flatness finishing, plate preparation & fitting',
        note: 'Dedicated conventional machines supporting toolroom assembly.',
        image: IMG.droMilling,
      },
    ],
    components: [
      {
        name: 'Plastic Injection Moulds',
        category: 'Mould Making',
        summary: 'Custom single- and multi-cavity moulds engineered for industrial plastic parts.',
        points: ['In-house VMC, EDM, and mould fitting', 'Trial support on 100T–200T presses'],
        image: IMG.mouldsTooling,
      },
      {
        name: 'Custom Rubber Moulds (Tooling)',
        category: 'Tooling Only',
        summary: 'Compression and custom rubber moulds machined accurately to customer specifications.',
        points: ['Tooling manufacture only', 'Cavity finish & parting accuracy'],
        image: IMG.edmSparking,
      },
      {
        name: 'Cutting & Bending Tools',
        category: 'Press Tooling',
        summary: 'Blanking, piercing, forming, and bending dies for sheet-metal production.',
        points: ['Wire-cut die/punch clearances', 'Surface-ground tool steel plates'],
        image: IMG.partDieInsert,
      },
      {
        name: 'Machining & Assembly Fixtures',
        category: 'Workholding',
        summary: 'Custom locating and clamping fixtures designed to speed repeatable shop work.',
        points: ['Rigid steel datum structures', 'Engineered for operator repeatability'],
        image: IMG.workholding,
      },
      {
        name: 'Production & Checking Jigs',
        category: 'Jigs & Gauging',
        summary: 'Drilling jigs and checking aids tailored to industrial and rail component geometry.',
        points: ['Verified bushed locations', 'Custom fit to supplied part drawing'],
        image: IMG.partBrackets,
      },
      {
        name: 'Replacement Mould Inserts',
        category: 'Toolroom Support',
        summary: 'Precision cores, cavities, punches, and wear inserts machined to existing tooling.',
        points: ['Profile matching via wire-cut EDM', 'Checked against sample or drawing'],
        image: IMG.surfaceGrinding,
      },
    ],
    materials: [
      'Tool steels and engineering metals selected per tooling application (confirmed at enquiry)',
      'Supports plastic injection moulding resins and custom rubber mould specifications',
    ],
    inspectionHighlights: [
      'VMM-CMM optical checks on intricate cavities, profiles, and insert geometry',
      'Digital height gauge, micrometer, and vernier caliper measurements',
      'Radius, feeler, pin, thread, and slip gauges during fitting',
    ],
    faqs: [
      {
        question: 'Does Rahul Industries manufacture both rubber moulds and rubber parts?',
        answer:
          'Per our company profile, Rahul Industries manufactures custom rubber moulds (tooling) alongside plastic injection moulds, cutting and bending tools, jigs, and fixtures. Plastic injection moulding production is available in-house; we do not list rubber-part moulding production.',
      },
      {
        question: 'Can you test plastic injection moulds at your facility?',
        answer:
          'Our facility lists 3 injection moulding machines (100T, 160T, and 200T in the 2025 schedule). Confirm mould size and current press availability with our team during enquiry.',
      },
      {
        question: 'What types of jigs and fixtures do you build?',
        answer:
          'We manufacture custom machining fixtures, clamping setups, drilling jigs, and part-specific checking fixtures for engineering, automotive, rail, and electrical applications.',
      },
      {
        question: 'What information do you need to quote custom tooling?',
        answer:
          'Share your part drawing or CAD model, target material/resin, expected annual or batch volume, tool life expectations, and desired delivery schedule.',
      },
    ],
    relatedSlugs: ['plastic-injection-moulding', 'wire-cut-edm-sparking', 'vmc-cnc-machining', 'toolroom-grinding-machining'],
  },
  {
    slug: 'plastic-injection-moulding',
    index: '04',
    title: 'Plastic Injection Moulding',
    shortTitle: 'Injection Moulding',
    category: 'PLASTIC MOULDING',
    tagline: 'Injection moulding job work backed by an integrated in-house toolroom.',
    cardDescription:
      '3 injection moulding machines (100T, 160T, and 200T listed in the 2025 schedule) for engineered plastic parts.',
    capacityHighlight: '3 Machines · 100T, 160T & 200T',
    typicalParts: 'Industrial enclosures, technical plastic housings, caps, brackets & moulded parts',
    primaryProcess: 'Thermoplastic injection moulding',
    iconName: 'layers',
    heroImage: IMG.injectionMoulding,
    seoTitle: 'Plastic Injection Moulding in Vadodara | Rahul Industries',
    seoDescription:
      'Plastic injection moulding job work in Makarpura GIDC, Vadodara with 3 machines (100T, 160T, 200T per 2025 schedule) and full in-house mould making and maintenance.',
    overviewParagraphs: [
      'Rahul Industries’ company-profile presentation lists three plastic injection moulding machines, identified in the 2025 equipment schedule as 100T, 160T, and 200T clamping capacities.',
      'Because the moulding bay is backed directly by our in-house toolroom (VMC, wire-cut, EDM sparking, and grinding), customers can discuss both new mould development and ongoing moulding production with one engineering team. Always confirm current press availability and suitable resin grades per enquiry.',
    ],
    specChips: ['3 Moulding Machines', '100T · 160T · 200T*', 'In-House Mould Support', 'Batch Production Review'],
    keyCapabilities: [
      'Plastic injection moulding job work',
      'Component and production quantity review',
      'Material, resin, and machine tonnage suitability discussion',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Resin & tonnage selection',
        description:
          'We review part size, projected area, resin grade, and production volume to confirm suitability for 100T, 160T, or 200T capacity.',
        bullets: [
          'Material and grade confirmed per customer specification',
          'Current press availability checked before confirming schedule',
        ],
        image: IMG.partHousings,
      },
      {
        step: '02',
        title: 'Mould setup & in-house checks',
        description:
          'Customer-supplied or Rahul Industries-built moulds are inspected, mounted on the press platens, and aligned prior to startup.',
        bullets: [
          'Toolroom team available onsite for minor adjustments',
          'Supports smooth mould trials for newly built tooling',
        ],
        image: IMG.mouldsTooling,
      },
      {
        step: '03',
        title: 'Injection moulding production',
        description:
          'Controlled cycle runs produce consistent plastic parts across agreed batch quantities, monitoring surface quality and dimensional stability.',
        bullets: [
          'Three horizontal moulding presses supporting varied part sizes',
          'Practical production communication for repeat orders',
        ],
        image: IMG.injectionMoulding,
      },
      {
        step: '04',
        title: 'Trimming & visual finishing',
        description:
          'Sprues, runners, and any minor flash are trimmed cleanly, followed by visual inspection for uniform finish and fit.',
        bullets: [
          'Clean gate degating aligned to cosmetic or functional faces',
          'Sorting of approved production lots prior to packing',
        ],
        image: IMG.partsPackshot,
      },
      {
        step: '05',
        title: 'Dimensional inspection',
        description:
          'Key mounting dimensions, wall thickness, and mating features are verified using digital calipers, micrometers, gauges, or VMM-CMM.',
        bullets: [
          'Inspection plan agreed directly against customer drawing',
          'Verification documentation discussed per enquiry',
        ],
        image: IMG.qualityVmm,
      },
      {
        step: '06',
        title: 'Packaging & dispatch',
        description:
          'Moulded components are packed cleanly to prevent warping or surface scuffs and dispatched according to your delivery plan.',
        bullets: [
          'Batch labeling and protective packaging per part requirement',
          'Ongoing scheduling coordinated with Rohan J. Patel & team',
        ],
        image: IMG.injectionMoulding,
      },
    ],
    machines: [
      {
        name: '100T Injection Moulding',
        quantity: '1 Press*',
        primaryWork: 'Compact engineered plastic components & covers',
        note: 'Listed in 2025 equipment schedule. Confirm current availability at enquiry.',
        image: IMG.partHousings,
      },
      {
        name: '160T Injection Moulding',
        quantity: '1 Press*',
        primaryWork: 'Medium industrial housings, brackets & fittings',
        note: 'Listed in 2025 equipment schedule. Confirm current availability at enquiry.',
        image: IMG.injectionMoulding,
      },
      {
        name: '200T Injection Moulding',
        quantity: '1 Press*',
        primaryWork: 'Larger moulded enclosures & multi-cavity runs',
        note: 'Listed in 2025 equipment schedule. Confirm current availability at enquiry.',
        image: IMG.mouldsTooling,
      },
    ],
    components: [
      {
        name: 'Electrical Enclosures & Covers',
        category: 'Electrical & Industrial',
        summary: 'Moulded housings, covers, and insulating bodies for switchgear and control gear.',
        points: ['Consistent wall and boss geometry', 'Assembly fit checked per drawing'],
        image: IMG.partHousings,
      },
      {
        name: 'Engineered Plastic Brackets',
        category: 'Automotive & Industrial',
        summary: 'Functional moulded supports, clips, and mounting components.',
        points: ['Tonnage matched to projected area', 'Resin grade confirmed per enquiry'],
        image: IMG.partBrackets,
      },
      {
        name: 'Precision Bushes & Spacers',
        category: 'Mechanical Parts',
        summary: 'Cylindrical plastic sleeves, washers, and locating spacers for assemblies.',
        points: ['Concentric ID/OD inspection', 'Repeatable batch moulding'],
        image: IMG.partShafts,
      },
      {
        name: 'Protective Caps & Plugs',
        category: 'Industrial Utility',
        summary: 'Custom-sized moulded closures and protective caps for engineering hardware.',
        points: ['Clean gate trimming', 'Packaged neatly for line use'],
        image: IMG.partFlange,
      },
      {
        name: 'Custom Gear & Drive Elements',
        category: 'Engineered Plastics',
        summary: 'Moulded plastic wheels, levers, and transmission components.',
        points: ['Supported by in-house EDM mould cavities', 'Optical checks available'],
        image: IMG.partsPackshot,
      },
      {
        name: 'New Mould Trial Lots',
        category: 'Integrated Service',
        summary: 'Pilot shots and fitment verification for moulds built inside our toolroom.',
        points: ['Single team for mould + moulding', 'Direct iteration feedback'],
        image: IMG.mouldsTooling,
      },
    ],
    materials: [
      'Plastic resin grades confirmed per customer drawing and enquiry',
      'Material sourcing and press tonnage suitability discussed prior to quotation',
    ],
    inspectionHighlights: [
      'Digital vernier caliper, micrometer, and height gauge spot checks',
      'VMM-CMM optical measurement for complex moulded profiles when specified',
      'Visual verification for sink, flash, and clean gate trimming',
    ],
    faqs: [
      {
        question: 'What sizes of injection moulding machines are listed in your profile?',
        answer:
          'Our 2025 equipment schedule identifies 3 injection moulding machines rated at 100T, 160T, and 200T. Please confirm current availability and exact mould platen fitment when enquiring.',
      },
      {
        question: 'Can you run moulds supplied by the customer?',
        answer:
          'Yes, moulding job work enquiries are reviewed for both Rahul Industries-built moulds and customer-supplied moulds, subject to platen dimensions and press availability.',
      },
      {
        question: 'Can you design and build the mould as well as run production?',
        answer:
          'Yes. Our integrated toolroom manufactures plastic injection moulds using VMC, wire-cut EDM, EDM sparking, and grinding right alongside our moulding bay.',
      },
      {
        question: 'What details are needed for a plastic moulding quotation?',
        answer:
          'Share your part drawing (or sample details), required resin grade, expected monthly or batch quantity, whether tooling already exists, and target delivery timeline.',
      },
    ],
    relatedSlugs: ['moulds-dies-jigs-fixtures', 'quality-dimensional-inspection', 'vmc-cnc-machining', 'wire-cut-edm-sparking'],
  },
  {
    slug: 'toolroom-grinding-machining',
    index: '05',
    title: 'Toolroom, Grinding & Secondary Machining',
    shortTitle: 'Toolroom & Grinding',
    category: 'TOOLROOM SUPPORT',
    tagline: 'Surface grinding, DRO milling, shaping, and drilling supporting precision work.',
    cardDescription:
      'Dedicated conventional equipment—2 surface grinders, 1 DRO milling, 2 shaping, and 1 drill machine—for finishing and preparation.',
    capacityHighlight: '2 Grinders · 1 Mill · 2 Shaping · 1 Drill',
    typicalParts: 'Ground tool plates, die shoes, squared blocks, secondary drilling & repair work',
    primaryProcess: 'Surface grinding & conventional toolroom machining',
    iconName: 'cog',
    heroImage: IMG.surfaceGrinding,
    seoTitle: 'Toolroom, Surface Grinding & Milling in Vadodara | Rahul Industries',
    seoDescription:
      'Surface grinding (2 machines), DRO milling (Electronica), shaping (2), and drilling support in Makarpura GIDC, Vadodara for toolrooms and engineering firms.',
    overviewParagraphs: [
      'Behind every accurate CNC or EDM job sits dependable conventional toolroom preparation. Rahul Industries maintains two surface grinding machines, one Electronica DRO milling machine, two shaping machines, and one drill machine as listed in the company profile.',
      'These machines handle raw block squaring, parallel face grinding, die-plate finishing, keyways, secondary hole operations, and practical toolroom refurbishment alongside our primary VMC, CNC, and EDM bays.',
    ],
    specChips: ['2 Surface Grinding', '1 Electronica DRO Milling', '2 Shaping Machines', '1 Drill Machine'],
    keyCapabilities: [
      'Surface grinding for parallel faces and die plates',
      'DRO milling for squaring, slotting, and fixture prep',
      'Shaping and drilling support for toolroom workflows',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Block & job inspection',
        description:
          'Incoming blanks, worn plates, or semi-finished parts are checked for flatness, machining allowance, and reference datums.',
        bullets: [
          'Review surface finish and parallelism requirements',
          'Plan optimal sequence between shaping, milling, and grinding',
        ],
        image: IMG.workholding,
      },
      {
        step: '02',
        title: 'Shaping & DRO milling preparation',
        description:
          'Raw stock and fixture plates are squared, faced, and slotted on shaping machines and our Electronica DRO milling machine.',
        bullets: [
          'Accurate step, slot, and bolt-pattern preparation',
          'Reduces setup load on primary VMC and wire-cut machines',
        ],
        image: IMG.droMilling,
      },
      {
        step: '03',
        title: 'Surface grinding & finishing',
        description:
          'Two surface grinding machines establish clean, flat, parallel reference faces across mould plates, die inserts, and tool steel blocks.',
        bullets: [
          'Essential datum prep before wire-cut EDM runs',
          'Smooth bedding and shut-off contact faces',
        ],
        image: IMG.surfaceGrinding,
      },
      {
        step: '04',
        title: 'Secondary drilling & final verification',
        description:
          'Supporting drilling operations and final dimensional checks confirm flatness, height, and fit before assembly or dispatch.',
        bullets: [
          'Checked with digital height gauge, micrometer, and slip gauges',
          'Seamless handoff to VMC, EDM, or customer assembly',
        ],
        image: IMG.qualityVmm,
      },
    ],
    machines: [
      {
        name: 'Surface Grinding Machines',
        quantity: '2 Units',
        primaryWork: 'Precision flat grinding support for toolroom work',
        note: 'Listed in the Rahul Industries company profile.',
        image: IMG.surfaceGrinding,
      },
      {
        name: 'DRO Milling Machine',
        quantity: '1 Unit',
        primaryWork: 'Conventional milling, squaring & fixture support',
        note: 'Electronica listed in the 2025 equipment schedule.',
        image: IMG.droMilling,
      },
      {
        name: 'Shaping & Drill Machines',
        quantity: '2 Shaping · 1 Drill',
        primaryWork: 'Roughing, keyways, toolroom shaping & drilling',
        note: 'Listed in company profile for integrated secondary operations.',
        image: IMG.workholding,
      },
    ],
    components: [
      {
        name: 'Surface-Ground Die Plates',
        category: 'Surface Grinding',
        summary: 'Parallel hardened and mild steel plates ground for toolroom accuracy.',
        points: ['Flat bedding faces for press tools', 'Datum-ready for wire-cut EDM'],
        image: IMG.surfaceGrinding,
      },
      {
        name: 'Squared Raw Tool Blocks',
        category: 'Shaping & Milling',
        summary: 'Prepared steel and alloy blocks ready for VMC or cavity sinking.',
        points: ['Orthogonal reference faces', 'Consistent machining allowance'],
        image: IMG.partDieInsert,
      },
      {
        name: 'Slotted Fixture Base Plates',
        category: 'DRO Milling',
        summary: 'Custom base plates with slots, steps, and tapped mounting patterns.',
        points: ['Electronica DRO positional control', 'Built directly to job sketch/drawing'],
        image: IMG.droMilling,
      },
      {
        name: 'Refurbished Punches & Inserts',
        category: 'Tool Maintenance',
        summary: 'Re-grinding worn cutting edges and seating faces to restore tooling alignment.',
        points: ['Quick turnaround for active tools', 'Checked against drawing height'],
        image: IMG.mouldsTooling,
      },
      {
        name: 'Drilled & Countersunk Parts',
        category: 'Secondary Drilling',
        summary: 'Supporting hole patterns, dowel preparation, and tapping readiness.',
        points: ['Fast secondary shop workflow', 'Coordinated with batch machining'],
        image: IMG.partBrackets,
      },
      {
        name: 'Keyways & Linear Slots',
        category: 'Shaping Support',
        summary: 'Practical shaping work for toolroom spares and engineering fixtures.',
        points: ['Reliable mechanical clearance', 'Verified with feeler and pin gauges'],
        image: IMG.partShafts,
      },
    ],
    materials: [
      'Tool steels, mild steel, and engineering alloys (confirmed by enquiry)',
      'Supports semi-finished customer-supplied components requiring secondary operations',
    ],
    inspectionHighlights: [
      'Digital height gauge and slip gauges for parallelism and thickness',
      'Digital micrometer and vernier caliper checks',
      'Feeler and radius gauges for edge and seating verification',
    ],
    faqs: [
      {
        question: 'Can we send semi-finished plates just for surface grinding or DRO milling?',
        answer:
          'Yes, our team reviews standalone surface grinding, DRO milling, shaping, and drilling enquiries directly against your part drawing and required quantity.',
      },
      {
        question: 'Which conventional machines are listed in Rahul Industries’ profile?',
        answer:
          'The profile lists 2 surface grinding machines, 1 Electronica DRO milling machine, 2 shaping machines, and 1 drill machine alongside our CNC, VMC, and EDM bays.',
      },
      {
        question: 'How does the toolroom support wire-cut EDM jobs?',
        answer:
          'Milling and surface grinding prepare accurate, square, parallel reference faces on blocks and plates before wire-cut clamping, improving alignment and cutting consistency.',
      },
    ],
    relatedSlugs: ['moulds-dies-jigs-fixtures', 'vmc-cnc-machining', 'wire-cut-edm-sparking', 'quality-dimensional-inspection'],
  },
  {
    slug: 'quality-dimensional-inspection',
    index: '06',
    title: 'Quality & Dimensional Inspection',
    shortTitle: 'Quality & Inspection',
    category: 'METROLOGY & VERIFICATION',
    tagline: 'Non-contact VMM-CMM optical checks backed by digital and mechanical gauges.',
    cardDescription:
      'Dedicated inspection bench featuring a Vision Measuring Machine (VMM-CMM), digital measuring instruments, and calibrated gauges.',
    capacityHighlight: 'VMM-CMM · Digital & Mechanical Gauges',
    typicalParts: 'In-process checks, profile verification, bore/thread checks, final job review',
    primaryProcess: 'Optical & contact dimensional metrology',
    iconName: 'scan',
    heroImage: IMG.qualityVmm,
    seoTitle: 'Quality & Dimensional Inspection (VMM-CMM) in Vadodara | Rahul Industries',
    seoDescription:
      'Dimensional inspection at Rahul Industries Vadodara using a Vision Measuring Machine (VMM-CMM), digital height gauge, micrometer, vernier caliper, and precision gauges.',
    overviewParagraphs: [
      'Rahul Industries maintains dedicated measurement and inspection instruments to verify job-specific dimensions and tolerances across machining, EDM, tooling, and plastic moulding workflows.',
      'From initial drawing review through in-process checks and final verification, every job’s inspection scope and documentation requirements are discussed transparently with the customer.',
    ],
    specChips: ['Vision Measuring Machine', 'Digital Height Gauge', 'Micrometer & Vernier', '5 Precision Gauge Types'],
    keyCapabilities: [
      'Non-contact optical inspection on VMM-CMM',
      'Digital contact measurement across critical dimensions',
      'Mechanical gauge verification for threads, pins, and clearances',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Understand requirements',
        description:
          'We review the customer drawing, critical callouts, GD&T expectations, and any job-specific inspection requirements prior to production.',
        bullets: [
          'Identify critical mating bores, profiles, and thread checks',
          'Agree on inspection scope at quotation stage',
        ],
        image: IMG.partsPackshot,
      },
      {
        step: '02',
        title: 'Non-contact VMM-CMM checks',
        description:
          'Intricate profiles, delicate features, hole pitches, and moulded contours are measured optically without distorting thin geometry.',
        bullets: [
          'Useful for wire-cut profiles and plastic moulded features',
          'Performed on a stable granite metrology base',
        ],
        image: IMG.qualityVmm,
      },
      {
        step: '03',
        title: 'Digital & mechanical gauge checks',
        description:
          'Digital height gauge, micrometer, vernier caliper, and dedicated feeler, pin, slip, thread, and radius gauges verify physical fit.',
        bullets: [
          'Repeatable in-process verification during batch machining',
          'Clearance, radius, and thread checks before finishing',
        ],
        image: IMG.workholding,
      },
      {
        step: '04',
        title: 'Review the result',
        description:
          'Final verification, inspection findings, and any job-specific documentation needs are discussed directly with the customer team.',
        bullets: [
          'Direct engineering communication before dispatch',
          'Traceable resolution for custom tolerance discussions',
        ],
        image: IMG.partFlange,
      },
    ],
    machines: [
      {
        name: 'Vision Measuring Machine (VMM-CMM)',
        quantity: 'Optical System',
        primaryWork: 'Non-contact 2D/optical dimensional inspection',
        note: 'Listed in the company profile. Specific inspection needs confirmed by enquiry.',
        image: IMG.qualityVmm,
      },
      {
        name: 'Digital Measuring Instruments',
        quantity: '3 Instrument Types',
        primaryWork: 'Digital Height Gauge, Micrometer & Vernier Caliper',
        note: 'Used for crisp in-process and final dimensional verification.',
        image: IMG.workholding,
      },
      {
        name: 'Mechanical & Precision Gauges',
        quantity: '5 Gauge Types',
        primaryWork: 'Feeler, Pin, Slip, Thread & Radius Gauges',
        note: 'Physical go/no-go and clearance verification matching drawing specs.',
        image: IMG.partsPackshot,
      },
    ],
    components: [
      {
        name: 'VMM-CMM Profile Verification',
        category: 'Optical Metrology',
        summary: 'Non-contact inspection of small features, EDM profiles, and delicate plastic parts.',
        points: ['Eliminates contact deflection', 'Ideal for pitch & contour checks'],
        image: IMG.qualityVmm,
      },
      {
        name: 'Height & Flatness Checks',
        category: 'Digital Bench',
        summary: 'Step heights, plate thickness, and shoulder locations checked with digital height gauge.',
        points: ['Reference granite inspection surface', 'Supports ground tooling blocks'],
        image: IMG.surfaceGrinding,
      },
      {
        name: 'Diameter & Thickness Checks',
        category: 'Micrometer & Vernier',
        summary: 'Turned shafts, bushes, wall thickness, and mating bosses checked continuously.',
        points: ['Fast in-process feedback', 'Batch consistency monitoring'],
        image: IMG.partShafts,
      },
      {
        name: 'Bore & Slot Clearance Gauging',
        category: 'Pin & Feeler Gauges',
        summary: 'Rapid hole-size and slot-gap verification across precision plates and dies.',
        points: ['Pin gauge fit verification', 'Feeler gauge shut-off checks'],
        image: IMG.partDieInsert,
      },
      {
        name: 'Thread Fit Verification',
        category: 'Thread Gauges',
        summary: 'External and internal threads confirmed before assembly or dispatch.',
        points: ['Supports turned & tapped parts', 'Prevents assembly rework'],
        image: IMG.partFlange,
      },
      {
        name: 'Corner & Contour Radius Checks',
        category: 'Radius & Slip Gauges',
        summary: 'Corner fillets, tool profiles, and comparator blocks checked against callouts.',
        points: ['Matches drawing fillet specs', 'Slip gauge reference stacks'],
        image: IMG.partBrackets,
      },
    ],
    materials: [
      'Supports machined metal components, hardened tool steel inserts, and moulded plastic parts',
      'Inspection method matched to part rigidity, geometry, and customer specification',
    ],
    inspectionHighlights: [
      'Transparent 3-step approach: Understand -> Measure -> Review',
      'All instruments listed directly in the Rahul Industries company profile',
      'No unverified ISO badges—ask our team for job-specific documentation',
    ],
    faqs: [
      {
        question: 'Does Rahul Industries have a Vision Measuring Machine (VMM-CMM)?',
        answer:
          'Yes. The company profile lists a Vision Measuring Machine (VMM-CMM) for non-contact dimensional inspection alongside digital and mechanical gauges. Please confirm specific inspection needs during enquiry.',
      },
      {
        question: 'Which hand gauges and digital instruments are used?',
        answer:
          'We list a digital height gauge, digital micrometer, digital vernier caliper, feeler gauge, pin gauge, slip gauge, thread gauge, and radius gauge.',
      },
      {
        question: 'Can inspection documentation be discussed before starting production?',
        answer:
          'Yes. Share your inspection and verification expectations when submitting your drawing so our team can confirm the exact checks and documentation provided with your batch.',
      },
    ],
    relatedSlugs: ['vmc-cnc-machining', 'wire-cut-edm-sparking', 'moulds-dies-jigs-fixtures', 'plastic-injection-moulding'],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return SERVICES.map((s) => s.slug);
}

export function getRelatedServices(slugs: string[]): ServiceDefinition[] {
  return slugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((item): item is ServiceDefinition => Boolean(item));
}
