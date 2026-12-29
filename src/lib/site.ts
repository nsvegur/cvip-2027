export const site = {
  name: "CVIP 2027",
  fullName: "International Conference on Computer Vision and Image Processing",
  edition: "12th",
  host: "Indian Institute of Technology Indore",
  hostShort: "IIT Indore",
  city: "Indore, Madhya Pradesh, India",
  address: "IIT Indore, Simrol, Khandwa Road, Indore 453552, Madhya Pradesh, India",
  dates: "8–11 December 2027",
  start: "2027-12-08T09:00:00+05:30",
  email: "cvip2027@iiti.ac.in", // TODO: confirm the official contact address with the organisers
  hostUrl: "https://www.iiti.ac.in",
} as const;

export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string; description: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Conference",
    children: [
      { label: "About CVIP", href: "/about", description: "The conference, its scope and its community." },
      { label: "Committee", href: "/committee", description: "Chairs, advisors and organising team." },
      { label: "Past Editions", href: "/past-editions", description: "Where CVIP has been held, year by year." },
    ],
  },
  {
    label: "Authors",
    children: [
      { label: "Call for Papers", href: "/call-for-papers", description: "Topics, tracks and submission details." },
      { label: "Important Dates", href: "/important-dates", description: "Deadlines and the conference schedule." },
    ],
  },
  { label: "Program", href: "/program" },
  { label: "Registration", href: "/registration" },
  { label: "Venue & Travel", href: "/venue" },
  { label: "Contact", href: "/contact" },
];

export const pastEditions = [
  {
    year: 2026,
    edition: "11th",
    host: "National Institute of Technology Calicut",
    place: "Kozhikode, Kerala",
    dates: "9–12 December 2026",
    note: "Jointly organised with the Norwegian University of Science and Technology (NTNU), Norway.",
    url: "https://cvip2026.nitc.ac.in",
  },
  {
    year: 2025,
    edition: "10th",
    host: "Indian Institute of Technology Ropar",
    place: "Rupnagar, Punjab",
    dates: "10–13 December 2025",
    note: "Co-organised with TIH-iHub Drishti Foundation, IIT Jodhpur.",
    url: "https://iitrpr.ac.in/cvip2025",
  },
  {
    year: 2024,
    edition: "9th",
    host: "IIITDM Kancheepuram",
    place: "Chennai, Tamil Nadu",
    dates: "19–21 December 2024",
    note: "Hosted at the Indian Institute of Information Technology, Design and Manufacturing.",
    url: "https://cvip2024.iiitdm.ac.in",
  },
  {
    year: 2023,
    edition: "8th",
    host: "Indian Institute of Technology Jammu",
    place: "Jammu, Jammu & Kashmir",
    dates: null,
    note: null,
    url: "https://iitjammu.ac.in/cvip2023/",
  },
  {
    year: 2022,
    edition: "7th",
    host: "Visvesvaraya National Institute of Technology",
    place: "Nagpur, Maharashtra",
    dates: null,
    note: null,
    url: "https://vnit.ac.in/cvip2022/index.php",
  },
] as const;

// Generic computer vision / image processing scope. Final topics, tracks and themes are for the organisers to confirm.
export const topics = [
  { title: "Computer Vision & Pattern Recognition", items: ["Object detection & tracking", "Scene understanding", "Video analysis", "3D vision & reconstruction"] },
  { title: "Image & Video Processing", items: ["Restoration & enhancement", "Compression & coding", "Computational photography", "Quality assessment"] },
  { title: "Learning for Vision", items: ["Foundation & vision-language models", "Generative models", "Self-supervised learning", "Efficient & edge AI"] },
  { title: "Biometrics & Forensics", items: ["Face, iris & gait recognition", "Image & video forensics", "Security & privacy", "Adversarial robustness"] },
  { title: "Medical & Biomedical Imaging", items: ["Diagnostic image analysis", "Segmentation & registration", "Histopathology", "Clinical decision support"] },
  { title: "Remote Sensing & Applications", items: ["Aerial & satellite imagery", "Agriculture & environment", "Autonomous systems", "Industrial inspection"] },
] as const;
