// galleryData.ts
import { PHOTOS } from "@/data/siteContent";

export type GalleryEvent = {
  id: string;
  title: string;
  date: string;
  excerpt?: string;
  cover: string;      // cover image path (public/...)
  images: string[];   // array of image paths for modal
};

// ─── Systems and installations ──────────────────────────────────────────────
// Captions are generic and customer-neutral: no customer names, no site names.
export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
};

export type GalleryPhotoGroup = {
  id: string;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
};

export const photoGroups: GalleryPhotoGroup[] = [
  {
    id: "greenedge",
    title: "GreenEdge",
    subtitle: "Burners and furnaces",
    photos: [
      {
        ...PHOTOS.greenedgeGe12,
        caption: "GreenEdge GE12 unit",
        fit: "contain",
      },
      {
        ...PHOTOS.greenedgeSystem,
        caption: "GreenEdge system for industrial burners and furnaces",
        fit: "contain",
      },
      {
        ...PHOTOS.greenedgeFurnace,
        caption: "GreenEdge unit and digital rectifier installed beside an industrial furnace",
      },
      {
        ...PHOTOS.greenedgeAssembly,
        caption: "Engineers assembling a GreenEdge module",
      },
    ],
  },
  {
    id: "greenx",
    title: "GreenX",
    subtitle: "Diesel generator sets",
    photos: [
      {
        ...PHOTOS.greenxSiteUnits,
        caption: "Two GreenX units fitted inside a diesel generator enclosure",
      },
      {
        ...PHOTOS.greenxGasMixer,
        caption: "Gas mixer fitted on a diesel generator air intake",
      },
      {
        ...PHOTOS.greenxWithDg,
        caption: "GreenX unit connected to the air intake of a diesel generator set",
        fit: "contain",
      },
    ],
  },
  {
    id: "greendrive",
    title: "GreenDrive",
    subtitle: "Diesel vehicles",
    photos: [
      {
        ...PHOTOS.malaysia1,
        caption: "GreenDrive unit being fitted on a truck chassis, Malaysia",
      },
      {
        ...PHOTOS.malaysia2,
        caption: "Connecting a GreenDrive unit during installation, Malaysia",
      },
      // TODO(owner): the truck and quarry application images
      // (PHOTOS.greendriveTruck, PHOTOS.greendriveQuarry) show the old company
      // name on the cab door. Supply corrected artwork and
      // they can be added here.
    ],
  },
];

