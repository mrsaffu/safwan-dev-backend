// import herobgimage from '../../public/images/hero-bg.png';

export const projects = [
  {
    slug: 'kidsberry-e-commerce-application',
    title: 'Kidsberry E-commerce Application',
    category: 'E-commerce',
    eyebrow: 'Kids Fashion Online Store',
    shortDescription:
      'A live children’s fashion storefront with product discovery, detailed item pages, variant selection, and a shopping cart.',
    description:
      'An online retail experience for browsing children’s clothing, narrowing product lists, reviewing item details and options, and moving through a cart-based shopping journey.',
    liveDemo: 'https://kidsberry.in/',
    viewCode: null,
    heroImage: null,
    technologies: [],
    featured: true,
    liveUrl: 'https://kidsberry.in/',
    githubUrl: null,
    order: 2,
    visualsLabel: 'Application Screenshots',
    stats: [
      { value: 'Catalog', label: 'Product Discovery' },
      { value: 'Variants', label: 'Size & Color Options' },
      { value: 'Storefront', label: 'Live Shopping Experience' },
    ],
    goal:
      'Provide parents and caregivers with a clear online path to discover children’s apparel, evaluate product options, and manage items in a shopping cart.',
    overviewDetails: `Kidsberry is a live e-commerce storefront for children’s fashion. The reviewed customer journey begins with a product-led homepage, continues into catalog listings, and provides dedicated product pages where shoppers can inspect product imagery, select available size and color options, review product information, and adjust quantity.

The catalog includes product discovery controls, including a best-seller listing, while product detail pages bring purchase information together with delivery pincode entry, return information, customer reviews, and recommended products. A cart page provides the next step in the shopper journey; the captured cart view was empty during review.

The available public storefront makes the customer-facing functionality observable, but no project repository or implementation documentation was supplied. As a result, the internal frontend framework, commerce platform configuration, catalog administration tools, payment provider, and backend architecture could not be verified and are intentionally not claimed here.

The project’s objective is to present children’s clothing in an organized, approachable storefront and guide customers from discovery to product evaluation and cart review.`,
    keyFeatures: [
      { title: 'Product Discovery', description: 'Browse children’s clothing through product listings and best-seller views' },
      { title: 'Product Details', description: 'Review product imagery, descriptions, available sizes, and color options' },
      { title: 'Shopping Cart', description: 'Continue from product browsing to a dedicated cart page' },
      { title: 'Purchase Information', description: 'Review quantity, delivery pincode, return information, and customer reviews' },
      { title: 'Related Products', description: 'Explore recommendations from a product detail page' },
    ],
    techStackDetailed: [
      { name: 'Not publicly disclosed', role: 'The storefront source repository and implementation details were not available for verification' },
    ],
    screenshots: [
      { title: 'Store Homepage', description: 'Live storefront landing page and featured product presentation' },
      { title: 'Product Listings', description: 'Best-seller catalog view with product discovery controls' },
      { title: 'Product Details', description: 'Live item page showing imagery, size and color choices, and purchase information' },
      { title: 'Shopping Cart', description: 'Live cart page as observed during review; it contained no items' },
    ],
    challenges: [
      'Reviewing the complete shopper journey across catalog, product detail, and cart pages.',
      'Organizing product information and selectable product options so shoppers can evaluate an item before adding it to a cart.',
      'Communicating delivery and return details alongside the product decision.',
      'Separating verified storefront behavior from implementation details that are not publicly available.',
    ],
    results: [
      'Documented the live storefront’s product discovery and cart journey with original page captures.',
      'Presented product options and purchase information in a dedicated product detail experience.',
      'Added an accurate technology disclosure instead of guessing the store’s platform or backend.',
    ],
  },
  {
    slug: 'booth-management-system',
    title: 'Booth Management System',
    category: 'Full Stack',
    eyebrow: 'Political Management Platform',
    shortDescription:
      'A political management platform with hierarchical geography, RBAC, and scalable APIs.',
    description:
      'A comprehensive political management platform with hierarchical geography, role-based access control, and scalable APIs to manage booths, members, and election workflows efficiently.',
    liveDemo: null,
    viewCode: 'https://github.com/officeofab/booth-management-system',
    heroImage: null,

    technologies: ['React', 'Node.js', 'MongoDB', 'RBAC'],
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/officeofab/booth-management-system',
    order: 1,

    stats: [
      { value: 'RBAC', label: 'Access Control' },
      { value: '10K+', label: 'Records Handled' },
      { value: 'Scalable', label: 'Architecture' },
    ],

    goal: 'To build a scalable, secure, and user-friendly platform that simplifies political organization management and improves ground-level coordination.',

    visualsLabel: 'Application Screenshots',
    overviewDetails: `The Booth Management System (BMS) is a full-stack political organization management platform designed to centralize geographic administration, user management, and booth-level coordination.

The application models electoral geography as a hierarchy from State through Lok Sabha, District, Vidhan Sabha, Block, Panchayat, and Booth. This structure helps administrators assign people and operational responsibilities to the correct area while keeping records connected to their administrative context.

Built with React.js, Node.js, Express.js, and MongoDB, the system exposes REST APIs for project data and uses JWT authentication with OTP verification. Role-Based Access Control (RBAC) provides role-specific access to resources and administrative workflows.

Its core workflows cover geographic management, member administration, role and permission setup, dynamic assignments, and operational reporting. The modular application structure keeps these workflows organized and provides a foundation for maintaining data consistency as the managed geography and membership grow.

The project’s objective is to reduce fragmented administrative work and give teams a shared view of organizational records, assignments, and activity across multiple levels.`,

    keyFeatures: [
      {
        title: 'Hierarchical Geography',
        description: 'State → District → Assembly → Booth',
      },
      {
        title: 'Role-Based Access Control',
        description: 'Multiple user roles and permissions',
      },
      {
        title: 'Member Management',
        description: 'Add, update, and manage members efficiently',
      },
      {
        title: 'Dynamic Assignments',
        description: 'Assign users and geography at multiple levels',
      },
      {
        title: 'Reports & Analytics',
        description: 'Real-time data and insights',
      },
      {
        title: 'Scalable APIs',
        description: 'Built to handle large datasets',
      },
    ],

    techStackDetailed: [
      { name: 'React.js', role: 'Frontend' },
      { name: 'Node.js', role: 'Backend' },
      { name: 'Express.js', role: 'Framework' },
      { name: 'MongoDB', role: 'Database' },
      { name: 'JWT', role: 'Authentication' },
      { name: 'RBAC', role: 'Access Control' },
      { name: 'Docker', role: 'Deployment' },
      { name: 'AWS EC2', role: 'Cloud Hosting' },
    ],

    screenshots: [
      { title: 'Dashboard', description: 'Overview and key metrics' },
      { title: 'Geography Management', description: 'Manage state, district, assembly and booths' },
      { title: 'Member Management', description: 'Add and manage members' },
      { title: 'Role & Permissions', description: 'Control access with different roles' },
      { title: 'Management Suite', description: 'Combined view of the booth and administrative management workflows' },
    ],

    challenges: [
      'Handling large hierarchical data with performance in mind.',
      'Implementing flexible role-based access control.',
      'Designing scalable APIs for real-world usage.',
      'Learned best practices in database design, API security, and system scalability.',
    ],

    results: [
      '10K+ data records handled efficiently.',
      'Improved ground-level coordination.',
      'Secure and scalable architecture.',
      'Positive feedback from users and stakeholders.',
    ],
  },

  {
    slug: 'al-qalam-academy-web-application',
    title: 'Al-Qalam Academy Web Application',
    category: 'Full Stack',
    eyebrow: 'Educational Website & School Management',
    shortDescription:
      'A responsive educational web application showcasing academic programs, faculty, admissions, events, and school activities.',
    description:
      'A modern educational web application designed to present Al-Qalam Academy’s academic programs, faculty profiles, admissions information, school events, campus gallery, and institutional activities through an interactive and responsive interface.',
    liveDemo: 'https://al-qalam-academy.vercel.app/',
    viewCode: 'https://github.com/mrsaffu/Al-Qalam-Academy-Web-Application',
    heroImage: null,

    technologies: ['React', 'JavaScript', 'Vite', 'CSS', 'React Router DOM', 'Framer Motion', 'Axios', 'React Hook Form', 'React Toastify', 'Lucide React'],
    featured: true,
    liveUrl: 'https://al-qalam-academy.vercel.app/',
    githubUrl: 'https://github.com/mrsaffu/Al-Qalam-Academy-Web-Application',
    order: 3,

    stats: [
      { value: 'Responsive', label: 'Multi-Device Experience' },
      { value: 'Reusable', label: 'Component Architecture' },
      { value: 'Interactive', label: 'User Experience' },
    ],

    goal: 'To establish a professional digital presence for Al-Qalam Academy by making academic information, admissions details, faculty profiles, and school activities easily accessible to students, parents, and visitors.',

    visualsLabel: 'Application Screenshots',
    overviewDetails: `The Al-Qalam Academy Web Application is a responsive educational website that gives students, parents, and visitors a central place to learn about the institution and its programs.

The site organizes academic information, admissions guidance, faculty profiles, school activities, testimonials, and campus imagery into dedicated pages. The public repository describes a client/server/shared project layout, while the documented technologies focus on the React and Vite site. The server runtime and API details are not documented clearly enough to list additional backend technologies here.

The frontend is built with React, JavaScript, Vite, CSS, React Router DOM, and Framer Motion. Axios, React Hook Form, React Toastify, and Lucide React support the repository’s request, form, feedback, and icon interface needs. Reusable page sections and client-side navigation keep the information architecture consistent across the site.

The responsive layouts support browsing across desktop, tablet, and mobile sizes. The project’s objective is to make school information easier to discover and provide the academy with a polished online presence that can be extended as programs and announcements change.`,

    keyFeatures: [
      {
        title: 'Responsive Website',
        description: 'Optimized layouts for desktop, tablet, and mobile devices',
      },
      {
        title: 'Academic Information',
        description: 'Present curriculum details and educational programs',
      },
      {
        title: 'Faculty & Admissions',
        description: 'Display faculty profiles and admission information',
      },
      {
        title: 'Events & Activities',
        description: 'Showcase school events and institutional activities',
      },
      {
        title: 'Gallery & Testimonials',
        description: 'Present campus photographs and community feedback',
      },
      {
        title: 'Interactive User Interface',
        description: 'Reusable React components, dynamic navigation, and animations',
      },
    ],

    techStackDetailed: [
      { name: 'React.js', role: 'Frontend' },
      { name: 'JavaScript', role: 'Application Logic' },
      { name: 'Vite', role: 'Build Tool' },
      { name: 'CSS3', role: 'Styling & Responsive Design' },
      { name: 'React Router DOM', role: 'Routing' },
      { name: 'Framer Motion', role: 'Animations' },
      { name: 'Axios', role: 'HTTP Requests' },
      { name: 'React Hook Form', role: 'Form State & Validation' },
      { name: 'React Toastify', role: 'Feedback Notifications' },
      { name: 'Lucide React', role: 'Interface Icons' },
      { name: 'Vercel', role: 'Deployment' },
      { name: 'Git & GitHub', role: 'Version Control' },
    ],

    screenshots: [
      { title: 'Homepage', description: 'Live website homepage introducing the academy and its information architecture' },
      { title: 'Academics', description: 'Academic programs and curriculum information' },
      { title: 'Admissions', description: 'Admissions guidance and enrollment information' },
      { title: 'Faculty', description: 'Faculty profiles and staff information' },
      { title: 'Gallery', description: 'Campus and school imagery from the live website' },
      { title: 'Activities', description: 'School activities and institutional programs' },
      { title: 'Contact', description: 'Contact information and visitor enquiry section' },
    ],

    challenges: [
      'Creating a responsive interface for multiple screen sizes.',
      'Organizing educational content into a clear navigation structure.',
      'Developing reusable components for maintainable frontend code.',
      'Integrating animations while maintaining a smooth user experience.',
    ],

    results: [
      'Established a centralized digital presence for the academy.',
      'Improved accessibility of academic and institutional information.',
      'Delivered a responsive interface with reusable components.',
      'Published the website using Vercel deployment.',
    ],
  },
  {
    slug: 'bus-booking-api',
    title: 'Bus Booking System API',
    category: 'Backend Development',
    eyebrow: 'Transportation & Reservation Platform',
    shortDescription:
      'A RESTful bus booking API with JWT authentication, seat reservations, booking management, and admin-controlled bus operations.',
    description:
      'A backend application built with Node.js, Express.js, and MongoDB to manage user authentication, bus search, seat reservations, booking cancellation, and administrative bus and route management through RESTful APIs.',
    liveDemo: null,
    viewCode: 'https://github.com/mrsaffu/bus-booking-api',
    heroImage: null,

    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'jsonwebtoken', 'bcryptjs', 'cookie-parser', 'cors', 'dotenv', 'Docker', 'Docker Compose', 'Postman', 'AWS EC2'],
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/mrsaffu/bus-booking-api',
    order: 4,
    visualsLabel: 'Illustrative API Workflows',

    stats: [
      { value: 'JWT', label: 'Authentication' },
      { value: 'RESTful', label: 'API Architecture' },
      { value: 'Docker', label: 'Containerization' },
    ],

    goal: 'To develop a secure and maintainable bus reservation backend that simplifies bus discovery, seat booking, reservation management, and administrative control through structured RESTful APIs.',

    overviewDetails: `The Bus Booking System API is a backend application designed to manage bus reservations, user accounts, seat bookings, and administrative operations through a centralized RESTful API.

Built with Node.js, Express.js, and MongoDB, the system provides endpoints for user registration, login, JWT-based authentication, bus search by source and destination, seat booking, booking cancellation, and reservation history. Access and refresh tokens support authenticated sessions.

The application separates user and administrator operations. Users can search for available buses, reserve seats, cancel bookings, and review their reservations, while authorized administrators can add buses, update bus details, and manage routes.

MongoDB stores user, bus, and booking records, with relationships connecting reservations to their respective users and buses. The modular structure organizes configuration, models, controllers, routes, middleware, and utility functions for maintainability.

Docker and Docker Compose configuration support containerized setup, while the included Postman collection simplifies API testing. Overall, the project provides a foundation for a bus ticket reservation service with structured APIs, authentication, and booking management workflows.`,

    keyFeatures: [
      {
        title: 'User Authentication',
        description: 'User registration, login, and JWT access and refresh tokens',
      },
      {
        title: 'Bus Search',
        description: 'Find buses using source and destination locations',
      },
      {
        title: 'Seat Booking',
        description: 'Reserve selected seats and create booking records',
      },
      {
        title: 'Booking Management',
        description: 'View booking history and cancel existing reservations',
      },
      {
        title: 'Admin Management',
        description: 'Add buses, update bus information, and manage routes',
      },
      {
        title: 'API Testing & Deployment',
        description: 'Postman collection and Docker-based application setup',
      },
    ],

    techStackDetailed: [
      { name: 'Node.js', role: 'Runtime Environment' },
      { name: 'Express.js', role: 'Backend Framework' },
      { name: 'MongoDB', role: 'Database' },
      { name: 'Mongoose', role: 'Data Modeling' },
      { name: 'JWT', role: 'Authentication' },
      { name: 'jsonwebtoken', role: 'Token Generation & Verification' },
      { name: 'bcryptjs', role: 'Password Hashing' },
      { name: 'cookie-parser', role: 'Cookie Parsing' },
      { name: 'cors', role: 'Cross-Origin Request Configuration' },
      { name: 'dotenv', role: 'Environment Configuration' },
      { name: 'Nodemon', role: 'Development Server' },
      { name: 'Docker', role: 'Containerization' },
      { name: 'Docker Compose', role: 'Multi-Container Setup' },
      { name: 'Postman', role: 'API Testing' },
      { name: 'AWS EC2', role: 'Cloud Hosting Configuration' },
    ],

    screenshots: [
      { title: 'Reservation API Architecture', description: 'Original illustrative view of the backend route groups; this project is an API and does not have a live customer frontend' },
      { title: 'Seat Reservation Flow', description: 'Illustrative sequence for searching a trip, checking seats, reserving, and confirming a booking' },
      { title: 'Booking Lifecycle', description: 'Illustrative booking status and history workflow' },
      { title: 'Fleet Administration', description: 'Illustrative bus, route, and schedule administration workflow' },
    ],

    challenges: [
      'Designing structured RESTful endpoints for users, buses, and reservations.',
      'Implementing JWT access-token and refresh-token authentication workflows.',
      'Managing relationships between users, buses, and booking records.',
      'Handling seat availability and reservation consistency during concurrent booking requests.',
      'Organizing backend modules and configuring Docker-based development and deployment.',
    ],

    results: [
      'Developed APIs for user authentication and session token renewal.',
      'Implemented bus search, seat booking, cancellation, and booking history endpoints.',
      'Created administrative endpoints for bus and route management.',
      'Provided a Postman collection for testing API requests and responses.',
      'Added Docker and Docker Compose configuration for application setup.',
    ],
  },
  {
    slug: 'bn-electricals-web-application',
    title: 'BN Electricals Web Application',
    category: 'Frontend Development',
    eyebrow: 'Electrical Services & Company Website',
    shortDescription:
      'A multi-section company website presenting electrical services, leadership, completed work, customer feedback, and enquiry options.',
    description:
      'A public-facing electrical services website that introduces the company, organizes residential, commercial, and industrial offerings, showcases projects and gallery content, and provides a contact form for customer enquiries.',
    liveDemo: 'https://bn-electricals-web.vercel.app/',
    viewCode: 'https://github.com/mrsaffu/BN_ELECTRICALS_WEB',
    heroImage: null,
    technologies: ['React', 'Vite', 'styled-components', 'React Icons', 'React Slick', '@emailjs/browser'],
    featured: true,
    liveUrl: 'https://bn-electricals-web.vercel.app/',
    githubUrl: 'https://github.com/mrsaffu/BN_ELECTRICALS_WEB',
    order: 5,
    visualsLabel: 'Application Screenshots',
    stats: [
      { value: 'Multi-section', label: 'Company Website' },
      { value: '3 sectors', label: 'Service Coverage' },
      { value: 'EmailJS', label: 'Enquiry Form Integration' },
    ],
    goal:
      'Give prospective customers a single place to understand BN Electricals’ services, review examples of its work, and reach the team through the website.',
    overviewDetails: `The BN Electricals Web Application is a public-facing website for an electrical contracting and engineering company. Its single-page layout introduces the business, explains its service offering, presents team profiles, and gives visitors direct ways to explore past work and contact the company.

The reviewed site is organized into anchored sections for Home, About, Services, Projects, Gallery, Testimonials, and Contact. Service content covers maintenance and residential, commercial, and industrial electrical work. The contact section includes business information and a service enquiry form; the repository includes EmailJS integration for the browser-based form workflow.

The source repository identifies a React and Vite frontend. React Icons supplies interface icons, styled-components provides component styling, and React Slick with Slick Carousel supports the carousel content. The architecture is a client-side company website; the reviewed repository does not provide evidence of a custom server API, so the project is presented as a frontend application.

The site’s objective is to make the company’s services and work easy to understand, provide a consistent route to contact, and support a professional business presence across the major customer information sections.`,
    keyFeatures: [
      { title: 'Service Information', description: 'Present maintenance and residential, commercial, and industrial services' },
      { title: 'Company & Team Profile', description: 'Introduce the business and its leadership and engineering team' },
      { title: 'Project Showcase', description: 'Display completed electrical work in dedicated project and gallery sections' },
      { title: 'Testimonials', description: 'Present customer feedback in a carousel-style section' },
      { title: 'Contact Enquiries', description: 'Show business contact details and provide a service enquiry form with EmailJS integration' },
      { title: 'Section Navigation', description: 'Move between key information areas through anchored site navigation' },
    ],
    techStackDetailed: [
      { name: 'React', role: 'Frontend UI' },
      { name: 'Vite', role: 'Development & Build Tool' },
      { name: 'styled-components', role: 'Component Styling' },
      { name: 'React Icons', role: 'Interface Icons' },
      { name: 'React Slick', role: 'Carousel Components' },
      { name: 'Slick Carousel', role: 'Carousel Styling & Behavior' },
      { name: '@emailjs/browser', role: 'Contact Form Email Integration' },
    ],
    screenshots: [
      { title: 'Full Website', description: 'Full-page capture of the live website, covering the homepage, company profile, services, projects, gallery, testimonials, and contact sections' },
    ],
    challenges: [
      'Organizing company, service, project, and contact information into a single navigable site.',
      'Maintaining a consistent visual system across sections with different content types.',
      'Integrating a browser-based email enquiry flow into the contact section.',
      'Presenting team, project, gallery, and testimonial content in a compact company website.',
    ],
    results: [
      'Published a live website that brings business information and service enquiries together.',
      'Created dedicated sections for service discovery, project examples, gallery content, and testimonials.',
      'Connected the contact form to an EmailJS-based email workflow.',
      'Added a full-page live-site capture that documents the complete section layout.',
    ],
  },
  {
    slug: 'gamified-employee-induction-lms',
    title: 'Gamified Employee Induction LMS',
    category: 'Frontend Development',
    eyebrow: 'Employee Learning & Development Platform',
    shortDescription:
      'A gamified employee induction application with interactive learning levels, quizzes, progress tracking, and SCORM 1.2 integration.',
    description:
      'An interactive employee onboarding and training application that combines progressive learning challenges, quizzes, scoring, badges, and completion certificates with SCORM 1.2 integration for Learning Management Systems.',
    liveDemo: null,
    viewCode: 'https://github.com/mrsaffu/Gamified-Employee-Induction-LMS-SCORM-1.2-Compliant-',
    heroImage: null,

    technologies: ['React', 'JavaScript', 'Vite', 'Context API', 'SCORM 1.2', 'CSS'],
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/mrsaffu/Gamified-Employee-Induction-LMS-SCORM-1.2-Compliant-',
    order: 6,
    visualsLabel: 'Illustrative Project Views',

    stats: [
      { value: 'SCORM 1.2', label: 'LMS Integration' },
      { value: 'Gamified', label: 'Learning Experience' },
      { value: 'Persistent', label: 'Progress Tracking' },
    ],

    goal: 'To make employee onboarding more engaging and effective through interactive learning challenges, measurable progress, and SCORM-compatible integration with existing Learning Management Systems.',

    overviewDetails: `The Gamified Employee Induction LMS is an interactive web application designed to make employee onboarding more engaging through structured learning levels, quizzes, and gamified challenges.

Built with React.js, JavaScript, Vite, and CSS, the application guides employees through company introductions, technology solutions, learning and development content, and a final assessment. Points, badges, timed quizzes, and completion certificates encourage participation and provide feedback on learning progress.

The application integrates the SCORM 1.2 API to communicate with compatible Learning Management Systems, reporting learning status, scores, session time, and progress data. Its SCORM service manages LMS communication and falls back to localStorage when the SCORM API is unavailable, allowing the application to run locally during development and testing.

React Context API manages shared learning state, while reusable components, custom hooks, and modular CSS support maintainability and consistent user interactions.

Overall, the project demonstrates how gamification and SCORM integration can transform employee induction into a structured, interactive, and trackable digital learning experience.`,

    keyFeatures: [
      {
        title: 'Progressive Learning Levels',
        description: 'Structured employee induction through company overview, technology, and learning challenges',
      },
      {
        title: 'Interactive Quizzes & Games',
        description: 'Knowledge checks, matching activities, and a timed final challenge',
      },
      {
        title: 'Points & Badges',
        description: 'Gamified scoring and achievement feedback to encourage participation',
      },
      {
        title: 'SCORM 1.2 Integration',
        description: 'Communicate learning status, scores, session time, and progress to compatible LMS platforms',
      },
      {
        title: 'Progress Persistence',
        description: 'Save and restore learning progress using SCORM suspend data or localStorage',
      },
      {
        title: 'Completion & Certificate',
        description: 'Display final assessment results and a completion certificate',
      },
    ],

    techStackDetailed: [
      { name: 'React.js', role: 'Frontend UI Development' },
      { name: 'JavaScript (ES6)', role: 'Application Logic' },
      { name: 'Vite', role: 'Development & Build Tool' },
      { name: 'Context API', role: 'Global State Management' },
      { name: 'SCORM 1.2 API', role: 'LMS Integration & Reporting' },
      { name: 'localStorage', role: 'Fallback Progress Persistence' },
      { name: 'CSS3', role: 'Styling, Layouts & Animations' },
    ],

    screenshots: [
      { title: 'Learning Journey', description: 'Illustrative view representing the employee induction learning journey' },
      { title: 'Learning Levels', description: 'Illustrative view of progressive learning stages and checkpoints' },
      { title: 'Knowledge Challenge', description: 'Illustrative view of a gamified quiz and knowledge check' },
      { title: 'Completion & Results', description: 'Illustrative completion report, score, and certificate state' },
    ],

    challenges: [
      'Integrating SCORM 1.2 communication with a React-based learning application.',
      'Persisting and restoring learning progress across LMS sessions.',
      'Maintaining consistent scoring, completion status, and session-time reporting.',
      'Supporting both LMS-based execution and standalone local development.',
      'Managing shared learning state, quiz interactions, and timed challenges across multiple levels.',
    ],

    results: [
      'Developed a structured, multi-level employee induction experience.',
      'Integrated SCORM 1.2 reporting for learning progress, scores, and completion status.',
      'Implemented fallback progress persistence using localStorage.',
      'Combined interactive quizzes, gamification, and completion feedback in one application.',
      'Provided a foundation for integrating interactive training content with compatible LMS platforms.',
    ],
  },
  {
    slug: 'fylo-assessment',
    title: 'Fylo Fertilizer Supply Chain Dashboard',
    category: 'Frontend Development',
    eyebrow: 'Fertilizer Supply Chain Analytics',
    shortDescription:
      'An interactive analytics dashboard for monitoring fertilizer requirements, availability, and supply trends across Indian states.',
    description:
      'A React-based data visualization dashboard designed to analyze fertilizer demand and availability across states and time periods, featuring interactive charts, KPI cards, product-level filtering, and searchable data tables.',
    liveDemo: null,
    viewCode: 'https://github.com/mrsaffu/Fylo-Assessment',
    heroImage: null,

    technologies: ['React', 'JavaScript', 'Recharts', 'AG Grid', 'CSS3'],
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/mrsaffu/Fylo-Assessment',
    order: 7,
    visualsLabel: 'Illustrative Project Views',

    stats: [
      { value: 'Interactive', label: 'Data Visualization' },
      { value: 'Multi-Level', label: 'Supply Analysis' },
      { value: 'AG Grid', label: 'Data Management' },
    ],

    goal: 'To provide a centralized analytics dashboard that helps fertilizer companies understand product demand, monitor availability, compare supply trends, and make informed supply chain planning decisions.',

    overviewDetails: `The Fylo Fertilizer Supply Chain Dashboard is a React-based analytics application designed to visualize fertilizer requirements and availability across Indian states and different time periods.

The dashboard presents key metrics, top fertilizer comparisons, and requirement-versus-availability trends through interactive charts and data tables. Users can filter data by fertilizer product, state, and year to explore supply patterns and identify potential gaps between demand and availability.

Built with React.js, JavaScript, Recharts, AG Grid, and CSS3, the application uses reusable components and modular data-processing logic to deliver an interactive and maintainable interface. Recharts powers the visual analytics, while AG Grid provides searchable, sortable, and filterable tabular data.

The project currently uses mock JSON data to demonstrate dashboard functionality and visualization workflows. Its modular frontend architecture provides a foundation for future integration with live APIs and production supply chain data.

Overall, the dashboard demonstrates how interactive data visualization can simplify fertilizer supply analysis and support data-driven operational planning.`,

    keyFeatures: [
      {
        title: 'Dashboard Overview',
        description: 'Display key metrics for fertilizers, states covered, and tracked records',
      },
      {
        title: 'Fertilizer Ranking Analysis',
        description: 'Compare the five most-required fertilizers and the five least-available fertilizers',
      },
      {
        title: 'Year-Wise Comparison',
        description: 'Analyze fertilizer requirements versus availability across years',
      },
      {
        title: 'Month-Wise Trends',
        description: 'Visualize monthly requirement and availability patterns with interactive area charts',
      },
      {
        title: 'Interactive Data Table',
        description: 'Search, sort, and filter fertilizer records using AG Grid',
      },
      {
        title: 'Dynamic Filters',
        description: 'Update analytical visualizations based on selected products, states, and years',
      },
    ],

    techStackDetailed: [
      { name: 'React.js', role: 'Frontend UI Development' },
      { name: 'JavaScript (ES6)', role: 'Application Logic & Data Processing' },
      { name: 'Recharts', role: 'Data Visualization' },
      { name: 'AG Grid', role: 'Interactive Data Tables' },
      { name: 'CSS3', role: 'Styling & Responsive Layouts' },
      { name: 'JSON', role: 'Mock Data Source' },
      { name: 'Node.js & npm', role: 'Development Environment & Package Management' },
    ],

    screenshots: [
      { title: 'Supply Overview', description: 'Illustrative dashboard view for fertilizer supply analytics' },
      { title: 'Fertilizer Analysis', description: 'Illustrative view of product requirement and availability comparisons' },
      { title: 'Monthly Trends', description: 'Illustrative view of monthly fertilizer supply trends' },
      { title: 'Supply Records', description: 'Illustrative view of searchable and filterable fertilizer records' },
    ],

    challenges: [
      'Transforming structured fertilizer records into useful analytical visualizations.',
      'Implementing coordinated filters for product, state, and time-based comparisons.',
      'Presenting requirement and availability trends in clear, readable charts.',
      'Managing reusable chart components and shared data-processing logic.',
      'Designing a responsive dashboard with an interactive data table.',
    ],

    results: [
      'Developed a centralized dashboard for fertilizer supply chain analysis.',
      'Implemented interactive charts for requirement and availability comparisons.',
      'Added product, state, and time-based filtering for analytical exploration.',
      'Integrated AG Grid for searchable, sortable, and filterable records.',
      'Established a modular frontend foundation for future live-data integration.',
    ],
  },
  {
    slug: 'student-teacher-booking-appointment',
    title: 'Student–Teacher Appointment Booking System',
    category: 'Backend Development',
    eyebrow: 'Education & Appointment Management',
    shortDescription:
      'A role-based appointment booking API that enables students to connect with teachers, schedule appointments, and manage academic consultations.',
    description:
      'A backend application built with Node.js, Express.js, and MongoDB to manage student registration, teacher discovery, appointment scheduling, availability, messaging, and administrative approvals through secure RESTful APIs.',
    liveDemo: null,
    viewCode: 'https://github.com/mrsaffu/Student-Teacher-Booking-Appointment',
    heroImage: null,

    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs'],
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/mrsaffu/Student-Teacher-Booking-Appointment',
    order: 8,
    visualsLabel: 'Illustrative API Workflows',

    stats: [
      { value: '3 Roles', label: 'Role-Based Access' },
      { value: 'RESTful', label: 'API Architecture' },
      { value: 'JWT', label: 'Authentication' },
    ],

    goal: 'To simplify academic appointment scheduling by providing a centralized platform where students can connect with teachers, request consultations, manage appointments, and communicate efficiently.',

    overviewDetails: `The Student–Teacher Appointment Booking System is a backend application designed to streamline academic consultations through structured appointment scheduling and role-based management.

Built with Node.js, Express.js, and MongoDB, the application provides RESTful APIs for authentication, teacher discovery, appointment booking, availability management, messaging, and registration approvals.

The system supports three roles: Admin, Teacher, and Student. Administrators manage teacher records and approve student registrations. Students can search for teachers, book appointments, and send messages, while teachers can manage availability, review appointment requests, approve or cancel bookings, and respond to student inquiries.

JWT-based authentication and authorization middleware protect restricted API endpoints, while bcryptjs supports password hashing. Mongoose models organize users, appointments, messages, and availability records. The modular MVC architecture separates routes, controllers, models, middleware, and database configuration to improve maintainability.

Overall, the project provides a structured foundation for academic appointment management, helping reduce manual scheduling and improve coordination between students, teachers, and administrators.`,

    keyFeatures: [
      {
        title: 'Role-Based Authentication',
        description: 'JWT authentication and protected access for Admin, Teacher, and Student roles',
      },
      {
        title: 'Student Registration Approval',
        description: 'Manage student registrations through an administrator approval workflow',
      },
      {
        title: 'Teacher Management',
        description: 'Create, update, delete, and search teacher records',
      },
      {
        title: 'Appointment Scheduling',
        description: 'Allow students to request appointments and teachers to approve or cancel them',
      },
      {
        title: 'Availability Management',
        description: 'Enable teachers to configure their available appointment time slots',
      },
      {
        title: 'Messaging & Communication',
        description: 'Allow students to send messages to teachers and support academic coordination',
      },
    ],

    techStackDetailed: [
      { name: 'Node.js', role: 'Runtime Environment' },
      { name: 'Express.js', role: 'Backend Framework' },
      { name: 'MongoDB', role: 'Database' },
      { name: 'Mongoose', role: 'Data Modeling' },
      { name: 'JWT', role: 'Authentication & Authorization' },
      { name: 'bcryptjs', role: 'Password Hashing' },
      { name: 'Nodemon', role: 'Development Server' },
      { name: 'Postman', role: 'API Testing' },
    ],

    screenshots: [
      { title: 'Appointment API Overview', description: 'Illustrative view of backend operations across student, teacher, and administrator roles' },
      { title: 'Appointment Scheduling', description: 'Illustrative flow for teacher availability, appointment requests, and status changes' },
      { title: 'Role-Based Access', description: 'Illustrative view of protected API workflows and role-specific permissions' },
      { title: 'Consultation Coordination', description: 'Illustrative view of teacher discovery, appointments, and messaging workflows' },
    ],

    challenges: [
      'Implementing role-based authentication and authorization across protected API endpoints.',
      'Managing student registration approvals before granting access.',
      'Structuring appointment requests, teacher availability, and booking status transitions.',
      'Maintaining relationships between users, appointments, messages, and availability records.',
      'Organizing the backend using a modular MVC architecture for easier maintenance and extension.',
    ],

    results: [
      'Implemented RESTful APIs for student, teacher, and administrator workflows.',
      'Established JWT-based authentication and role-specific authorization.',
      'Developed appointment scheduling, approval, cancellation, and availability management workflows.',
      'Organized application data using dedicated MongoDB models.',
      'Documented API workflows and provided a structured approach to testing endpoints with Postman.',
    ],
  },

  {
    slug: 'second-hand-car-buying-application',
    title: 'Second-Hand Car Buying Application',
    category: 'Frontend Development',
    eyebrow: 'Automotive Marketplace Platform',
    shortDescription:
      'A used-car marketplace designed to help users explore vehicle listings, compare specifications, and connect with sellers.',
    description:
      'A web application for second-hand car discovery and buying, designed to organize vehicle listings, display car specifications and pricing, and simplify the process of finding suitable pre-owned vehicles through an intuitive interface.',
    liveDemo: null,
    viewCode: 'https://github.com/mrsaffu/Second-hand_Car_Buying_Application',
    heroImage: null,

    technologies: ['React', 'Vite', 'Tailwind CSS', 'Firebase Authentication', 'Firebase Firestore'],
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/mrsaffu/Second-hand_Car_Buying_Application',
    order: 9,
    visualsLabel: 'Illustrative Project Views',

    stats: [
      { value: 'User-Friendly', label: 'Browsing Experience' },
      { value: 'Vehicle Listings', label: 'Car Discovery' },
      { value: 'Firebase', label: 'Managed Cloud Services' },
    ],

    goal: 'To simplify second-hand car discovery by providing a centralized platform where users can explore vehicle listings, review important specifications, compare available options, and make informed purchasing decisions.',

    overviewDetails: `The Second-Hand Car Buying Application is a responsive used-car marketplace that supports both customer browsing and administrator listing workflows. Users can sign in, explore available vehicles, review car details, submit purchase requests, and track request status. Administrators can manage listings and review incoming requests from a dashboard.

The repository describes a React frontend built with Vite and Tailwind CSS. Firebase Authentication provides Google sign-in and role-aware access, while Firebase Firestore stores vehicle and purchase-request records. The project uses Firebase services directly rather than a custom Node.js or Express API.

The application separates the user and administrator experiences so each role can focus on the relevant vehicle and request workflows. Listing information, search and filtering, request status, and responsive layouts support the path from discovery to purchase enquiry.

The project’s objective is to make pre-owned vehicle discovery more organized while giving administrators a clear way to maintain listings and follow purchase requests. The local gallery images are labeled as illustrative views because no live deployment screenshot was available during this update.`,

    keyFeatures: [
      {
        title: 'Vehicle Listings',
        description: 'Browse available second-hand cars and review their listing information',
      },
      {
        title: 'Car Details',
        description: 'Review details for an individual car before submitting a purchase request',
      },
      {
        title: 'Vehicle Discovery',
        description: 'Provide a structured interface for browsing available cars',
      },
      {
        title: 'Search & Filtering',
        description: 'Narrow the vehicle list using the available marketplace search and filtering controls',
      },
      {
        title: 'Responsive Interface',
        description: 'Provide a consistent browsing experience across different screen sizes',
      },
      {
        title: 'Vehicle Data Management',
        description: 'Allow administrators to maintain car listings and review purchase requests',
      },
    ],

    techStackDetailed: [
      { name: 'React', role: 'Frontend UI' },
      { name: 'Vite', role: 'Development & Build Tool' },
      { name: 'Tailwind CSS', role: 'Styling' },
      { name: 'Firebase Authentication', role: 'Google Sign-In & Access' },
      { name: 'Firebase Firestore', role: 'Vehicle & Request Data' },
    ],

    screenshots: [
      { title: 'Marketplace Overview', description: 'Illustrative view of the customer vehicle discovery experience' },
      { title: 'Vehicle Listings', description: 'Illustrative view of listing summaries and search results' },
      { title: 'Vehicle Details', description: 'Illustrative vehicle information and purchase request view' },
      { title: 'Search & Filters', description: 'Illustrative view of vehicle search and available filter categories' },
    ],

    challenges: [
      'Organizing vehicle information into a clear and consistent listing structure.',
      'Designing an intuitive interface for browsing and evaluating used cars.',
      'Maintaining consistent presentation of vehicle specifications and pricing.',
      'Structuring application components for maintainability and future expansion.',
    ],

    results: [
      'Established a structured interface for second-hand car discovery.',
      'Organized vehicle information for easier browsing and evaluation.',
      'Created a foundation for extending marketplace functionality.',
      'Applied modern web development concepts to an automotive marketplace use case.',
    ],
  },
  {
    slug: 'safwan-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'Personal',
    eyebrow: 'Developer Portfolio & Project Showcase',
    shortDescription:
      'A responsive full-stack portfolio presenting projects, skills, experience, and contact options in one place.',
    description:
      'A full-stack portfolio application built to present development projects, skills, professional experience, and contact information through a responsive, accessible interface.',
    liveDemo: 'https://safcode.vercel.app/',
    viewCode: 'https://github.com/mrsaffu/safwan-dev-frontend',
    heroImage: null,
    technologies: ['React', 'Vite', 'React Router DOM', 'CSS Modules', 'Framer Motion', 'Lucide React', 'React Icons', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    featured: false,
    liveUrl: 'https://safcode.vercel.app/',
    githubUrl: 'https://github.com/mrsaffu/safwan-dev-frontend',
    order: 10,
    visualsLabel: 'Application Screenshots',
    goal:
      'Create a clear and maintainable home for project work, professional background, technical skills, and ways to get in touch.',
    overviewDetails: `The Personal Portfolio Website is a full-stack application that brings project work, skills, experience, and contact information together in one responsive site.

The frontend uses React, React Router, CSS Modules, and Framer Motion to organize pages into reusable sections and provide focused navigation and subtle transitions. A Node.js and Express API supplies project, skills, experience, and other portfolio content.

The application includes project listings and detail pages, searchable content, responsive layouts, accessible interaction states, and a dedicated contact flow. Its feature-based structure keeps page components and their styles organized for ongoing updates.`,
    keyFeatures: [
      {
        title: 'Project Showcase',
        description: 'Browse project summaries, technology stacks, and detailed case studies',
      },
      {
        title: 'Responsive Pages',
        description: 'Use the portfolio comfortably across desktop, tablet, and mobile',
      },
      {
        title: 'Content API',
        description: 'Serve portfolio sections from a Node.js and Express backend',
      },
      {
        title: 'Contact Flow',
        description: 'Reach out through the dedicated contact page and form',
      },
    ],
    techStackDetailed: [
      { name: 'React', role: 'Frontend' },
      { name: 'Vite', role: 'Development & Build Tool' },
      { name: 'React Router DOM', role: 'Navigation' },
      { name: 'CSS Modules', role: 'Styling' },
      { name: 'Framer Motion', role: 'Animation' },
      { name: 'Lucide React', role: 'Interface Icons' },
      { name: 'React Icons', role: 'Interface Icons' },
      { name: 'Node.js', role: 'Runtime' },
      { name: 'Express.js', role: 'API Framework' },
      { name: 'MongoDB & Mongoose', role: 'Portfolio Data Storage & Modeling' },
    ],
    screenshots: [
      { title: 'Homepage', description: 'Live portfolio homepage and introduction' },
      { title: 'Projects', description: 'Live project listing and discovery section' },
      { title: 'About', description: 'Professional background and experience section' },
      { title: 'Skills', description: 'Technical skills and capability overview' },
      { title: 'Contact', description: 'Contact information and enquiry form section' },
    ],
    challenges: [
      'Organizing multiple portfolio sections into a maintainable feature-based structure.',
      'Keeping the visual system consistent across routes and screen sizes.',
      'Connecting the frontend to API-driven content while preserving clear loading and error states.',
    ],
    results: [
      'Created a single destination for project and professional information.',
      'Added reusable page and interface components for ongoing content updates.',
      'Made the portfolio usable across desktop, tablet, and mobile screen sizes.',
    ],
  },
];

