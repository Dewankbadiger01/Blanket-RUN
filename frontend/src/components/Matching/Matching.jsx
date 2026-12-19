import { useState } from "react";
import { generateMatches } from "../../utils/matchingEngine";
import { getDonations, saveDonations } from "../../utils/donationStorage";
import {
  getShelterRequests,
  saveShelterRequests,
} from "../../utils/shelterStorage";
export default function Matching() {
  const [matches, setMatches] = useState([]);

 function handleMatching() {
  const donations = getDonations();
  const requests = getShelterRequests();

  const results = generateMatches(donations, requests);

  setMatches(results);

  saveDonations(donations);
  saveShelterRequests(requests);
}
  return (
    <div className="space-y-6 p-6 md:p-8">
      <div>
        <p className="text-sm font-semibold uppercase text-[#64806D]">
          Smart Allocation
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#183D2B]">
          Donation Matching
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Automatically match available donations with shelter requirements.
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#183D2B]">
          Run Matching Engine
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Find the best available donations for pending shelter requests.
        </p>

        <button
          onClick={handleMatching}
          className="mt-4 rounded-lg bg-[#183D2B] px-5 py-3 font-semibold text-white"
        >
          Generate Matches
        </button>
      </div>

     <div className="rounded-xl bg-white p-6 shadow-sm">
  <h2 className="text-lg font-bold text-[#183D2B]">
    Matching Results
  </h2>

  <p className="mt-3 text-sm text-gray-500">
    {matches.length} matches generated.
  </p>

  <div className="mt-5 space-y-4">
    {matches.map((match, index) => (
      <div
        key={index}
        className="rounded-lg border border-[#E5E7E0] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-[#183D2B]">
              {match.request.shelter}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {match.request.location}
            </p>
          </div>

          <span className="rounded-full bg-[#EAF3EC] px-3 py-1 text-sm font-semibold text-[#183D2B]">
            {match.urgency}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-gray-500">Item</p>
            <p className="font-semibold text-[#24352B]">
              {match.request.item}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Allocated Quantity</p>
            <p className="font-semibold text-[#24352B]">
              {match.allocatedQuantity}
            </p>
          </div>
        </div>
      </div>
    ))}

    {matches.length === 0 && (
      <p className="rounded-lg bg-[#F8F7F2] p-4 text-sm text-gray-500">
        No matches found. Check whether available donations match pending shelter requests.
      </p>
    )}
  </div>
</div>
    </div>
  );
}