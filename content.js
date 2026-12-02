/* =====================================================================
   ✿  CONTENT FILE — EDIT ONLY THIS FILE TO UPDATE YOUR PORTFOLIO  ✿
   ---------------------------------------------------------------------
   Rules to remember:
   • Text goes between quotes:  "like this"
   • Every item in a list ends with a comma:  { ... },
   • To add an item, copy one { ... }, block and paste it below.
   • To remove an item, delete its whole { ... }, block.
   • Images: upload the picture into the "images" folder, then write
     "images/your-file-name.jpg"
   • Links: put the full address, e.g. "https://drive.google.com/..."
     Leave link as "" to hide the button.
   ===================================================================== */

const CONTENT = {

  /* ---------- 1. BASIC INFO ---------- */
  name: "Sofia Nur Ahda",
  nickname: "Sofia",
  photo: "images/profile.jpg",
  roles: ["Data Analyst", "Researcher", "Information Systems", "Report Storyteller"],
  location: "Banjarmasin, Indonesia",
  status: "Open to opportunities",      // small badge in the hero; "" to hide
  intro:
    "I help messy numbers become clear stories — cleaning, validating and visualising data, then turning it into reports and publications people actually read.",
  cvLink: "",                           // link to your CV PDF (e.g. Google Drive). "" hides the button

  /* ---------- 2. CONTACT ---------- */
  email: "sofianurahda@gmail.com",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sofianurahda/" },
    { label: "Email",    url: "mailto:sofianurahda@gmail.com" },
    // { label: "GitHub", url: "https://github.com/sofianurahda" },
    // { label: "Instagram", url: "https://instagram.com/..." },
  ],

  /* ---------- 3. ABOUT ---------- */
  about: [
    "Hi! I'm an Information Systems graduate (GPA 3.73/4.00) and a full-scholarship Master of Information Technology student at INTI International University, Malaysia.",
    "My data journey has taken me through BPS-Statistics Indonesia, Bank Indonesia, PT PLN (Persero) and HAFECS — from food-price monitoring and survey back-checks to official city publications.",
    "I love the moment a cleaned dataset finally makes sense. I work mostly in Python, SQL, Excel and Power BI, with a soft spot for machine learning and explainable AI.",
  ],
  funFacts: [
    { emoji: "🎓", text: "Exchange student at UNAIR & INTI Malaysia" },
    { emoji: "🏆", text: "Best Abstract Award, ICETSD 2026" },
    { emoji: "📚", text: "Paper accepted in JNTETI (Sinta 2)" },
  ],
  stats: [
    { number: "4",    label: "data internships" },
    { number: "20+",  label: "reports produced" },
    { number: "3",    label: "research papers" },
    { number: "3.73", label: "bachelor's GPA" },
  ],

  /* ---------- 4. EXPERIENCE (newest first) ---------- */
  experience: [
    {
      role: "Professional Intern, Data Processing",
      org: "BPS-Statistics Indonesia · Banjarmasin",
      date: "2026 – Present",
      current: true,
      points: [
        "Manage the preparation of official 2026 publications such as Statistik Daerah Kota Banjarmasin and Indikator Kesejahteraan Kota Banjarmasin.",
        "Process, tabulate and validate survey and administrative data; prepare tables, charts and analytical narratives.",
        "Coordinate with subject-matter teams to keep figures consistent and deliver on schedule.",
      ],
    },
    {
      role: "Customer Data Analyst Intern",
      org: "PT PLN (Persero) · Banjarmasin",
      date: "Jul – Aug 2026",
      points: [
        "Collected and processed customer arrears and Electricity Information System (EIS) data for operational analysis and reporting.",
        "Performed daily data cleaning, coordinate and kWh adjustments, and documentation to keep data accurate.",
      ],
    },
    {
      role: "Data & Statistics Intern",
      org: "Bank Indonesia · South Kalimantan Office",
      date: "May – Jun 2026",
      points: [
        "Validated strategic food-price data across daily, weekly and monthly cycles for regional inflation analysis.",
        "Quality control and back-checking for 100 Consumer Survey and 88 Retail Sales Survey respondents.",
        "Built PANTAU, a Laravel/MySQL prototype for centralised economic data governance.",
      ],
    },
    {
      role: "Junior Researcher Intern",
      org: "HAFECS · Yayasan Hasnur Centre",
      date: "Jul – Dec 2025",
      points: [
        "Programme evaluation and data analysis using survey and programme data.",
        "Contributed evidence-based analysis to the HAFECS Strategic Plan.",
        "Produced 20+ reports, data visualisations and infographics for stakeholders.",
      ],
    },
  ],

  /* ---------- 5. PROJECTS ----------
     category must be one of the words in projectFilters (except "All") */
  projectFilters: ["All", "Machine Learning", "Systems", "Reports"],
  projects: [
    {
      title: "Wildfire Risk Zoning",
      category: "Machine Learning",
      image: "images/wildfire.jpg",
      highlight: "Silhouette 0.858",
      description: "Tested K-Means with k = 2–7 to find wildfire risk patterns. A four-cluster model revealed distinct risk regimes, including a critical high-risk zone.",
      tools: ["Python", "K-Means", "GIS"],
      link: "",
    },
    {
      title: "Stroke Risk Prediction",
      category: "Machine Learning",
      image: "images/stroke-models.jpg",
      highlight: "~95% accuracy",
      description: "Compared five classifiers; Logistic Regression, Random Forest and XGBoost each neared 95%. XGBoost was chosen for consistent performance.",
      tools: ["Python", "XGBoost", "scikit-learn"],
      link: "",
    },
    {
      title: "Smart Study-Group Builder",
      category: "Machine Learning",
      image: "images/study-group.jpg",
      highlight: "Greedy algorithm",
      description: "A Python system that forms balanced, comfortable study groups by weighing academic scores against students' blacklist preferences.",
      tools: ["Python", "Pandas", "Colab"],
      link: "",
    },
    {
      title: "PANTAU — Economic Data Hub",
      category: "Systems",
      image: "images/dfd.jpg",
      highlight: "Laravel + MySQL",
      description: "Prototype built at Bank Indonesia for centralised economic data with access control, dashboards, Excel import and audit logging.",
      tools: ["Laravel", "MySQL", "System Design"],
      link: "",
    },
    {
      title: "UX Design Project",
      category: "Systems",
      image: "images/ux-design.jpg",
      highlight: "Mobile UI",
      description: "User-experience design for a mobile app, from user flow to high-fidelity screens.",
      tools: ["UX Design", "Mobile UI"],
      link: "",
    },
    {
      title: "HAFECS Evaluation Reports",
      category: "Reports",
      image: "images/report-evaluasi.jpg",
      highlight: "20+ outputs",
      description: "Research and evaluation reports from survey and monitoring data, analysing programme effectiveness and participant feedback.",
      tools: ["Excel", "Python", "Word"],
      link: "",
    },
    {
      title: "Strategic Plan 2026–2029",
      category: "Reports",
      image: "images/strategic-plan.jpg",
      highlight: "Copywriting",
      description: "Turned vision, mission, priority programmes and impact narratives into a clear, professional institutional strategic plan.",
      tools: ["Report Writing", "Analysis"],
      link: "",
    },
  ],

  /* ---------- 6. GALLERY (report covers, posters, certificates…) ---------- */
  gallery: [
    { image: "images/report-kegiatan.jpg",  caption: "Activity Report 2025" },
    { image: "images/report-bootcamp.jpg",  caption: "Bootcamp 2025 Report" },
    { image: "images/report-highlight.jpg", caption: "HAFECS Highlight" },
    { image: "images/webinar.jpg",          caption: "Bibliometric Webinar" },
    { image: "images/report-paud.jpg",      caption: "Survey: PAUD Technical Guidance" },
    { image: "images/report-bimtek.jpg",    caption: "Survey: Principals' BIMTEK" },
    { image: "images/report-steam.jpg",     caption: "Survey: STEAM in Action" },
    { image: "images/stroke-eda.jpg",       caption: "Stroke dataset EDA" },
  ],

  /* ---------- 7. RESEARCH & AWARDS ---------- */
  research: [
    { title: "Paper accepted — JNTETI (Sinta 2)", note: "Machine learning with explainable AI" },
    { title: "ICODSS 2026", note: "International conference presentation" },
    { title: "ICETSD 2026", note: "International conference presentation · Best Abstract" },
  ],
  awards: [
    { year: "2026",    title: "Full Scholarship, Master of IT", org: "INTI International University" },
    { year: "2026",    title: "Best Abstract Award, ICETSD 2026", org: "UNISKA MAB × INTI International University" },
    { year: "2025–26", title: "National Funding Recipient & Finalist", org: "P2MW — Student Entrepreneurship Programme" },
  ],

  /* ---------- 8. EDUCATION ---------- */
  education: [
    { degree: "Master of Information Technology", school: "INTI International University, Malaysia", date: "2026 – Present", note: "Full scholarship · online distance learning" },
    { degree: "Bachelor of Information Systems", school: "Universitas Islam Kalimantan MAB", date: "2022 – 2026", note: "GPA 3.73 / 4.00" },
    { degree: "Exchange — Computer Science", school: "INTI International University, Malaysia", date: "Jan – May 2025", note: "Machine Learning, Big Data Analytics, UX Design" },
    { degree: "Exchange — Information Systems", school: "Universitas Airlangga, Surabaya", date: "Feb – Jun 2024", note: "AI, Enterprise Systems, Mobile Programming" },
  ],

  /* ---------- 9. SKILLS ---------- */
  skills: [
    { group: "Data & Analytics", items: ["Python", "SQL", "MySQL", "Excel", "SPSS", "Power BI", "Data Cleaning", "Data Validation", "Visualisation", "Statistics"] },
    { group: "Machine Learning & AI", items: ["Machine Learning", "Deep Learning", "Explainable AI", "Predictive Modelling"] },
    { group: "Information Systems", items: ["Systems Analysis", "Requirements", "Database Design", "Laravel", "Data Governance"] },
    { group: "Soft Skills", items: ["Report Writing", "Attention to Detail", "Time Management", "Teamwork", "Stakeholder Communication"] },
    { group: "Languages", items: ["Indonesian (native)", "English (professional)"] },
  ],

  /* ---------- 10. CLOSING ---------- */
  contactTitle: "Let's make your data make sense.",
  contactText: "Open to roles and collaborations in data analysis, research and information systems. My inbox is always open ♡",
};
