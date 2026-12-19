import { supabase, isSupabaseConfigured } from "../lib/supabase";

function ensureClient() {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file."
    );
  }
  return supabase;
}

export function normalizeTagList(value) {
  if (Array.isArray(value)) {
    return value.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

function slugId(prefix, text) {
  const clean = String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${clean || "item"}-${rand}`;
}

function mapProjectRow(row) {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle || "",
    category: row.category || "Health & Persuasion",
    status: row.status || "Ongoing Study",
    methods: Array.isArray(row.methods) ? row.methods : [],
    image: row.image_url || "/images/project-weightloss.png",
    imageAlt: row.image_alt || row.title,
    summary: row.summary || "",
    designDetails: row.design_details || "",
    impact: row.impact || "",
    sortOrder: row.sort_order ?? 0,
    createdAt: row.created_at,
  };
}

function mapPublicationRow(row) {
  return {
    id: row.id,
    type: row.type || "Journal Article",
    year: row.year || "",
    venue: row.venue || "",
    title: row.title,
    authors: row.authors || "",
    citation: row.citation || "",
    tags: Array.isArray(row.tags) ? row.tags : [],
    sortOrder: row.sort_order ?? 0,
    createdAt: row.created_at,
  };
}

function mapDesignRow(row) {
  return {
    id: row.id,
    number: row.number || "01",
    title: row.title,
    lead: row.lead || "",
    description: row.description || "",
    tools: Array.isArray(row.tools) ? row.tools : [],
    exampleProject: row.example_project || "",
    sortOrder: row.sort_order ?? 0,
    createdAt: row.created_at,
  };
}

function mapArticleRow(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt || "",
    body: row.body || "",
    category: row.category || "Research Notes",
    tags: Array.isArray(row.tags) ? row.tags : [],
    coverImage: row.cover_image_url || "",
    isPublished: Boolean(row.is_published),
    publishedAt: row.published_at || null,
    createdAt: row.created_at,
  };
}

function normalizeSlug(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 200);
}

function articlePayload(input) {
  const title = String(input.title || "").trim();
  const slug = normalizeSlug(input.slug || title);
  const excerpt = String(input.excerpt || "").trim();
  const body = String(input.body || "").trim();
  if (!title || !slug || !excerpt || !body) {
    throw new Error("Title, URL slug, summary, and article body are required.");
  }
  if (title.length > 180 || slug.length > 200 || excerpt.length > 500 || body.length > 50000) {
    throw new Error("Please shorten the title, URL slug, summary, or body to fit the field limits.");
  }
  return {
    title,
    slug,
    excerpt,
    body,
    category: String(input.category || "Research Notes").trim().slice(0, 80),
    tags: normalizeTagList(input.tags).slice(0, 12),
    cover_image_url: String(input.coverImage || "").trim().slice(0, 1000),
    is_published: Boolean(input.isPublished),
    published_at: input.isPublished ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };
}

function mapMessageRow(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    organization: row.organization || "",
    topic: row.topic || "Research Collaboration",
    message: row.message,
    isRead: Boolean(row.is_read),
    createdAt: row.created_at,
  };
}

// Public Reads
export async function fetchProjects() {
  const client = ensureClient();
  const { data, error } = await client
    .from("research_projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(mapProjectRow);
}

export async function fetchPublications() {
  const client = ensureClient();
  const { data, error } = await client
    .from("publications")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(mapPublicationRow);
}

export async function fetchDesigns() {
  const client = ensureClient();
  const { data, error } = await client
    .from("research_designs")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("number", { ascending: true });
  if (error) throw error;
  return (data || []).map(mapDesignRow);
}

export async function fetchArticles() {
  const client = ensureClient();
  const { data, error } = await client
    .from("articles")
    .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(mapArticleRow);
}

export async function fetchDashboardArticles() {
  const client = ensureClient();
  const { data, error } = await client
    .from("articles")
    .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(mapArticleRow);
}

// Research Projects Mutations (Authenticated)
export async function createProject(input) {
  const client = ensureClient();
  const payload = {
    id: slugId("proj", input.title),
    title: input.title.trim(),
    subtitle: (input.subtitle || "").trim(),
    category: (input.category || "Health & Persuasion").trim(),
    status: (input.status || "Ongoing Study").trim(),
    methods: normalizeTagList(input.methods),
    image_url: (input.image || "/images/project-weightloss.png").trim(),
    image_alt: (input.imageAlt || input.title).trim(),
    summary: input.summary.trim(),
    design_details: (input.designDetails || "").trim(),
    impact: (input.impact || "").trim(),
    sort_order: Number(input.sortOrder) || 0,
  };
  const { data, error } = await client
    .from("research_projects")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return mapProjectRow(data);
}

export async function updateProject(id, input) {
  const client = ensureClient();
  const payload = {
    title: input.title.trim(),
    subtitle: (input.subtitle || "").trim(),
    category: (input.category || "Health & Persuasion").trim(),
    status: (input.status || "Ongoing Study").trim(),
    methods: normalizeTagList(input.methods),
    image_url: (input.image || "/images/project-weightloss.png").trim(),
    image_alt: (input.imageAlt || input.title).trim(),
    summary: input.summary.trim(),
    design_details: (input.designDetails || "").trim(),
    impact: (input.impact || "").trim(),
  };
  const { data, error } = await client
    .from("research_projects")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return mapProjectRow(data);
}

export async function deleteProject(id) {
  const client = ensureClient();
  const { error } = await client.from("research_projects").delete().eq("id", id);
  if (error) throw error;
}

// Publications Mutations (Authenticated)
export async function createPublication(input) {
  const client = ensureClient();
  const year = (input.year || String(new Date().getFullYear())).trim();
  const authors = input.authors.trim();
  const title = input.title.trim();
  const venue = input.venue.trim();
  const citation =
    (input.citation || "").trim() || `${authors} (${year}). ${title}. ${venue}.`;

  const payload = {
    id: slugId("pub", title),
    type: (input.type || "Journal Article").trim(),
    year,
    venue,
    title,
    authors,
    citation,
    tags: normalizeTagList(input.tags),
    sort_order: Number(input.sortOrder) || 0,
  };
  const { data, error } = await client
    .from("publications")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return mapPublicationRow(data);
}

export async function updatePublication(id, input) {
  const client = ensureClient();
  const year = (input.year || "").trim();
  const authors = input.authors.trim();
  const title = input.title.trim();
  const venue = input.venue.trim();
  const citation =
    (input.citation || "").trim() || `${authors} (${year}). ${title}. ${venue}.`;

  const payload = {
    type: (input.type || "Journal Article").trim(),
    year,
    venue,
    title,
    authors,
    citation,
    tags: normalizeTagList(input.tags),
  };
  const { data, error } = await client
    .from("publications")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return mapPublicationRow(data);
}

export async function deletePublication(id) {
  const client = ensureClient();
  const { error } = await client.from("publications").delete().eq("id", id);
  if (error) throw error;
}

// Research Designs Mutations (Authenticated)
export async function createDesign(input) {
  const client = ensureClient();
  const payload = {
    id: slugId("design", input.title),
    number: (input.number || "05").trim(),
    title: input.title.trim(),
    lead: (input.lead || "").trim(),
    description: input.description.trim(),
    tools: normalizeTagList(input.tools),
    example_project: (input.exampleProject || "").trim(),
    sort_order: Number(input.sortOrder) || 10,
  };
  const { data, error } = await client
    .from("research_designs")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return mapDesignRow(data);
}

export async function updateDesign(id, input) {
  const client = ensureClient();
  const payload = {
    number: (input.number || "01").trim(),
    title: input.title.trim(),
    lead: (input.lead || "").trim(),
    description: input.description.trim(),
    tools: normalizeTagList(input.tools),
    example_project: (input.exampleProject || "").trim(),
  };
  const { data, error } = await client
    .from("research_designs")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return mapDesignRow(data);
}

export async function deleteDesign(id) {
  const client = ensureClient();
  const { error } = await client.from("research_designs").delete().eq("id", id);
  if (error) throw error;
}

// Articles (public reads are restricted to published entries by RLS)
export async function createArticle(input) {
  const client = ensureClient();
  const payload = articlePayload(input);
  const { data, error } = await client
    .from("articles")
    .insert({ id: slugId("article", payload.slug), ...payload })
    .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
    .single();
  if (error) throw error;
  return mapArticleRow(data);
}

export async function updateArticle(id, input) {
  const client = ensureClient();
  const payload = articlePayload(input);
  const { data, error } = await client
    .from("articles")
    .update(payload)
    .eq("id", id)
    .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
    .single();
  if (error) throw error;
  return mapArticleRow(data);
}

export async function deleteArticle(id) {
  const client = ensureClient();
  const { error } = await client.from("articles").delete().eq("id", id);
  if (error) throw error;
}

// Contact Messages (Public insert, Authenticated read/update/delete)
export async function submitContactMessage(input) {
  const client = ensureClient();
  const { error } = await client.from("contact_messages").insert({
    name: input.name.trim(),
    email: input.email.trim(),
    organization: (input.organization || "").trim(),
    topic: (input.topic || "Research Collaboration").trim(),
    message: input.message.trim(),
  });
  if (error) throw error;
}

export async function fetchMessages() {
  const client = ensureClient();
  const { data, error } = await client
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(mapMessageRow);
}

export async function toggleMessageRead(id, isRead) {
  const client = ensureClient();
  const { data, error } = await client
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return mapMessageRow(data);
}

export async function deleteMessage(id) {
  const client = ensureClient();
  const { error } = await client.from("contact_messages").delete().eq("id", id);
  if (error) throw error;
}
