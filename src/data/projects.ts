import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    slug: "we-r-cakies",
    order: "01",
    name: "We r Cakies",
    title: "We r Cakies – Full-Stack E-Commerce Application",
    type: "Independent Full-Stack Project",
    isGroupProject: false,
    shortDescription:
      "A full-stack bakery e-commerce platform combining a bespoke custom cake builder, live order tracking, automated invoicing, and an administrative operations dashboard.",
    overview:
      "We r Cakies is an end-to-end full-stack e-commerce platform engineered with Java 17 and Spring Boot on the backend and React 19 with Tailwind CSS on the frontend. It supports personalized custom cake configuration, live order tracking, automated invoicing, and administrative inventory management.",
    problemStatement:
      "Artisanal bakeries often manage custom cake inquiries, pricing variations, and order statuses manually across messaging apps and spreadsheets, leading to pricing inconsistencies, delayed updates, and fragmented inventory tracking.",
    proposedSolution:
      "Designed a layered Spring Boot REST API backed by MySQL and paired with a responsive React 19 storefront. Customers can browse a dynamic catalog, assemble custom cakes with real-time pricing, check out with simulated card or cash-on-delivery flows, and track orders alongside automated invoicing.",
    techStack: [
      "Java 17",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "Maven",
      "Swagger",
      "Git / GitHub",
    ],
    keyFeatures: [
      "Dynamic cake catalog",
      "Smart search and pricing",
      "Interactive custom cake builder",
      "Shopping cart and checkout",
      "Card payment simulation and cash on delivery",
      "Live order tracking",
      "Automated invoicing",
      "Admin dashboard",
      "Inventory and order management",
      "Analytics",
    ],
    technicalHighlights: [
      "Layered architecture",
      "RESTful APIs",
      "Strategy Design Pattern for payment processing",
      "Authentication and protected routes",
      "Exception handling",
      "Frontend-backend integration",
    ],
    challengesAndLessons: [
      "Structuring extensible payment workflows using the Strategy Design Pattern so card simulation and cash-on-delivery share a unified contract.",
      "Maintaining consistent validation and centralized exception responses across custom cake configurations and checkout states.",
      "Synchronizing customer order tracking states with administrative inventory and fulfillment updates.",
    ],
    posterImage: "/images/projects/we-r-cakies/cover.webp",
    posterAlt: "We r Cakies storefront interface",
    demoVideo: "/videos/cake_demo.mp4",
    repositories: [
      {
        label: "Frontend Repository",
        url: "https://lnkd.in/gJh6hz4x",
      },
      {
        label: "Backend Repository",
        url: "https://lnkd.in/g3WgW5MF",
      },
    ],
    gallery: [
      {
        src: "/images/projects/we-r-cakies/cover.webp",
        alt: "We r Cakies public storefront hero view",
        caption: "Public storefront landing and featured patisserie showcase.",
      },
      {
        src: "/images/projects/we-r-cakies/custom-builder.webp",
        alt: "We r Cakies custom cake builder interface",
        caption: "Interactive custom cake builder and inspiration upload flow.",
      },
      {
        src: "/images/projects/we-r-cakies/payment-sim.webp",
        alt: "We r Cakies sandbox card authorization modal",
        caption: "Checkout flow with simulated 3D Secure card payment.",
      },
      {
        src: "/images/projects/we-r-cakies/admin-orders.webp",
        alt: "We r Cakies bakery admin orders management table",
        caption: "Admin dashboard for live order filtering and status updates.",
      },
    ],
  },
  {
    slug: "focus-fitness",
    order: "02",
    name: "Focus Fitness",
    title: "Focus Fitness – Smart Fitness Center Management & Monitoring System",
    type: "University Group Project",
    isGroupProject: true,
    shortDescription:
      "A collaborative smart gym platform uniting FaceID check-in, automatic locker allocation, AI-assisted workout and meal plans, and IoT climate monitoring.",
    overview:
      "Developed collaboratively as a university group project, Focus Fitness combines a React and Spring Boot management platform with Python-based face recognition and AI-assisted workout and meal planning, alongside ESP32 and DHT11 environmental monitoring for gym comfort and occupancy awareness.",
    problemStatement:
      "Traditional fitness centers rely on separate tools for attendance, locker allocation, workout guidance, and facility climate monitoring, creating administrative friction and a disconnected member experience.",
    proposedSolution:
      "Unified member check-in, automatic locker assignment, AI-assisted workout and meal plan generation, gym rush visibility, and ESP32/DHT11 temperature monitoring with automated cooling control inside a cohesive web platform.",
    techStack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "Python",
      "MySQL",
      "ESP32",
      "DHT11",
    ],
    keyFeatures: [
      "FaceID-based check-in and check-out",
      "Automatic locker assignment",
      "AI-powered workout plans",
      "AI-powered meal plans",
      "Smart gym rush monitoring",
      "IoT-based temperature monitoring",
      "Automated cooling control",
      "Fitness progress tracking",
      "Membership management",
      "Online payments",
      "Gym product management",
    ],
    challengesAndLessons: [
      "Coordinating communication across a multi-service stack spanning React, Spring Boot, Python services, and ESP32 sensor telemetry.",
      "Designing reliable role workflows for members, trainers, and administrators within a shared group codebase.",
      "Ensuring check-in and locker assignment remain synchronized during peak gym entry.",
    ],
    posterImage: "/images/projects/focus-fitness/cover.webp",
    posterAlt: "Focus Fitness application homepage",
    demoVideo: "/videos/focusfitness.mp4",
    repositories: [
      {
        label: "Frontend Repository",
        url: "https://lnkd.in/gz_cNvR9",
      },
      {
        label: "Backend Repository",
        url: "https://lnkd.in/grnernR6",
      },
    ],
    gallery: [
      {
        src: "/images/projects/focus-fitness/cover.webp",
        alt: "Focus Fitness application homepage",
        caption: "Public homepage showcasing the Focus Fitness platform and its smart fitness features.",
      },
      {
        src: "/images/projects/focus-fitness/member-dashboard.webp",
        alt: "Focus Fitness member portal dashboard with locker and gym rush status",
        caption: "Member dashboard showing trainer assignment, metrics, locker status, and rush analysis.",
      },
      {
        src: "/images/projects/focus-fitness/landing-features.webp",
        alt: "Focus Fitness public overview of AI plans and smart locker allocation",
        caption: "Public landing overview highlighting AI planning and smart locker access.",
      },
      {
        src: "/images/projects/focus-fitness/ai-routine.webp",
        alt: "Focus Fitness trainer portal AI workout routine generation",
        caption: "Trainer portal generating structured workout prescriptions.",
      },
    ],
  },
  {
    slug: "dormassign",
    order: "03",
    name: "DormAssign",
    title:
      "DormAssign – University Hostel Allocation & Residential Management System",
    type: "University Hostel Management Project",
    isGroupProject: true,
    shortDescription:
      "A residential management platform digitizing university hostel allocation, mutual room swaps, late passes, clearance requests, and interactive campus mapping.",
    overview:
      "DormAssign digitizes university residential administration—combining student registration, distance-based hostel allocation using geographic distance estimation, mutual room swap matching, student service requests, and an interactive campus map built with Leaflet and ESRI World Imagery.",
    problemStatement:
      "Paper-based hostel allocation, late pass approvals, room swap coordination, and maintenance tracking create bottlenecks for wardens and slow turnaround times for students.",
    proposedSolution:
      "Built a full-stack React and PHP/MySQL web system with role-based access control, relational data integrity, administrative approval pipelines, executive analytics, and an interactive campus hostel map.",
    techStack: [
      "React",
      "Vite",
      "PHP",
      "MySQL",
      "Leaflet",
      "React-Leaflet",
      "ESRI World Imagery",
      "CSS",
      "Git",
      "Postman",
    ],
    keyFeatures: [
      "Student registration",
      "Distance-based hostel allocation (geographic distance estimation)",
      "Room swap workflows",
      "Digital late passes",
      "Vacate clearance requests",
      "Medical accommodation requests",
      "Maintenance and grievance tracking",
      "Bed capacity management",
      "Mutual room swap matching",
      "Administrative approval workflows",
      "Executive analytics dashboard",
      "Interactive campus hostel map",
    ],
    technicalHighlights: [
      "Role-based access control",
      "Parameterized queries",
      "BCrypt password hashing",
      "Input sanitization",
      "Session hardening",
      "Relational database design",
      "RESTful JSON APIs",
    ],
    challengesAndLessons: [
      "Applying defensive PHP backend practices including parameterized queries, BCrypt hashing, input sanitization, and hardened session handling.",
      "Designing mutual room swap matching and bed capacity constraints while maintaining transactional consistency in MySQL.",
      "Framing geographic distance estimation clearly as a decision-support signal rather than guaranteed real road-route distance.",
    ],
    posterImage: "/images/projects/dormassign/cover.webp",
    posterAlt: "DormAssign university hostel allocation system",
    demoVideo: "/videos/Hostel_Management.mp4",
    gallery: [
      {
        src: "/images/projects/dormassign/cover.webp",
        alt: "DormAssign public landing banner",
        caption: "Dormitory Assignment System landing interface.",
      },
      {
        src: "/images/projects/dormassign/student-portal.webp",
        alt: "DormAssign student portal dashboard and quick actions",
        caption: "Student portal for hostel allocation status, swap requests, and late passes.",
      },
      {
        src: "/images/projects/dormassign/warden-portal.webp",
        alt: "DormAssign sub warden management portal",
        caption: "Sub-warden operations dashboard for reviewing student requests and capacity.",
      },
    ],
  },
  {
    slug: "smart-greenhouse",
    order: "04",
    name: "Smart Greenhouse",
    title: "Smart Greenhouse Monitoring & Control System",
    type: "Embedded Systems Group Project",
    isGroupProject: true,
    shortDescription:
      "An IoT-based embedded systems prototype monitoring greenhouse temperature, humidity, soil moisture, and light intensity in real time via Blynk.",
    overview:
      "Created as an embedded systems group project, this prototype combines microcontroller-based environmental sensing with Proteus simulation and real-time Blynk IoT telemetry to track temperature, humidity, soil moisture, and light conditions alongside LED status indicators.",
    problemStatement:
      "Maintaining consistent growing conditions inside small-scale greenhouses requires continuous awareness of temperature, humidity, soil moisture, and ambient light levels.",
    proposedSolution:
      "Assembled and simulated an ESP-based wireless monitoring prototype integrating environmental sensors, threshold-driven LED indicators, and a Blynk IoT mobile interface for live condition visibility.",
    techStack: [
      "Embedded C/C++",
      "Arduino IDE",
      "Blynk IoT",
      "Proteus 8 Professional",
      "DHT11",
      "Soil moisture sensing",
      "Light sensing",
      "NodeMCU / ESP-based control board",
    ],
    keyFeatures: [
      "Temperature and humidity monitoring",
      "Soil moisture monitoring",
      "Light intensity monitoring",
      "LED-based environmental indicators",
      "Real-time Blynk monitoring",
      "Wireless microcontroller-based communication",
    ],
    challengesAndLessons: [
      "Bridging circuit simulation in Proteus 8 Professional with physical breadboard wiring and wireless Blynk telemetry.",
      "Calibrating threshold indicators cleanly across temperature, humidity, moisture, and light readings.",
      "Validating sensor behavior and hardware wiring iteratively as a collaborative embedded systems team.",
    ],
    posterImage: "/images/projects/smart-greenhouse/cover.webp",
    posterAlt:
      "Smart Greenhouse assembled sensor hardware prototype alongside its Proteus 8 circuit simulation schematic",
    demoLink: "https://lnkd.in/gnBYMJ9x",
    repositories: [
      {
        label: "Project Repository",
        url: "https://lnkd.in/gyVfrmQy",
      },
    ],
    gallery: [
      {
        src: "/images/projects/smart-greenhouse/image1.jpeg",
        alt: "Proteus 8 circuit schematic for the Smart Greenhouse Monitoring System",
        caption: "Circuit schematic simulated in Proteus 8 Professional.",
      },
      {
        src: "/images/projects/smart-greenhouse/image2.jpeg",
        alt: "Breadboard microcontroller wiring and status indicator LEDs",
        caption: "ESP-based control board, breadboard wiring, and status LEDs.",
      },
      {
        src: "/images/projects/smart-greenhouse/image3.jpeg",
        alt: "Labeled prototype layout showing DHT11, soil moisture, and light sensors",
        caption: "Sensor integration layout with DHT11, soil moisture, and light sensing.",
      },
      {
        src: "/images/projects/smart-greenhouse/image6.jpeg",
        alt: "Alternative view of the assembled greenhouse sensor prototype",
        caption: "Assembled hardware prototype during environmental threshold testing.",
      },
      {
        src: "/images/projects/smart-greenhouse/image7.jpeg",
        alt: "Blynk IoT mobile dashboard showing temperature, humidity, soil moisture, and light",
        caption: "Real-time Blynk IoT mobile monitoring interface.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
