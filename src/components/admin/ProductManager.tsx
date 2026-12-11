import { imageUrl } from '@/utils/imageUrl';
import { FormEvent, useEffect, useState } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import { Product } from '@/types';
import { deleteProduct, listProducts, saveProduct } from '@/services/productService';

const emptyProduct: Product = {
  id: '',
  name: '',
  image: '/images/whole-chicken.jpeg',
  description: '',
  availability: 'Available Today',
  tags: ['Fresh'],
};

export function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Product>(emptyProduct);

  useEffect(() => {
    listProducts().then(setProducts);
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const product = { ...form, id: form.id || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
    setProducts(await saveProduct(product));
    setForm(emptyProduct);
  };

  const remove = async (id: string) => setProducts(await deleteProduct(id));

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 shadow-premium">
        <h2 className="text-2xl font-black text-ink">Upload / Update Product</h2>
        <div className="mt-6 grid gap-4">
          <input required placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-royal" />
          <input required placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-royal" />
          <textarea required placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-royal" />
          <select value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value as Product['availability'] })} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-royal">
            <option>Available Today</option>
            <option>Limited Stock</option>
            <option>Pre-order</option>
          </select>
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-royal px-5 py-3 font-black text-white"><FiPlus /> Save Product</button>
        </div>
      </form>
      <div className="rounded-[2rem] bg-white p-6 shadow-premium">
        <h2 className="text-2xl font-black text-ink">Products</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <div key={product.id} className="flex gap-4 rounded-2xl bg-soft p-3">
              <img src={imageUrl(product.image)} alt={product.name} className="h-20 w-20 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-black text-ink">{product.name}</p>
                <p className="text-xs font-bold text-slate-500">{product.availability}</p>
                <button onClick={() => remove(product.id)} className="mt-2 inline-flex items-center gap-1 text-xs font-black text-crimson"><FiTrash2 /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
