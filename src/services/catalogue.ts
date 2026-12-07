import { getSupabaseClient } from '../lib/supabase';
import type {
  Category,
  CategoryFormInput,
  Product,
  ProductFormInput,
  ProductWithCategory,
} from '../types/database';

const PRODUCT_SELECT = `
  id,
  category_id,
  name_en,
  name_mr,
  slug,
  description_en,
  description_mr,
  price,
  image_url,
  featured,
  is_published,
  created_at,
  updated_at,
  category:categories (
    id,
    name_en,
    name_mr,
    slug,
    image_url,
    sort_order,
    created_at
  )
`;

export async function fetchCategories(): Promise<Category[]> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('categories')
    .select('id, name_en, name_mr, slug, image_url, sort_order, created_at')
    .order('sort_order', { ascending: true })
    .order('name_en', { ascending: true });

  if (error) throw error;
  return (data ?? []) as Category[];
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('categories')
    .select('id, name_en, name_mr, slug, image_url, sort_order, created_at')
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw error;
  return data as Category | null;
}

export async function fetchPublishedProducts(options?: {
  categoryId?: string;
  featuredOnly?: boolean;
  limit?: number;
}): Promise<ProductWithCategory[]> {
  const client = getSupabaseClient();
  let query = client
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('is_published', true)
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (options?.categoryId) {
    query = query.eq('category_id', options.categoryId);
  }
  if (options?.featuredOnly) {
    query = query.eq('featured', true);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as unknown as ProductWithCategory[];
}

export async function fetchProductBySlug(slug: string): Promise<ProductWithCategory | null> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (error) throw error;
  return data as unknown as ProductWithCategory | null;
}

// --- Admin Queries & Mutations ---

export async function fetchAllProductsAdmin(): Promise<ProductWithCategory[]> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('products')
    .select(PRODUCT_SELECT)
    .order('updated_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as ProductWithCategory[];
}

export async function fetchProductByIdAdmin(id: string): Promise<Product | null> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('products')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data as Product | null;
}

export async function createProduct(input: ProductFormInput): Promise<Product> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('products')
    .insert({
      ...input,
      price: input.price === null || Number.isNaN(input.price) ? null : input.price,
    })
    .select('*')
    .single();

  if (error) throw error;
  return data as Product;
}

export async function updateProduct(id: string, input: ProductFormInput): Promise<Product> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('products')
    .update({
      ...input,
      price: input.price === null || Number.isNaN(input.price) ? null : input.price,
    })
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw error;
  return data as Product;
}

export async function toggleProductPublish(id: string, isPublished: boolean): Promise<void> {
  const client = getSupabaseClient();
  const { error } = await client
    .from('products')
    .update({ is_published: isPublished })
    .eq('id', id);

  if (error) throw error;
}

export async function deleteProduct(id: string): Promise<void> {
  const client = getSupabaseClient();
  const { error } = await client.from('products').delete().eq('id', id);
  if (error) throw error;
}

export async function createCategory(input: CategoryFormInput): Promise<Category> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('categories')
    .insert(input)
    .select('*')
    .single();

  if (error) throw error;
  return data as Category;
}

export async function updateCategory(id: string, input: CategoryFormInput): Promise<Category> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from('categories')
    .update(input)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw error;
  return data as Category;
}

export async function deleteCategory(id: string): Promise<void> {
  const client = getSupabaseClient();
  const { error } = await client.from('categories').delete().eq('id', id);
  if (error) throw error;
}

export async function uploadProductImage(file: File, folder = 'products'): Promise<string> {
  const client = getSupabaseClient();
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `${folder}/${safeName}`;

  const { error: uploadError } = await client.storage
    .from('product-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const { data } = client.storage.from('product-images').getPublicUrl(filePath);
  return data.publicUrl;
}
