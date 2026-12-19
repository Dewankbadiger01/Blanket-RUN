
import React, { useState } from "react";
import {
  MapPin,
  Truck,
  Flame,
  Bell,
  ThermometerSnowflake,
  Activity,
  Navigation,
  CheckCircle2,
  Plus,
  Users,
  Package,
  Clock,
  ShieldCheck,
} from "lucide-react";
import ColdSpotMap from "../Map/ColdSpotMap";
const initialRuns = [
  {
    id: "Route #042",
    zone: "Central Shelter",
    drivers: 3,
    eta: "20 mins",
    status: "Active",
  },
  {
    id: "Route #045",
    zone: "Union Sq. Hub",
    drivers: 2,
    eta: "35 mins",
    status: "Active",
  },
  {
    id: "Route #048",
    zone: "West Transit",
    drivers: 2,
    eta: "12 mins",
    status: "Arriving",
  },
];

const availableDrivers = [
  { name: "Maria K.", role: "Van #04 · 120 blankets", status: "Running" },
  { name: "Liam P.", role: "SUV #09 · 65 blankets", status: "Running" },
  { name: "Sam B.", role: "Truck #02 · 300 blankets", status: "Standby" },
];

const shelterDemand = [
  { name: "Central Shelter", level: "High", percent: 88, color: "bg-orange-400" },
  { name: "Union Sq. Hub", level: "Medium", percent: 58, color: "bg-amber-400" },
  { name: "West Terminal", level: "Low", percent: 28, color: "bg-emerald-500" },
];

