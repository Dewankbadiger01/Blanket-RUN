
import { useMemo, useState } from "react";
import {
  Package,
  Search,
  Plus,
  Filter,
  MapPin,
} from "lucide-react";
import StatCard from "../components/common/StatCard";

const initialDonations = [
  {
    id: "DON-001",
    donor: "Green Community Group",
    item: "Blankets",
    quantity: 120,
    available: 100,
    location: "Collection Point A",
    status: "Available",
  },
  {
    id: "DON-002",
    donor: "Hope Foundation",
    item: "Winter Jackets",
    quantity: 80,
    available: 0,
    location: "Collection Point B",
    status: "Reserved",
  },
  {
    id: "DON-003",
    donor: "Community Volunteers",
    item: "Blankets",
    quantity: 60,
    available: 15,
    location: "Collection Point C",
    status: "Low Stock",
  },
  {
    id: "DON-004",
    donor: "Warm Hearts NGO",
    item: "Sweaters",
    quantity: 45,
    available: 45,
    location: "Collection Point A",
    status: "Available",
  },
];

export default function Donations() {
  const [donations, setDonations] = useState(initialDonations);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredDonations = useMemo(() => {
    return donations.filter((donation) => {
      const matchesSearch =
        donation.id.toLowerCase().includes(search.toLowerCase()) ||
        donation.donor.toLowerCase().includes(search.toLowerCase()) ||
        donation.item.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || donation.item === category;

      return matchesSearch && matchesCategory;
    });
  }, [donations, search, category]);

  const totalItems = donations.reduce((sum, d) => sum + d.quantity, 0);
  const availableItems = donations.reduce((sum, d) => sum + d.available, 0);
  const reservedItems = totalItems - availableItems;

  function addDonation() {
    const donor = window.prompt("Enter donor name:");
    if (!donor?.trim()) return;

    const item = window.prompt("Enter item type (Blankets, Winter Jackets, Sweaters):");
    if (!["Blankets", "Winter Jackets", "Sweaters"].includes(item)) {
      window.alert("Please enter a valid item type.");
      return;
    }

    const quantity = Number(window.prompt("Enter quantity:"));
    if (!Number.isInteger(quantity) || quantity <= 0) {
      window.alert("Enter a valid positive whole number.");
      return;
    }

    const newDonation = {
      id: `DON-${String(Date.now()).slice(-6)}`,
      donor: donor.trim(),
      item,
      quantity,
      available: quantity,
      location: "Collection Point A",
      status: "Available",
    };

    setDonations((previous) => [newDonation, ...previous]);
  }

  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-sm text-gray-500">Inventory Management</p>
          <h2 className="text-3xl font-bold mt-2">Donations</h2>
          <p className="text-gray-500 mt-2">
            Manage and monitor all donated winter essentials.
          </p>
        </div>

        <button
          onClick={addDonation}
          className="bg-[#183D2B] text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <Plus size={18} />
          Add Donation
        </button>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard
          title="Total Items"
          value={totalItems.toLocaleString()}
          subtitle="All registered donation units"
          icon={Package}
        />
        <StatCard
          title="Available Stock"
          value={availableItems.toLocaleString()}
          subtitle="Ready for allocation"
          icon={Package}
        />
        <StatCard
          title="Reserved Stock"
          value={reservedItems.toLocaleString()}
          subtitle="Allocated or reserved"
          icon={Package}
        />
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 mt-8 p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold">Donation Inventory</h3>
            <p className="text-sm text-gray-500 mt-1">
              Track every donated item.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center border border-gray-200 rounded-xl px-3">
              <Search size={17} className="text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search donations..."
                className="outline-none px-2 py-2 text-sm w-40"
              />
            </div>

            <div className="flex items-center border border-gray-200 rounded-xl px-3">
              <Filter size={17} className="text-gray-400" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="outline-none px-2 py-2 text-sm bg-white"
              >
                <option value="All">All categories</option>
                <option value="Blankets">Blankets</option>
                <option value="Winter Jackets">Winter Jackets</option>
                <option value="Sweaters">Sweaters</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-gray-100">
                <th className="py-4">DONATION ID</th>
                <th>DONOR</th>
                <th>ITEM</th>
                <th>QUANTITY</th>
                <th>AVAILABLE</th>
                <th>LOCATION</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredDonations.map((donation) => (
                <tr
                  key={donation.id}
                  className="border-b border-gray-50 text-sm"
                >
                  <td className="py-5 font-semibold text-[#183D2B]">
                    {donation.id}
                  </td>
                  <td>{donation.donor}</td>
                  <td>{donation.item}</td>
                  <td>{donation.quantity}</td>
                  <td>{donation.available}</td>
                  <td>
                    <span className="flex items-center gap-1 text-gray-500">
                      <MapPin size={14} />
                      {donation.location}
                    </span>
                  </td>
                  <td>
                    <span className="bg-[#EAF2E7] text-[#183D2B] px-3 py-1 rounded-full text-xs">
                      {donation.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredDonations.length === 0 && (
            <p className="text-center text-gray-500 py-8">
              No donations found.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
