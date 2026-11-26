import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero-foothills.jpg";
import trail from "@/assets/trail-desert.jpg";
import ridge from "@/assets/ridge-vista.jpg";
import aspen from "@/assets/aspen-pine.jpg";
import portrait from "@/assets/jack-guide-portrait-v2.webp";
import { buildOutline, PACES, STYLES, type OutingStyle, type Pace } from "@/lib/planner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jack the Guide | Salida Hiking" },
      { name: "description", content: "Small private guided hikes around Salida, Colorado with local Jack Leddington. Concept preview." },
      { property: "og:title", content: "Jack the Guide | Salida Hiking" },
      { property: "og:description", content: "See Salida on foot — private hikes with a Salida local." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HIKES: { key: OutingStyle; img: string; alt: string; blurb: string }[] = [
  { key: "easy", img: trail, alt: "Illustrative high-desert trail winding through sage and juniper", blurb: "An unhurried walk with wide valley views. Good for first-timers, families and anyone who wants the scenery without the climb." },
  { key: "foothill", img: aspen, alt: "Illustrative foothill trail through aspen and pine", blurb: "Rolling piñon-juniper and pine country with some honest uphill — a classic half-day way to get to know the hills around town." },
  { key: "ridge", img: ridge, alt: "Illustrative ridgeline view over layered mountain ridges", blurb: "A longer day climbing to open ridgelines, where the valley and the high peaks spread out below." },
];

const NAV = [["#hikes", "The hikes"], ["#jack", "Meet Jack"], ["#plan", "Plan a hike"]] as const;

function Index() {
  const [open, setOpen] = useState(false);
  const [style, setStyle] = useState<OutingStyle>("foothill");
  const [pace, setPace] = useState<Pace>("steady");
  const [date, setDate] = useState("");
  const [outline, setOutline] = useState("");
  const [copied, setCopied] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-accent text-accent-foreground text-center text-xs sm:text-sm px-4 py-2">
        Concept preview — proposed outings only. Not yet taking bookings; registrations and land permissions are not claimed.
      </div>

      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
            Jack the Guide
          </a>
          <button className="sm:hidden text-sm font-medium border border-border rounded px-3 py-1.5" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <ul className="hidden sm:flex gap-8 text-sm font-medium">
            {NAV.map(([h, l]) => <li key={h}><a href={h} className="hover:text-accent transition-colors">{l}</a></li>)}
          </ul>
        </nav>
        {open && (
          <ul className="sm:hidden border-t border-border px-5 pb-4">
            {NAV.map(([h, l]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 font-medium">{l}</a></li>)}
          </ul>
        )}
      </header>

      <section id="top" className="relative h-[82vh] min-h-[520px] overflow-hidden">
        <img src={hero} alt="Illustrative Salida-area scene: foothill trail above a river valley with snow-dusted peaks" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 hero-scrim" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5">
          <h1 className="max-w-xl text-5xl sm:text-7xl leading-[1.05] text-primary-foreground">See Salida on foot.</h1>
          <p className="mt-6 max-w-md text-lg text-primary-foreground/90">Private hikes with Jack Leddington, a Salida local who knows these hills.</p>
          <a href="#plan" className="mt-8 w-fit rounded bg-accent px-6 py-3 font-medium text-accent-foreground hover:opacity-90">Plan a hike</a>
        </div>
        <p className="absolute bottom-3 right-4 text-xs text-primary-foreground/70">Illustrative Salida-area scene, not a specific route</p>
      </section>

      <section id="hikes" className="mx-auto max-w-6xl px-5 py-24 scroll-mt-20">
        <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium">The hikes</p>
        <h2 className="mt-3 text-4xl sm:text-5xl max-w-2xl">Three example styles of outing</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">These are examples, not scheduled or priced trips. Jack will select actual routes once he confirms access and conditions.</p>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {HIKES.map((h) => (
            <article key={h.key}>
              <figure>
                <img src={h.img} alt={h.alt} loading="lazy" className="aspect-[4/3] w-full rounded object-cover" />
                <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative Salida-area scene</figcaption>
              </figure>
              <h3 className="mt-4 text-2xl">{STYLES[h.key].name}</h3>
              <p className="mt-1 text-sm text-accent font-medium">Typically {STYLES[h.key].hours}</p>
              <p className="mt-3 text-muted-foreground leading-relaxed">{h.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="jack" className="bg-primary text-primary-foreground scroll-mt-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-start md:gap-16 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <figure className="max-w-sm md:max-w-none">
            <img
              src={portrait}
              alt="Jack Leddington seated on a boulder beside a rocky river, wearing a wide-brimmed hat and an olive-green shirt, smiling toward the camera"
              width={1122}
              height={1402}
              loading="lazy"
              className="w-full rounded border border-primary-foreground/15 object-cover shadow-2xl"
            />
            <figcaption className="mt-3 text-xs leading-relaxed text-primary-foreground/70">
              AI-created portrait based on a photograph of Jack
            </figcaption>
          </figure>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium">Meet Jack</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">A local who keeps coming back to these hills</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-primary-foreground/85">
              <p>Jack Leddington grew up in Salida. He went off to earn a philosophy degree, and then he came home.</p>
              <p>He works seasonally in skydiving, and spends the rest of his time close to the ground he calls home — exploring the hills and trails around town.</p>
              <p>He likes sharing the places he knows, and making room for good conversation outdoors.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="plan" className="mx-auto max-w-6xl px-5 py-24 scroll-mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium">Plan a hike</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Sketch your outing</h2>
          <p className="mt-5 text-muted-foreground">Pick a style and pace to generate a simple outline right here in your browser. Nothing is sent or saved, and this isn't a booking.</p>
          <form className="mt-8 space-y-6" onSubmit={(e) => { e.preventDefault(); setOutline(buildOutline(style, pace, date || undefined)); setCopied(false); }}>
            <fieldset>
              <legend className="font-medium mb-2">Outing style</legend>
              <div className="grid gap-2">
                {(Object.keys(STYLES) as OutingStyle[]).map((k) => (
                  <label key={k} className={`flex cursor-pointer items-center gap-3 rounded border px-4 py-3 ${style === k ? "border-accent bg-secondary" : "border-border"}`}>
                    <input type="radio" name="style" value={k} checked={style === k} onChange={() => setStyle(k)} className="accent-[var(--accent)]" />
                    {STYLES[k].name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="font-medium">Preferred pace</span>
              <select value={pace} onChange={(e) => setPace(e.target.value as Pace)} className="mt-2 w-full rounded border border-input bg-card px-3 py-3">
                {(Object.keys(PACES) as Pace[]).map((p) => <option key={p} value={p}>{PACES[p]}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="font-medium">Preferred date <span className="text-muted-foreground font-normal">(optional)</span></span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 w-full rounded border border-input bg-card px-3 py-3" />
            </label>
            <button type="submit" className="w-full rounded bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90">Generate outline</button>
          </form>
        </div>
        <div className="rounded border border-border bg-card p-6 self-start md:mt-24">
          {outline ? (
            <>
              <pre aria-label="Hike outline" className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{outline}</pre>
              <button onClick={() => { void navigator.clipboard?.writeText(outline); setCopied(true); }} className="mt-5 rounded border border-border px-4 py-2 text-sm font-medium hover:bg-secondary">
                {copied ? "Copied" : "Copy outline"}
              </button>
            </>
          ) : (
            <p className="text-muted-foreground">Your outline will appear here.</p>
          )}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-muted-foreground space-y-2">
          <p className="font-display text-base text-foreground">Jack the Guide · Salida, Colorado</p>
          <p>Concept preview. Outings shown are proposed examples; no bookings, payments, availability, registrations or permissions are claimed. Photos are illustrative Salida-area scenes, not specific routes.</p>
        </div>
      </footer>
    </div>
  );
}
