
import { useEffect, useState } from "react";import {
  Package,
  Plus,
  Search,
  Boxes,
  CheckCircle2,
  Clock,
  HeartHandshake,
  X,
} from "lucide-react";
import { getDonations,saveDonations } from "../utils/donationStorage";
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
  const [donations, setDonations] = useState(() => {
    const savedDonations=getDonations();
    return savedDonations.length > 0 ? savedDonations : initialDonations;
  });
  useEffect(() => {
  saveDonations(donations);
}, [donations]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    donor: "",
    item: "Blankets",
    quantity: "",
    location: "",
  });

  const totalItems = donations.reduce(
    (sum, donation) => sum + donation.quantity,
    0
  );

  const availableItems = donations.reduce(
    (sum, donation) => sum + donation.available,
    0
  );

  const reservedItems = totalItems - availableItems;

  const filteredDonations = donations.filter((donation) =>
    `${donation.id} ${donation.donor} ${donation.item}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleAddDonation = (e) => {
    e.preventDefault();

    const quantity = Number(form.quantity);

    if (
      !form.donor.trim() ||
      !form.location.trim() ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      alert("Please enter valid donation details.");
      return;
    }

    const newDonation = {
      id: `DON-${String(donations.length + 1).padStart(3, "0")}`,
      donor: form.donor,
      item: form.item,
      quantity,
      available: quantity,
      location: form.location,
      status: "Available",
    };

    setDonations((prev) => [newDonation, ...prev]);

    setForm({
      donor: "",
      item: "Blankets",
      quantity: "",
      location: "",
    });

    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2] p-5 md:p-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#183D2B]">
            Donations Management
          </h1>
          <p className="text-sm text-[#718076] mt-1">
            Manage donated winter supplies and available inventory.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#183D2B] hover:bg-[#28543D] text-white text-sm font-semibold transition"
        >
          <Plus size={17} />
          Add Donation
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

        <StatCard
          title="Total Donated Items"
          value={totalItems.toLocaleString()}
          icon={Package}
          subtitle="Across all donations"
        />

        <StatCard
          title="Available Items"
          value={availableItems.toLocaleString()}
          icon={CheckCircle2}
          subtitle="Ready for allocation"
        />

        <StatCard
          title="Reserved Items"
          value={reservedItems.toLocaleString()}
          icon={Clock}
          subtitle="Not currently available"
        />
      </div>

      {/* Inventory */}
      <div className="bg-white border border-[#E5E7E0] rounded-2xl shadow-sm">

        <div className="p-5 border-b border-[#E5E7E0] flex flex-wrap justify-between gap-4">
          <div>
            <h2 className="font-bold text-[#183D2B]">
              Donation Inventory
            </h2>
            <p className="text-xs text-[#718076] mt-1">
              Track and manage incoming supplies.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className="absolute left-3 top-3 text-[#718076]"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search donations..."
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-[#E5E7E0] bg-[#F8F7F2] outline-none focus:border-[#183D2B]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F8F7F2] text-xs text-[#718076]">
              <tr>
                <th className="p-4 font-semibold">Donation ID</th>
                <th className="p-4 font-semibold">Donor</th>
                <th className="p-4 font-semibold">Item</th>
                <th className="p-4 font-semibold">Quantity</th>
                <th className="p-4 font-semibold">Available</th>
                <th className="p-4 font-semibold">Location</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredDonations.map((donation) => (
                <tr
                  key={donation.id}
                  className="border-t border-[#E5E7E0] hover:bg-[#FAFBF8]"
                >
                  <td className="p-4 text-sm font-semibold text-[#183D2B]">
                    {donation.id}
                  </td>

                  <td className="p-4 text-sm text-[#526457]">
                    {donation.donor}
                  </td>

                  <td className="p-4 text-sm text-[#526457]">
                    {donation.item}
                  </td>

                  <td className="p-4 text-sm text-[#526457]">
                    {donation.quantity}
                  </td>

                  <td className="p-4 text-sm font-semibold text-[#183D2B]">
                    {donation.available}
                  </td>

                  <td className="p-4 text-sm text-[#718076]">
                    {donation.location}
                  </td>

                  <td className="p-4">
                    <StatusBadge status={donation.status} />
                  </td>
                </tr>
              ))}

              {filteredDonations.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-sm text-[#718076]">
                    No donations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Donation Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-[#183D2B]/30 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#183D2B]">
                  Add New Donation
                </h2>
                <p className="text-xs text-[#718076] mt-1">
                  Enter the donated item details.
                </p>
              </div>

              <button onClick={() => setShowForm(false)}>
                <X className="text-[#718076]" />
              </button>
            </div>

            <form onSubmit={handleAddDonation} className="space-y-4">

              <FormField label="Donor Name">
                <input
                  required
                  value={form.donor}
                  onChange={(e) =>
                    setForm({ ...form, donor: e.target.value })
                  }
                  placeholder="Enter donor name"
                  className="form-input"
                />
              </FormField>

              <FormField label="Item Type">
                <select
                  value={form.item}
                  onChange={(e) =>
                    setForm({ ...form, item: e.target.value })
                  }
                  className="form-input"
                >
                  <option>Blankets</option>
                  <option>Winter Jackets</option>
                  <option>Sweaters</option>
                </select>
              </FormField>

              <FormField label="Quantity">
                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  placeholder="Enter quantity"
                  className="form-input"
                />
              </FormField>

              <FormField label="Collection Location">
                <input
                  required
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Enter collection point"
                  className="form-input"
                />
              </FormField>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-2.5 rounded-lg border border-[#E5E7E0] text-[#526457] text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-[#183D2B] hover:bg-[#28543D] text-white text-sm font-semibold"
                >
                  Save Donation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="bg-white border border-[#E5E7E0] rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#718076]">{title}</p>
        <div className="p-3 rounded-xl bg-[#EAF2E7]">
          <Icon size={20} className="text-[#183D2B]" />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-[#183D2B] mt-4">
        {value}
      </h2>

      <p className="text-xs text-[#718076] mt-2">{subtitle}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Available: "bg-emerald-100 text-emerald-700",
    Reserved: "bg-slate-100 text-slate-600",
    "Low Stock": "bg-amber-100 text-amber-700",
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-[#526457] mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}
