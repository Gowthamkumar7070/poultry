import { imageUrl } from '@/utils/imageUrl';
import { ChangeEvent, useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import { uploadBusinessImage } from '@/services/uploadService';

export function ImageUploader() {
  const [images, setImages] = useState<string[]>(['/images/hero-store.jpeg', '/images/farm-chicks-wide.jpeg']);
  const [loading, setLoading] = useState(false);

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const url = await uploadBusinessImage(file);
      setImages((prev) => [url, ...prev]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-premium">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-black text-ink">Image Uploads</h2>
          <p className="text-sm text-slate-500">Uses Supabase Storage when configured, local preview fallback during development.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-royal px-5 py-3 text-sm font-black text-white">
          <FiUploadCloud /> {loading ? 'Uploading...' : 'Upload Image'}
          <input type="file" accept="image/*" className="hidden" onChange={upload} />
        </label>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image) => <img key={image} src={imageUrl(image)} alt="Uploaded poultry" className="h-48 w-full rounded-2xl object-cover shadow" />)}
      </div>
    </div>
  );
}
