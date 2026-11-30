import { LayoutDashboard, Package, BarChart3, Sparkles, Settings, Store } from "lucide-react";
export default function Sidebar({ page, setPage, onLogout }: any) {
  const menu = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "genai", label: "GenAI Assistant", icon: Sparkles },
    { id: "settings", label: "Settings", icon: Settings },
  ];
  return (
    <div className="w-64 bg-slate-900 text-white p-5 min-h-screen fixed left-0 top-0">
      <div className="flex items-center gap-2 mb-8"><div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center"><Store size={22} /></div><div><h1 className="font-bold text-lg leading-none">BharatRetail</h1><p className="text-xs text-slate-400">AI Powered</p></div></div>
      {menu.map((m) => (<button key={m.id} onClick={() => setPage(m.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 text-left ${page === m.id ? "bg-orange-500" : "hover:bg-slate-800"}`}><m.icon size={20} /> {m.label}</button>))}
      <button onClick={onLogout} className="w-full mt-6 bg-red-500 py-2 rounded-xl text-sm font-bold">Logout</button>
    </div>
  );
}