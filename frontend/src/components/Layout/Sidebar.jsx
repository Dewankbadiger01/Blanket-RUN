
import {
  LayoutDashboard,
  Package,
  HandHeart,
  Truck,
  Users,
  Settings,
  Leaf
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Donations", icon: Package },
  { name: "Shelter Requests", icon: HandHeart },
  { name: "Deliveries", icon: Truck },
  { name: "Volunteers", icon: Users },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#183D2B] text-white p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-[#D9E9D2] p-2 rounded-xl">
          <Leaf className="text-[#183D2B]" size={25} />
        </div>
        <div>
          <h1 className="text-xl font-bold">Blanket Run</h1>
          <p className="text-xs text-green-200">Winter Care Network</p>
        </div>
      </div>

      <p className="text-xs text-green-300 uppercase mb-4">
        Main Menu
      </p>

      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${
                index === 0
                  ? "bg-[#D9E9D2] text-[#183D2B] font-semibold"
                  : "text-green-100 hover:bg-white/10"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <button className="flex items-center gap-3 text-green-100 px-4 py-3">
          <Settings size={19} />
          Settings
        </button>
        <div className="border-t border-white/20 mt-5 pt-5">
          <p className="text-sm font-semibold">Blanket Run Admin</p>
          <p className="text-xs text-green-200 mt-1">admin@blanketrun.org</p>
        </div>
      </div>
    </aside>
  );
}