export const projectFilters = ['All Projects', 'Web Applications', 'APIs & Backend', 'Full Stack', 'Personal'];

export const projectStats = [
  { label: 'Projects Completed', value: '10+' },
  { label: 'Hands-on Development', value: '100%' },
  { label: 'Problem Solving', value: 'Real-world' },
];

export const developmentProcess = [
  { step: 1, title: 'Understand', description: 'Analyze requirements and define goals' },
  { step: 2, title: 'Plan', description: 'Design architecture and tech stack' },
  { step: 3, title: 'Build', description: 'Write clean, scalable and maintainable code' },
  { step: 4, title: 'Test', description: 'Ensure quality, security and performance' },
  { step: 5, title: 'Deploy', description: 'Launch and monitor for continuous improvement' },
];

export const technologiesUsed = [
  'JavaScript',
  'TypeScript',
  'HTML5',
  'CSS3',

  'React',
  'React Router',
  'Context API',
  'Redux Toolkit',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'Axios',
  'Chart.js',
  'Responsive Design',
  'Reusable Component Architecture',

  'Node.js',
  'Express.js',
  'REST APIs',
  'Mongoose',
  'MVC Architecture',
  'CRUD APIs',

  'JWT',
  'JWT Authentication',
  'Role-Based Access Control (RBAC)',
  'Protected Routes',
  'Authentication Middleware',
  'Authorization Middleware',
  'bcryptjs',
  'Environment-Based Configuration',

  'MongoDB',
  'MongoDB Atlas',
  'MongoDB Compass',
  'MySQL',

  'Docker',
  'Docker Compose',
  'AWS',
  'AWS EC2',
  'Vercel',
  'Render',

  'Git',
  'GitHub',
  'Postman',
  'VS Code',
  'npm',
  'dotenv',

  'SCORM 1.2',
  'LMS Integration',
  'localStorage',
  'Data Visualization',
  'Performance Optimization',
];

export default {
  projects,
  projectFilters,
  projectStats,
  developmentProcess,
  technologiesUsed,
};
