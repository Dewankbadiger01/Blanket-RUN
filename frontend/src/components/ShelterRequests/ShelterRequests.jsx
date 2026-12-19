
import { useMemo, useState, useEffect } from "react";import {
  Plus,
  Search,
  MapPin,
  Package,
  Clock,
  X,
  ClipboardList,
} from "lucide-react";
import {
  getShelterRequests,
  saveShelterRequests,
} from "../../utils/shelterStorage";
const initialRequests = [
  {
    id: 1,
    shelter: "Hope Foundation",
    location: "Pune",
    item: "Blankets",
    quantity: 100,
    urgency: "Critical",
    status: "Pending",
  },
  {
    id: 2,
    shelter: "Helping Hands Shelter",
    location: "Nashik",
    item: "Winter Jackets",
    quantity: 50,
    urgency: "High",
    status: "Pending",
  },
  {
    id: 3,
    shelter: "Care Home",
    location: "Nagpur",
    item: "Sweaters",
    quantity: 35,
    urgency: "Normal",
    status: "Fulfilled",
  },
];

export default function ShelterRequests() {
const [requests, setRequests] = useState(() => {
  const savedRequests = getShelterRequests();
  return savedRequests.length > 0 ? savedRequests : initialRequests;
});
useEffect(() => {
  saveShelterRequests(requests);
}, [requests]);  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    shelter: "",
    location: "",
    item: "Blankets",
    quantity: "",
    urgency: "High",
  });

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.shelter.toLowerCase().includes(search.toLowerCase()) ||
        request.location.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || request.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [requests, search, filter]);

  const totalRequests = requests.length;
  const pendingRequests = requests.filter(
    (r) => r.status === "Pending"
  ).length;
  const fulfilledRequests = requests.filter(
    (r) => r.status === "Fulfilled"
  ).length;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      ...form,
      quantity: Number(form.quantity),
      status: "Pending",
    };

    setRequests((previous) => [newRequest, ...previous]);

    setForm({
      shelter: "",
      location: "",
      item: "Blankets",
      quantity: "",
      urgency: "High",
    });

    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  };

  const urgencyStyle = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Normal: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-6 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#64806D]">
            Relief Coordination
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#183D2B]">
            Shelter Requests
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage winter supply requirements across Maharashtra.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-[#183D2B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#28563D]"
        >
          <Plus size={18} />
          New Request
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Requests" value={totalRequests} />
        <StatCard title="Pending Requests" value={pendingRequests} />
        <StatCard title="Fulfilled Requests" value={fulfilledRequests} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm">
        <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
          <Search size={17} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search shelter or city..."
            className="w-full text-sm outline-none"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Fulfilled">Fulfilled</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="border-b bg-[#F8F7F2] text-gray-500">
            <tr>
              <th className="p-4">Shelter</th>
              <th className="p-4">Location</th>
              <th className="p-4">Required Item</th>
              <th className="p-4">Quantity</th>
              <th className="p-4">Urgency</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.map((request) => (
              <tr key={request.id} className="border-b border-gray-100">
                <td className="p-4 font-semibold text-[#183D2B]">
                  {request.shelter}
                </td>
                <td className="p-4 text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {request.location}
                  </span>
                </td>
                <td className="p-4">{request.item}</td>
                <td className="p-4">{request.quantity}</td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${urgencyStyle[request.urgency]}`}>
                    {request.urgency}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    request.status === "Fulfilled"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {request.status}
                  </span>
                </td>
                <td className="p-4">
                  {request.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(request.id, "Fulfilled")}
                      className="text-xs font-semibold text-[#287A50] hover:underline"
                    >
                      Mark fulfilled
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {filteredRequests.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-500">
                  No requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#183D2B]">
                Create Shelter Request
              </h2>
              <button onClick={() => setShowForm(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Shelter Name">
                <input
                  required
                  value={form.shelter}
                  onChange={(e) => setForm({ ...form, shelter: e.target.value })}
                  className="form-input"
                  placeholder="Enter shelter name"
                />
              </FormField>

              <FormField label="City / Location">
                <input
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="form-input"
                  placeholder="e.g. Pune, Maharashtra"
                />
              </FormField>

              <FormField label="Required Item">
                <select
                  value={form.item}
                  onChange={(e) => setForm({ ...form, item: e.target.value })}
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
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="form-input"
                  placeholder="Enter quantity"
                />
              </FormField>

              <FormField label="Urgency">
                <select
                  value={form.urgency}
                  onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                  className="form-input"
                >
                  <option>Critical</option>
                  <option>High</option>
                  <option>Normal</option>
                </select>
              </FormField>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#183D2B] py-3 font-semibold text-white hover:bg-[#28563D]"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="mt-2 text-3xl font-bold text-[#183D2B]">{value}</h2>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-gray-700">{label}</span>
      {children}
    </label>
  );
}
