import { supabase } from '@/services/supabaseClient';

export async function uploadBusinessImage(file: File, bucket = 'poultry-images') {
  const safeName = `${Date.now()}-${file.name.replace(/[^a-z0-9.]/gi, '-').toLowerCase()}`;

  if (!supabase) {
    return URL.createObjectURL(file);
  }

  const { error } = await supabase.storage.from(bucket).upload(safeName, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (error) throw error;
  const { data } = supabase.storage.from(bucket).getPublicUrl(safeName);
  return data.publicUrl;
}
