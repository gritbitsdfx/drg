export type ServiceCategory = 'all' | 'clinical' | 'eyewear' | 'holistic';

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: string;
  description: string;
  ctaLabel: string;
  bookingOption: string;
  iconName: 'clipboard' | 'glasses' | 'eye' | 'sun' | 'wrench' | 'spa';
}

export interface PracticePillar {
  numberLabel: string;
  title: string;
  description: string;
  variant: 'light' | 'chartreuse';
  iconName: 'eye' | 'glasses' | 'heart';
}

export const PRACTICE_INFO = {
  brandName: 'DRG OPTICAL',
  brandSubtitle: 'Independent Optometry',
  utilityTag: 'Tokai Village Centre • Est. 2011',
  phoneDisplay: '021-712 8069',
  phoneHref: 'tel:021-7128069',
  email: 'drgoptical@telkomsa.net',
  emailHref: 'mailto:drgoptical@telkomsa.net',
  hoursShort: 'Mon–Fri 9am–5pm • Sat 9am–1pm',
  hoursDetailed: 'Mon–Fri: 9:00am – 5:00pm • Sat: 9:00am – 1:00pm',
  addressLine1: 'Block A, Unit D1, Cnr Tokai & Vans Rd, Tokai 7945',
  addressTitle: 'Tokai Village Centre',
  directionsUrl: 'https://maps.app.goo.gl/xKBBdRapdCxWohPo9',
  heroImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3atWELQJGi6OZWwV7HQ5dPWAp0wuFEggr9V-M1puVGHNHFkam6AHFk4ThegaNv_QqAvNN_KAfEf5gHMYbMT3Q3kIYg_E0a1phNZSsZeIfU5yP63rH-4qDvpfk27Qrp_NiF9f-rEES3K5ZONDxOB843twK5PqhZ60gqhX3rYQUjwTSC2z5rLNAJtbJGyaSd1rh_3ICCeVH4E3phkK9eT3LEB9iBozP-iE_hpS1g2sEs-XYhyy9Go37T3fpDWdg5Q',
  optometristImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCBIP83LyfvMpX2sCouEMez72FtrTGegdlgfX3gc57bGTz6qk5jg8P22xgcp8riNYITAPXt35_tvr7ItXiq8AfhvVkHpAs-wetZ4vASFkZwcsIy1LGazI-UHtnKCY7o_hBfM3L5nNTA4Q8zcttEC7zZuKwO9lSZmKIkse7bxCI_eBkMnoVoktMWIvjxjmfl1k7UeVxQQcdvZZEReJLOxjp7Pag8udTJUEsVIzQuqpApeXAzwz8DqTPz0Es',
};

export const HIGHLIGHT_STRIP_ITEMS = [
  'Glaucoma Screening',
  'Fundus Photography',
  'Independent Eyewear',
  'Contact Lens Aftercare',
  'Qualified Iridology',
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    numberLabel: '01 • Clinical',
    title: 'Highest Standard of Care',
    description:
      'Thorough diagnostics including glaucoma screening, fundus photography, and tailored visual solutions.',
    variant: 'light',
    iconName: 'eye',
  },
  {
    numberLabel: '02 • Curation',
    title: 'Personal Frame Advice',
    description:
      'Boutique frame curation with honest, face-shape and lifestyle-led styling — zero sales pressure.',
    variant: 'chartreuse',
    iconName: 'glasses',
  },
  {
    numberLabel: '03 • Family',
    title: 'Family Visual Needs',
    description:
      'From a child’s first pair of spectacles to multifocal and contact lens care for every generation.',
    variant: 'light',
    iconName: 'heart',
  },
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'eye-exams',
    number: '01',
    category: 'clinical',
    title: 'Comprehensive Eye Examinations',
    description:
      'Glaucoma testing, fundus photography, and detailed assessment of visual function and ocular health.',
    ctaLabel: 'Book exam',
    bookingOption: 'Comprehensive Eye Examination',
    iconName: 'clipboard',
  },
  {
    id: 'frame-selection',
    number: '02',
    category: 'eyewear',
    title: 'Frame & Lens Selection',
    description:
      'Curated independent eyewear with expert guidance on lenses, coatings, and everyday lifestyle fit.',
    ctaLabel: 'Book styling',
    bookingOption: 'Frame Selection & Styling',
    iconName: 'glasses',
  },
  {
    id: 'contact-lenses',
    number: '03',
    category: 'clinical',
    title: 'Contact Lens Fitting & Aftercare',
    description:
      'Personalised fitting, handling guidance, and ongoing assessments for comfortable, healthy lens wear.',
    ctaLabel: 'Book fitting',
    bookingOption: 'Contact Lens Fitting & Aftercare',
    iconName: 'eye',
  },
  {
    id: 'sunglasses',
    number: '04',
    category: 'eyewear',
    title: 'Spectacles & Prescription Sunglasses',
    description:
      'Precise dispensing, trusted optical labs, and careful fitting for sharp, effortless everyday vision.',
    ctaLabel: 'Enquire now',
    bookingOption: 'Frame Selection & Styling',
    iconName: 'sun',
  },
  {
    id: 'repairs',
    number: '05',
    category: 'eyewear',
    title: 'Frame Adjustments & Repairs',
    description:
      'On-site ultrasonic cleaning, alignment adjustments, and minor repairs to keep your frames comfortable.',
    ctaLabel: 'Book repair',
    bookingOption: 'Frame Adjustment or Repair',
    iconName: 'wrench',
  },
  {
    id: 'iridology',
    number: '06',
    category: 'holistic',
    title: 'Iridology Examinations',
    description:
      'One-hour diagnostic session using a specialised iris camera for holistic insights into systemic wellness.',
    ctaLabel: 'Book iridology',
    bookingOption: 'Iridology Examination (1 hour)',
    iconName: 'spa',
  },
];

export const BOOKING_SERVICES = [
  'Comprehensive Eye Examination',
  'Frame Selection & Styling',
  'Contact Lens Fitting & Aftercare',
  'Iridology Examination (1 hour)',
  'Frame Adjustment or Repair',
] as const;
