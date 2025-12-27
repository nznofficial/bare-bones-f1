import { useEffect, useState } from "react";

export default function App() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [races, setRaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load(y) {
    setLoading(true);
    setError("");
    try {
      const resp = await fetch(`/api/races?year=${y}`);
      if (!resp.ok) throw new Error(`Request failed: ${resp.status}`);
      const data = await resp.json();
      setRaces(data.races || []);
    } catch (e) {
      setError("Failed to load races.");
      setRaces([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(year);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>F1 Race Calendar</h1>

      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
        <label>
          Year{" "}
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            style={{ width: 120 }}
          />
        </label>

        <button onClick={() => load(year)} disabled={loading}>
          {loading ? "Loading..." : "Load"}
        </button>
      </div>

      {error && <p>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {races.map((r) => (
          <li
            key={`${r.season}-${r.round}`}
            style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8 }}
          >
            <div style={{ fontWeight: 700 }}>
              Round {r.round}: {r.raceName}
            </div>
            <div>
              {r.circuitName} — {r.locality}, {r.country}
            </div>
            <div>{r.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

