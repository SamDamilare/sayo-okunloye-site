export const profile = {
  shortName: "Sayo Okunloye, PhD",
  fullName: 'Oluwabusayo "Sayo" Okunloye, PhD',
  credentials: "PhD, M.A., Media and Communication",
  affiliation: "Texas Tech University",
  roleTitle: "Media & Communication Researcher · Research Methods Instructor",
  email: "oluwabusayo.okunloye@ttu.edu",
  portraitSrc: "/images/portrait.png",
  portraitAlt: "Dr. Oluwabusayo 'Sayo' Okunloye in doctoral graduation regalia at Texas Tech University",
  heroEyebrow: "Media & Communication Scholar · Texas Tech University",
  heroHeadline: "How stories are told, how they spread, and how they shape public trust.",
  heroSubtitle:
    "I am a communication and audience insights researcher combining experimental design, computational text analysis, and qualitative inquiry to help organizations understand public trust across health, crisis, and digital media.",
  metrics: [
    { value: "7+ yrs", label: "Audience & Media Research" },
    { value: "4+ yrs", label: "Newsroom & Social Strategy" },
    { value: "45", label: "NSF Facilities Interviewed" },
    { value: "5+", label: "Peer-Reviewed Venues" },
  ],
  bioLead:
    "Oluwabusayo “Sayo” Okunloye, PhD, is a media and communication researcher and instructor of research methods at Texas Tech University, where she earned her PhD in Media and Communication. Her scholarship sits at the intersection of strategic communication, digital media, and audience behavior—examining how messages are framed, how they diffuse online, and how they shape public trust in institutions ranging from governments and newsrooms to physicians.",
  bioParagraphs: [
    "Sayo has published in leading peer-reviewed venues including Public Relations Review, Management Communication Quarterly, the International Journal of Communication, and the Howard Journal of Communications, as well as an edited volume from Palgrave Macmillan. Her research spans computational social media analysis, cross-national news framing, crisis communication, and organizational resilience, including NSF-funded research with CI Compass, the NSF Cyberinfrastructure Center of Excellence.",
    "Before entering academia, Sayo worked as a news editor, producer, and social media strategist—where one of her digital features ranked #1 in Google Search. She integrates AI into her research pipelines to accelerate discovery and verifies every output through rigorous human review.",
  ],
};

export const roleTracks = [
  {
    id: "academic",
    category: "Academic & Teaching",
    accent: "crimson",
    summary: "Advancing theory-driven mixed-methods research and training the next generation of communication scholars.",
    roles: [
      "Assistant Professor (Strategic, Health, or Media Communication)",
      "Postdoctoral Researcher",
      "Research Methods Instructor",
    ],
  },
  {
    id: "policy",
    category: "Research & Policy",
    accent: "teal",
    summary: "Investigating institutional credibility, health disparities, misinformation dynamics, and crisis resilience.",
    roles: [
      "Health Communication Researcher",
      "Trust & Misinformation Researcher",
      "Science & Cyberinfrastructure Communication Fellow",
    ],
  },
  {
    id: "industry",
    category: "Industry & Insights",
    accent: "slate",
    summary: "Translating public discourse, social listening, and experimental testing into actionable brand decisions.",
    roles: [
      "Communication & Audience Insights Analyst",
      "Social Listening / Media Intelligence Analyst",
      "Reputation & Crisis Communication Strategist",
    ],
  },
];

export const toolkit = [
  { name: "SPSS", group: "Quantitative" },
  { name: "Tableau", group: "Visualization" },
  { name: "LIWC", group: "Psycholinguistics" },
  { name: "Sentiment & Textual Analysis", group: "Computational" },
  { name: "Experimental Design", group: "Causal Methods" },
  { name: "Visual-Verbal Framing", group: "Qualitative" },
  { name: "Qualitative Interviews", group: "Fieldwork" },
  { name: "AI Workflows + Human Audit", group: "Synthesis" },
  { name: "Excel", group: "Analytics" },
  { name: "WordPress", group: "Digital Publishing" },
];

