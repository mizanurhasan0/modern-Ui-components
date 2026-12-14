export const caseStudies = [
  {
    slug: "sales-crm",
    number: "01",
    title: "Sales CRM Workspace",
    category: "SaaS · Sales operations",
    role: "Lead frontend engineer",
    period: "Jan 2024 – Present",
    summary:
      "A CRM workspace for sales teams handling lead pipelines, detailed records, and live operational workflows.",
    challenge:
      "Sales teams needed to process leads across several pipeline views while keeping records, tasks, email workflows, and status changes in one place.",
    ownership:
      "I led the Next.js admin interface: realtime lead boards, authentication flows, data-heavy screens, and integrations with the platform APIs. Backend services and infrastructure were part of the wider team’s platform.",
    delivery: [
      "Multiple lead pipeline views with live updates and detailed lead records.",
      "Configurable data tables for sorting, filtering, grouping, columns, and bulk actions.",
      "Role-aware admin workflows, tasks, calendar, documents, and reporting interfaces.",
    ],
    engineering: [
      {
        title: "Client and server state",
        detail:
          "The frontend uses Zustand for interface state and TanStack Query for server data, keeping table controls and fetched records separate.",
      },
      {
        title: "Realtime operations",
        detail:
          "Socket.io updates feed notifications and live pipeline changes into the admin experience.",
      },
      {
        title: "Platform integration",
        detail:
          "The Next.js interface connects to Node.js services backed by MongoDB and Redis, with tenant roles and configurable pipeline stages.",
      },
    ],
    flow: ["Lead enters", "Pipeline view", "Team action", "Live update"],
    evidence:
      "The delivered work includes the admin interface and its operational workflows. Usage and business impact figures have not been independently verified for this showcase.",
    availability:
      "Private product. A permitted walkthrough can be discussed during an interview; source code is not public.",
    tags: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Socket.io"],
    screenshots: [
      { src: "/work/sales-crm/01_CRM_Login.png", alt: "Sales CRM sign-in screen", caption: "Sign-in" },
      { src: "/work/sales-crm/02_Leads_Management.png", alt: "Lead management table with pipeline records", caption: "Lead management" },
      { src: "/work/sales-crm/03_VoIP_Servers.png", alt: "VoIP server operations dashboard", caption: "VoIP servers" },
      { src: "/work/sales-crm/04_Security_Monitoring.png", alt: "Security monitoring dashboard", caption: "Security monitoring" },
      { src: "/work/sales-crm/05_Email_Inbox.png", alt: "CRM email inbox and message view", caption: "Email inbox" },
      { src: "/work/sales-crm/06_Lead_Details.png", alt: "Lead record details and activity history", caption: "Lead details" },
      { src: "/work/sales-crm/07_Telegram_Bot.png", alt: "Telegram bot integration settings", caption: "Telegram integration" },
      { src: "/work/sales-crm/08_Layout_Configuration.png", alt: "Workspace layout configuration controls", caption: "Layout configuration" },
      { src: "/work/sales-crm/09_User_Management.png", alt: "User and role management screen", caption: "User management" },
      { src: "/work/sales-crm/10_Server_Management.png", alt: "Server management screen", caption: "Server management" },
    ],
  },
  {
    slug: "multi-vendor-marketplace",
    number: "02",
    title: "Multi-Vendor Marketplace",
    category: "Marketplace · Social commerce",
    role: "Full-stack product engineer",
    period: "May 2025 – Aug 2026",
    summary:
      "A multi-vendor marketplace connecting sellers, promoters, and shoppers through storefront and operations portals.",
    challenge:
      "Sellers needed to manage products and orders; promoters needed shops, links, and commissions; shoppers needed a coherent path from discovery to checkout.",
    ownership:
      "I worked across the customer storefront, promoter experience, admin and seller portals, and the NestJS marketplace API.",
    delivery: [
      "Catalog, product, cart, and checkout flows in the customer storefront.",
      "Promoter shops and links with attribution, commission, wallet, and payout workflows.",
      "Seller and admin tools for catalog, inventory, orders, roles, and reporting.",
    ],
    engineering: [
      {
        title: "One commerce data source",
        detail:
          "A modular NestJS API coordinates users, catalog, orders, commissions, wallets, and admin configuration across the portals.",
      },
      {
        title: "Portal-specific interfaces",
        detail:
          "Next.js storefront and operations interfaces use TanStack Query with Zustand or Redux for server cache and local UI state.",
      },
      {
        title: "Access and updates",
        detail:
          "Role policies, JWT and Firebase authentication, and Socket.io notifications support the different seller, promoter, shopper, and admin workflows.",
      },
    ],
    flow: ["Seller lists", "Promoter shares", "Shopper buys", "Order and commission"],
    evidence:
      "The product includes separate storefront, admin, partner, and API demos. Adoption, conversion, and revenue outcomes have not been verified for this showcase.",
    availability:
      "Public product demos exist; this page keeps the case study within Component Lab. A walkthrough can be shared during an interview.",
    tags: ["Next.js", "NestJS", "TypeScript", "MongoDB", "Redis"],
    screenshots: [
      { src: "/work/multi-vendor-marketplace/warm_marketplace_home_living_homepage.png", alt: "Home and living marketplace storefront homepage", caption: "Storefront" },
      { src: "/work/multi-vendor-marketplace/modern_creator_shopping_dashboard.png", alt: "Creator shopping feed with product cards and earnings", caption: "Creator shopping" },
      { src: "/work/multi-vendor-marketplace/modern_e_commerce_products_dashboard.png", alt: "Marketplace product catalog and inventory dashboard", caption: "Product catalog" },
      { src: "/work/multi-vendor-marketplace/modern_marketplace_admin_dashboard.png", alt: "Marketplace administration analytics dashboard", caption: "Admin overview" },
      { src: "/work/multi-vendor-marketplace/professional_profile_dashboard.png", alt: "Creator public profile dashboard", caption: "Creator profile" },
    ],
  },
  {
    slug: "cartpos",
    number: "03",
    title: "CartPOS",
    category: "Retail · Multi-store point of sale",
    role: "Full-stack engineer",
    period: "2022",
    summary:
      "A multi-store point-of-sale and inventory platform where superadmins manage organizations, admins run a store, and cashiers sell from a POS screen.",
    challenge:
      "Retail teams needed one system for selling at the counter, tracking stock, handling refunds, and reviewing performance, with each person seeing only what their role allows and changes appearing without a page refresh.",
    ownership:
      "I built the full stack: the React 19 interface, the Express REST and Socket.IO API, the MongoDB data model, and the Docker-based setup with demo seed scripts. Permissions are enforced on the server, not only hidden in the UI.",
    delivery: [
      "Three roles (Superadmin, Admin, Cashier) with API-level permission checks, plus organization management where superadmins create stores and their admins.",
      "A cashier POS screen with product search, categories, cart, payment, and printable bills, backed by bills, refunds, and searchable sales history.",
      "Inventory with categories, add, edit, and restock flows, store and platform dashboards with charts, and self-service profile and password changes.",
    ],
    engineering: [
      {
        title: "Authorization on the server",
        detail:
          "JWT authentication, bcrypt password hashing, and rate limiting protect the API, and every route checks the caller’s role so the UI is never the only gate.",
      },
      {
        title: "Realtime updates",
        detail:
          "Socket.IO pushes changes to connected clients, while Redux Toolkit holds client state and Axios handles REST calls from the Vite-built React app.",
      },
      {
        title: "Data and local setup",
        detail:
          "Mongoose models back stores, users, products, bills, and expenses, with MongoDB 8 in Docker, an init script that creates a superadmin, and seed scripts for demo data.",
      },
    ],
    flow: ["Superadmin creates store", "Admin stocks inventory", "Cashier rings up sale", "Bills, refunds, and charts"],
    evidence:
      "The project is a working full-stack application, shown here with screens captured for each role. It has about 204 frontend and 60 backend source files. User counts, deployment details, and performance results are not claimed.",
    availability:
      "Source code is not published on this site. A role-by-role walkthrough can be shared during an interview.",
    tags: ["React 19", "Node.js", "Express", "MongoDB", "Socket.IO"],
    stack: [
      {
        group: "Frontend",
        items: [
          "React 19",
          "Vite 8",
          "React Router 7",
          "Redux Toolkit",
          "Tailwind CSS 4",
          "React Hook Form",
          "React Hot Toast",
          "Axios",
          "Socket.IO client",
          "ApexCharts",
          "react-to-print",
          "ESLint (Airbnb)",
        ],
      },
      {
        group: "Backend",
        items: [
          "Node.js",
          "Express 5",
          "MongoDB",
          "Mongoose 9",
          "Socket.IO",
          "JWT",
          "bcrypt",
          "express-rate-limit",
          "cookie-parser",
          "CORS",
          "Nodemailer",
          "web-push",
          "Orama search",
          "Babel",
          "Jest",
          "Supertest",
          "Nginx config",
        ],
      },
      {
        group: "Infrastructure",
        items: ["MongoDB 8 in Docker", "Superadmin init script", "Demo seed scripts"],
      },
    ],
    screenshots: [
      { src: "/work/cartpos/01_Login.png", alt: "CartPOS sign-in screen", caption: "Sign-in" },
      { src: "/work/cartpos/02_Superadmin_Dashboard.png", alt: "Superadmin platform dashboard with store totals and a store list", caption: "Superadmin · Platform dashboard" },
      { src: "/work/cartpos/03_Organizations.png", alt: "Organizations table listing each store, its owner, and status", caption: "Superadmin · Organizations" },
      { src: "/work/cartpos/04_Admin_Dashboard.png", alt: "Store admin dashboard with sales and purchase overview, a sales chart, and top items", caption: "Admin · Store dashboard" },
      { src: "/work/cartpos/05_Inventory.png", alt: "Inventory table with stock levels, prices, and restock and add item actions", caption: "Admin · Inventory" },
      { src: "/work/cartpos/06_Cashier_POS.png", alt: "Cashier point-of-sale screen with a product grid and a bill containing four items", caption: "Cashier · POS sales screen" },
      { src: "/work/cartpos/07_Sales_History.png", alt: "Sales history table filtered by day, week, month, and year", caption: "Admin · Sales history" },
      { src: "/work/cartpos/08_Accounts.png", alt: "Accounts page with money received and money spent charts and a transaction table", caption: "Admin · Accounts" },
      { src: "/work/cartpos/09_Store_Users.png", alt: "Store users management table", caption: "Admin · Store users" },
    ],
  },
  {
    slug: "workgrid",
    number: "04",
    title: "Workgrid",
    category: "SaaS · Project management",
    role: "Full-stack engineer",
    period: "2023",
    summary:
      "A project-management workspace that combines sprint and task tracking, team chat, video calls, and notifications, with owner, admin, and member roles.",
    challenge:
      "Teams juggling tasks in one tool and conversations in another lose context. They needed planning, discussion, and alerts in one workspace, with access that matches each person’s role.",
    ownership:
      "I built the React 19 client and the Express 5 API with its Socket.IO and peer-signalling servers. The backend started from an MIT-licensed REST boilerplate, which I moved to Express 5, Mongoose 9, Orama search, and HTTP/2, adding validation and bug fixes.",
    delivery: [
      "Spaces and projects with task lists grouped into backlog, bug, and sprint sections, covering status, priority, estimates, story points, due dates, time tracking, subtasks, and bulk actions.",
      "A task detail panel with activity history, rich-text descriptions, and per-user notifications that can be marked read or archived.",
      "Direct and project chats with reactions plus voice and video calls, a members screen with an invite link and access levels, and light and dark themes.",
    ],
    engineering: [
      {
        title: "Roles and sessions",
        detail:
          "Owner, admin, and member roles control what each person sees and manages. Login issues a JWT in an HTTP-only cookie that lasts 7 days, or 30 with remember me, and passwords are hashed with bcrypt.",
      },
      {
        title: "Realtime and calls",
        detail:
          "Socket.IO delivers chat messages, reactions, and notifications. Video and voice calls use PeerJS with a peer signalling server, and chat HTML is sanitised against an allow-list before it is stored.",
      },
      {
        title: "Search and data",
        detail:
          "Mongoose models on MongoDB back projects, tasks, sprints, chats, and notifications. An Orama search index is persisted to disk, and the repo ships a Postman collection and demo seed scripts.",
      },
    ],
    flow: ["Owner sets up spaces", "Team plans sprints and tasks", "Chat and calls in context", "Notifications keep everyone in sync"],
    evidence:
      "The project is a working full-stack application, shown here with screens captured for each role. It has roughly 255 frontend and 73 backend source files. User counts, deployment details, and performance results are not claimed.",
    availability:
      "Source code is not published on this site. A role-by-role walkthrough can be shared during an interview.",
    tags: ["React 19", "Node.js", "Express", "MongoDB", "Socket.IO"],
    stack: [
      {
        group: "Frontend",
        items: [
          "React 19",
          "Vite 8",
          "React Router 7",
          "Redux Toolkit",
          "Tailwind CSS 4",
          "React Hook Form",
          "React Select",
          "React Quill",
          "react-markdown",
          "Axios",
          "Socket.IO client",
          "PeerJS",
          "Lucide icons",
          "Vitest",
          "Testing Library",
          "ESLint (jsx-a11y)",
        ],
      },
      {
        group: "Backend",
        items: [
          "Node.js 24",
          "Express 5",
          "MongoDB",
          "Mongoose 9",
          "Socket.IO 4",
          "PeerJS server",
          "JWT",
          "bcrypt",
          "sanitize-html",
          "Nodemailer",
          "web-push",
          "Orama search",
          "Babel",
          "Nginx config",
        ],
      },
    ],
    screenshots: [
      { src: "/work/workgrid/01_Sign_In.png", alt: "Workgrid sign-in screen", caption: "Sign-in" },
      { src: "/work/workgrid/02_Owner_Project_Tasks.png", alt: "Owner view of a project with backlog and bug task lists showing status, assignee, due date, estimate, and priority", caption: "Owner · Project task lists" },
      { src: "/work/workgrid/03_Task_Details.png", alt: "Task detail side panel with status, story points, dates, priority, time tracking, and description", caption: "Task details" },
      { src: "/work/workgrid/04_Owner_Members_Roles.png", alt: "Settings dialog with an invite link and a members table with access levels", caption: "Owner · Members and access levels" },
      { src: "/work/workgrid/05_Notifications.png", alt: "Notifications inbox with a task detail panel", caption: "Notifications" },
      { src: "/work/workgrid/06_Team_Chat.png", alt: "Direct message conversation with call and video buttons", caption: "Team chat and calls" },
      { src: "/work/workgrid/07_Dark_Mode.png", alt: "Project task lists in dark mode", caption: "Dark mode" },
      { src: "/work/workgrid/08_Admin_Mobile_Project.png", alt: "Admin view of the Mobile App Launch project with its folders and task lists", caption: "Admin · Project folders" },
      { src: "/work/workgrid/09_Member_View.png", alt: "Member view showing only the projects assigned to that member", caption: "Member · Assigned projects" },
    ],
  },
  {
    slug: "pdf-editor-x",
    number: "05",
    title: "PDF Editor X",
    category: "Productivity · Local-first PDF editor",
    role: "Product engineer",
    period: "2026 – Present",
    summary:
      "A PDF editor that runs entirely in the browser. Click existing text to change it, add notes, shapes and signatures, rearrange pages and export a new PDF, without the file ever leaving the device.",
    challenge:
      "Most online PDF editors upload documents to a server for processing, which is a privacy and compliance risk for contracts, IDs, medical records and legal documents. Editing had to happen with no upload, no server-side processing and no telemetry, while still covering text edits, page management, OCR and export.",
    ownership:
      "I designed and built the whole application: the editor canvas, the text extraction and overlay editing model, the export engine, OCR, and the test suite.",
    delivery: [
      "Click-to-edit existing text, extracted as line-level blocks with font, size and colour inferred from the original.",
      "A region tool that lifts any rectangular area of a page, with its text and graphics, and moves, copies, rotates or deletes it.",
      "Text, images, shapes, freehand pen and drawn signatures, plus content moved between pages.",
      "Page management for reorder, rotate, duplicate, delete and blank pages, applied in place in the original document.",
      "Undo and redo, keyboard shortcuts, clipboard, thumbnails, light and dark themes, unsaved-changes warnings and session saving.",
      "Bangla script, custom fonts embedded as subsets on export, and OCR for scanned pages.",
    ],
    engineering: [
      {
        title: "Three engines, one model",
        detail:
          "PDF.js renders, an immutable overlay model holds every edit, and pdf-lib writes the output. The original file is never modified, and both engines sit behind interfaces, so another renderer or exporter can replace them without touching the UI.",
      },
      {
        title: "One action layer",
        detail:
          "Every edit passes through one set of actions instead of components writing to the document stores themselves, which keeps history, selection and the unsaved flag consistent by construction.",
      },
      {
        title: "Three coordinate spaces",
        detail:
          "PDF user space, the base view and the display view are mapped through each other, with a page's own /Rotate handled separately from the rotation a user adds. Tests export rotated documents, render them and check pixels.",
      },
      {
        title: "Text extraction pipeline",
        detail:
          "Raw PDF.js text runs are clustered into line-level blocks by baseline and split at wide gaps, font or size changes, and overprinted duplicates, so table columns stay separate blocks.",
      },
      {
        title: "Colour from pixels",
        detail:
          "The mask colour comes from a quantised dominant colour sampled in a ring outside the text box, and the text colour from the highest-contrast pixels inside it.",
      },
      {
        title: "One layout engine",
        detail:
          "The same wrapping, alignment and spacing code lays out text for the on-screen canvas and the PDF exporter. Only the measuring function differs, so the export stays close to the editor view.",
      },
    ],
    flow: ["Open PDF", "PDF.js renders", "Overlay model edits", "pdf-lib exports"],
    deepDives: [
      {
        label: "Performance",
        title: "Loaded only when it is needed",
        items: [
          {
            title: "Heavy libraries on demand",
            detail:
              "pdf-lib and fontkit are imported when a document is opened or exported. PDF.js, Konva and Tesseract are lazy too, so none of them load on the start screen.",
          },
          {
            title: "Bounded canvas memory",
            detail:
              "Rendered pages sit in a small least-recently-used cache. An evicted canvas shrinks to 0×0 so the browser can free it, and one render is capped at about 16 million pixels.",
          },
          {
            title: "Rendered as you scroll",
            detail:
              "Page slots and thumbnails share observers that mount and render them only near the viewport, so a long document does not render every page up front.",
          },
          {
            title: "Cheap undo history",
            detail:
              "Each history entry is an immutable snapshot of the edit model, and unchanged elements are shared between entries. Typing, nudging and slider changes merge into one step, the file itself is never copied, and the history keeps 200 entries.",
          },
          {
            title: "Cacheable assets",
            detail:
              "Fonts, the PDF.js worker and the OCR core and language data total about 41 MB. They are fetched only when used and carry long-lived cache headers.",
          },
          {
            title: "File-size guards",
            detail:
              "Documents above 40 MB warn before they open, and documents above 100 MB are refused.",
          },
        ],
      },
      {
        label: "Testing",
        title: "Tests that look at the result",
        items: [
          {
            title: "14 Vitest suites",
            detail:
              "About 2,700 lines cover unit logic, store actions and coordinate math, with adversarial cases for malformed text and edge-case geometry.",
          },
          {
            title: "Pixel-level export checks",
            detail:
              "Integration tests run the real export pipeline, render the resulting PDF with @napi-rs/canvas and assert on pixels. That is how moved regions and rotated pages are verified.",
          },
          {
            title: "Six sample documents",
            detail:
              "Rotated, scanned, Bangla-English, multipage, image and text samples are generated by script, ship with the app as demo documents, and are reused as test fixtures.",
          },
        ],
      },
      {
        label: "Privacy",
        title: "Nothing leaves the device",
        items: [
          {
            title: "No server processing",
            detail:
              "There is no upload and no telemetry. A document is read, edited and exported in the browser, and is written to IndexedDB only when the user saves a session.",
          },
          {
            title: "Served from one origin",
            detail:
              "The PDF.js worker, fonts, OCR WebAssembly core and language data are bundled and served by the app itself. No CDN is contacted.",
          },
          {
            title: "Stated limits",
            detail:
              "Edited text is exported as a coloured mask with new text drawn over it, not as a rewrite of the PDF's text objects. The project documents this, warns against using it for redaction, and compares the licensing trade-offs of every realistic route to true replacement.",
          },
        ],
      },
    ],
    evidence:
      "The project is a working application at version 0.1.0, with about 9,000 lines of strict TypeScript and 2,700 lines of tests. User numbers and performance results are not claimed.",
    availability:
      "In active development. A walkthrough can be shared during an interview.",
    tags: ["Next.js", "TypeScript", "Zustand", "PDF.js", "pdf-lib"],
    stack: [
      {
        group: "Frontend",
        items: ["Next.js 15", "React 19", "TypeScript 5", "Zustand 5", "Konva + react-konva", "Tailwind CSS 3", "Radix UI", "Zod"],
      },
      {
        group: "PDF and fonts",
        items: ["PDF.js 4.10", "pdf-lib", "@pdf-lib/fontkit", "Fontsource"],
      },
      {
        group: "OCR",
        items: ["Tesseract.js 5"],
      },
      {
        group: "Testing",
        items: ["Vitest 2", "Testing Library", "@napi-rs/canvas"],
      },
    ],
    screenshots: [
      { src: "/work/pdf-editor-x/01_Start_Screen.png", alt: "PDF Editor X start screen with a drop zone and six sample documents", caption: "Start" },
      { src: "/work/pdf-editor-x/02_Click_To_Edit_Text.png", alt: "A line of the Quarterly Report re-worded and recoloured, selected, with its font, size and colour in the properties panel", caption: "Click to edit" },
      { src: "/work/pdf-editor-x/03_Global_Font.png", alt: "The whole page redrawn in Montserrat after one global font change", caption: "Global font" },
      { src: "/work/pdf-editor-x/04_Region_Moved.png", alt: "A yellow callout captured as a region and dragged to the other side of the page", caption: "Region moved" },
      { src: "/work/pdf-editor-x/05_Text_Shapes_Signature.png", alt: "A red review note, a blue arrow pointing at the notice line, the moved callout and a drawn signature", caption: "Annotations" },
      { src: "/work/pdf-editor-x/06_Signature_Pad.png", alt: "The Add signature dialog with a blue stroke drawn on its pad", caption: "Signature" },
      { src: "/work/pdf-editor-x/07_Page_Management.png", alt: "Page thumbnails with a blank page, a duplicated page and a rotated page, and rotate, duplicate and delete controls", caption: "Pages" },
      { src: "/work/pdf-editor-x/08_Keyboard_Shortcuts.png", alt: "The Keyboard shortcuts dialog listing general, editing, tool and view shortcuts", caption: "Shortcuts" },
      { src: "/work/pdf-editor-x/09_OCR.png", alt: "The Recognise text dialog for a scanned invoice, with its page picker and accuracy notice", caption: "OCR" },
      { src: "/work/pdf-editor-x/10_Bangla_And_English.png", alt: "A document mixing Bangla script and English in the editor", caption: "Bangla and English" },
      { src: "/work/pdf-editor-x/11_Light_Mode.png", alt: "The editor in its light theme", caption: "Light mode" },
      { src: "/work/pdf-editor-x/12_Export.png", alt: "The PDF exported confirmation after exporting from the browser", caption: "Export" },
    ],
  },
] as const;

export type CaseStudy = (typeof caseStudies)[number];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

/** Case studies kept at the end of the site's project lists, whatever their dates say. */
const LISTED_LAST: readonly string[] = ["pdf-editor-x"];

/**
 * The order the home page and the About page list studies in: newest first by the first year written in the
 * period, ties keeping this file's order, with the `LISTED_LAST` studies after the rest.
 */
export function caseStudiesNewestFirst(): CaseStudy[] {
  const listedLast = (study: CaseStudy) => Number(LISTED_LAST.includes(study.slug));
  const startYear = (study: CaseStudy) => Number(study.period.match(/\d{4}/)?.[0] ?? 0);
  return [...caseStudies].sort((a, b) => listedLast(a) - listedLast(b) || startYear(b) - startYear(a));
}
