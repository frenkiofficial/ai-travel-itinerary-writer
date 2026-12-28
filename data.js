// Built by @frenkiofficial — https://github.com/frenkiofficial
const TRAVEL_DATA = {
  presets: [
    { label: "Bali slow trip", destination: "Bali, Indonesia", traveler: "Maya", days: 4, travelers: 2, dailyBudget: 65, pace: "Balanced", style: "Culture & food", startDate: "Friday, Jan 16", base: "Ubud", mustSee: "Tegalalang Rice Terrace at sunrise", note: "Book the sunrise driver the night before." },
    { label: "Kyoto in 3 days", destination: "Kyoto, Japan", traveler: "Daniel", days: 3, travelers: 1, dailyBudget: 95, pace: "Packed", style: "Culture & food", startDate: "Monday, Feb 2", base: "Gion", mustSee: "Fushimi Inari before 8 AM", note: "City bus day pass pays off after three rides." },
    { label: "Lisbon weekend", destination: "Lisbon, Portugal", traveler: "Priya", days: 2, travelers: 2, dailyBudget: 80, pace: "Relaxed", style: "Views & wandering", startDate: "Saturday, Mar 7", base: "Alfama", mustSee: "Sunset at Miradouro da Senhora do Monte", note: "Tram 28 is quietest before 9 AM." }
  ],
  activities: {
    "Culture & food": ["Old-town walking tour with a local guide", "Cooking class at a family-run kitchen", "Morning market tasting crawl", "Temple / landmark visit before the crowds", "Street-food dinner in the night market", "Craft workshop with local artisans", "Museum hour, then coffee nearby", "Sunset viewpoint with snacks"],
    "Views & wandering": ["Sunrise viewpoint, then a slow breakfast", "Neighbourhood wander with no fixed route", "River / coast promenade walk", "Bookshop and café afternoon", "Hilltop castle or lookout", "Local bakery crawl", "Golden-hour photo walk", "Evening plaza people-watching"],
    "Adventure": ["Guided hike to a waterfall", "Kayak or boat outing", "Bike rental loop around the area", "Snorkelling / swimming spot", "Cliff or canyon viewpoint trek", "Local adventure park session", "Sunrise summit attempt", "Village-to-village trail walk"]
  }
};