export const researchProjects = [
  {
    id: "weight-loss-trust",
    title: "Consumer Trust Behavior in Weight-Loss Treatment",
    subtitle: "Dismissed by the doctor, sold a supplement",
    category: "Health & Persuasion",
    status: "Ongoing Study",
    methods: ["Experiment Design", "AI Personas", "Persuasion"],
    image: "/images/project-weightloss.png",
    imageAlt: "Woman holding a smartphone and a supplement bottle representing digital health persuasion",
    summary:
      "Investigates how AI-persona advertisements that cast physicians as dismissive affect women's trust in medical professionals and willingness to purchase unregulated supplements.",
    designDetails:
      "Uses a controlled randomized experimental design manipulating AI-generated persona framing (physician dismissal vs. neutral medical context) to measure institutional trust erosion, source credibility, and purchase intent.",
    impact:
      "Illuminates how synthetic influencer narratives exploit healthcare frustration and informs consumer protection and health literacy interventions.",
  },
  {
    id: "physician-trust-covid",
    title: "Treatment Responsibility and Trust in Healthcare",
    subtitle: "How Do Physicians Matter? COVID-19 Disparities",
    category: "Health & Persuasion",
    status: "Doctoral Dissertation",
    methods: ["Visual-Verbal Analysis", "Qualitative Content Analysis"],
    image: "/images/project-physicians.png",
    imageAlt: "Physician examining a masked child alongside family during a medical visit",
    summary:
      "Compares how the American Medical Association (AMA) and mainstream news media framed physicians' roles and responsibilities during COVID-19 amid racial and ethnic health disparities.",
    designDetails:
      "Multimodal methodology combining visual-verbal analysis of AMA YouTube video communications with qualitative content analysis of U.S. news coverage to map attribution of treatment responsibility.",
    impact:
      "Reveals divergences between professional medical advocacy and public news framing on equity, institutional accountability, and patient trust.",
  },
  {
    id: "big-science-resilience",
    title: "Big Science Crisis-Resilient Strategies",
    subtitle: "How Big Science Addresses Disruptions",
    category: "Organizational Resilience",
    status: "NSF / CI Compass Research",
    methods: ["Qualitative Interviews (N = 45)", "NSF Major Facilities"],
    image: "/images/project-bigscience.png",
    imageAlt: "Polar research vessel operating in icy waters representing NSF Major Facilities",
    summary:
      "Examines how large-scale scientific organizations sustained complex research missions through COVID-19 using ten adaptive strategies, with operational flexibility at the core.",
    designDetails:
      "In-depth interviews across 45 NSF Major Facilities conducted in collaboration with CI Compass, analyzing communication channel adoption, distributed coordination, and adaptive resilience.",
    impact:
      "Provides a practical playbook for distributed scientific infrastructure and high-reliability organizations preparing for systemic disruptions.",
  },
  {
    id: "nigeria-security-crisis",
    title: "Nigerian Government Response to Security Crisis",
    subtitle: "How Delayed Communication Leads to Crisis Escalation",
    category: "Crisis & Policy",
    status: "Published in Public Relations Review",
    methods: ["Survey", "Content Analysis", "Interviews"],
    image: "/images/project-nigeria.png",
    imageAlt: "News media framing of the 2014 Chibok schoolgirls abduction crisis response in Nigeria",
    summary:
      "Compares the Nigerian government's crisis communication strategies and public reception following Boko Haram's 2014 Chibok and 2018 Dapchi schoolgirl kidnappings.",
    designDetails:
      "Multi-method comparative crisis evaluation integrating content analysis, survey perceptions, and stakeholder interviews to trace how response timing shapes public trust and international scrutiny.",
    impact:
      "Demonstrates empirically how initial silence and message inconsistency compound reputational and humanitarian escalation during national security crises.",
  },
];

export const publications = [
  {
    id: "pub-howard-2026",
    type: "Journal Article",
    year: "2026",
    venue: "Howard Journal of Communications",
    title: "Legitimizing Protest and Exposing Racism: U.S.–U.K. Media Frames of George Floyd's Death and BLM",
    authors: "Okunloye, O., & Santillana, M.",
    citation:
      "Okunloye, O., & Santillana, M. (2026). Legitimizing protest and exposing racism: U.S.–U.K. media frames of George Floyd's death and BLM. Howard Journal of Communications.",
    tags: ["Cross-National Framing", "News Media", "Social Justice"],
  },
  {
    id: "pub-ijoc-2023",
    type: "Journal Article",
    year: "2023",
    venue: "International Journal of Communication",
    title: "The Linguistic and Message Features Driving Information Diffusion on Twitter: The Case of #RevolutionNow in Nigeria",
    authors: "Okunloye, O., Kee, K. F., Cummins, R. G., & Zhang, W.",
    citation:
      "Okunloye, O., Kee, K. F., Cummins, R. G., & Zhang, W. (2023). The linguistic and message features driving information diffusion on Twitter: The case of #RevolutionNow in Nigeria. International Journal of Communication, 17, 1696–1720.",
    tags: ["LIWC", "Information Diffusion", "Digital Activism"],
  },
  {
    id: "pub-prr-2022",
    type: "Journal Article",
    year: "2022",
    venue: "Public Relations Review",
    title: "A Tale of Two Kidnappings: Government Response to Chibok & Dapchi Attacks in Nigeria",
    authors: "Adegbola, O., & Okunloye, O.",
    citation:
      "Adegbola, O., & Okunloye, O. (2022). A tale of two kidnappings: Government response to Chibok & Dapchi attacks in Nigeria. Public Relations Review.",
    tags: ["Crisis Communication", "Public Trust", "Comparative Case"],
  },
  {
    id: "pub-diss-ttu",
    type: "Dissertation",
    year: "TTU",
    venue: "Texas Tech University",
    title: "Treatment Responsibility in Racial and Ethnic COVID-19 Disparities: How Do Physicians Matter?",
    authors: "Okunloye, O. S.",
    citation:
      "Okunloye, O. S. Treatment responsibility in racial and ethnic COVID-19 disparities: How do physicians matter? [Doctoral dissertation, Texas Tech University].",
    tags: ["Health Disparities", "Visual-Verbal Analysis", "AMA"],
  },
  {
    id: "pub-cicompass",
    type: "Collaborative Research",
    year: "NSF",
    venue: "CI Compass · NSF Major Facilities",
    title: "Adoption of Communication Channels During COVID-19: Trends Among NSF Major Facilities in the U.S.",
    authors: "Okunloye, O., Hasan, M., Kee, K. F., & Deelman, E.",
    citation:
      "Okunloye, O., Hasan, M., Kee, K. F., & Deelman, E. Adoption of communication channels during COVID-19: Trends among NSF Major Facilities in the U.S. CI Compass / Texas Tech University.",
    tags: ["Organizational Resilience", "NSF Major Facilities", "Channel Adoption"],
  },
];

