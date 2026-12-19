
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";
import { RefreshCw, Thermometer, MapPin } from "lucide-react";
import { getShelterRequests } from "../../utils/shelterStorage";
import "leaflet/dist/leaflet.css";

// Maharashtra weather locations
const cities = [
  { name: "Mumbai", lat: 19.076, lon: 72.8777 },
  { name: "Pune", lat: 18.5204, lon: 73.8567 },
  { name: "Nashik", lat: 19.9975, lon: 73.7898 },
  { name: "Nagpur", lat: 21.1458, lon: 79.0882 },
  { name: "Chhatrapati Sambhajinagar", lat: 19.8762, lon: 75.3433 },
  { name: "Kolhapur", lat: 16.705, lon: 74.2433 },
  { name: "Solapur", lat: 17.6599, lon: 75.9064 },
  { name: "Amravati", lat: 20.9374, lon: 77.7796 },
  { name: "Jalgaon", lat: 21.0077, lon: 75.5626 },
  { name: "Ratnagiri", lat: 16.9902, lon: 73.312 },
  { name: "Mahabaleshwar", lat: 17.9307, lon: 73.6477 },
  { name: "Nanded", lat: 19.1383, lon: 77.321 },
];

// Coordinates used to position shelter requests by city
const shelterCityCoordinates = {
  Mumbai: [19.076, 72.8777],
  Pune: [18.5204, 73.8567],
  Nashik: [19.9975, 73.7898],
  Nagpur: [21.1458, 79.0882],
  "Chhatrapati Sambhajinagar": [19.8762, 75.3433],
  Kolhapur: [16.705, 74.2433],
  Solapur: [17.6599, 75.9064],
  Amravati: [20.9374, 77.7796],
  Jalgaon: [21.0077, 75.5626],
  Ratnagiri: [16.9902, 73.312],
  Mahabaleshwar: [17.9307, 73.6477],
  Nanded: [19.1383, 77.321],
};

function getTemperatureColor(temp) {
  if (temp <= 20) return "#DC4C4C";
  if (temp <= 24) return "#E99A42";
  return "#32966A";
}

