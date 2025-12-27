import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ok: true});
});

app.get("/api/races", async (req, res) => {
    try {
        const year = req.query.year ?? new Date().getFullYear();

        const url = `https://api.openf1.org/v1/meetings?year=${year}`;
        const resp = await fetch(url);

        if (!resp.ok){
            throw new Error(`OpenF1 failed: ${resp.status}`);
        }

        const meetings = await resp.json();

        const races = meetings
        .sort((a, b) => a.date_start.localeCompare(b.date_start))
        .map((m, i) => ({
          season: m.year,
          round: i + 1,
          raceName: m.meeting_name,
          circuitName: m.circuit_short_name,
          locality: m.location,
          country: m.country_name,
          date: m.date_start.split("T")[0]
        }));
  
      res.json({ year, races });
    } catch (err) {
        console.error(err);
        res.status(500).json({error: " Failed to load race calendar."});
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});