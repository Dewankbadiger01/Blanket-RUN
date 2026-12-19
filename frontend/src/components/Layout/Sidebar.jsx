
import React from "react";
import {
  LayoutDashboard,
  Map,
  Truck,
  Package,
  HeartHandshake,
  Activity,
  Settings,
  Flame,
  ThermometerSnowflake,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "map", label: "Cold-Spot Map", icon: Map },
  { id: "dispatch", label: "Dispatch Runs", icon: Truck },
  { id: "donations", label: "Donations", icon: HeartHandshake },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "health", label: "AWS Telemetry", icon: Activity },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 shrink-0 bg-white border-r border-[#E5E7E0] min-h-screen flex flex-col justify-between p-4">

      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-3 mb-6 border-b border-[#E5E7E0]">
          <div className="w-10 h-10 rounded-xl bg-[#EAF2E7] border border-[#D5E4D1] flex items-center justify-center">
            <Flame className="w-5 h-5 text-[#183D2B]" />
          </div>

          <div>
            <h1 className="text-sm font-bold text-[#183D2B] tracking-tight leading-none">
              Blanket Run
            </h1>

            <p className="text-[11px] text-[#718076] font-medium mt-1">
              Winter Relief Ops
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#EAF2E7] text-[#183D2B] border border-[#D5E4D1] shadow-sm"
                    : "text-[#718076] hover:text-[#183D2B] hover:bg-[#F8F7F2] border border-transparent"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Cold Wave Alert Card */}
      <div className="mt-6 rounded-2xl bg-[#F0F5F0] border border-[#D5E4D1] p-3.5">

        <div className="flex items-center gap-2 text-[#183D2B] mb-2">
          <ThermometerSnowflake className="w-4 h-4 shrink-0" />

          <span className="text-xs font-bold">
            Cold Wave Alert
          </span>
        </div>

        <p className="text-[11px] text-[#526457] leading-relaxed mb-3">
          Overnight temperatures dropping to{" "}
          <strong className="text-[#183D2B]">18°F</strong> across North & Central zones.
        </p>

        <button
          onClick={() => setActiveTab("map")}
          className="w-full py-2 rounded-lg bg-[#183D2B] hover:bg-[#28543D] text-white font-semibold text-xs transition cursor-pointer"
        >
          View Cold Spots
        </button>
      </div>

    </aside>
  );
}
