/*
  All project content lives here. The cards and the case-study pop-ups on the
  home page are both built from this list, in this order.

  To add a project, copy a block, change the values and save. Fields:

    id           short unique slug; also the link: index.html#project-<id>
    featured     true = big cards at the top, false = "Other projects"
    title        card and pop-up heading
    context      who it was for (small label above the title)
    summary      one or two lines for the card
    result       one line for the card
    tools        list of tags
    problem      case study: what needed solving
    built        case study: list of what I made
    teamBuilt    optional, for team projects: what the whole team made
    outcome      case study: what happened (a sentence or two)
    note         optional small print, shown once there are screenshots
    links        optional [{ label, href, card }]; card: true also shows it on the card
    video        optional YouTube video id
    screenshots  optional [{ src, alt, width, height, caption }]
    thumb        optional { src, alt } for the card image (720x450 works well)
    art          drawing used on the card until there is a thumb:
                 "line", "document", "dashboard", "scatter" or "process"
    pending      text for the placeholder shown while screenshots is empty

  Search for TODO(Ghali) to find everything that still needs your input.
*/

const PROJECTS = [
  /* ---------- Featured: data, AI and analysis ---------- */
  {
    id: "erie-leading-index",
    featured: true,
    title: "ERIE Leading Index: automated economic data pipeline",
    context: "Economic Research Institute of Erie",
    summary:
      "Automated collection, cleaning, validation and refresh of economic indicators for a public quarterly index.",
    result: "Published and credited, Fall 2026 edition",
    tools: ["Python", "Excel", "Power BI", "DAX"],
    problem:
      "The ERIE Leading Index and the ERIE Guide to the Erie Economy draw on regional, state and national economic indicators. That data has to be collected, cleaned and checked before each update can be published.",
    built: [
      "Automated collection of regional, state and national indicators",
      "Automated cleaning and validation of the incoming data",
      "Automated refresh of the data behind the published index and guide",
      "Helped design and build the institute's website, where the reports are published",
    ],
    outcome:
      "The pipeline feeds the publicly published ERIE Leading Index and ERIE Guide to the Erie Economy. I'm credited on the ERIE Leading Index, Fall 2026 edition.",
    links: [
      { label: "Fall 2026 report", href: "https://eriedata.bd.psu.edu/files/2026/12/ELI-41-Fall-2026.Final_.pdf", card: true },
      { label: "ERIE website", href: "https://eriedata.bd.psu.edu/", card: true },
    ],
    // TODO(Ghali): 1-2 chart screenshots from the published report, e.g.
    // { src: "assets/images/eli-chart.webp", alt: "What the chart shows", width: 1400, height: 800 }
    screenshots: [],
    art: "line",
    pending: "Charts from the published report coming soon",
  },
  {
    id: "bid-assistant",
    featured: true,
    title: "AI bid-document assistant",
    context: "Federal Resources Corporation",
    summary: "An LLM tool that summarizes government bid documents and drafts customer emails.",
    result: "About 10 hours a week saved for the sales team",
    tools: ["LLM APIs", "Prompt engineering", "Python"],
    problem:
      "A federal technology sales team works from government bid documents. Reading them and writing the customer emails that follow took hours out of every week.",
    built: [
      "An LLM-powered assistant that summarizes government bid documents",
      "Email drafting, so customer messages start from a draft",
      "Deployment to the sales team, who use it in their own work",
    ],
    outcome: "The assistant saves the team about 10 hours a week.",
    note: "Screenshots use sample documents; no client data.",
    links: [],
    // TODO(Ghali): demo screenshot or short GIF made with sample data (no client documents)
    screenshots: [],
    art: "document",
    pending: "Demo coming soon, using sample documents and no client data",
  },
  {
    id: "power-bi-dashboard",
    featured: true,
    title: "University-wide Power BI dashboard",
    context: "Penn State Behrend IT",
    summary:
      "Enrollment, finance, housing and degree data combined in one place for faculty and committees.",
    result: "30% faster report generation",
    tools: ["Power BI", "DAX", "Data modeling"],
    problem:
      "Faculty and committees needed enrollment, finance, housing and degree data in one place, and departments' reports took longer to produce than they had to.",
    built: [
      "One Power BI dashboard covering enrollment, finance, housing and degrees",
      "The data model and DAX measures behind it",
      "Automated reporting and data refresh for departments",
    ],
    outcome:
      "The dashboard is used by faculty and committees, and report-generation time dropped by 30%.",
    links: [],
    // TODO(Ghali): dashboard screenshot with sensitive numbers blurred
    screenshots: [],
    art: "dashboard",
    pending: "Dashboard screenshot coming soon",
  },
  {
    id: "aircraft-prices",
    featured: true,
    title: "What drives used aircraft prices?",
    context: "Regression analysis",
    summary: "A regression on 195 aircraft and 9 factors to find what moves the price of a used plane.",
    result: "R² ≈ 0.94, with robust standard errors",
    tools: ["Python", "pandas", "statsmodels", "Google Colab"],
    problem:
      "Plenty of things could explain the price of a used aircraft. The question was which factors matter, and by how much.",
    built: [
      "A regression model on 195 aircraft and 9 factors",
      "Model diagnostics, which showed heteroskedasticity",
      "Robust standard errors to correct for it",
    ],
    // TODO(Ghali): add one sentence naming the factors that mattered most
    outcome: "The model reached an R² of about 0.94.",
    // TODO(Ghali): link to the notebook or GitHub repo, e.g.
    // links: [{ label: "Notebook", href: "https://...", card: true }],
    links: [],
    // TODO(Ghali): coefficient chart
    screenshots: [],
    art: "scatter",
    pending: "Coefficient chart coming soon",
  },
  {
    id: "waldameer",
    featured: true,
    title: "Business and systems analysis client project",
    context: "Waldameer Park & Water World",
    summary: "Process models, requirements, a data model and an AI-integration business case.",
    result: "13 deliverables, from project charter to change-management plan",
    tools: ["BPMN", "ERD", "Requirements elicitation", "Financial modeling"],
    // TODO(Ghali): add one sentence on the specific process or problem the client had
    problem:
      "The project covered a full analysis: map how the work runs today, define what should change, and make the financial case for it.",
    built: [
      "BPMN as-is and to-be process models",
      "ERD and data dictionary",
      "Business requirements document (BRD) with MoSCoW prioritization",
      "AI-integration business case with ROI, NPV and payback",
      "Project charter and change-management plan",
    ],
    outcome: "13 deliverables, from the project charter through to the change-management plan.",
    links: [],
    // TODO(Ghali): 1-2 diagram images (BPMN and/or ERD)
    screenshots: [],
    art: "process",
    pending: "Diagrams coming soon",
  },

  /* ---------- Other projects ---------- */
  {
    id: "websites",
    featured: false,
    title: "Client Websites",
    context: "Scope House and Kalam",
    summary:
      "Designed and developed modern retail websites for Scope House and Kalam, focused on responsive design, e‑commerce functionality, and strong brand presentation.",
    result: "Storefronts for two real retail brands",
    tools: ["HTML", "CSS", "JavaScript", "Next.js", "Shopify Liquid"],
    problem:
      "Scope House sells sneakers and apparel, and Kalam is a clothing brand. Both needed an online store that shows the products clearly and works well on a phone.",
    built: [
      "Retail website layouts and responsive front-end components",
      "Helped structure the storefront and product experience",
      "Clearer user flow and visual presentation",
    ],
    outcome: "Storefronts for two real businesses, built around each brand's own look.",
    links: [
      { label: "Scope House", href: "https://scope-house.com", card: true },
      // TODO(Ghali): kalamkulture.com fails to load (HTTPS handshake error, checked Dec 30, 2026).
      // The domain points at two hosts at once. Once it loads again, uncomment this line:
      // { label: "Kalam", href: "https://kalamkulture.com", card: true },
    ],
    thumb: { src: "assets/images/scope-house-thumb.webp", alt: "Scope House store home page" },
    screenshots: [
      {
        src: "assets/images/scope-house.webp",
        alt: "Scope House home page with a New Season, New Energy banner and shop buttons",
        width: 1400,
        height: 694,
        caption: "Scope House",
      },
      {
        src: "assets/images/kalam-storefront.webp",
        alt: "Kalam home page with store navigation above a photo of the shop front",
        width: 1400,
        height: 735,
        caption: "Kalam",
      },
    ],
  },
  {
    id: "bone-checker",
    featured: false,
    title: "BoneChecker",
    context: "Capstone with HD Forensics",
    summary:
      "Web and mobile app for forensic professionals that uses machine learning to identify and distinguish human from non-human bones in the field.",
    result: "Poster at the 2025 Fasenmyer Engineering Design Conference",
    tools: ["Python", "React Native", "Expo Go", "Node.js", "MongoDB"],
    problem:
      "HD Forensics is called in to identify bones reported to the police, and most of those calls turn out to be animal remains.",
    built: [
      "Model training on 2D and 3D scans, and evaluation with domain experts",
      "Data preprocessing and augmentation",
      "A simple UI flow for field use, with the model tuned to run well on mobile",
    ],
    teamBuilt: [
      "A mobile app: take or upload a photo and get a human or non-human result with a confidence score",
      "Seven ConvNeXt models, one to sort the bone type and six to decide human or non-human, with a separate CNN as a double check",
      "A web app where admins mark each result correct or incorrect",
    ],
    outcome:
      "Built by a four-person student team, sponsored by HD Forensics, with a poster at the 2025 Richard J. Fasenmyer Engineering Design Conference.",
    links: [
      { label: "Demo video", href: "https://www.youtube.com/watch?v=aYTcQ3O4AQk", card: true },
      {
        label: "School page",
        href: "https://sites.psu.edu/behrendseniordesign/2025/04/30/bone-checker-ai-assisted-bone-identifier/",
      },
      { label: "GitHub profile", href: "https://github.com/GhaliO" },
    ],
    video: "aYTcQ3O4AQk",
    thumb: { src: "assets/images/bonechecker-thumb.webp", alt: "BoneChecker logo with a bone under a magnifying glass" },
    screenshots: [
      {
        src: "assets/images/bonechecker-poster.webp",
        alt: "BoneChecker conference poster with system design, app screens and model diagrams",
        width: 2000,
        height: 1500,
        caption: "Conference poster",
      },
    ],
  },
  {
    id: "groovecircle",
    featured: false,
    title: "GrooveCircle",
    context: "Team web app",
    summary:
      "Spotify OAuth chatroom with MongoDB user storage and playlist sync. The app connects music and people by letting users log in with Spotify, share playlists, and interact in real time.",
    result: "Spotify login, playlist sync and live chat in one app",
    tools: ["Node.js", "Express", "MongoDB", "Spotify API", "JWT/OAuth", "GitHub Actions"],
    problem: "The goal was one place where music lovers can share playlists and talk about them.",
    built: [
      "Sign-in with Spotify OAuth",
      "Database design in MongoDB and the CRUD endpoints",
      "Chatroom features and logging",
    ],
    teamBuilt: ["One app with Spotify login, playlist sync and real-time chat"],
    outcome: "Users sign in with Spotify, chat in rooms and sync playlists in the same app.",
    links: [{ label: "GitHub profile", href: "https://github.com/GhaliO" }],
    thumb: { src: "assets/images/groovecircle-thumb.webp", alt: "GrooveCircle start screen" },
    screenshots: [
      {
        src: "assets/images/groovecircle-home.webp",
        alt: "GrooveCircle start screen with a headphones logo and a Click to Groove button",
        width: 1216,
        height: 631,
      },
    ],
  },
  {
    id: "stocktipper",
    featured: false,
    title: "StockTipper",
    context: "Machine learning",
    summary: "ML classifier for short-term AAPL direction; tested with simulated trades.",
    result: "Three model types compared, then tested with simulated trades",
    tools: ["Python", "Streamlit", "scikit-learn", "Keras"],
    problem: "Can price history and technical indicators say anything useful about where AAPL goes next?",
    built: [
      "Features from OHLC price data and technical indicators",
      "Logistic regression, SVM and a shallow neural network in Keras",
      "Evaluation on accuracy and RMSE/MSE, with simulated trades as a sanity check",
      "A Streamlit app that shows predicted and actual prices side by side",
    ],
    outcome: "A working comparison of the models, with the assumptions and limitations written down.",
    links: [
      // TODO(Ghali): if github.com/GhaliO/StockTripper is this project, link it here as "Code" with card: true
      { label: "GitHub profile", href: "https://github.com/GhaliO" },
    ],
    thumb: { src: "assets/images/stocktipper-thumb.webp", alt: "StockTipper chart of predicted and actual closing prices" },
    screenshots: [
      {
        src: "assets/images/stocktipper-results.webp",
        alt: "StockTipper results page with predicted and actual prices and a line chart comparing closing prices",
        width: 1363,
        height: 919,
      },
    ],
  },
  {
    id: "rps",
    featured: false,
    title: "RPS Gesture Recognition",
    context: "Solo, coding competition",
    summary: "Interactive game using real-time hand tracking (MediaPipe).",
    result: "Reads rock, paper and scissors from a live camera feed",
    tools: ["Python", "MediaPipe", "OpenCV"],
    problem: "Play rock, paper, scissors on camera and have the computer read the hands and keep score.",
    built: [
      "Hand tracking with MediaPipe, using 21 landmarks per frame",
      "Simple geometric rules that turn those landmarks into rock, paper or scissors",
      "Game flow and on-screen feedback, tuned for low latency",
    ],
    outcome: "A playable game that recognizes gestures in real time, including a multiplayer mode. I built it on my own during a coding competition.",
    links: [
      // TODO(Ghali): if github.com/GhaliO/Team16_RPS is this project, link it here as "Code" with card: true
      { label: "GitHub profile", href: "https://github.com/GhaliO" },
    ],
    thumb: { src: "assets/images/rps-thumb.webp", alt: "Rock, paper, scissors game tracking two players' hands" },
    screenshots: [
      {
        src: "assets/images/rps-multiplayer.webp",
        alt: "Multiplayer round with hand landmarks drawn on two players and the score beside the video",
        width: 1400,
        height: 801,
      },
    ],
  },
];
