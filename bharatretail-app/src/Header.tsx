import { Search, Bell, User } from "lucide-react";
export default function Header({ page, onLogout }: any) {
  return (
    <div className="flex items-center justify-between bg-white p-4 px-6 shadow-sm sticky top-0 z-10">
      <h2 className="text-xl font-bold capitalize">{page === "genai" ? "GenAI Assistant" : page}</h2>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-full"><Search size={18} /><input placeholder="Search products..." className="bg-transparent outline-none text-sm w-48" /></div>
        <Bell /><button onClick={onLogout} className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center"><User size={20} /></button>
      </div>
    </div>
  );
}