export default function ColdSpotMap() {
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Load shelter requests saved in browser storage
  const [shelterRequests] = useState(() => getShelterRequests());

  // Match shelter locations to supported Maharashtra cities
  const shelterMarkers = shelterRequests
    .map((request, index) => {
      const location = Object.keys(shelterCityCoordinates).find((city) =>
        request.location?.toLowerCase().includes(city.toLowerCase())
      );

      if (!location) return null;

      return {
        ...request,
        markerId: request.id || `${request.shelter}-${index}`,
        coordinates: shelterCityCoordinates[location],
      };
    })
    .filter(Boolean);

  // Fetch current weather
  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const results = await Promise.all(
          cities.map(async (city) => {
            const url =
              `https://api.open-meteo.com/v1/forecast` +
              `?latitude=${city.lat}` +
              `&longitude=${city.lon}` +
              `&current=temperature_2m,apparent_temperature` +
              `&timezone=Asia%2FKolkata`;

            const response = await fetch(url);

            if (!response.ok) {
              throw new Error(`Weather request failed for ${city.name}`);
            }

            const data = await response.json();

            return {
              ...city,
              temperature: data.current.temperature_2m,
              feelsLike: data.current.apparent_temperature,
              time: data.current.time,
            };
          })
        );

        if (!cancelled) {
          setWeather(results);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load weather data. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const coldest = [...weather].sort(
    (a, b) => a.temperature - b.temperature
  );

  return (
    <div className="space-y-6 p-6 md:p-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#64806D]">
            Maharashtra Weather Intelligence
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#183D2B]">
            Cold Spot Map
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Discover colder locations and shelter requirements across Maharashtra.
          </p>
        </div>

        <button
          onClick={() => setRefreshKey((value) => value + 1)}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-[#183D2B] px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh Weather
        </button>
      </div>

      {/* Weather statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Locations tracked</p>
          <h2 className="mt-2 text-2xl font-bold text-[#183D2B]">
            {weather.length}/{cities.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Coldest location</p>
          <h2 className="mt-2 text-xl font-bold text-[#DC4C4C]">
            {coldest[0]?.name || "--"}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Lowest temperature</p>
          <h2 className="mt-2 text-2xl font-bold text-[#183D2B]">
            {coldest[0] ? `${coldest[0].temperature}°C` : "--"}
          </h2>
        </div>
      </div>

      {/* Shelter statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total shelter requests</p>
          <h2 className="mt-2 text-2xl font-bold text-[#2563EB]">
            {shelterRequests.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Shelters displayed on map</p>
          <h2 className="mt-2 text-2xl font-bold text-[#183D2B]">
            {shelterMarkers.length}
          </h2>
        </div>
      </div>

      {loading && (
        <p className="text-sm text-gray-500">
          Loading Maharashtra weather data...
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Interactive map */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E9E2] bg-white shadow-sm">
        <MapContainer
          center={[19.5, 76.2]}
          zoom={6}
          scrollWheelZoom={true}
          className="h-[560px] w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Weather markers */}
          {weather.map((city) => (
            <CircleMarker
              key={city.name}
              center={[city.lat, city.lon]}
              radius={13}
              pathOptions={{
                color: "#FFFFFF",
                weight: 2,
                fillColor: getTemperatureColor(city.temperature),
                fillOpacity: 0.9,
              }}
            >
              <Popup>
                <div>
                  <strong>{city.name}</strong>
                  <p>Temperature: {city.temperature}°C</p>
                  <p>Feels like: {city.feelsLike}°C</p>
                  <small>Updated: {city.time}</small>
                </div>
              </Popup>
            </CircleMarker>
          ))}

          {/* Shelter request markers */}
          {shelterMarkers.map((request) => (
            <CircleMarker
              key={request.markerId}
              center={request.coordinates}
              radius={11}
              pathOptions={{
                color: "#FFFFFF",
                weight: 2,
                fillColor: "#2563EB",
                fillOpacity: 0.95,
              }}
            >
              <Popup>
                <div className="min-w-[180px]">
                  <strong>{request.shelter || "Shelter"}</strong>
                  <p>Location: {request.location}</p>
                  <p>Required: {request.item}</p>
                  <p>Quantity: {request.quantity}</p>
                  <p>Urgency: {request.urgency}</p>
                  <p>Status: {request.status}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {/* Map legend */}
      <div className="flex flex-wrap gap-5 rounded-xl bg-white p-4 shadow-sm">
        <span className="flex items-center gap-2 text-sm">
          <span className="h-3 w-3 rounded-full bg-[#DC4C4C]" />
          Cold: 20°C or below
        </span>

        <span className="flex items-center gap-2 text-sm">
          <span className="h-3 w-3 rounded-full bg-[#E99A42]" />
          Cool: 21–24°C
        </span>

        <span className="flex items-center gap-2 text-sm">
          <span className="h-3 w-3 rounded-full bg-[#32966A]" />
          Warmer: Above 24°C
        </span>

        <span className="flex items-center gap-2 text-sm">
          <span className="h-3 w-3 rounded-full bg-[#2563EB]" />
          Shelter requests
        </span>
      </div>

      {/* Coldest locations */}
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#183D2B]">
          <Thermometer size={20} />
          Coldest locations
        </h2>

        <div className="space-y-3">
          {coldest.map((city) => (
            <div
              key={city.name}
              className="flex items-center justify-between border-b border-gray-100 pb-3"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <MapPin size={15} />
                {city.name}
              </span>

              <span className="font-bold text-[#183D2B]">
                {city.temperature}°C
              </span>
            </div>
          ))}

          {!loading && coldest.length === 0 && (
            <p className="text-sm text-gray-500">
              No weather readings available.
            </p>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-500">
        Weather data: Open-Meteo. Map tiles: OpenStreetMap.
        Temperatures are model-based readings at selected city coordinates,
        not measurements from every point in Maharashtra. Shelter markers
        use approximate city coordinates, not exact shelter addresses.
      </p>
    </div>
  );
}
