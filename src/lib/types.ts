export type Status = "active" | "inactive";
export type Division = {
  id: string;
  name: string;
  bn_name: string;
  url: string;
};

export type District = {
  id: string;
  division_id: string;
  name: string;
  bn_name: string;
  lat: string;
  lon: string;
  url: string;
};

export type ModuleItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  status: Status;
  meta: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};

export type ModuleOption = {
  id: string;
  title: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  module_id: string | null;
  created_at: string;
  modules?: { id: string; title: string; slug: string } | null; // join
};

export type NewsArticle = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  category_id: string | null;
  author_id: string | null;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
  categories?: Category | null; 
};

export type ToLetContactInfo = {
  phone?: string;
  email?: string;
  whatsapp?: string;
  facebook?: string;
  [key: string]: string | undefined; // ইচ্ছামতো নতুন ফিল্ড যোগ করার সুযোগ
};

export type ToLet = {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  sub_title: string | null;
  description: string | null;
  image_url: string | null;
  division_id: string | null;
  district_id: string | null;
  available_from: string | null;
  contact_info: ToLetContactInfo;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  categories?: { id: string; name: string } | null;
};