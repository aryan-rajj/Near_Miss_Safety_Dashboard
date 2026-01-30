export default function Filters({ rawData, filters, setFilters }) {
  // ---- CLEAN PROJECT LIST ----
  const projects = [
    ...new Set(
      rawData
        .map(d => d.job?.trim())
        .filter(
          p =>
            p &&
            p.toLowerCase().includes("project") // ensures only projects
        )
    ),
  ].sort((a, b) => a.localeCompare(b));

  // ---- CLEAN YEARS ----
  const years = [...new Set(rawData.map(d => d.year))].sort();

  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {/* Year Filter */}
      <select
        className="select"
        value={filters.year}
        onChange={e =>
          setFilters(f => ({ ...f, year: e.target.value }))
        }
      >
        <option value="">All Years</option>
        {years.map(y => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      {/* Project Filter */}
      <select
        className="select"
        value={filters.project}
        onChange={e =>
          setFilters(f => ({ ...f, project: e.target.value }))
        }
      >
        <option value="">All Projects</option>
        {projects.map(p => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      {/* Severity Filter */}
      <select
        className="select"
        value={filters.severity}
        onChange={e =>
          setFilters(f => ({ ...f, severity: e.target.value }))
        }
      >
        <option value="">All Severity</option>
        <option value="3">High & Critical</option>
      </select>

      {/* Reset */}
      <button
        onClick={() =>
          setFilters({
            year: "",
            project: "",
            severity: "",
            actionCause: "",
          })
        }
        className="px-3 py-2 rounded-lg border
                   bg-gray-200 dark:bg-gray-700
                   text-gray-800 dark:text-gray-200"
      >
        Reset
      </button>
    </div>
  );
}
