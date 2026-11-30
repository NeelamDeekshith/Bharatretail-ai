import { products } from "./mockData";
export default function Products() {
  return (
    <div className="p-6">
      <div className="flex justify-between mb-4"><h3 className="font-bold text-lg">All Products - With Discounts 🏷️</h3><button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm">+ Add Product</button></div>
      <div className="grid grid-cols-3 gap-4">{products.map((p) => {
        const finalPrice = Math.round(p.price - (p.price * p.discount / 100));
        return (
          <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition relative">
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">{p.discount}% OFF - {p.brand}</span>
            <img src={p.img} alt={p.name} loading="lazy" className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="font-bold">{p.name}</h4>
              <p className="text-slate-500 text-sm">{p.brand} • Stock: {p.stock}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xl font-bold">₹{finalPrice}</span>
                <span className="text-slate-400 line-through text-sm">₹{p.price}</span>
                <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">You Save ₹{p.price - finalPrice}</span>
              </div>
              <p className="text-sm text-slate-500 mt-1">{p.sales} sold • {p.trend}</p>
            </div>
          </div>
        );
      })}</div>
    </div>
  );
}