// ─── Events ─────────────────────────────────────────────────────────────────
const galleryData: GalleryEvent[] = [
  {
    id: "event-9",
    date: "25–27 November 2026",
    title: "Winner — RAK Energy Innovation Competition 2026",
    excerpt:
      "SGT HydroEdge won the Decarbonisation Challenge of the RAK Energy Innovation Competition (2nd SME Edition), organised by the Sustainable Energy Sector of Ras Al Khaimah Municipality, with an award of AED 100,000, presented on 25 November at RAK Energy Summit 2026 at the RAK Expo Center, Ras Al Khaimah, UAE. Chosen from 155 entries across 23 countries, our patented technology makes hydrogen-rich gas from water, on demand and with no hydrogen storage, so the engines, generator sets and burners already running use fuel better and emit less — with GreenVision measuring and reporting the result. Our thanks to Ras Al Khaimah Municipality, the evaluation board and everyone behind the summit, hosted in partnership with Etihad Water & Electricity.",
    cover: "/images/gallery/event-9/rak-energy-innovation-competition-winner.jpg",
    images: [
      "/images/gallery/event-9/rak-energy-innovation-competition-winner.jpg",
      "/images/gallery/event-9/rak-certificate-of-achievement.jpg",
      "/images/gallery/event-9/aed-100000-award-cheque.jpg",
      "/images/gallery/event-9/sgt-hydroedge-booth.jpg",
      "/images/gallery/event-9/sgt-hydroedge-stand.jpg",
      "/images/gallery/event-9/rak-energy-summit-partner-wall.jpg",
    ],
  },
  {
    id: "event-8",
    date: "17–18 November 2026",
    title: "SGT HydroEdge at IGHA–Hyvolution India 2026",
    excerpt:
      "SGT HydroEdge took part in IGHA–Hyvolution India 2026 at India Expo Mart, Greater Noida, through the Energy Leap Startup Pavilion by Xynteo. Founder & MD Alok Kumar presented in the Startup Pitch Session on 17 November, making the case for hydrogen that is generated on demand and used the instant it is made — with no storage, no fuel change and no engine modification — to make the engines, generators and industrial assets the world already runs cleaner. Our thanks to Energy Leap by Xynteo, and to everyone who stopped by, listened and challenged our ideas.",
    cover: "/images/gallery/event-8/alok-kumar-presenting-greenedge.jpg",
    images: [
      "/images/gallery/event-8/alok-kumar-presenting-greenedge.jpg",
      "/images/gallery/event-8/we-use-it-the-instant-its-made.jpg",
      "/images/gallery/event-8/startup-pitch-session.jpg",
      "/images/gallery/event-8/the-whole-system.jpg",
      "/images/gallery/event-8/pitch-session-hall.jpg",
      "/images/gallery/event-8/alok-kumar-at-podium.jpg",
      "/images/gallery/event-8/startup-pitch-group.jpg",
      "/images/gallery/event-8/energy-leap-startups-on-stage.jpg",
    ],
  },
  {
    id: "event-7",
    date: "22 July 2026",
    // TODO(owner): confirm the dealer may be named publicly on the gallery.
    title: "Continental Power Systems Appointed Authorised Dealer for Rajasthan",
    excerpt:
      "SGT HydroEdge welcomed the team from Continental Power System & Triumph Engineer to our Pune facility to formalise their appointment as our authorised dealer for Rajasthan. The visit included the handover of the dealership certificate, a walkthrough of our assembly area, and a demonstration of the GreenDrive and GreenX units.",
    cover: "/images/gallery/event-7/handover.jpeg",
    images: [
      "/images/gallery/event-7/handover.jpeg",
      "/images/gallery/event-7/6.jpeg",
      "/images/gallery/event-7/4.jpeg",
      "/images/gallery/event-7/5.jpeg",
      "/images/gallery/event-7/7.jpeg",
    ],
  },
  {
    id: "event-5",
    date: "19 December 2025",
    title: "Surakshit Awards 2025 - Green Impact Award",
    excerpt:
      "SGT HydroEdge was honoured with the Green Impact Award at the Surakshit Awards 2025 in Pune.",
    cover: "/images/gallery/event-5/1.jpeg",
    images: [
      "/images/gallery/event-5/1.jpeg",
      "/images/gallery/event-5/5.jpeg",
    ],
  },
  {
    id: "event-4",
    title: "1st International Science & Technology Clusters Conference",
    date: "December 2025",
    excerpt:
      "SGT HydroEdge exhibited at the 1st International Science & Technology Clusters Conference, held at the Dr. Ambedkar International Center, New Delhi, showing GreenX for diesel generator sets, GreenDrive for commercial vehicles and GreenMarine for marine engines. The event, organised by the Office of the Principal Scientific Adviser to the Government of India, brought together industry, startups, research institutions and policymakers.",
    cover: "/images/gallery/event-4/4.jpeg",
    images: [
      "/images/gallery/event-4/4.jpeg",
      "/images/gallery/event-4/5.jpeg",
    ],
  },
  {
    id: "event-2",
    title: "Winner — Energy Leap Award and Grant 2025, with Xynteo",
    date: "September 03, 2025",
    excerpt:
      "SGT HydroEdge was honoured with the Energy Leap Award at the GH2 India Conference 2025 in New Delhi. The conference was also an opportunity to engage with industry leaders, policymakers and investors on accelerating the clean energy transition.",
    cover: "/images/gallery/event-2/1.jpg",
    images: ["/images/gallery/event-2/1.jpg"],
  },
  {
    id: "event-1",
    title: "Advancing Sustainable Mobility with On-Demand Hydrogen at EGYPES 2025",
    date: "June 12, 2024",
    excerpt:
      "At EGYPES 2025, we presented our work on on-demand hydrogen generation for internal combustion engines — a scalable way to save fuel and cut emissions without overhauling existing engines.",
    cover: "/images/gallery/event-1/cover.jpg",
    images: [
      "/images/gallery/event-1/1.jpg",
      "/images/gallery/event-1/2.jpg",
      "/images/gallery/event-1/3.jpg",
      "/images/gallery/event-1/4.jpg",
    ],
  },
  {
    id: "event-3",
    title: "Facility Inauguration: A New Era of Innovation and Sustainability",
    date: "April 10, 2024",
    excerpt:
      "On April 10, 2024, we inaugurated our facility in Pune. Our Chief Guest Mr. Paul Murphy, Australia's Consul General, and Ms. Malini Dutt, Investment NSW Trade, attended along with entrepreneurs, industry guests and media.",
    cover: "/images/gallery/event-3/cover.jpeg",
    images: [
      "/images/gallery/event-3/cover.jpeg",
      "/images/gallery/event-3/2.jpeg",
      "/images/gallery/event-3/3.jpeg",
    ],
  },
];

export default galleryData;
