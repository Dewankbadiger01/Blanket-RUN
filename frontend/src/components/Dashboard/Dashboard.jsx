
import {
  Package,
  HandHeart,
  Truck,
  Users,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const stats = [
  {
    title: "Total Donations",
    value: "1,284",
    change: "+12.5%",
    icon: Package,
  },
  {
    title: "Shelter Requests",
    value: "48",
    change: "12 pending",
    icon: HandHeart,
  },
  {
    title: "Active Deliveries",
    value: "23",
    change: "8 in transit",
    icon: Truck,
  },
  {
    title: "Volunteers",
    value: "156",
    change: "+18 this week",
    icon: Users,
  },
];

const activities = [
  { title: "New blanket donation received", place: "Collection Point A", time: "10 min ago" },
  { title: "Shelter request submitted", place: "Hope Foundation", time: "25 min ago" },
  { title: "Delivery successfully completed", place: "Community Shelter", time: "1 hour ago" },
  { title: "Volunteer claimed a pickup", place: "Collection Point B", time: "2 hours ago" },
];

export default function Dashboard() {
  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-sm text-gray-500">Wednesday, December 17, 2026</p>
          <h2 className="text-3xl font-bold mt-2">Good afternoon, Admin 👋</h2>
          <p className="text-gray-500 mt-2">
            Here's what's happening across your donation network.
          </p>
        </div>

        <button className="bg-[#183D2B] text-white px-5 py-3 rounded-xl text-sm">
          + Add Donation
        </button>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.title} className="bg-white p-6 rounded-2xl border border-gray-100">
              <div className="flex justify-between items-center">
                <div className="bg-[#EAF2E7] p-3 rounded-xl">
                  <Icon className="text-[#183D2B]" size={22} />
                </div>
                <ArrowUpRight className="text-green-600" size={19} />
              </div>

              <p className="text-sm text-gray-500 mt-5">{stat.title}</p>
              <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
              <p className="text-xs text-green-700 mt-2">{stat.change}</p>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg">Recent Activity</h3>
              <p className="text-sm text-gray-500 mt-1">Latest network updates</p>
            </div>
            <button className="text-sm text-green-700">View all</button>
          </div>

          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="bg-[#EAF2E7] p-3 rounded-xl">
                  <Package size={19} className="text-[#183D2B}" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{activity.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.place}</p>
                </div>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock size={13} /> {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#183D2B] text-white rounded-2xl p-6">
          <h3 className="font-bold text-lg">Winter Impact</h3>
          <p className="text-sm text-green-200 mt-1">Community contribution</p>

          <h2 className="text-4xl font-bold mt-8">2,450</h2>
          <p className="text-sm text-green-200">People supported</p>

          <div className="border-t border-white/20 mt-8 pt-6">
            <p className="text-sm text-green-200">Delivery success rate</p>
            <h3 className="text-2xl font-bold mt-2">94.8%</h3>
            <div className="w-full h-2 bg-white/20 rounded-full mt-3">
              <div className="w-[94.8%] h-2 bg-[#D9E9D2] rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
