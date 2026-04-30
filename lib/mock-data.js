const users = [
  {
    id: "admin-1",
    name: "Aarav Khanna",
    email: "admin@stayhome.com",
    password: "demo123",
    role: "admin",
    status: "active",
    phone: "+1 202 555 0190",
  },
  {
    id: "vendor-1",
    name: "James Stallon",
    email: "james@stayhome.com",
    password: "demo123",
    role: "vendor",
    status: "active",
    phone: "+1 202 555 0101",
    image: "/images/team-1.jpg",
    company: "Stallon Realty",
    bio: "Luxury home specialist with a strong buyer network in Manhattan and Brooklyn.",
  },
  {
    id: "vendor-2",
    name: "Sophia Carter",
    email: "sophia@stayhome.com",
    password: "demo123",
    role: "vendor",
    status: "active",
    phone: "+1 202 555 0102",
    image: "/images/team-2.jpg",
    company: "Carter Estates",
    bio: "Rental and relocation advisor helping families find ready-to-move homes.",
  },
  {
    id: "vendor-3",
    name: "Noah Bennett",
    email: "noah@stayhome.com",
    password: "demo123",
    role: "vendor",
    status: "pending",
    phone: "+1 202 555 0103",
    image: "/images/team-3.jpg",
    company: "Bennett Property Hub",
    bio: "Focused on suburban villas, gated communities, and premium plots.",
  },
  {
    id: "vendor-4",
    name: "Emma Brooks",
    email: "emma@stayhome.com",
    password: "demo123",
    role: "vendor",
    status: "inactive",
    phone: "+1 202 555 0104",
    image: "/images/team-4.jpg",
    company: "Brooks Living",
    bio: "Specialist in furnished apartments and investor-friendly homes.",
  },
  {
    id: "user-1",
    name: "Mia Johnson",
    email: "user@stayhome.com",
    password: "demo123",
    role: "user",
    status: "active",
    phone: "+1 202 555 0188",
  },
  {
    id: "user-2",
    name: "Liam Miller",
    email: "liam@example.com",
    password: "demo123",
    role: "user",
    status: "active",
    phone: "+1 202 555 0175",
  },
];

