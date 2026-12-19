-- Run this script once in your Supabase Dashboard -> SQL Editor

-- 1. Research Projects table
create table if not exists public.research_projects (
  id text primary key,
  title text not null,
  subtitle text default '',
  category text not null default 'Health & Persuasion',
  status text not null default 'Ongoing Study',
  methods text[] not null default '{}',
  image_url text default '/images/project-weightloss.png',
  image_alt text default '',
  summary text not null,
  design_details text default '',
  impact text default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Publications table
create table if not exists public.publications (
  id text primary key,
  type text not null default 'Journal Article',
  year text not null default '2026',
  venue text not null,
  title text not null,
  authors text not null,
  citation text not null default '',
  tags text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Research Designs table
create table if not exists public.research_designs (
  id text primary key,
  number text not null default '01',
  title text not null,
  lead text default '',
  description text not null,
  tools text[] not null default '{}',
  example_project text default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Articles table (public visitors can only read published entries)
create table if not exists public.articles (
  id text primary key,
  title text not null check (char_length(title) between 1 and 180),
  slug text not null unique check (char_length(slug) between 1 and 200),
  excerpt text not null default '' check (char_length(excerpt) <= 500),
  body text not null default '',
  category text not null default 'Research Notes',
  tags text[] not null default '{}',
  cover_image_url text not null default '',
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Contact Messages table (submitted from public Contact form, viewed in Dashboard)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  organization text default '',
  topic text not null default 'Research Collaboration',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.research_projects enable row level security;
alter table public.publications enable row level security;
alter table public.research_designs enable row level security;
alter table public.articles enable row level security;
alter table public.contact_messages enable row level security;

grant select on public.research_projects, public.publications, public.research_designs, public.articles to anon, authenticated;
grant insert, update, delete on public.research_projects, public.publications, public.research_designs to authenticated;
grant insert, update, delete on public.articles to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

-- Public read access for portfolio content
drop policy if exists "Public can read projects" on public.research_projects;
create policy "Public can read projects"
  on public.research_projects for select
  using (true);

drop policy if exists "Authenticated users can manage projects" on public.research_projects;
create policy "Authenticated users can manage projects"
  on public.research_projects for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read publications" on public.publications;
create policy "Public can read publications"
  on public.publications for select
  using (true);

drop policy if exists "Authenticated users can manage publications" on public.publications;
create policy "Authenticated users can manage publications"
  on public.publications for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read research designs" on public.research_designs;
create policy "Public can read research designs"
  on public.research_designs for select
  using (true);

drop policy if exists "Authenticated users can manage research designs" on public.research_designs;
create policy "Authenticated users can manage research designs"
  on public.research_designs for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles"
  on public.articles for select
  to anon
  using (is_published = true);

drop policy if exists "Authenticated users can read all articles" on public.articles;
create policy "Authenticated users can read all articles"
  on public.articles for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can insert articles" on public.articles;
create policy "Authenticated users can insert articles"
  on public.articles for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated users can update articles" on public.articles;
create policy "Authenticated users can update articles"
  on public.articles for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete articles" on public.articles;
create policy "Authenticated users can delete articles"
  on public.articles for delete
  to authenticated
  using (true);

-- Contact messages: public visitors can submit (INSERT), only authenticated researcher can read/update/delete
drop policy if exists "Public can send contact messages" on public.contact_messages;
create policy "Public can send contact messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated users can read messages" on public.contact_messages;
create policy "Authenticated users can read messages"
  on public.contact_messages for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can update messages" on public.contact_messages;
create policy "Authenticated users can update messages"
  on public.contact_messages for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete messages" on public.contact_messages;
create policy "Authenticated users can delete messages"
  on public.contact_messages for delete
  to authenticated
  using (true);

-- Seed initial data from Dr. Sayo Okunloye's portfolio
insert into public.research_projects (id, title, subtitle, category, status, methods, image_url, image_alt, summary, design_details, impact, sort_order)
values
  (
    'weight-loss-trust',
    'Consumer Trust Behavior in Weight-Loss Treatment',
    'Dismissed by the doctor, sold a supplement',
    'Health & Persuasion',
    'Ongoing Study',
    array['Experiment Design', 'AI Personas', 'Persuasion'],
    '/images/project-weightloss.png',
    'Woman holding a smartphone and a supplement bottle representing digital health persuasion',
    'Investigates how AI-persona advertisements that cast physicians as dismissive affect women''s trust in medical professionals and willingness to purchase unregulated supplements.',
    'Uses a controlled randomized experimental design manipulating AI-generated persona framing (physician dismissal vs. neutral medical context) to measure institutional trust erosion, source credibility, and purchase intent.',
    'Illuminates how synthetic influencer narratives exploit healthcare frustration and informs consumer protection and health literacy interventions.',
    1
  ),
  (
    'physician-trust-covid',
    'Treatment Responsibility and Trust in Healthcare',
    'How Do Physicians Matter? COVID-19 Disparities',
    'Health & Persuasion',
    'Doctoral Dissertation',
    array['Visual-Verbal Analysis', 'Qualitative Content Analysis'],
    '/images/project-physicians.png',
    'Physician examining a masked child alongside family during a medical visit',
    'Compares how the American Medical Association (AMA) and mainstream news media framed physicians'' roles and responsibilities during COVID-19 amid racial and ethnic health disparities.',
    'Multimodal methodology combining visual-verbal analysis of AMA YouTube video communications with qualitative content analysis of U.S. news coverage to map attribution of treatment responsibility.',
    'Reveals divergences between professional medical advocacy and public news framing on equity, institutional accountability, and patient trust.',
    2
  ),
  (
    'big-science-resilience',
    'Big Science Crisis-Resilient Strategies',
    'How Big Science Addresses Disruptions',
    'Organizational Resilience',
    'NSF / CI Compass Research',
    array['Qualitative Interviews (N = 45)', 'NSF Major Facilities'],
    '/images/project-bigscience.png',
    'Polar research vessel operating in icy waters representing NSF Major Facilities',
    'Examines how large-scale scientific organizations sustained complex research missions through COVID-19 using ten adaptive strategies, with operational flexibility at the core.',
    'In-depth interviews across 45 NSF Major Facilities conducted in collaboration with CI Compass, analyzing communication channel adoption, distributed coordination, and adaptive resilience.',
    'Provides a practical playbook for distributed scientific infrastructure and high-reliability organizations preparing for systemic disruptions.',
    3
  ),
  (
    'nigeria-security-crisis',
    'Nigerian Government Response to Security Crisis',
    'How Delayed Communication Leads to Crisis Escalation',
    'Crisis & Policy',
    'Published in Public Relations Review',
    array['Survey', 'Content Analysis', 'Interviews'],
    '/images/project-nigeria.png',
    'News media framing of the 2014 Chibok schoolgirls abduction crisis response in Nigeria',
    'Compares the Nigerian government''s crisis communication strategies and public reception following Boko Haram''s 2014 Chibok and 2018 Dapchi schoolgirl kidnappings.',
    'Multi-method comparative crisis evaluation integrating content analysis, survey perceptions, and stakeholder interviews to trace how response timing shapes public trust and international scrutiny.',
    'Demonstrates empirically how initial silence and message inconsistency compound reputational and humanitarian escalation during national security crises.',
    4
  )
on conflict (id) do nothing;

insert into public.publications (id, type, year, venue, title, authors, citation, tags, sort_order)
values
  (
    'pub-howard-2026',
    'Journal Article',
    '2026',
    'Howard Journal of Communications',
    'Legitimizing Protest and Exposing Racism: U.S.–U.K. Media Frames of George Floyd''s Death and BLM',
    'Okunloye, O., & Santillana, M.',
    'Okunloye, O., & Santillana, M. (2026). Legitimizing protest and exposing racism: U.S.–U.K. media frames of George Floyd''s death and BLM. Howard Journal of Communications.',
    array['Cross-National Framing', 'News Media', 'Social Justice'],
    1
  ),
  (
    'pub-ijoc-2023',
    'Journal Article',
    '2023',
    'International Journal of Communication',
    'The Linguistic and Message Features Driving Information Diffusion on Twitter: The Case of #RevolutionNow in Nigeria',
    'Okunloye, O., Kee, K. F., Cummins, R. G., & Zhang, W.',
    'Okunloye, O., Kee, K. F., Cummins, R. G., & Zhang, W. (2023). The linguistic and message features driving information diffusion on Twitter: The case of #RevolutionNow in Nigeria. International Journal of Communication, 17, 1696–1720.',
    array['LIWC', 'Information Diffusion', 'Digital Activism'],
    2
  ),
  (
    'pub-prr-2022',
    'Journal Article',
    '2022',
    'Public Relations Review',
    'A Tale of Two Kidnappings: Government Response to Chibok & Dapchi Attacks in Nigeria',
    'Adegbola, O., & Okunloye, O.',
    'Adegbola, O., & Okunloye, O. (2022). A tale of two kidnappings: Government response to Chibok & Dapchi attacks in Nigeria. Public Relations Review.',
    array['Crisis Communication', 'Public Trust', 'Comparative Case'],
    3
  ),
  (
    'pub-diss-ttu',
    'Dissertation',
    'TTU',
    'Texas Tech University',
    'Treatment Responsibility in Racial and Ethnic COVID-19 Disparities: How Do Physicians Matter?',
    'Okunloye, O. S.',
    'Okunloye, O. S. Treatment responsibility in racial and ethnic COVID-19 disparities: How do physicians matter? [Doctoral dissertation, Texas Tech University].',
    array['Health Disparities', 'Visual-Verbal Analysis', 'AMA'],
    4
  ),
  (
    'pub-cicompass',
    'Collaborative Research',
    'NSF',
    'CI Compass · NSF Major Facilities',
    'Adoption of Communication Channels During COVID-19: Trends Among NSF Major Facilities in the U.S.',
    'Okunloye, O., Hasan, M., Kee, K. F., & Deelman, E.',
    'Okunloye, O., Hasan, M., Kee, K. F., & Deelman, E. Adoption of communication channels during COVID-19: Trends among NSF Major Facilities in the U.S. CI Compass / Texas Tech University.',
    array['Organizational Resilience', 'NSF Major Facilities', 'Channel Adoption'],
    5
  )
on conflict (id) do nothing;

insert into public.research_designs (id, number, title, lead, description, tools, example_project, sort_order)
values
  (
    'experimental',
    '01',
    'Experimental & Survey Design',
    'Testing causal mechanisms behind institutional trust and persuasion.',
    'Controlled between-subjects experiments and targeted audience surveys designed to isolate how specific message cues—such as AI persona framing or crisis response timing—shift credibility, skepticism, and behavioral intent.',
    array['Randomized Experiments', 'Survey Instruments', 'SPSS Statistical Modeling'],
    'Consumer Trust Behavior in Weight-Loss Treatment',
    1
  ),
  (
    'computational',
    '02',
    'Computational & Psycholinguistic Analysis',
    'Measuring how language structure drives virality and public sentiment.',
    'Large-scale extraction and quantitative coding of social media corpora to uncover how affective, cognitive, and structural linguistic features predict retweets, replies, and cross-market information diffusion.',
    array['LIWC', 'Sentiment Analysis', 'Diffusion Modeling', 'Tableau'],
    '#RevolutionNow Twitter Diffusion (IJoC, 2023)',
    2
  ),
  (
    'multimodal',
    '03',
    'Multimodal Visual-Verbal Framing',
    'Comparing institutional messaging against mainstream news narratives.',
    'Systematic coding frameworks that pair visual imagery, spoken/video rhetoric, and print journalism to reveal how organizations and newsrooms assign responsibility during public crises.',
    array['Visual-Verbal Coding', 'Qualitative Content Analysis', 'Cross-National Framing'],
    'Treatment Responsibility & COVID-19 Disparities',
    3
  ),
  (
    'qualitative-ai',
    '04',
    'Elite Interviews & Human-Verified AI Workflows',
    'Combining deep organizational fieldwork with audited computational speed.',
    'Semi-structured interviews with scientific leaders and practitioners, paired with transparent AI-assisted coding and theming workflows where every output is audited by hand for methodological rigor.',
    array['Semi-Structured Interviews (N = 45)', 'Thematic Coding', 'AI + Human Audit'],
    'Big Science Crisis-Resilient Strategies (NSF)',
    4
  )
on conflict (id) do nothing;