export default function Dashboard() {
  const [runs, setRuns] = useState(initialRuns);

  const [inventory, setInventory] = useState({
    total: 45800,
    dispatched: 12450,
    remaining: 33350,
  });

  const [dispatching, setDispatching] = useState(false);

  const handleDispatch = () => {
    if (dispatching || inventory.remaining < 250) return;

    setDispatching(true);

    setTimeout(() => {
      const nextId = `Route #${49 + runs.length}`;

      setRuns((prev) => [
        {
          id: nextId,
          zone: "North Station",
          drivers: 2,
          eta: "25 mins",
          status: "Dispatched",
        },
        ...prev,
      ]);

      setInventory((prev) => ({
        ...prev,
        dispatched: prev.dispatched + 250,
        remaining: prev.remaining - 250,
      }));

      setDispatching(false);
    }, 500);
  };

  return (
    <main className="flex-1 min-w-0 min-h-screen bg-[#F8F7F2] p-4 md:p-6 font-sans text-[#24352B]">

      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-[#E5E7E0]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#183D2B]">
              Blanket Run Dashboard
            </h1>

            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#EAF2E7] text-[#28543D] border border-[#D5E4D1]">
              AWS Winter Hack
            </span>
          </div>

          <p className="text-sm text-[#718076] mt-1">
            Cold-Spot City: Real-Time Coordination & Volunteer Dispatch
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#E5E7E0] text-sm text-[#526457]">
            <ThermometerSnowflake className="w-4 h-4 text-sky-600" />
            <span>35°F</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#E5E7E0] text-sm text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live</span>
          </div>

          <button
            onClick={handleDispatch}
            disabled={dispatching || inventory.remaining < 250}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#183D2B] hover:bg-[#28543D] active:scale-[0.98] text-white font-semibold text-sm transition cursor-pointer disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {dispatching ? "Dispatching..." : "Dispatch Blanket Run"}
          </button>
        </div>
      </header>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">

        {/* Map Section */}
        <section className="lg:col-span-8 bg-white border border-[#E5E7E0] rounded-2xl overflow-hidden flex flex-col shadow-sm">

          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#E5E7E0]">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-[#183D2B]" />
              <h2 className="text-sm font-bold text-[#183D2B]">
                Cold-Spot City: Real-Time Map
              </h2>
            </div>

            <span className="text-[11px] text-[#718076]">
              Powered by Amazon Location Service
            </span>
          </div>

       <div className="h-[400px] w-full">
  <ColdSpotMap />
</div>
        </section>

        {/* Dispatch Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-[#E5E7E0] rounded-2xl p-4 flex flex-col gap-5 shadow-sm">

          <div className="flex items-center justify-between border-b border-[#E5E7E0] pb-3">
            <h2 className="text-sm font-bold text-[#183D2B]">
              Volunteer Dispatch & Operations
            </h2>

            <Bell className="w-4 h-4 text-[#183D2B]" />
          </div>

          {/* Active Runs */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#718076] mb-3">
              <span className="font-semibold text-[#24352B]">
                Active Runs
              </span>
              <span>ETA</span>
            </div>

            <div className="space-y-2">
              {runs.map((run) => (
                <div
                  key={run.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E7E0]"
                >
                  <div>
                    <p className="text-xs font-bold text-[#183D2B]">
                      {run.id}
                    </p>

                    <p className="text-[11px] text-[#718076] flex items-center gap-1 mt-1">
                      <Users className="w-3 h-3" />
                      {run.zone} · {run.drivers} drivers
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-semibold text-amber-700 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" />
                      {run.eta}
                    </p>

                    <span className="text-[10px] text-emerald-700 font-medium">
                      {run.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Drivers */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#24352B]">
                Available Drivers
              </span>

              <span className="text-[11px] px-2 py-1 rounded-full bg-[#EAF2E7] text-[#28543D] border border-[#D5E4D1]">
                Claim Route
              </span>
            </div>

            <div className="space-y-2">
              {availableDrivers.map((driver) => (
                <div
                  key={driver.name}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F8F7F2] border border-[#E5E7E0]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#EAF2E7] flex items-center justify-center text-sm font-bold text-[#183D2B]">
                      {driver.name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#24352B]">
                        {driver.name}
                      </p>

                      <p className="text-[10px] text-[#718076]">
                        {driver.role}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2 py-1 rounded-full ${
                      driver.status === "Running"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {driver.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button className="mt-auto w-full py-2.5 rounded-lg bg-[#EAF2E7] hover:bg-[#DDEBD8] border border-[#D5E4D1] text-[#183D2B] font-semibold text-xs transition cursor-pointer">
            View Dispatch Reports
          </button>
        </aside>
      </div>

      {/* Bottom KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {/* Inventory */}
        <div className="bg-white border border-[#E5E7E0] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#718076]">
              Blanket Inventory
            </span>

            <Package className="w-5 h-5 text-[#183D2B]" />
          </div>

          <p className="text-2xl font-bold text-[#183D2B]">
            {inventory.total.toLocaleString()}
          </p>

          <div className="flex justify-between gap-2 text-[11px] text-[#718076] mt-4 pt-3 border-t border-[#E5E7E0]">
            <span>
              Dispatched:{" "}
              <strong className="text-sky-700">
                {inventory.dispatched.toLocaleString()}
              </strong>
            </span>

            <span>
              Remaining:{" "}
              <strong className="text-[#183D2B]">
                {inventory.remaining.toLocaleString()}
              </strong>
            </span>
          </div>
        </div>

        {/* Shelter Demand */}
        <div className="bg-white border border-[#E5E7E0] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#718076]">
              Shelter Demand
            </span>

            <Flame className="w-5 h-5 text-orange-500" />
          </div>

          <div className="space-y-4">
            {shelterDemand.map((shelter) => (
              <div key={shelter.name}>
                <div className="flex justify-between text-[11px] mb-2">
                  <span className="text-[#24352B] font-medium">
                    {shelter.name}
                  </span>

                  <span className="text-[#718076]">
                    {shelter.level}
                  </span>
                </div>

                <div className="w-full h-2 bg-[#EDF0E9] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${shelter.color} rounded-full`}
                    style={{ width: `${shelter.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Relief Runs */}
        <div className="bg-white border border-[#E5E7E0] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#718076]">
              Active Relief Runs
            </span>

            <Truck className="w-5 h-5 text-[#183D2B]" />
          </div>

          <div className="grid grid-cols-2 gap-4 my-4">
            <div>
              <p className="text-2xl font-bold text-[#183D2B]">
                {runs.length + 32}
              </p>

              <p className="text-[11px] text-[#718076]">
                Active Crews
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-emerald-700">
                94%
              </p>

              <p className="text-[11px] text-[#718076]">
                Fleet Operational
              </p>
            </div>
          </div>
        </div>

        {/* AWS Health */}
        <div className="bg-white border border-[#E5E7E0] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#718076]">
              AWS System Health
            </span>

            <Activity className="w-5 h-5 text-emerald-700" />
          </div>

          <div className="grid grid-cols-2 gap-3 text-[11px]">
            <div className="flex items-center gap-1.5 text-[#526457]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              API Gateway
            </div>

            <div className="flex items-center gap-1.5 text-[#526457]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              AWS Lambda
            </div>

            <div className="flex items-center gap-1.5 text-[#526457]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              DynamoDB
            </div>

            <div className="flex items-center gap-1.5 text-[#526457]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              EventBridge
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
