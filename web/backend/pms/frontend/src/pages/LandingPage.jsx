import { useState } from "react";
import { Check, Gauge, History, Link2, Users } from "lucide-react";
import { useAuth } from "../store/useAuth.js";
import { Link } from "react-router";

/*
  Fonts: add to index.html (or keep the @import below):
  Bricolage Grotesque (display) + IBM Plex Sans (body)
  Swap BRAND and the copy; colors are plain hex so they're easy to find/replace.
  Forest #0E3B2E  Ink #0B1F18  Chalk #F5F7F4  Sage #BFD8C8  Marigold #F4B400 (= "at risk", used only for that)
*/

const BRAND = "Keel";
const display = "font-['Bricolage_Grotesque',sans-serif]";
const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B2E]";
const btnPrimary = `inline-flex items-center justify-center rounded-md bg-[#0E3B2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2F24] ${ring}`;
const btnGhost = `inline-flex items-center justify-center rounded-md border border-[#0E3B2E]/30 px-5 py-3 text-sm font-semibold text-[#0E3B2E] transition-colors hover:bg-[#0E3B2E]/5 ${ring}`;

const TASKS = [
  ["Brief", "Maya", 0, 4],
  ["Design", "Sam", 4, 6],
  ["Design review", "Lena", 10, 3],
  ["Build", "Ahmed", 13, 8],
  ["QA", "Noor", 21, 4],
  ["Launch", "Maya", 25, 2],
];
const DAYS = 32;
const DEADLINE = 27;
const pct = (d) => `${(d / DAYS) * 100}%`;

