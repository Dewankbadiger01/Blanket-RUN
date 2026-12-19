
import React, { useState } from "react";
import ColdSpotMap from "./components/Map/ColdSpotMap";
import Sidebar from "./components/Layout/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import Donations from "./pages/Donations";
import ShelterRequests from "./components/ShelterRequests/ShelterRequests";
import Matching from "./components/Matching/Matching";
export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const pageTitles = {
    dashboard: "Overview",
    map: "Cold-Spot Map",
    dispatch: "Dispatch Runs",
    donations: "Donations",
    inventory: "Inventory",
    health: "AWS Telemetry",
    settings: "Settings",
  };

  return (
    <div className="flex min-h-screen bg-[#F8F7F2] text-[#24352B]">

      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">

        {activeTab === "dashboard" ? (
          <Dashboard />

        ) : (
          <div className="p-5 md:p-8">

            <div className="mb-6">
              <h1 className="text-2xl font-bold text-[#183D2B]">
                {pageTitles[activeTab]}
              </h1>

              <p className="text-sm text-[#718076] mt-1">
                Manage and monitor your winter relief operations.
              </p>
            </div>

            <div className="bg-white border border-[#E5E7E0] rounded-2xl p-8 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#EAF2E7] flex items-center justify-center mb-4">
                <span className="text-xl text-[#183D2B]">❄</span>
              </div>

              <h2 className="text-lg font-bold text-[#183D2B]">
                {pageTitles[activeTab]} Module
              </h2>

              <p className="text-sm text-[#718076] mt-2">
                This section is under development. The module will be
                connected to the Blanket Run backend.
              </p>
            </div>

          </div>
        )}
{activeTab === "donations" && <Donations />}
{activeTab === "map" && <ColdSpotMap />}
{activeTab === "health" && <ShelterRequests />}
{activeTab === "inventory" && <Matching />}
      </main>
    </div>
  );
}
