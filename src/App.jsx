import { useMemo, useState } from "react";
import rawData from "../public/near_miss.json";

import DarkModeToggle from "./components/DarkModeToggle";
import Filters from "./components/Filters";
import KpiCards from "./components/KpiCards";
import Insights from "./components/Insights";

import TrendChart from "./components/charts/TrendChart";
import SeverityPie from "./components/charts/SeverityPie";
import ActionCauseBar from "./components/charts/ActionCauseBar";
import BehaviorPie from "./components/charts/BehaviorPie";
import LocationBar from "./components/charts/LocationBar";

export default function App() {
  // 🔹 UI State
  const [dark, setDark] = useState(true);

  // 🔹 Filter State (single source of truth)
  const [filters, setFilters] = useState({
    year: "",
    project: "",
    severity: "",
    actionCause: "",
  });

  // 🔹 Derived Data (IMPORTANT)
  const data = useMemo(() => {
    let filtered = rawData;

    if (filters.year)
      filtered = filtered.filter((d) => d.year === Number(filters.year));

    if (filters.project)
      filtered = filtered.filter((d) => d.job === filters.project);

    if (filters.severity)
      filtered = filtered.filter(
        (d) => d.severity_level >= Number(filters.severity),
      );

    if (filters.actionCause)
      filtered = filtered.filter((d) => d.action_cause === filters.actionCause);

    return filtered;
  }, [filters]);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 md:p-8 transition-colors">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Near Miss Safety Dashboard
          </h1>
          <DarkModeToggle dark={dark} setDark={setDark} />
        </div>

        {/* Filters */}
        <Filters rawData={rawData} filters={filters} setFilters={setFilters} />

        {/* KPI Cards */}
        <div className="my-6">
          <KpiCards data={data} />
        </div>

        {/* Insights */}
        <Insights data={data} />

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
          <TrendChart data={data} dark={dark} />

          <SeverityPie data={data} dark={dark} />

          <ActionCauseBar
            data={data}
            dark={dark}
            onSelect={(cause) =>
              setFilters((prev) => ({ ...prev, actionCause: cause }))
            }
          />

          <BehaviorPie data={data} dark={dark} />

          <div className="xl:col-span-2">
            <LocationBar data={data} dark={dark} />
          </div>
        </div>
      </div>
    </div>
  );
}
