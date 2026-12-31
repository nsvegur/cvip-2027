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

export type NavChild = { label: string; href: string; external?: boolean };
export type NavItem = { label: string; href?: string; children?: NavChild[] };

// Page structure follows the CVIP 2024 website.
export const pastEditions = [
  { year: 2026, edition: "11th", host: "National Institute of Technology Calicut", place: "Kozhikode, Kerala", dates: "9–12 December 2026", note: "Jointly organised with the Norwegian University of Science and Technology (NTNU), Norway.", url: "https://cvip2026.nitc.ac.in" },
  { year: 2025, edition: "10th", host: "Indian Institute of Technology Ropar", place: "Rupnagar, Punjab", dates: "10–13 December 2025", note: "Co-organised with TIH-iHub Drishti Foundation, IIT Jodhpur.", url: "https://iitrpr.ac.in/cvip2025" },
  { year: 2024, edition: "9th", host: "IIITDM Kancheepuram", place: "Chennai, Tamil Nadu", dates: "19–21 December 2024", note: "Hosted at the Indian Institute of Information Technology, Design and Manufacturing.", url: "https://cvip2024.iiitdm.ac.in" },
  { year: 2023, edition: "8th", host: "Indian Institute of Technology Jammu", place: "Jammu, Jammu & Kashmir", dates: null, note: null, url: "https://iitjammu.ac.in/cvip2023/index.html" },
  { year: 2022, edition: "7th", host: "Visvesvaraya National Institute of Technology", place: "Nagpur, Maharashtra", dates: null, note: null, url: "https://vnit.ac.in/cvip2022/" },
  { year: 2021, edition: "6th", host: "Indian Institute of Technology Ropar", place: "Rupnagar, Punjab", dates: null, note: null, url: "https://iitrpr.cvip2021.com/" },
  { year: 2020, edition: "5th", host: "Indian Institute of Information Technology Allahabad", place: "Prayagraj, Uttar Pradesh", dates: null, note: null, url: "https://cvip2020.iiita.ac.in/" },
  { year: 2019, edition: "4th", host: "Malaviya National Institute of Technology Jaipur", place: "Jaipur, Rajasthan", dates: null, note: null, url: "https://mnit.ac.in/" },
  { year: 2018, edition: "3rd", host: "IIITDM Jabalpur", place: "Jabalpur, Madhya Pradesh", dates: null, note: null, url: "https://www.iiitdmj.ac.in/CVIP-2018/" },
  { year: 2017, edition: "2nd", host: "Indian Institute of Technology Roorkee", place: "Roorkee, Uttarakhand", dates: null, note: null, url: "https://www.iitr.ac.in/cvip2017/index.html" },
  { year: 2016, edition: "1st", host: "Indian Institute of Technology Roorkee", place: "Roorkee, Uttarakhand", dates: null, note: null, url: "https://www.iitr.ac.in/cvip2016/" },
] as const;

export const nav: NavItem[] = [
  {
    label: "Committee",
    children: [
      { label: "Organizing Committee", href: "/committee/organizing-committee" },
      { label: "International Advisory Committee", href: "/committee/international-advisory-committee" },
      { label: "National Advisory Committee", href: "/committee/national-advisory-committee" },
    ],
  },
  { label: "Keynotes", href: "/keynotes" },
  { label: "Awards", href: "/awards" },
  {
    label: "Calls",
    children: [
      { label: "Call for Papers", href: "/calls/call-for-papers" },
      { label: "Call for Special Sessions", href: "/calls/call-for-special-sessions" },
      { label: "Invitation for Reviewers", href: "/calls/invitation-for-reviewers" },
    ],
  },
  {
    label: "Submissions",
    children: [
      { label: "Program Schedule", href: "/submission/program-schedule" },
      { label: "Oral & Poster Presentation", href: "/submission/oral-and-poster-presentation" },
      { label: "Important Dates", href: "/submission/important-dates" },
      { label: "Author Guidelines", href: "/submission/author-guidelines" },
      { label: "Camera Ready Submission", href: "/submission/camera-ready-submission" },
      { label: "Accepted Paper List", href: "/submission/accepted-paper-list" },
      { label: "Registered Paper List", href: "/submission/registered-paper-list" },
    ],
  },
  {
    label: "Venue & Travel",
    children: [
      { label: "Conference Venue", href: "/venue-and-travel/conference-venue" },
      { label: "Accommodation", href: "/venue-and-travel/accommodation" },
      { label: "Travel Information", href: "/venue-and-travel/travel-information" },
      { label: "Places to Visit in Indore", href: "/venue-and-travel/places-to-visit-in-indore" },
    ],
  },
  { label: "Registration", href: "/registration" },
  {
    label: "Sponsorship",
    children: [
      { label: "Call for Sponsors", href: "/sponsorship/call-for-sponsors" },
      { label: "Sponsors", href: "/sponsorship/sponsors" },
    ],
  },
  {
    label: "Past Editions",
    children: [
      { label: "All Editions", href: "/past-editions" },
      ...pastEditions.map((e) => ({ label: `CVIP ${e.year}`, href: e.url, external: true })),
    ],
  },
];

// Conference tracks. NOTE: carried over from CVIP 2024 as a starting point; confirm the final list with the organisers.
export const tracks = [
  "Activity Detection / Recognition",
  "Biometrics, Forensics, Content Protection",
  "Compressed Image / Video Analytics",
  "Computational Imaging",
  "Datasets and Evaluation",
  "Deep Learning for Computer Vision",
  "Document and Synthetic Visual Processing",
  "Document Image Analysis",
  "Explainable AI for Computer Vision",
  "Face, Iris, Emotion, Sign Language and Gesture Recognition",
  "Generative AI for Computer Vision",
  "Human Computer Interaction",
  "Image Enhancement / Super Resolution / Restoration",
  "Image / Video Processing for Autonomous Vehicles",
  "Image / Video Retrieval",
  "Image / Video Scene Understanding",
  "Image / Video Security and Quality Assessment",
  "Medical Image Analysis",
  "Motion and Tracking",
  "Remote Sensing, Hyperspectral Image Processing",
  "Segmentation and Shape Representation",
  "Vision based Human Gait Analysis",
  "Visual Sensor Hardware, Visual Surveillance",
  "3D Image / Video Processing",
] as const;
