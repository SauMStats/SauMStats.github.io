// REDESIGNED (29 Dec 2026, home-redesign): matches the new site style; animated PR bars;
// sport-specific icons instead of trophies; closing "Sports & Work Balance" paragraph cut.
// Fallback: previous version is commit 3a8296a (git checkout 3a8296a -- client/src/pages/activities/Sports.tsx).

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { Calendar, MapPin, Target, Dumbbell, Activity, type LucideIcon } from "lucide-react";
import { GiPingPongBat, GiShuttlecock } from "react-icons/gi";
import { FaPersonRunning, FaPersonSwimming } from "react-icons/fa6";
import type { IconType } from "react-icons";

// ---------- Content (edit here) ----------
const BODY_WEIGHT = 76; // kg

const ROUTINE = [
  { label: "Frequency", value: "5 days / week" },
  { label: "Training style", value: "Push / Pull / Legs" },
  { label: "Session duration", value: "60–75 minutes" },
  { label: "Focus", value: "Strength & consistency" },
];

// Each bar fills from 0 to the goal; when kg >= goal the bar turns green with a ✓
const LIFTS = [
  { name: "Squat", kg: 125, goal: 150 },
  { name: "Bench press", kg: 95, goal: 110 },
  { name: "Deadlift", kg: 160, goal: 200 },
];

type Sport = {
  name: string;
  Icon: IconType;
  when: string;
  where: string;
  level: string;
  text: string;
  tags: string[];
  highlight?: boolean;
};

const SPORTS: Sport[] = [
  {
    name: "Table Tennis",
    Icon: GiPingPongBat,
    when: "2–3 evenings per week",
    where: "IIT Hyderabad Sports Complex",
    level: "Competitive level",
    text: "Active member of the campus table tennis community, participating in inter-department tournaments and regular practice sessions. The sport sharpens reflexes, improves focus, and serves as an effective stress reliever after long work hours.",
    tags: ["Tournament Player", "Evening Practice", "Campus Team"],
    highlight: true,
  },
  {
    name: "Badminton",
    Icon: GiShuttlecock,
    when: "1–2× per week",
    where: "SNCC, IIT Hyderabad",
    level: "Intermediate",
    text: "I enjoy the game for its high intensity and physical demand. I value the endurance, fast pace, and full-body workout that come with sustained rallies and constant movement. The game provides an excellent cardiovascular workout and a satisfying way to stay active and energized.",
    tags: ["High Intensity", "Endurance", "Indoor"],
  },
  {
    name: "Running",
    Icon: FaPersonRunning,
    when: "2–3× per week (morning runs)",
    where: "IITH Athletics Track",
    level: "Fitness",
    text: "I enjoy running and jogging 2–3 times a week to support my overall fitness and endurance.",
    tags: ["5+ kmpw", "Fitness", "Running"],
  },
  {
    name: "Swimming",
    Icon: FaPersonSwimming,
    when: "2× per week",
    where: "SNCC, IIT Hyderabad",
    level: "Learning",
    text: "I occasionally trade my morning run for a swim — partly to keep things interesting, partly to keep myself honest.",
    tags: ["Learning", "Technique", "Cross-Training"],
  },
];
// -----------------------------------------

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="h-full"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-2xl md:text-[1.7rem] font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-4">
      {children}
      <span className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    </h2>
  );
}

function IconBadge({ Icon }: { Icon: LucideIcon | IconType }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#003366]/[0.07] dark:bg-sky-400/10">
      <Icon className="w-5 h-5 text-[#003366] dark:text-sky-300" />
    </span>
  );
}

const CARD =
  "h-full rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 " +
  "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#003366]/30 dark:hover:border-sky-400/30";

/** Number that counts up from 0 when it scrolls into view */
function CountUp({ to, inView, suffix = "" }: { to: number; inView: boolean; suffix?: string }) {
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, { duration: 1.2, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => setVal(v) });
    return () => controls.stop();
  }, [inView, to, reduce]);
  return <>{Math.round(val)}{suffix}</>;
}

function PRCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const total = LIFTS.reduce((s, l) => s + l.kg, 0);

  return (
    <div ref={ref} className={CARD}>
      <div className="flex items-center gap-3 mb-5">
        <IconBadge Icon={Activity} />
        <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-gray-100">PRs &amp; goals</h3>
        <span className="ml-auto text-sm text-gray-400 dark:text-gray-500">BW: {BODY_WEIGHT} kg</span>
      </div>

      <div className="space-y-5">
        {LIFTS.map((l, i) => {
          const done = l.kg >= l.goal;
          const pct = Math.min(100, (l.kg / l.goal) * 100);
          return (
            <div key={l.name}>
              <div className="flex items-baseline justify-between text-sm mb-2">
                <span className="text-gray-700 dark:text-gray-300">
                  {l.name}
                  {done && <span className="ml-1.5 text-emerald-600 dark:text-emerald-400">✓</span>}
                </span>
                <span className="tabular-nums">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    <CountUp to={l.kg} inView={inView} />
                  </span>
                  <span className="text-gray-400 dark:text-gray-500"> / {l.goal} kg</span>
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <motion.div
                  className={
                    "h-full rounded-full " +
                    (done
                      ? "bg-emerald-500 dark:bg-emerald-400"
                      : "bg-gradient-to-r from-[#7aa6d6] to-[#003366] dark:from-sky-700 dark:to-sky-300")
                  }
                  initial={{ width: reduce ? `${pct}%` : 0 }}
                  animate={inView ? { width: `${pct}%` } : undefined}
                  transition={{ duration: 1.2, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-baseline justify-between text-sm">
        <span className="text-gray-500 dark:text-gray-400">Total</span>
        <span className="font-semibold text-[#003366] dark:text-sky-300 tabular-nums">
          <CountUp to={total} inView={inView} /> kg
        </span>
      </div>
    </div>
  );
}

export default function Sports() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <h1
          className="font-display text-4xl md:text-5xl font-semibold text-gray-900 dark:text-gray-50 tracking-tight"
          data-testid="text-sports-heading"
        >
          Fitness &amp; Sports
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400" data-testid="text-sports-subtitle">
          Training keeps me steady through long research days.
        </p>

        {/* Strength training */}
        <section className="mt-12" data-testid="section-gym">
          <Reveal>
            <SectionTitle>Strength training</SectionTitle>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5">
            <Reveal>
              <div className={CARD}>
                <div className="flex items-center gap-3 mb-5">
                  <IconBadge Icon={Dumbbell} />
                  <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-gray-100">Weekly routine</h3>
                </div>
                <dl className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
                  {ROUTINE.map((r) => (
                    <div key={r.label} className="flex justify-between gap-4 py-2.5 first:pt-0">
                      <dt className="text-gray-500 dark:text-gray-400">{r.label}</dt>
                      <dd className="font-medium text-gray-900 dark:text-gray-100 text-right">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <PRCard />
            </Reveal>
          </div>
        </section>

        {/* Sports */}
        <section className="mt-14" data-testid="section-current">
          <Reveal>
            <SectionTitle>Sports</SectionTitle>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5">
            {SPORTS.map((s, i) => (
              <Reveal key={s.name} delay={(i % 2) * 0.08}>
                {/* CHANGED (30 Dec 2026): no highlight edge on Table Tennis, so all four cards match */}
                <div className={CARD}>
                  <div className="flex items-center gap-3 mb-4">
                    <IconBadge Icon={s.Icon} />
                    <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-gray-100">{s.name}</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <li className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#003366]/70 dark:text-sky-300/70" />{s.when}</li>
                    <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#003366]/70 dark:text-sky-300/70" />{s.where}</li>
                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-[#003366]/70 dark:text-sky-300/70" />{s.level}</li>
                  </ul>
                  <p className="text-[0.95rem] leading-7 text-gray-700 dark:text-gray-300 mb-4">{s.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
