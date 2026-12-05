/* Announces NEW events (ids that were not in the agenda before) to the alert Worker.
   Usage (after the agenda changed):  node tools/notify-new-events.mjs <old events.js> <new events.js>
   Needs the environment variables ALERTS_URL (Worker address) and NOTIFY_SECRET. Without them it only prints what it would send. */
import { readFileSync } from "node:fs";
import vm from "node:vm";
const load = f => { const w = { }; vm.runInNewContext(readFileSync(f, "utf8"), { window: w }); return w.VAIGA_EVENTS || []; };
const [oldF, newF] = process.argv.slice(2);
const before = new Set(load(oldF).map(e => e.id));
const fresh = load(newF).filter(e => e.id && !before.has(e.id) && e.status !== "cancelled");
for (const e of fresh) {
  const ev = { title: e.title, date: e.date, place: [e.venue, e.city].filter(Boolean).join(", "), url: "https://vaiga.eu/event.html?id=" + encodeURIComponent(e.id), flyer: typeof e.image === "string" ? "https://vaiga.eu/" + e.image.replace(/^\//, "") : undefined };
  if (!process.env.ALERTS_URL || !process.env.NOTIFY_SECRET) { console.log("DRY RUN, would announce:", JSON.stringify(ev)); continue; }
  const r = await fetch(process.env.ALERTS_URL + "/notify", { method: "POST", headers: { "Authorization": "Bearer " + process.env.NOTIFY_SECRET, "Content-Type": "application/json" }, body: JSON.stringify({ event: ev }) });
  console.log(e.id, r.status, await r.text());
}
if (!fresh.length) console.log("No new events.");