const properties = [
  {
    id: "prop-1",
    slug: "fatima-subdivision",
    title: "Fatima Subdivision",
    purpose: "sale",
    propertyType: "House",
    price: 120000,
    city: "New York",
    address: "198 West 21th Street, Suite 721, New York, NY 10016",
    bedrooms: 3,
    bathrooms: 2,
    area: 1850,
    description:
      "A bright, family-friendly residence with airy interiors, landscaped frontage, and quick access to the city center.",
    longDescription:
      "Fatima Subdivision balances quiet neighborhood living with strong city access. The home includes a generous living hall, modular kitchen, dedicated dining zone, and a private outdoor patio suited for weekend hosting.",
    amenities: ["Parking", "Modular Kitchen", "Private Patio", "Security", "Power Backup"],
    featuredImage: "/images/work-1.jpg",
    gallery: ["/images/work-1.jpg", "/images/work-2.jpg", "/images/work-3.jpg"],
    status: "approved",
    vendorId: "vendor-1",
    contactPhone: "+1 202 555 0101",
    contactEmail: "james@stayhome.com",
    featured: true,
  },
  {
    id: "prop-2",
    slug: "park-view-residences",
    title: "Park View Residences",
    purpose: "rent",
    propertyType: "Flat",
    price: 1200,
    city: "New York",
    address: "9 Park Avenue, Midtown, New York, NY 10018",
    bedrooms: 2,
    bathrooms: 2,
    area: 1240,
    description:
      "Fully serviced apartment with open views, furnished interiors, and premium maintenance support.",
    longDescription:
      "Park View Residences is designed for professionals seeking a polished city rental. Residents get lift access, concierge support, semi-furnished rooms, and immediate proximity to offices, transit, and retail.",
    amenities: ["Lift", "Concierge", "Gym Access", "Furnished", "High-Speed Internet"],
    featuredImage: "/images/work-2.jpg",
    gallery: ["/images/work-2.jpg", "/images/work-4.jpg", "/images/work-6.jpg"],
    status: "approved",
    vendorId: "vendor-2",
    contactPhone: "+1 202 555 0102",
    contactEmail: "sophia@stayhome.com",
    featured: true,
  },
  {
    id: "prop-3",
    slug: "harbor-light-villa",
    title: "Harbor Light Villa",
    purpose: "sale",
    propertyType: "Villa",
    price: 230000,
    city: "Miami",
    address: "14 Ocean Crest Drive, Miami, FL 33139",
    bedrooms: 4,
    bathrooms: 3,
    area: 2640,
    description:
      "A modern villa with private lawn, spacious family zones, and a calm coastal ambience.",
    longDescription:
      "Harbor Light Villa features a double-height foyer, sunlit lounge, balcony-facing bedrooms, and a flexible media room. It is positioned in a secured community that appeals to both end users and investors.",
    amenities: ["Club House", "Private Lawn", "Balcony", "Security", "Solar Water Heating"],
    featuredImage: "/images/work-3.jpg",
    gallery: ["/images/work-3.jpg", "/images/work-5.jpg", "/images/work-7.jpg"],
    status: "approved",
    vendorId: "vendor-3",
    contactPhone: "+1 202 555 0103",
    contactEmail: "noah@stayhome.com",
    featured: true,
  },
  {
    id: "prop-4",
    slug: "cedar-lane-townhome",
    title: "Cedar Lane Townhome",
    purpose: "sale",
    propertyType: "House",
    price: 175000,
    city: "Austin",
    address: "67 Cedar Lane, Austin, TX 78701",
    bedrooms: 3,
    bathrooms: 3,
    area: 1980,
    description:
      "Townhome with smart layout, work-from-home corners, and strong neighborhood amenities.",
    longDescription:
      "Cedar Lane Townhome is tailored for growing households that need a little more flexibility. It includes ensuite bedrooms, a study nook, covered parking, and a landscaped community street.",
    amenities: ["Covered Parking", "Study Nook", "Community Garden", "Kids Play Area"],
    featuredImage: "/images/work-4.jpg",
    gallery: ["/images/work-4.jpg", "/images/work-1.jpg", "/images/work-8.jpg"],
    status: "approved",
    vendorId: "vendor-1",
    contactPhone: "+1 202 555 0101",
    contactEmail: "james@stayhome.com",
    featured: true,
  },
  {
    id: "prop-5",
    slug: "metropolitan-heights",
    title: "Metropolitan Heights",
    purpose: "rent",
    propertyType: "Flat",
    price: 950,
    city: "Chicago",
    address: "241 North State Street, Chicago, IL 60601",
    bedrooms: 1,
    bathrooms: 1,
    area: 780,
    description:
      "Compact but polished apartment for short commute city living with managed services.",
    longDescription:
      "Metropolitan Heights offers efficient living with premium finishes. The apartment has an open-plan living room, smart storage, and a well-equipped building with round-the-clock support.",
    amenities: ["24x7 Maintenance", "Lift", "Security", "Laundry Area"],
    featuredImage: "/images/work-5.jpg",
    gallery: ["/images/work-5.jpg", "/images/work-2.jpg", "/images/work-9.jpg"],
    status: "approved",
    vendorId: "vendor-2",
    contactPhone: "+1 202 555 0102",
    contactEmail: "sophia@stayhome.com",
    featured: true,
  },
  {
    id: "prop-6",
    slug: "greenwood-villas",
    title: "Greenwood Villas",
    purpose: "sale",
    propertyType: "Villa",
    price: 340000,
    city: "San Diego",
    address: "88 Greenwood Heights, San Diego, CA 92101",
    bedrooms: 5,
    bathrooms: 4,
    area: 3180,
    description:
      "Premium gated-villa inventory for luxury buyers seeking privacy and spaciousness.",
    longDescription:
      "Greenwood Villas stands out with landscaped setbacks, a private deck, large family room, guest suite, and dedicated storage. Ideal for premium buyers looking for long-term value in a gated community.",
    amenities: ["Deck", "Store Room", "Guest Suite", "Gated Entry", "Private Parking"],
    featuredImage: "/images/work-6.jpg",
    gallery: ["/images/work-6.jpg", "/images/work-3.jpg", "/images/work-7.jpg"],
    status: "approved",
    vendorId: "vendor-4",
    contactPhone: "+1 202 555 0104",
    contactEmail: "emma@stayhome.com",
    featured: false,
  },
  {
    id: "prop-7",
    slug: "skyline-studio",
    title: "Skyline Studio",
    purpose: "rent",
    propertyType: "Flat",
    price: 780,
    city: "Seattle",
    address: "44 Lakeview Block, Seattle, WA 98101",
    bedrooms: 1,
    bathrooms: 1,
    area: 640,
    description:
      "Efficient studio apartment with skyline views and easy access to daily essentials.",
    longDescription:
      "Skyline Studio is a functional urban rental with a bright sleeping area, compact kitchen, and a building that caters well to first-time renters, solo professionals, and students.",
    amenities: ["Power Backup", "Security", "Lift", "Visitor Parking"],
    featuredImage: "/images/work-7.jpg",
    gallery: ["/images/work-7.jpg", "/images/work-2.jpg", "/images/work-5.jpg"],
    status: "approved",
    vendorId: "vendor-2",
    contactPhone: "+1 202 555 0102",
    contactEmail: "sophia@stayhome.com",
    featured: false,
  },
  {
    id: "prop-8",
    slug: "sunset-garden-house",
    title: "Sunset Garden House",
    purpose: "sale",
    propertyType: "House",
    price: 210000,
    city: "Los Angeles",
    address: "75 Melrose Grove, Los Angeles, CA 90001",
    bedrooms: 4,
    bathrooms: 3,
    area: 2280,
    description:
      "A well-balanced resale house with upgraded interiors and shaded outdoor seating.",
    longDescription:
      "Sunset Garden House combines classic curb appeal with modern comfort. Inside, the residence includes open dining space, renovated baths, a garden-facing lounge, and a utility room.",
    amenities: ["Garden Seating", "Utility Room", "Renovated Bathrooms", "Security Cameras"],
    featuredImage: "/images/work-8.jpg",
    gallery: ["/images/work-8.jpg", "/images/work-1.jpg", "/images/work-4.jpg"],
    status: "pending",
    vendorId: "vendor-1",
    contactPhone: "+1 202 555 0101",
    contactEmail: "james@stayhome.com",
    featured: false,
  },
  {
    id: "prop-9",
    slug: "bluewater-rental-suites",
    title: "Bluewater Rental Suites",
    purpose: "rent",
    propertyType: "Flat",
    price: 1450,
    city: "Miami",
    address: "12 South Bay, Miami, FL 33131",
    bedrooms: 2,
    bathrooms: 2,
    area: 1180,
    description:
      "Serviced waterfront rental suites with community amenities and furnished options.",
    longDescription:
      "Bluewater Rental Suites is aimed at tenants who value access, service, and premium location. The building includes leisure amenities, furnished inventory, and managed entry.",
    amenities: ["Pool Access", "Gym", "Furnished Option", "Security", "Sea View"],
    featuredImage: "/images/work-9.jpg",
    gallery: ["/images/work-9.jpg", "/images/work-5.jpg", "/images/work-6.jpg"],
    status: "rejected",
    vendorId: "vendor-4",
    contactPhone: "+1 202 555 0104",
    contactEmail: "emma@stayhome.com",
    featured: false,
  },
];

