import Link from 'next/link';
import { PageShell } from '@/components/ui/PageShell';

const products = [
  ['Demo Herbal Product 01','demo-herbal-product-01','₹—'], ['Demo Herbal Product 02','demo-herbal-product-02','₹—'], ['Demo Herbal Product 03','demo-herbal-product-03','₹—'], ['Demo Herbal Product 04','demo-herbal-product-04','₹—'],
];
export default function ProductsPage() { return <PageShell eyebrow="Products" title="Ayurvedic products" description="Demo catalogue only. Product composition, manufacturer, pricing, usage and precautions must be verified before publication or sale."><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map(([name,slug,price]) => <Link key={slug} href={`/products/${slug}`} className="group rounded-2xl border border-ivory-200 bg-white p-5 shadow-sm card-interactive"><div className="aspect-square rounded-xl bg-sage-100 flex items-center justify-center text-xs text-forest-700 transition-colors duration-200 group-hover:bg-forest-50">Product image placeholder</div><h2 className="mt-4 font-serif text-lg font-bold text-forest-900">{name}</h2><p className="mt-2 text-sm">{price}</p></Link>)}</div></PageShell>; }
