import { motion } from "motion/react";
import { CalendarDays } from "lucide-react";
import { RevealGroup, fadeUp } from "./motion-primitives";

const comingSoonEvents = [
  { title: "RTI", tag: "Road to Ignite" },
  { title: "Professional Development Workshop", tag: "Workshop" },
  { title: "UpSkill", tag: "Skill Acceleration" },
];

export function ComingSoonEvents() {
  return (
    <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {comingSoonEvents.map((event) => (
        <motion.div
          key={event.title}
          variants={fadeUp}
          className="card-surface flex min-h-56 flex-col justify-between p-7"
        >
          <span className="text-xs font-bold tracking-[0.18em] text-orange uppercase">
            {event.tag}
          </span>
          <div>
            <h3 className="text-2xl leading-tight font-bold text-heading">{event.title}</h3>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ieee-tint px-3 py-1 text-xs font-semibold text-ieee">
              <CalendarDays className="size-3.5" />
              Stay Tuned... 2027
            </p>
          </div>
        </motion.div>
      ))}
    </RevealGroup>
  );
}
