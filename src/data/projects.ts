import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "tinycommand",
    title: "TinyCommand",
    description: "Forms, workflows and AI agents in one login: describe what you need in plain English and it builds it for you to approve.",
    longDescription:
      "TinyCommand is a product for building forms, workflows, AI agents, email campaigns, lead lists and client portals from a plain-English description. At Instinct Innovations I work on its React frontend and on the services behind it: Spring Boot backend services, plus AWS Lambda functions that process work asynchronously through SQS queues.",
    technologies: ["React", "Spring Boot", "AWS Lambda", "AWS SQS", "REST API", "Microservices"],
    category: "fullstack",
    highlights: [
      "React frontend for a multi-product platform: forms, workflows, agents, email and portals",
      "Spring Boot backend services behind the product",
      "AWS Lambda functions fed by SQS queues for asynchronous work",
      "Built as part of a team at Instinct Innovations (source code is private)",
    ],
    imageUrl: "/projects/tinycommand.png",
    liveUrl: "https://tinycommand.com/",
    liveLabel: "Visit site",
  },
  {
    id: "frank-ross-pharmacy",
    title: "Frank Ross Pharmacy",
    description: "Online pharmacy storefront for a Kolkata pharmacy chain: browse medicines and care products, check a pincode, and order.",
    longDescription:
      "The customer-facing website for Frank Ross Pharmacy, an online medicine store in Kolkata. It covers product search, categories for medicines, personal care, baby care and nutrition, offers and combo deals, store locator, pincode-based delivery checks, login and cart. At Instinct Innovations I worked on its Next.js frontend.",
    technologies: ["Next.js", "React", "E-commerce", "Responsive UI"],
    category: "frontend",
    highlights: [
      "Next.js frontend for a live pharmacy storefront",
      "Search, category browsing, offers, cart and login flows",
      "Pincode check to choose a delivery location",
      "Built as part of a team at Instinct Innovations (source code is private)",
    ],
    imageUrl: "/projects/frank-ross.png",
    liveUrl: "https://frankrosspharmacy.com/",
    liveLabel: "Visit site",
  },
  {
    id: "retain",
    title: "Retain",
    description: "Spaced-repetition revision tracker: log what you study and it tells you what to revise each day.",
    longDescription:
      "A personal learning tracker built around spaced repetition. Topics live under subjects and can be nested, each with a question and a hidden answer; Retain schedules revisions with the FSRS memory model or fixed intervals. It is local-first, so it works offline and syncs across devices through a Spring Boot API, with passwordless sign-in by emailed code.",
    technologies: ["Spring Boot", "Java 21", "React", "TypeScript", "PostgreSQL", "Docker"],
    category: "fullstack",
    highlights: [
      "Adaptive FSRS scheduling or your own fixed intervals",
      "Local-first with IndexedDB: works offline and syncs across devices",
      "Passwordless sign-in with emailed one-time codes and HttpOnly session cookies",
      "Schedule, calendar, activity grid and recall insights",
      "Deployed on Vercel, Render and Neon, with integration and end-to-end tests",
    ],
    githubUrl: "https://github.com/anand-yv/retain",
    imageUrl: "/projects/retain.png",
    liveUrl: "https://retain-info.vercel.app",
  },
  {
    id: "health-assist-ai",
    title: "Health Assist AI",
    description: "Browser-based ML screening for diabetes, heart disease and Parkinson's. Models run on-device; nothing is sent anywhere.",
    longDescription:
      "An educational health-screening tool that runs three trained machine-learning models entirely in the browser, with no backend, database or data collection. Pick a condition, enter the measurements, and get a prediction with its probability, plus a chart showing where you land among the real patients in the dataset and the factors that drove the result. Models are retrained in Python and exported as weights for the React front end.",
    technologies: ["React", "TypeScript", "Vite", "Python", "Machine Learning", "GitHub Pages"],
    category: "frontend",
    highlights: [
      "Three models: Diabetes (Linear SVM, 77.3%), Heart disease (Logistic Regression, 82.0%), Parkinson's (Linear SVM, 87.2%)",
      "100% in-browser inference: no backend, nothing leaves your device",
      "Explains each result with a patient-distribution chart and top feature drivers",
      "Python retraining script exports weights; deployed to GitHub Pages via GitHub Actions",
    ],
    githubUrl: "https://github.com/anand-yv/Health-Assist-AI",
    imageUrl: "/projects/health-assist-ai.png",
    liveUrl: "https://anand-yv.github.io/Health-Assist-AI/",
  },
  {
    id: "rewear",
    title: "Rewear",
    description: "Offline Android wardrobe app that suggests an outfit for the day from clothes you forget about. Under 1 MB, no account, no ads.",
    longDescription:
      "An Android app that gets you wearing the clothes you already own. It suggests one outfit for today or tomorrow, often built around a forgotten piece, with the reason the colours work, and keeps a diary of what you wore. A photo of a piece is optional; when added, the background is removed on the phone with ML Kit and the colours are filled in. Everything stays on the phone. It goes online only for the optional Ask AI feature, which uses your own Gemini, Claude or OpenAI key.",
    technologies: ["Android", "Java", "SQLite", "ML Kit", "GitHub Actions"],
    category: "mobile",
    highlights: [
      "Rule-based colour matching that explains each suggestion",
      "Slide to swap just the shirt, pant or shoes",
      "About a 694 KB download, with one runtime library; CI enforces a 1 MB limit",
      "API keys are encrypted on the phone and left out of backups",
      "Unit-tested matching logic in plain Java, kept apart from Android code",
    ],
    githubUrl: "https://github.com/anand-yv/rewear",
    imageUrl: "/projects/rewear.png",
    liveUrl: "https://github.com/anand-yv/rewear/releases/latest",
    liveLabel: "Download APK",
  },
  {
    id: "screen-pulse",
    title: "Screen Pulse",
    description: "Ad-free, offline Android screen-time tracker with a Material-style UI. A 55 KB APK with no libraries and no internet permission.",
    longDescription:
      "An open-source Android app that shows how long you use your phone by day, week, month, quarter, year or a custom range. Android only keeps about nine days of usage data, so Screen Pulse syncs it into its own small SQLite database and keeps the history, even for apps you later uninstall. Everything is drawn with custom views, with no chart or UI libraries, and nothing ever leaves the phone.",
    technologies: ["Android", "Java", "SQLite", "Material Design", "UsageStatsManager", "R8"],
    category: "mobile",
    highlights: [
      "Interactive charts, a Material pie chart and a GitHub-style yearly activity calendar, all custom-drawn",
      "Keeps history beyond Android's 9-day limit, including uninstalled apps",
      "55 KB release APK with no dependencies and no INTERNET permission",
      "Daily-goal colours, light/dark themes, six accent colours, custom date ranges",
      "MIT licensed, with a written engineering rulebook (size budgets, privacy, UI and release checks)",
    ],
    githubUrl: "https://github.com/anand-yv/screen-pulse",
    imageUrl: "/projects/screen-pulse.png",
    liveUrl: "https://github.com/anand-yv/screen-pulse/releases/latest",
    liveLabel: "Download APK",
  },
  {
    id: "flight-booking",
    title: "Flight Booking System",
    description: "Full-stack flight booking platform with real-time seat selection and payment processing.",
    longDescription:
      "A comprehensive flight booking system built with Spring Boot backend and React frontend. Features include real-time seat availability, secure payment processing, booking management, and email notifications. The system handles concurrent bookings with optimistic locking and implements JWT-based authentication.",
    technologies: ["Spring Boot", "React", "PostgreSQL", "JWT", "REST API", "Docker"],
    category: "fullstack",
    highlights: [
      "RESTful API design with proper error handling",
      "PostgreSQL database with optimized queries",
      "JWT authentication and authorization",
      "Real-time seat availability updates",
      "Payment gateway integration",
    ],
    githubUrl: "https://github.com/anand-yv/Flight-Booking-System",
    // TODO: add an imageUrl screenshot and a liveUrl once there is a real demo.
  },
  {
    id: "video-streaming",
    title: "Video Streaming Platform",
    description: "Scalable video streaming service with adaptive bitrate streaming and user management.",
    longDescription:
      "A video streaming platform supporting adaptive bitrate streaming, user authentication, video upload, and playback. The backend handles video processing, transcoding, and CDN integration. Features include user profiles, watch history, recommendations, and admin dashboard.",
    technologies: ["Spring Boot", "React", "MongoDB", "FFmpeg", "AWS S3", "REST API"],
    category: "fullstack",
    highlights: [
      "Adaptive bitrate streaming implementation",
      "Video transcoding pipeline with FFmpeg",
      "Cloud storage integration (AWS S3)",
      "User authentication and authorization",
      "Scalable architecture for high traffic",
    ],
    githubUrl: "https://github.com/anand-yv/EngageVid",
    // TODO: add an imageUrl screenshot and a liveUrl once there is a real demo.
  },
  {
    id: "trendsift",
    title: "TrendSift Scraper",
    description: "Web scraping tool for trend analysis and data collection from multiple sources.",
    longDescription:
      "A sophisticated web scraping platform that collects and analyzes trends from various online sources. Features include scheduled scraping, data normalization, trend analysis, and export capabilities. Built with robust error handling, rate limiting, and respect for robots.txt.",
    technologies: ["Spring Boot", "Web Scraping", "PostgreSQL", "Scheduled Tasks", "REST API"],
    category: "backend",
    highlights: [
      "Multi-source web scraping with rate limiting",
      "Data normalization and storage",
      "Scheduled task execution",
      "Trend analysis algorithms",
      "RESTful API for data access",
    ],
    githubUrl: "https://github.com/anand-yv/twitter-trend-scrapper",
    // TODO: add an imageUrl screenshot and a liveUrl once there is a real demo.
  },
];