function Timeline() {
  const [slip, setSlip] = useState(0);
  const rows = TASKS.map(([name, owner, start, len], i) => ({
    name,
    owner,
    start: i >= 2 ? start + slip : start,
    len: i === 1 ? len + slip : len,
    moved: slip > 0 && i >= 1,
  }));
  const last = rows[rows.length - 1];
  const late = last.start + last.len - DEADLINE;
  const downstream = rows.filter((r) => r.moved).length - 1;

  return (
    <div className="rounded-md border border-[#0E3B2E]/20 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E3B2E]/15 px-4 py-3 sm:px-5">
        <p className={`${display} text-lg font-semibold`}>Website relaunch</p>
        <button
          onClick={() => setSlip(slip ? 0 : 3)}
          aria-pressed={slip > 0}
          className={`rounded-md border border-[#0E3B2E]/30 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-[#0E3B2E]/5 ${ring}`}
        >
          {slip ? "Undo the slip" : "Design needs 3 more days"}
        </button>
      </div>

      <div className="overflow-x-auto px-4 py-5 sm:px-5">
        <div className="relative min-w-[640px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[7.75rem] right-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, #DDE5DF 0 1px, transparent 1px 12.5%)",
            }}
          >
            <div
              className="absolute inset-y-0 border-l-2 border-dashed border-[#0B1F18]"
              style={{ left: pct(DEADLINE) }}
            />
          </div>
          {rows.map((r) => (
            <div key={r.name} className="grid grid-cols-[7rem_1fr] items-center gap-3 py-2">
              <div>
                <p className="text-sm font-medium leading-tight">{r.name}</p>
                <p className="text-xs text-stone-500">{r.owner}</p>
              </div>
              <div className="relative h-7">
                <div
                  className={`absolute top-0 h-7 rounded-sm transition-all duration-500 motion-reduce:transition-none ${
                    r.moved ? "bg-[#F4B400]" : "bg-[#BFD8C8]"
                  }`}
                  style={{ left: pct(r.start), width: pct(r.len) }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p
        role="status"
        className="flex items-start gap-2.5 border-t border-[#0E3B2E]/15 px-4 py-3 text-sm sm:px-5"
      >
        <span
          className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${late > 0 ? "bg-[#F4B400]" : "bg-[#0E3B2E]"}`}
        />
        {late > 0
          ? `Launch now lands ${late} days after the client date. ${BRAND} moved ${downstream} downstream tasks and flagged the launch.`
          : "On track. Launch lands on the client date (dashed line)."}
      </p>
    </div>
  );
}

const FEATURES = [
  [Link2, "Dates follow dependencies", "Move one task and everything after it moves too. You see the new launch date before you confirm the change."],
  [History, "A record of every change", "Scope, dates and owners are compared with the original plan, so “it grew a bit” becomes a number you can show the client."],
  [Gauge, "Workload you can trust", "Capacity is built from real estimates. See who is over 100% this week before you hand them the next task."],
  [Users, "Client pages with a boundary", "Share milestones and approvals on a read-only page. Internal threads stay internal. Guests are always free."],
];

const QUESTIONS = [
  ["Who has this?", "Every task has exactly one owner. Not a channel, not “the team”."],
  ["Is that date still real?", "Dates come from dependencies, so they stay honest. Change one and the rest recalculate."],
  ["What changed since Monday?", "Open the project and press Changes. Scope, dates and owners, grouped by day."],
];

const PLANS = [
  ["Single", "$3", "Free for one person, up to 3 projects.", ["Board, list and timeline views", "CSV import", "Unlimited tasks"], "Start free", false],
  ["Team", "$9", "per seat, per month", ["Unlimited projects", "Dependencies and baselines", "Workload view", "Client pages"], "Start 14-day trial", true],
  ["Business", "$18", "per seat, per month", ["SSO and audit log", "Custom roles", "Guaranteed 4-hour support reply"], "Talk to sales", false],
];

export default function LandingPage() {

  const isAuthenticated = useAuth(state => state.isAuthenticated)
  return (
    <div className="min-h-screen bg-[#F5F7F4] font-['IBM_Plex_Sans',sans-serif] text-[#0B1F18] antialiased">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');`}</style>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#" className={`${display} text-2xl font-extrabold tracking-tight ${ring}`}>
          {BRAND}
        </a>
        <nav className="flex items-center gap-7 text-sm font-medium">
          { isAuthenticated ? 
          <Link className="hidden hover:underline md:block" to={'/dashboard'}>Dashboard</Link>:
          <Link className="hidden hover:underline md:block" to={'/auth/login'}>Login</Link>
          }
          <a href="#features" className={`hidden hover:underline md:block ${ring}`}>Features</a>
          <a href="#pricing" className={`hidden hover:underline md:block ${ring}`}>Pricing</a>
          <a href="#pricing" className={btnPrimary}>Start free trial</a>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-12 md:pt-20">
          <h1 className={`${display} max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl`}>
            Know which deadline is slipping before the client does.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-stone-700">
            {BRAND} is project management for teams that work to dates someone else set. Plans, owners and
            changes live in one place, so a slip shows up the day it happens, not at the post-mortem.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#pricing" className={btnPrimary}>Start free trial</a>
            <a href="#" className={btnGhost}>Book a 20-minute demo</a>
            <p className="text-sm text-stone-600">No card needed. Import from Jira, Trello or CSV.</p>
          </div>
          <div className="mt-14">
            <Timeline />
          </div>
        </section>

        <section id="features" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className={`${display} text-4xl font-extrabold leading-tight tracking-tight md:text-5xl`}>
              Built for the part after kickoff.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-stone-700">
              Most tools are great at creating tasks. {BRAND} is about what happens once the plan meets
              real life: people get sick, scope grows, clients change their minds.
            </p>
          </div>
          <ul className="divide-y divide-[#0E3B2E]/15 border-y border-[#0E3B2E]/15 md:col-span-7">
            {FEATURES.map(([Icon, title, body]) => (
              <li key={title} className="flex gap-5 py-7">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-[#0E3B2E]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className={`${display} text-xl font-semibold`}>{title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-stone-700">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#0E3B2E] text-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className={`${display} max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl`}>
              Three questions you’ll stop answering in chat.
            </h2>
            <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
              {QUESTIONS.map(([q, a]) => (
                <div key={q} className="grid gap-3 py-7 md:grid-cols-12 md:gap-8">
                  <p className={`${display} text-2xl font-semibold md:col-span-5`}>{q}</p>
                  <p className="leading-relaxed text-white/80 md:col-span-7">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className={`${display} text-4xl font-extrabold leading-tight tracking-tight md:text-5xl`}>
            Pay per seat. Guests are free.
          </h2>
          <div className="mt-12 grid overflow-hidden rounded-md border border-[#0E3B2E]/20 bg-white md:grid-cols-3 md:divide-x md:divide-[#0E3B2E]/15">
            {PLANS.map(([name, price, note, perks, cta, featured]) => (
              <div
                key={name}
                className={`flex flex-col p-7 ${featured ? "border-t-4 border-t-[#0E3B2E]" : "border-t-4 border-t-transparent"} max-md:border-b max-md:border-b-[#0E3B2E]/15`}
              >
                <h3 className={`${display} text-xl font-semibold`}>{name}</h3>
                <p className={`${display} mt-4 text-5xl font-extrabold tracking-tight`}>{price}</p>
                <p className="mt-1 text-sm text-stone-600">{note}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0E3B2E]" strokeWidth={2.5} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a href="#" className={`${featured ? btnPrimary : btnGhost} mt-8`}>
                  {cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="rounded-md bg-[#F4B400] px-6 py-12 md:px-12">
            <h2 className={`${display} max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl`}>
              Bring your next deadline. We’ll show you where it can slip.
            </h2>
            <a
              href="#"
              className="mt-8 inline-flex items-center justify-center rounded-md bg-[#0B1F18] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F18]"
            >
              Start free trial
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#0E3B2E]/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-stone-600">
          <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}