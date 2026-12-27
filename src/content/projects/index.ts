import type { Project } from "./types";

/** Public portfolio entries are personal or learning projects only. */
export const projects: Project[] = [
  {
    slug: "kasambahayko",
    number: "01",
    title: "KasambahayKo",
    category: "Academic capstone",
    status: "published",
    featured: true,
    year: "Academic project",
    summary:
      "A marketplace platform connecting household employers with domestic service providers in the Philippines, with dedicated experiences for both sides of the platform.",
    role: "Independent full-stack developer",
    technologies: [
      "Next.js",
      "Express.js",
      "MySQL",
      "Tailwind CSS",
      "PrimeReact",
    ],
    links: {
      repository: "https://github.com/RommelMabiniJr/NextClientApp",
      backendRepository: "https://github.com/RommelMabiniJr/server-nextjs",
    },
    caseStudy: {
      context:
        "KasambahayKo started as an academic capstone exploring how a dedicated online marketplace could connect household employers with domestic service providers in the Philippines. The project covered both web and mobile experiences, with workflows designed around the needs of each user type.",
      problem:
        "The main challenge was supporting two sides of a marketplace without treating them as the same kind of user. Employers needed ways to publish jobs, review applicants, shortlist candidates, and manage bookings. Service providers needed a separate experience for finding opportunities, applying, and tracking their applications.",
      decisions:
        "I structured the application around separate employer and service-provider portals, backed by an Express.js API and a MySQL database. JWT-based authentication supported role-aware navigation and route handling. I also kept the backend responsible for the application's data and business operations rather than placing everything inside the frontend.",
      implementation:
        "I developed most of the application across its frontend and backend, including the user portals, authentication flows, job posting and application workflows, administrative panel, API endpoints, and database schema. The project also included mobile implementation, video-calling functionality, and document-verification workflows for requirements such as NBI and Barangay Clearance.",
      outcome:
        "The project reached a working development and demonstration state, covering the main marketplace workflows across its web and mobile experiences. Video calling and document verification were implemented as part of the demonstrated application. It was not released as a production service, so the project should be viewed as a completed academic application rather than a live marketplace.",
      reflections:
        "If I continued developing it, I'd revisit authorization and validation, strengthen automated test coverage, and conduct a more extensive security and usability review. I'd also look at how the different application experiences could be maintained and evolved as the platform grows.",
    },
    coverImage: "/images/kasambahayko/cover.webp",
    screenshots: [
      {
        src: "/images/kasambahayko/employer-view.webp",
        alt: "Employer dashboard showing applicants for a posted household service job, with options to review and select candidates",
        caption: "Reviewing Job Applicants",
      },
      {
        src: "/images/kasambahayko/employee-view.webp",
        alt: "Service provider dashboard displaying jobs the provider has applied for and their application statuses",
        caption: "Tracking Job Applications",
      },
    ],
  },
  {
    slug: "resume-builder",
    number: "02",
    title: "Resume Builder",
    category: "Personal project",
    status: "published",
    featured: true,
    year: "Personal project (2026)",
    summary:
      "A customizable resume editor that lets users fill in their information and see it applied to a ready-made document template through a live preview.",
    role: "Independent developer",
    technologies: [
      "React",
      "TypeScript",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
    ],
    links: {
      demo: "https://cv-builder.rommelbrillantesmabinijr.workers.dev/",
      repository: "https://github.com/RommelMabiniJr/cv-builder",
    },
    caseStudy: {
      context:
        "I originally built this because I wanted a resume editor for myself. As the idea developed, I wanted to make it useful beyond my own needs: something lightweight where another person could enter their details, customize the content, and see everything in an existing resume template without having to start from a blank page or look for a reference.",
      problem:
        "Creating a resume involves more than collecting information. Users also need to think about how that information fits into a document. I wanted to make that process easier by keeping the editing experience and the resulting document visible together.",
      decisions:
        "I used React and TypeScript to organize the interface into reusable components and keep the data structure predictable. React Hook Form handles form state, while Zod provides a schema-based approach to validating user input. The resume content is kept separate from its presentation so the same information can be reflected in the document preview.",
      implementation:
        "Built the structured editing experience, form inputs, validation, and live resume preview. The application provides a ready-made template that users can populate and customize, allowing them to see how their information looks as they edit it.",
      outcome:
        "The application developed from a personal resume-building tool into a usable editor with a customizable template and live document preview. Users can enter their information and see the resulting resume without having to assemble the layout themselves.",
      reflections:
        "I'd continue improving the editing experience and expand the available customization options. I'd also keep refining the document output, especially around layout consistency and how the resume behaves when prepared for printing.",
    },
    coverImage: "/images/resume-builder/cover.webp",
  },
  {
    slug: "weather-app",
    number: "03",
    title: "PanaHone",
    category: "Personal project",
    status: "published",
    featured: true,
    year: "Personal project (2025)",
    summary:
      "A city-based weather application that retrieves current conditions and hourly forecasts through the Visual Crossing Weather API.",
    role: "Independent developer",
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "REST API",
    ],
    links: {
      demo: "https://rommelmabinijr.github.io/Weather-App/",
      repository: "https://github.com/RommelMabiniJr/Weather-App",
    },
    caseStudy: {
      context:
        "I wanted to build a weather application that could look up different cities rather than relying on a single fixed location. It was also an opportunity to work with a real weather API and turn its responses into something people could understand at a glance.",
      problem:
        "The interesting part wasn't just displaying a temperature. The application needed to retrieve information for a selected city, interpret the returned weather data, and present current conditions alongside an hourly forecast in a readable interface.",
      decisions:
        "I used the Visual Crossing Weather API as the data source and vanilla JavaScript to handle requests and update the interface. During development, I worked with the actual API responses. For the deployed demo, I intentionally used a static response that mimics the returned data structure instead of exposing my API credentials or allowing public usage to consume my API quota.",
      implementation:
        "Built the city-search interaction, API integration during development, weather data handling, and interface updates for current conditions and hourly forecasts. The interface also responds to the reported weather conditions to make the displayed information easier to recognize.",
      outcome:
        "The project worked with the real Visual Crossing API during development. The public demo uses representative static weather data, allowing visitors to explore the interface without making requests against my private API credentials.",
      reflections:
        "If I revisited the deployment, I'd consider a small server-side endpoint or another secure way to handle API requests. I'd also improve loading and error states, input validation, and the application's behavior when a location cannot be found or a request fails.",
    },
    coverImage: "/images/weather-app/cover.webp",
  },
  {
    slug: "battleship",
    number: "04",
    title: "Battleship",
    category: "Learning project",
    status: "published",
    featured: false,
    year: "Personal project (2026)",
    summary:
      "A browser-based Battleship game built with modular JavaScript, with an emphasis on test-driven development and testing game logic independently.",
    role: "Independent developer",
    technologies: [
      "JavaScript",
      "Jest",
      "Babel",
    ],
    links: {
      repository:
        "https://github.com/RommelMabiniJr/TOP---Battleship/tree/feat/battleship-implementation",
    },
    caseStudy: {
      context:
        "I wanted to build Battleship while practicing test-driven development as part of the actual development process, rather than treating tests as something to add after the application was already written.",
      problem:
        "The game has several connected rules and states: ships occupy positions on a board, attacks affect those positions, and the game needs to keep track of hits, misses, and whether a ship has been sunk. I wanted to keep those rules manageable and testable without tying them directly to the browser interface.",
      decisions:
        "I separated the game into modules for ships, gameboards, and players. I used Jest to test the core behavior and practiced deciding which logic deserved direct tests, which behavior could be covered through other tests, and where additional testing would provide useful confidence.",
      implementation:
        "Implemented ship behavior, gameboard management, player interactions, and the core attack mechanics, including hit and miss tracking. Jest was used to verify important game rules, while Babel supported the JavaScript module setup.",
      outcome:
        "The result was a browser game supported by modular game logic and automated tests. More importantly, it gave me practical experience using tests throughout development and thinking about test coverage in terms of meaningful behavior rather than simply trying to test everything.",
      reflections:
        "I'd expand the edge-case coverage, improve the feedback provided during gameplay, and revisit areas where the game logic and interface could be separated further. I'd also continue refining my judgment about which behaviors are most valuable to test directly.",
    },
  },
  {
    slug: "cashion-landing-page",
    number: "05",
    title: "Cashion Landing Page",
    category: "Course project",
    status: "published",
    featured: false,
    year: "Course project",
    summary:
      "A fictional clothing-brand landing page designed in Figma and implemented with HTML, CSS, and JavaScript, with a focus on the desktop layout.",
    role: "Independent designer and developer",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Figma",
    ],
    links: {
      demo: "https://rommeljr.bitbucket.io/FE2/",
      repository:
        "https://bitbucket.org/rommeljr/mabinirommel-activities-ai31/src/FE3/",
    },
    caseStudy: {
      context:
        "Cashion was an opportunity to create a visual identity for a fictional clothing brand and carry that design into a working webpage. I started in Figma, where I planned the page's layout and visual direction before moving into implementation.",
      problem:
        "I wanted the landing page to present the brand and its clothing collection in a cohesive way. The challenge was translating the original design into a webpage while keeping the different sections visually connected.",
      decisions:
        "I designed the page in Figma first, then recreated the layout using HTML, CSS, and JavaScript. I focused on the desktop presentation and the visual arrangement of the brand information, collection, and supporting sections.",
      implementation:
        "Designed the interface and implemented the Home, About, Collection, and Contact sections. The page includes clothing categories such as T-shirts, jackets, and polos, along with brand information and partner store details.",
      outcome:
        "The project resulted in a designed and implemented desktop landing page. It represents an earlier stage of my frontend development, when I was learning how to translate a visual design into a working interface using core web technologies. The current implementation is desktop-focused and is not mobile-responsive.",
      reflections:
        "If I revisited the project, I'd start by improving the responsive layout rather than simply scaling down the desktop design. I'd also refine spacing, typography, accessibility, and consistency across different screen sizes.",
    },
    coverImage: "/images/cashion/cover.webp",
  },
  {
    slug: "tic-tac-toe",
    number: "06",
    title: "Tic Tac Toe",
    category: "Personal project",
    status: "published",
    featured: false,
    year: "Personal project",
    summary:
      "A browser-based Tic Tac Toe game with local multiplayer, player-versus-AI mode, and an AI opponent using minimax with alpha-beta pruning.",
    role: "Independent developer",
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "ES Modules",
    ],
    links: {
      demo: "https://rommelmabinijr.github.io/Tic-Tac-Toe/",
      repository:
        "https://github.com/RommelMabiniJr/Tic-Tac-Toe/tree/temp",
    },
    caseStudy: {
      context:
        "Tic Tac Toe started with a familiar game, but I wanted to take it beyond a basic two-player implementation. I added different game modes, player customization, and an AI opponent to make the project more interesting to build.",
      problem:
        "Supporting both local multiplayer and a computer opponent meant keeping track of the board, active player, game outcome, and round scores. The AI also needed a way to evaluate possible moves instead of simply choosing a random empty cell.",
      decisions:
        "I organized the application into separate parts for gameboard management, player behavior, display logic, and the AI opponent. The AI uses minimax with alpha-beta pruning to evaluate possible moves and avoid exploring branches that no longer need to be considered.",
      implementation:
        "Implemented local two-player and player-versus-AI modes, player names, switchable X and O roles, turn handling, and validation for occupied cells. The game checks rows, columns, and diagonals for wins, detects ties, and tracks scores across multiple rounds.",
      outcome:
        "The result is a playable browser game with both local multiplayer and an AI opponent. It gave me an opportunity to work with modular JavaScript, game-state management, and recursive decision-making through an algorithm more involved than the usual game rules.",
      reflections:
        "I'd add more automated tests for game-state transitions and AI behavior, improve the separation between display and game logic, and review edge cases around restarting and continuing rounds.",
    },
    coverImage: "/images/tic-tac-toe/cover.webp",
  },
  {
  slug: "calculator",
  number: "07",
  title: "Calculator",
  category: "Personal project",
  status: "published",
  featured: false,
  year: "Personal project",
  summary:
    "A calculator interface designed from scratch and implemented with vanilla JavaScript, exploring the connection between visual design and user interaction.",
  role: "Independent designer and developer",
  technologies: [
    "JavaScript",
    "HTML",
    "CSS",
  ],
  links: {
    demo:
      "https://htmlpreview.github.io/?https://github.com/RommelMabiniJr/Calculator/blob/main/index.html",
    repository:
      "https://github.com/RommelMabiniJr/Calculator",
  },
  caseStudy: {
    context:
      "I wanted to design a calculator interface of my own instead of relying on a standard layout. The project was as much about the visual presentation as it was about connecting the interface to working JavaScript behavior.",
    problem:
      "The challenge was turning a custom visual design into an interactive calculator. The buttons, display, and keyboard input all needed to work together, while the application also had to keep track of the current calculation.",
    decisions:
      "I designed the interface myself and used plain HTML, CSS, and JavaScript to build it. Keeping the implementation framework-free gave me direct control over the layout, styling, and interaction logic.",
    implementation:
      "Created the calculator's visual layout, display, button styling, and interaction handling. I also worked on connecting user input and keyboard interactions to the underlying arithmetic behavior.",
    outcome:
      "The project established the custom interface and an early implementation of the calculator interactions. Some calculation behaviors are still unreliable, so I consider it an unfinished experiment rather than a dependable calculator.",
    reflections:
      "I'd revisit the calculation logic and how input state is managed, especially when handling chained operations and decimal values. I'd also add tests for arithmetic behavior and edge cases before considering the calculator complete.",
  },
  coverImage: "/images/calculator/cover.webp",
},
];

export const publishedProjects = projects.filter((project) => project.status === "published");
export const featuredProjects = publishedProjects.filter((project) => project.featured);
export function getProjectBySlug(slug: string) {
  return publishedProjects.find((project) => project.slug === slug);
}
