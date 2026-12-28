# AI Travel Itinerary Writer

A small, working web demo that turns a destination, pace, and daily budget into a
day-by-day travel itinerary with a realistic cost estimate.

## What it does

- Three ready-made presets (Bali, Kyoto, Lisbon) plus fully editable details:
  destination, traveller, start date, base area, days, travellers, daily budget,
  pace, travel style, must-see moment, and a practical note.
- Pace controls density: Relaxed plans 2 activities a day, Balanced 3, Packed 4,
  drawn from style-based activity pools (culture & food, views & wandering, adventure).
- Calculates the estimated trip total and per-person cost from days × travellers ×
  daily budget.
- Generates three itinerary variants, scores plan readiness out of 100 with a
  ten-point checklist, and copies the selected itinerary to the clipboard.

## Run it

Open `index.html` in a browser — no build step, no API key. Files: `index.html`,
`styles.css`, `data.js` (presets and activity pools), `app.js` (itinerary logic).

Built by [@frenkiofficial](https://github.com/frenkiofficial)
