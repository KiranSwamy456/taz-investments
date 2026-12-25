import { CriteriaFunnel } from "@/components/sections/home-1/CriteriaFunnel";

const STATS = [
  { value: "14", label: "Portfolio companies" },
  { value: "10+", label: "Sectors backed" },
  { value: "20+", label: "Countries in portfolio network" },
] as const;

export function HomePhilosophy() {
  return (
    <>
      <section data-scroll-tone className="border-t border-border px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl">
          <blockquote className="relative border-l-2 border-accent py-1 pl-6 italic text-accent before:absolute before:-left-[7px] before:top-0 before:h-full before:w-0.5 before:bg-accent md:pl-8 md:text-xl">
            We don&apos;t chase what&apos;s trending. We identify what needs to exist — and back the founders
            building it.
          </blockquote>

          <h2 className="mt-12 font-display text-3xl font-medium leading-tight text-white md:mt-16 md:text-4xl lg:text-5xl">
            Innovative. Scalable. Built for the region.
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
            We invest early in founders building category-defining companies across Saudi Arabia and the broader
            MENA region. Our conviction is simple: the most important companies of the next decade will be built
            here — and they deserve partners who understand the market from the ground up, not ones experimenting
            with it for the first time.
          </p>
        </div>
      </section>

      <CriteriaFunnel />

      <section data-scroll-tone className="border-t border-border bg-card px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <ul className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
            {STATS.map((stat) => (
              <li key={stat.label} className="border-t border-accent/50 pt-6 sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0 first:sm:border-l-0 first:sm:pl-0">
                <p className="font-display text-4xl font-medium tracking-tight text-accent md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground md:text-xs">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
