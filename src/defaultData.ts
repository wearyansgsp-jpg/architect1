import { SiteSettings, Project } from "./types";

export const DEFAULT_SETTINGS: SiteSettings = {
  heroTitle: "SPATIAL GEOMETRIES IN CONCRETE & LIGHT",
  heroSubtitle: "We design architectural interventions that negotiate the boundary between monolithic structure, raw materials, and natural light.",
  heroVideoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c022718e6e3c233c4627d31221b2d7f8&profile_id=139&oauth2_token_id=57447761",
  address: "847 Brutalist Way, Penthouse Suite, New York, NY 10013",
  phone: "+1 (212) 555-0198",
  email: "studio@koral-arch.com",
  coordinates: "40.7182° N, 74.0019° W",
  manifesto: "We believe architecture is not about filling space, but about sculpting light. We treat heavy raw concrete as a soft canvas, and empty voids as primary load-bearing structures. Our practice bridges the physical tactile weight of Earth with the transient fluid dynamics of Human Experience, ensuring every line drawn is in dialogue with its environment.",
  sitemap: [
    {
      label: "Studio",
      link: "#studio",
      subLinks: [
        { label: "Manifesto", link: "#manifesto" },
        { label: "Our Core Team", link: "#team" },
        { label: "Research Lab", link: "#research" }
      ]
    },
    {
      label: "Portfolio",
      link: "#portfolio",
      subLinks: [
        { label: "Residential Villa", link: "#portfolio?cat=Residential" },
        { label: "Cultural Pavilions", link: "#portfolio?cat=Cultural" },
        { label: "Commercial Hubs", link: "#portfolio?cat=Commercial" }
      ]
    },
    {
      label: "Inquiries",
      link: "#contact",
      subLinks: [
        { label: "Commissions", link: "#contact" },
        { label: "Press Room", link: "#press" },
        { label: "Careers", link: "#careers" }
      ]
    }
  ]
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "villa-obsidian",
    title: "Villa Obsidian",
    category: "Residential",
    year: "2025",
    location: "Reykjavík, Iceland",
    area: "5,400 sqft",
    description: "A monolithic basalt villa anchored into a jagged volcanic cliffside. Features floor-to-ceiling glass paneling, a thermal geothermal pool, and rammed earth interiors that mimic the stratified basalt formations of the surrounding Icelandic landscape.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    blueprintUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    isFeatured: true,
    status: "Completed"
  },
  {
    id: "helix-pavilion",
    title: "The Helix Pavilion",
    category: "Cultural",
    year: "2024",
    location: "Kyoto, Japan",
    area: "3,200 sqft",
    description: "An outdoor spiritual sanctuary and tea-ceremony deck designed using a helical timber framework. Constructed entirely with traditional joinery, without nails, allowing the cedar elements to weather gracefully into the bamboo forest context.",
    imageUrl: "https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1200&q=80",
    blueprintUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    isFeatured: true,
    status: "Completed"
  },
  {
    id: "aether-tower",
    title: "Aether Headquarters",
    category: "Commercial",
    year: "2026",
    location: "New York, USA",
    area: "145,000 sqft",
    description: "An eco-sustainable commercial tower integrated with air-purifying bio-reactive algae facade panels. The structure responds dynamically to solar positioning, shifting its louvers to maximize thermal efficiency and indoor natural light distribution.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    blueprintUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    isFeatured: true,
    status: "In Progress"
  },
  {
    id: "nidus-retreat",
    title: "Nidus Forest Sanctuary",
    category: "Residential",
    year: "2025",
    location: "Swiss Alps, Switzerland",
    area: "2,100 sqft",
    description: "A cantilevered retreat suspended twelve meters above a high-alpine pine valley. Wrapped in mirrored glass and structural carbon steel, the building acts as a chameleon, dissolving visually into the canopy of evergreen trees.",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    blueprintUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    isFeatured: false,
    status: "Conceptual"
  },
  {
    id: "soma-gallery",
    title: "Soma Modern Art Gallery",
    category: "Cultural",
    year: "2023",
    location: "Austin, Texas",
    area: "18,500 sqft",
    description: "A public gallery constructed from low-carbon rammed earth and polished micro-cement. It uses double-curved skylights to project precise light beams across raw-finished interior chambers, mimicking the movement of solar paths.",
    imageUrl: "https://images.unsplash.com/photo-1541976844346-f18aeac57b06?auto=format&fit=crop&w=1200&q=80",
    blueprintUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    isFeatured: false,
    status: "Completed"
  }
];