export const additionalVenues = [
  "Management Communication Quarterly",
  "Palgrave Macmillan (Edited Volume)",
  "CI Compass (NSF Cyberinfrastructure Center of Excellence)",
];

export const researchDesigns = [
  {
    id: "experimental",
    number: "01",
    title: "Experimental & Survey Design",
    lead: "Testing causal mechanisms behind institutional trust and persuasion.",
    description:
      "Controlled between-subjects experiments and targeted audience surveys designed to isolate how specific message cues—such as AI persona framing or crisis response timing—shift credibility, skepticism, and behavioral intent.",
    tools: ["Randomized Experiments", "Survey Instruments", "SPSS Statistical Modeling"],
    exampleProject: "Consumer Trust Behavior in Weight-Loss Treatment",
  },
  {
    id: "computational",
    number: "02",
    title: "Computational & Psycholinguistic Analysis",
    lead: "Measuring how language structure drives virality and public sentiment.",
    description:
      "Large-scale extraction and quantitative coding of social media corpora to uncover how affective, cognitive, and structural linguistic features predict retweets, replies, and cross-market information diffusion.",
    tools: ["LIWC", "Sentiment Analysis", "Diffusion Modeling", "Tableau"],
    exampleProject: "#RevolutionNow Twitter Diffusion (IJoC, 2023)",
  },
  {
    id: "multimodal",
    number: "03",
    title: "Multimodal Visual-Verbal Framing",
    lead: "Comparing institutional messaging against mainstream news narratives.",
    description:
      "Systematic coding frameworks that pair visual imagery, spoken/video rhetoric, and print journalism to reveal how organizations and newsrooms assign responsibility during public crises.",
    tools: ["Visual-Verbal Coding", "Qualitative Content Analysis", "Cross-National Framing"],
    exampleProject: "Treatment Responsibility & COVID-19 Disparities",
  },
  {
    id: "qualitative-ai",
    number: "04",
    title: "Elite Interviews & Human-Verified AI Workflows",
    lead: "Combining deep organizational fieldwork with audited computational speed.",
    description:
      "Semi-structured interviews with scientific leaders and practitioners, paired with transparent AI-assisted coding and theming workflows where every output is audited by hand for methodological rigor.",
    tools: ["Semi-Structured Interviews (N = 45)", "Thematic Coding", "AI + Human Audit"],
    exampleProject: "Big Science Crisis-Resilient Strategies (NSF)",
  },
];

export const cvTimeline = {
  education: [
    {
      period: "Doctoral Degree",
      title: "Ph.D. in Media and Communication",
      institution: "Texas Tech University",
      detail: "Dissertation: Treatment Responsibility in Racial and Ethnic COVID-19 Disparities: How Do Physicians Matter?",
    },
    {
      period: "Master's Degree",
      title: "M.A. in Media and Communication",
      institution: "Media & Communication Studies",
      detail: "Focus on strategic communication, framing, and digital audience behavior.",
    },
  ],
  experience: [
    {
      period: "Academic Appointment",
      title: "Researcher & Instructor of Research Methods",
      institution: "Texas Tech University",
      detail: "Conducting mixed-methods research on trust, crisis, and health communication while teaching undergraduate research methods.",
    },
    {
      period: "NSF Collaboration",
      title: "Research Contributor — Big Science Resilience",
      institution: "CI Compass (NSF Cyberinfrastructure Center of Excellence)",
      detail: "Interviewed 45 NSF Major Facilities to identify ten adaptive crisis-resilience strategies and communication channel shifts.",
    },
    {
      period: "Prior Industry Experience",
      title: "News Editor, Producer & Social Media Strategist",
      institution: "Broadcast & Digital Media (4+ Years)",
      detail: "Led news production and social audience strategy; authored feature journalism ranking #1 in Google Search.",
    },
  ],
};