const inquiries = [
  {
    id: "inq-1",
    propertyId: "prop-1",
    vendorId: "vendor-1",
    name: "Olivia Brown",
    email: "olivia@example.com",
    phone: "+1 202 555 0160",
    message: "I would like to schedule a weekend viewing for this property.",
    createdAt: "2026-03-08",
    status: "new",
  },
  {
    id: "inq-2",
    propertyId: "prop-2",
    vendorId: "vendor-2",
    name: "Daniel Lee",
    email: "daniel@example.com",
    phone: "+1 202 555 0147",
    message: "Can you share the monthly maintenance and move-in costs?",
    createdAt: "2026-03-10",
    status: "contacted",
  },
  {
    id: "inq-3",
    propertyId: "prop-3",
    vendorId: "vendor-3",
    name: "Charlotte Hall",
    email: "charlotte@example.com",
    phone: "+1 202 555 0172",
    message: "Please send the floor plan and community charges.",
    createdAt: "2026-03-11",
    status: "new",
  },
  {
    id: "inq-4",
    propertyId: "prop-4",
    vendorId: "vendor-1",
    name: "Ethan White",
    email: "ethan@example.com",
    phone: "+1 202 555 0119",
    message: "Is there room for negotiation on the listed price?",
    createdAt: "2026-03-12",
    status: "qualified",
  },
  {
    id: "inq-5",
    propertyId: "prop-5",
    vendorId: "vendor-2",
    name: "Ava Thompson",
    email: "ava@example.com",
    phone: "+1 202 555 0125",
    message: "I need a rental from next month. Is this still available?",
    createdAt: "2026-03-13",
    status: "new",
  },
  {
    id: "inq-6",
    propertyId: "prop-6",
    vendorId: "vendor-4",
    name: "Benjamin Young",
    email: "ben@example.com",
    phone: "+1 202 555 0131",
    message: "Can you arrange a virtual walk-through?",
    createdAt: "2026-03-15",
    status: "closed",
  },
];

