export type Language = 'en' | 'mr';

export interface Category {
  id: string;
  name_en: string;
  name_mr: string;
  slug: string;
  image_url: string | null;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  name_en: string;
  name_mr: string;
  slug: string;
  description_en: string | null;
  description_mr: string | null;
  price: number | null;
  image_url: string;
  featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductWithCategory extends Product {
  category: Category | null;
}

export interface Profile {
  id: string;
  full_name: string;
  role: 'admin' | 'viewer';
  created_at: string;
}

export interface ProductFormInput {
  category_id: string;
  name_en: string;
  name_mr: string;
  slug: string;
  description_en: string | null;
  description_mr: string | null;
  price: number | null;
  image_url: string;
  featured: boolean;
  is_published: boolean;
}

export interface CategoryFormInput {
  name_en: string;
  name_mr: string;
  slug: string;
  image_url: string | null;
  sort_order: number;
}
