// Built by @frenkiofficial — https://github.com/frenkiofficial
const T_FIELDS = ["destination","traveler","startDate","base","days","travelers","dailyBudget","pace","style","mustSee","note"];
let tSelected = 0, tCopies = 0, tPreset = 0;
function tMoney(n){ return "$" + Number(n || 0).toFixed(2); }
function tDays(d){ return Math.min(14, Math.max(1, Number(d.days || 1))); }
function tPerDay(d){ return { "Relaxed": 2, "Balanced": 3, "Packed": 4 }[d.pace] || 3; }
function tActivities(d){ return tDays(d) * tPerDay(d); }
function tTotal(d){ return tDays(d) * Math.max(1, Number(d.travelers || 1)) * Math.max(0, Number(d.dailyBudget || 0)); }
function tChecks(d){
  return [
    ["Destination named", !!d.destination.trim()], ["Traveller greeted by name", !!d.traveler.trim()],
    ["Start date set", !!d.startDate.trim()], ["Base area chosen", !!d.base.trim()],
    ["Trip length set", Number(d.days) > 0], ["Daily budget set", Number(d.dailyBudget) > 0],
    ["Pace chosen", !!d.pace], ["Style chosen", !!d.style],
    ["Must-see moment included", !!d.mustSee.trim()], ["Helpful note added", !!d.note.trim()]
  ];
}
function tScore(d){ return tChecks(d).filter(c => c[1]).length * 10; }
function tDayLines(d, offset){
  const pool = TRAVEL_DATA.activities[d.style] || TRAVEL_DATA.activities["Culture & food"];
  const slots = ["Morning", "Afternoon", "Evening", "Late evening"];
  const lines = [];
  for (let day = 1; day <= tDays(d); day++){
    const acts = [];
    for (let i = 0; i < tPerDay(d); i++){
      acts.push(slots[i] + ": " + pool[(offset + (day - 1) * tPerDay(d) + i) % pool.length]);
    }
    lines.push("Day " + day + " — " + acts.join(" · "));
  }
  return lines;
}
function tVariants(d){
  const total = tMoney(tTotal(d));
  const perPerson = tMoney(tTotal(d) / Math.max(1, Number(d.travelers || 1)));
  const head = "Hi " + d.traveler + "! Here is your " + tDays(d) + "-day " + d.destination + " plan, starting " + d.startDate + ", based in " + d.base + ".";
  const must = d.mustSee.trim() ? "\nMust-see: " + d.mustSee.trim() + "." : "";
  const note = d.note.trim() ? "\nGood to know: " + d.note.trim() : "";
  const cost = "\nEstimated total: " + total + " for " + d.travelers + " traveller(s) (" + perPerson + " per person, " + tMoney(d.dailyBudget) + "/day).";
  return [
    head + "\n\n" + tDayLines(d, 0).join("\n") + must + cost + note,
    head + "\n\n" + tDayLines(d, 3).join("\n") + must + cost + note + "\nWant it slower or cheaper? Tell me and I will reshuffle the days.",
    "✈️ " + d.destination + " in " + tDays(d) + " days (" + d.pace.toLowerCase() + " pace, " + d.style.toLowerCase() + ")\n\n" + tDayLines(d, 5).join("\n") + must + cost + note
  ];
}
function tRead(){ const d = {}; T_FIELDS.forEach(id => { d[id] = document.getElementById(id).value; }); return d; }
function tRender(){
  const d = tRead(), variants = tVariants(d), text = variants[tSelected];
  document.getElementById("statScore").textContent = tScore(d) + " / 100";
  document.getElementById("statPrice").textContent = tMoney(tTotal(d));
  document.getElementById("statActs").textContent = tActivities(d);
  document.getElementById("statCopies").textContent = tCopies;
  document.getElementById("previewTitle").textContent = "Preview — variant " + (tSelected + 1) + " of 3";
  document.getElementById("previewText").textContent = text;
  document.getElementById("previewMeta").textContent = d.destination + " · " + tDays(d) + " days · " + d.pace + " pace · " + text.length + " characters";
  document.getElementById("checklist").innerHTML = tChecks(d).map(c => `<li class="${c[1] ? "ok" : ""}">${c[1] ? "✓" : "○"} ${c[0]}</li>`).join("");
  document.getElementById("variants").innerHTML = variants.map((v, i) => `<button class="variant ${i === tSelected ? "active" : ""}" data-variant="${i}"><b>Variant ${i + 1} · ${v.length} characters</b>${v.replace(/</g, "&lt;")}</button>`).join("");
  document.querySelectorAll("[data-variant]").forEach(btn => btn.addEventListener("click", () => { tSelected = Number(btn.dataset.variant); tRender(); }));
  document.querySelectorAll("#presets button").forEach((btn, i) => btn.classList.toggle("active", i === tPreset));
}
function tApplyPreset(i){
  tPreset = i; tSelected = 0;
  const p = TRAVEL_DATA.presets[i];
  T_FIELDS.forEach(id => { document.getElementById(id).value = p[id]; });
  document.getElementById("copyNote").textContent = "";
  tRender();
}
if (typeof document !== "undefined") {
  document.getElementById("presets").innerHTML = TRAVEL_DATA.presets.map((p, i) => `<button data-preset="${i}">${p.label}</button>`).join("");
  document.querySelectorAll("[data-preset]").forEach(btn => btn.addEventListener("click", () => tApplyPreset(Number(btn.dataset.preset))));
  T_FIELDS.forEach(id => document.getElementById(id).addEventListener("input", tRender));
  document.getElementById("copyBtn").addEventListener("click", async () => {
    const text = tVariants(tRead())[tSelected];
    try { await navigator.clipboard.writeText(text); } catch (e) {}
    tCopies++; tRender();
    document.getElementById("copyNote").textContent = "Copied ✓ — ready to send to " + tRead().traveler + ".";
  });
  document.getElementById("resetBtn").addEventListener("click", () => { tCopies = 0; tApplyPreset(0); });
  tApplyPreset(0);
}
if (typeof module !== "undefined") module.exports = { tMoney, tDays, tPerDay, tActivities, tTotal, tChecks, tScore, tVariants };