const services = [
  {
    icon: "flaticon-pin",
    title: "Find Places Anywhere in the World",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    offset: false,
  },
  {
    icon: "flaticon-detective",
    title: "We have agents",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    offset: true,
  },
  {
    icon: "flaticon-house",
    title: "Buy & Rent Modern Properties",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    offset: false,
  },
  {
    icon: "flaticon-purse",
    title: "Making Money",
    description:
      "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    offset: true,
  },
];

const workflowSteps = [
  {
    step: 1,
    title: "Evaluate Your Property",
    description:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    offset: false,
  },
  {
    step: 2,
    title: "Meet Your Agent",
    description:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    offset: true,
  },
  {
    step: 3,
    title: "Close the Deal",
    description:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    offset: false,
  },
];

const blogPosts = [
  { id: "blog-1", image: "/images/image_1.jpg", title: "Why Lead Generation is Key for Business Growth", day: "12", year: "2019", month: "april" },
  { id: "blog-2", image: "/images/image_2.jpg", title: "7 Home Buying Signals Serious Buyers Watch Closely", day: "18", year: "2019", month: "april" },
  { id: "blog-3", image: "/images/image_3.jpg", title: "How Location and Community Shape Long-Term Property Value", day: "22", year: "2019", month: "april" },
  { id: "blog-4", image: "/images/image_4.jpg", title: "Design Tips for Preparing a House Before Listing", day: "26", year: "2019", month: "april" },
  { id: "blog-5", image: "/images/image_5.jpg", title: "Renting vs Buying: Choosing the Right Timing for You", day: "30", year: "2019", month: "april" },
  { id: "blog-6", image: "/images/image_6.jpg", title: "What First-Time Sellers Should Prepare Before Launch Day", day: "07", year: "2019", month: "may" },
];

const testimonials = [
  { id: "test-1", image: "/images/person_1.jpg", name: "Jeff Freshman", position: "Artist" },
  { id: "test-2", image: "/images/person_2.jpg", name: "Martha Cole", position: "Architect" },
  { id: "test-3", image: "/images/person_3.jpg", name: "Richard Mills", position: "Entrepreneur" },
  { id: "test-4", image: "/images/person_1.jpg", name: "Jasmine Scott", position: "Designer" },
  { id: "test-5", image: "/images/person_3.jpg", name: "Paul Evans", position: "Investor" },
];

const cities = ["New York", "Miami", "Austin", "Chicago", "Seattle", "Los Angeles", "San Diego"];
const propertyTypes = ["Flat", "House", "Villa", "Plot", "Shop"];
const priceRanges = [
  { value: "", label: "Any Budget" },
  { value: "0-1000", label: "Up to $1,000" },
  { value: "1001-5000", label: "$1,001 to $5,000" },
  { value: "5001-100000", label: "$5,001 to $100,000" },
  { value: "100001-250000", label: "$100,001 to $250,000" },
  { value: "250001-plus", label: "$250,001+" },
];

function getUserById(id) {
  return users.find((user) => user.id === id) || null;
}

function getUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === String(email).toLowerCase()) || null;
}

function getVendorById(vendorId) {
  return users.find((user) => user.id === vendorId && user.role === "vendor") || null;
}

function enrichProperty(property) {
  return {
    ...property,
    vendor: getVendorById(property.vendorId),
  };
}

function getAllProperties() {
  return properties.map(enrichProperty);
}

function getApprovedProperties() {
  return getAllProperties().filter((property) => property.status === "approved");
}

