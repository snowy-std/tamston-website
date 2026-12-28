import Image from "next/image";
import { TEAM } from "@/content/site";

/** The team: four equal portraits, name and role underneath. Initials stand in until a photo is added. */
export function Team() {
  return (
    <section className="wide pt-20 sm:pt-28" aria-labelledby="team-title">
      <h2 id="team-title" className="title">Meet the four.</h2>
      <ul className="mt-10 grid grid-cols-2 gap-x-2 gap-y-10 sm:mt-14 sm:gap-x-3 lg:grid-cols-4">
        {TEAM.map((p) => (
          <li key={p.name} className="group reveal">
            <div className="relative aspect-[4/5] overflow-clip rounded-lg bg-raised">
              {p.photo
                ? <Image src={p.photo} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                : <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-[clamp(3.5rem,7vw,8rem)] leading-none font-bold tracking-[-0.07em] text-ink/15">{p.name.split(" ").map((w) => w[0]).join("")}</span>}
            </div>
            <h3 className="mt-4 text-xl leading-tight font-bold tracking-[-0.04em] sm:text-3xl">{p.name}</h3>
            {p.role && <p className="mt-1 text-base font-medium tracking-[-0.02em] text-dim sm:text-lg">{p.role}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
