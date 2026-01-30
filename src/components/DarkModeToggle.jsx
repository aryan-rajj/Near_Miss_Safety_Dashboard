export default function DarkModeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-3 py-1 rounded border text-sm
      bg-gray-200 dark:bg-gray-700
      text-gray-800 dark:text-gray-200"
    >
      {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