function getFeaturedProperties(limit = 5) {
  return getApprovedProperties()
    .filter((property) => property.featured)
    .slice(0, limit);
}

function getPropertyBySlug(slug) {
  return getAllProperties().find((property) => property.slug === slug) || null;
}

function getPublicPropertyBySlug(slug) {
  const property = getPropertyBySlug(slug);
  if (!property || property.status !== "approved") {
    return null;
  }

  return property;
}

function matchesPriceRange(price, priceRange) {
  if (!priceRange) {
    return true;
  }

  if (priceRange.endsWith("-plus")) {
    const min = Number(priceRange.replace("-plus", ""));
    return price >= min;
  }

  const [min, max] = priceRange.split("-").map(Number);
  return price >= min && price <= max;
}

function filterPublicProperties(filters = {}) {
  const search = String(filters.search || "").trim().toLowerCase();
  const purpose = String(filters.purpose || "");
  const city = String(filters.city || "");
  const propertyType = String(filters.propertyType || "");
  const bedrooms = Number(filters.bedrooms || 0);
  const priceRange = String(filters.priceRange || "");
  const page = Math.max(Number(filters.page || 1), 1);
  const pageSize = Number(filters.pageSize || 6);

  const filtered = getApprovedProperties().filter((property) => {
    const matchesSearch =
      !search ||
      property.title.toLowerCase().includes(search) ||
      property.city.toLowerCase().includes(search) ||
      property.address.toLowerCase().includes(search);

    return (
      matchesSearch &&
      (!purpose || property.purpose === purpose) &&
      (!city || property.city === city) &&
      (!propertyType || property.propertyType === propertyType) &&
      (!bedrooms || property.bedrooms >= bedrooms) &&
      matchesPriceRange(property.price, priceRange)
    );
  });

  const total = filtered.length;
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    totalPages,
    currentPage,
  };
}

function getRelatedProperties(slug, limit = 3) {
  const current = getPublicPropertyBySlug(slug);
  if (!current) {
    return [];
  }

  return getApprovedProperties()
    .filter((property) => property.slug !== slug && property.city === current.city)
    .slice(0, limit);
}

function getVendorProperties(vendorId) {
  return getAllProperties().filter((property) => property.vendorId === vendorId);
}

function getVendorInquiries(vendorId) {
  return inquiries
    .filter((inquiry) => inquiry.vendorId === vendorId)
    .map((inquiry) => ({
      ...inquiry,
      property: getAllProperties().find((property) => property.id === inquiry.propertyId) || null,
    }));
}

function getAdminStats() {
  return {
    totalVendors: users.filter((user) => user.role === "vendor").length,
    totalUsers: users.filter((user) => user.role === "user").length,
    totalProperties: properties.length,
    pendingProperties: properties.filter((property) => property.status === "pending").length,
    approvedProperties: properties.filter((property) => property.status === "approved").length,
    rejectedProperties: properties.filter((property) => property.status === "rejected").length,
    totalInquiries: inquiries.length,
  };
}

function getVendorStats(vendorId) {
  const vendorProperties = getVendorProperties(vendorId);
  const vendorInquiries = getVendorInquiries(vendorId);

  return {
    totalProperties: vendorProperties.length,
    pendingProperties: vendorProperties.filter((property) => property.status === "pending").length,
    approvedProperties: vendorProperties.filter((property) => property.status === "approved").length,
    rejectedProperties: vendorProperties.filter((property) => property.status === "rejected").length,
    totalInquiries: vendorInquiries.length,
  };
}

function getAgents() {
  return users
    .filter((user) => user.role === "vendor")
    .map((vendor) => ({
      ...vendor,
      propertyCount: getVendorProperties(vendor.id).length,
    }));
}

export {
  blogPosts,
  cities,
  inquiries,
  priceRanges,
  properties,
  propertyTypes,
  services,
  testimonials,
  users,
  workflowSteps,
  filterPublicProperties,
  getAdminStats,
  getAgents,
  getAllProperties,
  getApprovedProperties,
  getFeaturedProperties,
  getPropertyBySlug,
  getPublicPropertyBySlug,
  getRelatedProperties,
  getUserByEmail,
  getUserById,
  getVendorById,
  getVendorInquiries,
  getVendorProperties,
  getVendorStats,
};
