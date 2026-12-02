import { additionalCategories, additionalCourses, additionalInstructors } from "./expansion.mjs";

export const categories = [
  { slug: "web-development", title: "Web Development", description: "Build and structure applications for the web." },
  { slug: "devops", title: "DevOps", description: "Package and run development environments consistently." },
  { slug: "programming-languages", title: "Programming Languages", description: "Use language features to communicate intent and catch mistakes." },
  ...additionalCategories,
];

export const instructor = {
  slug: "vertex-editorial",
  name: "Vertex Editorial",
  expertise: ["Web development", "DevOps", "TypeScript"],
  bio: [
    "Vertex Editorial curates public tutorials and writes independent practice notes.",
    "Each lesson credits its original video publisher. The publishers are not affiliated with Vertex.",
  ],
};

export const instructors = [instructor, ...additionalInstructors];

const documentation = (title, description, url) => ({ type: "documentation", title, description, url });
const outcome = (icon, title, description) => ({ icon, title, description });

export const courses = [
  {
    slug: "nextjs-app-development",
    category: "web-development",
    title: "Next.js App Development",
    summary: "Start with file-based routing, then follow a full-stack project to see how routes, data and deployment fit together.",
    level: "beginner",
    color: "#28384d",
    outcomes: [
      outcome("route", "Map routes to files", "Recognize how application folders and layouts shape URLs."),
      outcome("layers", "Separate server and client work", "Identify which parts of an application need browser state and which can render on the server."),
    ],
    modules: [
      {
        slug: "framework-fundamentals",
        title: "Framework fundamentals",
        summary: "Build a vocabulary for routing and rendering before starting a larger project.",
        lessons: [
          {
            slug: "nextjs-routing-and-rendering",
            title: "Understand Next.js routing and rendering",
            videoId: "Sklc_fQBmcs",
            notes: [
              "Use this short overview to connect URLs, data fetching, and rendering. The tutorial predates the current App Router, so treat its Pages Router code as historical rather than copying the file names into a new app.",
              "Practice: sketch one layout shared by two routes, then use the current App Router guide to map those routes to folders and page files.",
            ],
            keyPoints: ["Distinguish a route from a shared layout.", "Compare rendering approaches without assuming one fits every page."],
            resources: [documentation("Next.js App Router", "Use the current conventions for pages and layouts.", "https://nextjs.org/docs/app")],
          },
        ],
      },
      {
        slug: "full-stack-project",
        title: "A full-stack project in practice",
        summary: "Trace a project through setup, application features, and deployment.",
        lessons: [
          {
            slug: "nextjs-full-stack-project",
            title: "Trace a full-stack Next.js project",
            videoId: "wm5gMKuwSYk",
            notes: [
              "Instead of reproducing the entire demo on your first pass, follow one feature from its route to the data it reads and the UI it renders.",
              "Compare the tutorial's framework and dependency versions with your own before copying patterns. Write down what must be configured on the server before you try deployment.",
            ],
            keyPoints: ["Trace a feature across route, data, and UI boundaries.", "Review hosting and environment expectations before deploying."],
            resources: [documentation("Next.js production checklist", "Compare the project against the current deployment guidance.", "https://nextjs.org/docs/app/guides/production-checklist")],
          },
        ],
      },
    ],
  },
  {
    slug: "docker-essentials",
    category: "devops",
    title: "Docker Essentials",
    summary: "Learn what images and containers do, then use Compose to describe a multi-service development environment.",
    level: "beginner",
    color: "#13505f",
    outcomes: [
      outcome("box", "Work with images and containers", "Explain the relationship between a Dockerfile, an image, and a running container."),
      outcome("layers", "Describe related services", "Use a Compose file to capture service setup in one place."),
    ],
    modules: [
      {
        slug: "container-basics",
        title: "Container fundamentals",
        summary: "Separate the build artifact from the process it starts.",
        lessons: [
          {
            slug: "docker-images-and-containers",
            title: "Work with Docker images and containers",
            videoId: "3c-iBn73dDE",
            notes: [
              "Treat an image as a packaged template and a container as a running instance with its own lifecycle. A port must be published before another process on your host can normally reach that service.",
              "Practice: run a tutorial container, inspect its logs, stop it, and explain which artifacts still exist afterward.",
            ],
            keyPoints: ["Separate build-time and run-time behavior.", "Use container logs and port mappings when diagnosing a local run."],
            resources: [documentation("Docker Get Started", "Follow the official image and container exercises.", "https://docs.docker.com/get-started/")],
          },
        ],
      },
      {
        slug: "compose-workflows",
        title: "Multi-service Compose workflows",
        summary: "Move repeated container setup into a shared configuration.",
        lessons: [
          {
            slug: "docker-compose-multi-service",
            title: "Run related services with Docker Compose",
            videoId: "DM65_JyGxCo",
            notes: [
              "Review the tutorial's Compose example as a reproducible description of related services. Look for each service's image, published ports, and settings that should differ between machines.",
              "Practice: use docker compose config to inspect your resolved configuration before bringing services up. Keep machine-specific secrets out of the committed file.",
            ],
            keyPoints: ["Name separately managed services in Compose.", "Inspect the resolved configuration before starting the stack."],
            resources: [documentation("Docker Compose", "Read the current Compose commands and file specification.", "https://docs.docker.com/compose/")],
          },
        ],
      },
    ],
  },
  {
    slug: "typescript-fundamentals",
    category: "programming-languages",
    title: "TypeScript Fundamentals",
    summary: "Get comfortable with TypeScript's type system, then practice modeling data and reusable code.",
    level: "beginner",
    color: "#234775",
    outcomes: [
      outcome("code", "Model values with types", "Use inference and annotations to make function inputs and outputs clear."),
      outcome("layers", "Express alternatives and relationships", "Use narrowing and generics where they make the contract more precise."),
    ],
    modules: [
      {
        slug: "types-and-inference",
        title: "Types and inference",
        summary: "Learn where types help and where inference already communicates enough.",
        lessons: [
          {
            slug: "typescript-type-system-overview",
            title: "Read and write basic TypeScript types",
            videoId: "ahCwqrYpIuM",
            notes: [
              "Think of a type as a promise about what a value can be. The compiler can often infer that promise from a starting value, so not every variable needs an explicit annotation.",
              "Practice: make a function accept two different shapes and let the compiler guide you to a safe way to distinguish them.",
            ],
            keyPoints: ["Read inferred types before adding annotations.", "Remember that type declarations do not validate JSON at runtime."],
            resources: [documentation("TypeScript everyday types", "Review inference, object types, and unions in the handbook.", "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html")],
          },
        ],
      },
      {
        slug: "practical-type-modeling",
        title: "Practical type modeling",
        summary: "Work through a longer guided tutorial with reusable patterns in mind.",
        lessons: [
          {
            slug: "typescript-guided-practice",
            title: "Practice TypeScript in a guided project",
            videoId: "30LWjhZzg50",
            notes: [
              "Use the longer tutorial as a reference and stop after each new concept to build a small example. For a generic function, check whether callers retain useful information about the input type in the output.",
              "Practice: model a success and failure result with a shared discriminant. Confirm the type checker rejects access to the success value in the failure branch.",
            ],
            keyPoints: ["Narrow union types before reading branch-specific properties.", "Use generics to preserve a relationship, not just to avoid writing a concrete type."],
            resources: [documentation("TypeScript narrowing", "Review how TypeScript narrows values inside conditionals.", "https://www.typescriptlang.org/docs/handbook/2/narrowing.html")],
          },
        ],
      },
    ],
  },
  ...additionalCourses,
];

export const lessons = courses.flatMap((course) => course.modules.flatMap((module) => module.lessons));
