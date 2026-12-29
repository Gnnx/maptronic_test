import { useState } from "react";
import { BRAND_LIST, CAR_BRANDS, CAR_YEARS } from "./data/cars";
import { getEngines } from "./data/engines";

const HERO = "https://images.pexels.com/photos/4157182/pexels-photo-4157182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800";

const services = [
  { icon: "⚡", title: "ECU Remapping", text: "Custom software calibration that unlocks hidden power and torque while keeping the engine safe and reliable." },
  { icon: "🔧", title: "TCU / Gearbox Software", text: "Faster shifts, higher torque limits and sharper response for DSG, ZF and other modern gearboxes." },
  { icon: "⛽", title: "Eco Tuning", text: "Smoother power delivery and better economy for daily drivers and fleets." },
  { icon: "🛠️", title: "Pops, Bangs & Extras", text: "Launch control, burble maps, speed limiter removal and other software features." },
  { icon: "💻", title: "Software Fixes & Options", text: "DPF/EGR software solutions, start-stop disable and other feature adjustments." },
  { icon: "📈", title: "Performance Reports", text: "Before and after power figures, so you can see what the tune delivers." },
];

type Stage = { name: string; tag: string; gain: string; sub: string; features: string[]; hot?: boolean };

const stages: Record<"engine" | "gearbox", Stage[]> = {
  engine: [
    { name: "Stage 1", tag: "Stock cars", gain: "+25–35%", sub: "Up to +60 HP", features: ["Custom ECU calibration", "Sharper throttle response", "For completely stock cars"] },
    { name: "Stage 2", tag: "Most popular", gain: "+40–55%", sub: "Up to +110 HP", features: ["Calibrated for cars with bolt-on mods already fitted", "Revised boost, fuel and ignition maps", "Mod list reviewed before we start"], hot: true },
    { name: "Stage 3", tag: "Modified cars", gain: "+70%+", sub: "Up to +200 HP", features: ["Fully custom map for heavily modified cars", "Bespoke fuel, boost and timing strategy", "Revisions until you're happy"] },
  ],
  gearbox: [
    { name: "Stage 1", tag: "Stock cars", gain: "Faster shifts", sub: "Up to 30% quicker", features: ["Quicker, smoother gear changes", "Optimised shift points", "For completely stock cars"] },
    { name: "Stage 2", tag: "Most popular", gain: "+Torque limit", sub: "Raised to match your engine tune", features: ["Higher torque limits for tuned engines", "Firmer clutch pressure maps", "Matched to your Stage 1 or 2 engine map"], hot: true },
    { name: "Stage 3", tag: "Modified cars", gain: "Max attack", sub: "For high-power builds", features: ["Aggressive custom shift strategy", "Launch control & fast-launch setup", "Built around your power level"] },
  ],
};

const steps = [
  ["01", "Book in", "Tell us your car and your goals."],
  ["02", "Read", "We read your original software and check the car."],
  ["03", "Tune", "Your custom map is written and tested."],
  ["04", "Drive", "The new software is loaded and you drive away."],
];

const selectClass =
  "w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-orange-500 disabled:cursor-not-allowed disabled:opacity-50";

export default function App() {
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"engine" | "gearbox">("engine");

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [customCar, setCustomCar] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");
  const [stageOption, setStageOption] = useState("Engine – Stage 1");

  const isCustomBrand = brand === "Other (Unlisted Brand)";
  const isCustomModel = model === "Other / Unlisted Model";
  const modelsForBrand = brand && !isCustomBrand ? CAR_BRANDS[brand] ?? [] : [];

  const engineReady = !!brand && (isCustomBrand || !!model);
  const engineOptions = engineReady ? getEngines(brand, isCustomModel || isCustomBrand ? "" : model) : [];

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    setModel("");
    setEngine("");
  };

  const handleModelChange = (nextModel: string) => {
    setModel(nextModel);
    setEngine("");
  };

  const handleSelectStageCard = (type: "engine" | "gearbox", stageName: string) => {
    const prefix = type === "engine" ? "Engine" : "Gearbox";
    setStageOption(`${prefix} – ${stageName}`);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const carSummary = [
    year,
    isCustomBrand ? customCar : brand,
    !isCustomBrand && (isCustomModel ? customCar : model),
    engine,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div style={{ colorScheme: "dark" }} className="min-h-screen bg-neutral-950 text-neutral-200 antialiased">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="text-xl font-black uppercase tracking-widest text-white">
            Map<span className="text-orange-500">tronic</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium uppercase tracking-wider md:flex">
            {["Services", "Stages", "Process", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="transition hover:text-orange-500">{l}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded bg-orange-500 px-5 py-2 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-orange-400 md:block">
            Book a Tune
          </a>
          <button onClick={() => setOpen(!open)} className="text-2xl md:hidden" aria-label="Menu">☰</button>
        </div>
        {open && (
          <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 md:hidden">
            {["Services", "Stages", "Process", "Contact"].map((l) => (
              <a key={l} onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="uppercase tracking-wider">{l}</a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-center">
        <img src={HERO} alt="Performance cars" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/30" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-12">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">Performance Tuning Specialists</p>
          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.95] text-white sm:text-7xl">
            Unlock the power <span className="text-orange-500">your car was built for.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">
            Maptronic delivers precision ECU and TCU software tuning. You get more power, a sharper drive and the same reliability, with no parts changed.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="rounded bg-orange-500 px-8 py-4 font-bold uppercase tracking-wider text-black transition hover:bg-orange-400">Get a Quote</a>
            <a href="#stages" className="rounded border border-white/30 px-8 py-4 font-bold uppercase tracking-wider text-white transition hover:border-orange-500 hover:text-orange-500">View Stages</a>
          </div>
          <div className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {[["5,000+", "Cars tuned"], ["+35%", "Avg. power gain"], ["0", "Parts changed"]].map(([n, l]) => (
              <div key={l}>
                <div className="text-3xl font-black text-white">{n}</div>
                <div className="text-xs uppercase tracking-wider text-neutral-400">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Car Selector Bar */}
      <section aria-label="Vehicle selector" className="relative z-10 mx-auto -mt-8 max-w-6xl px-5">
        <div className="rounded-lg border border-white/10 bg-neutral-900/95 p-6 shadow-2xl backdrop-blur">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">Select your vehicle</span>
            <span className="text-xs text-neutral-400">{BRAND_LIST.length - 1}+ car brands supported</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <select
              aria-label="Car brand"
              value={brand}
              onChange={(e) => handleBrandChange(e.target.value)}
              className={selectClass}
            >
              <option value="">Select Brand (A–Z)</option>
              {BRAND_LIST.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>

            <select
              aria-label="Car model"
              value={model}
              disabled={!brand || isCustomBrand}
              onChange={(e) => handleModelChange(e.target.value)}
              className={selectClass}
            >
              <option value="">{!brand ? "Select Brand First" : isCustomBrand ? "Custom Brand Selected" : "Select Model"}</option>
              {modelsForBrand.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
              {brand && !isCustomBrand && (
                <option value="Other / Unlisted Model">Other / Unlisted Model</option>
              )}
            </select>

            <select
              aria-label="Engine"
              value={engine}
              disabled={!engineReady}
              onChange={(e) => setEngine(e.target.value)}
              className={selectClass}
            >
              <option value="">{engineReady ? "Select Engine" : "Select Model First"}</option>
              {engineOptions.map((en) => (
                <option key={en} value={en}>{en}</option>
              ))}
            </select>

            <select
              aria-label="Car year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={selectClass}
            >
              <option value="">Select Year</option>
              {CAR_YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>

            <a
              href="#contact"
              className="flex items-center justify-center rounded bg-orange-500 px-6 py-3 text-center text-sm font-bold uppercase tracking-wider text-black transition hover:bg-orange-400"
            >
              Quote This Car →
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">What we <span className="text-orange-500">do</span></h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-lg border border-white/10 bg-neutral-900 p-7 transition hover:-translate-y-1 hover:border-orange-500/60">
              <div className="mb-4 text-3xl">{s.icon}</div>
              <h3 className="mb-2 text-xl font-bold uppercase tracking-wide text-white">{s.title}</h3>
              <p className="text-neutral-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stages */}
      <section id="stages" className="bg-neutral-900 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Tuning <span className="text-orange-500">stages</span></h2>
          <p className="mt-3 text-neutral-400">Software-only tuning. Stage 2 and 3 are for cars that already have the supporting modifications fitted. We only change the software. Exact figures depend on your car.</p>
          <div className="mt-8 inline-flex rounded border border-white/10 bg-neutral-950 p-1">
            {([["engine", "Engine (ECU)"], ["gearbox", "Gearbox (TCU)"]] as const).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`rounded px-6 py-3 text-sm font-bold uppercase tracking-wider transition ${tab === k ? "bg-orange-500 text-black" : "text-neutral-400 hover:text-white"}`}>{l}</button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {stages[tab].map((s) => (
              <div key={s.name} className={`relative flex flex-col rounded-lg p-8 ${s.hot ? "border-2 border-orange-500 bg-neutral-950" : "border border-white/10 bg-neutral-950"}`}>
                {s.hot && <span className="absolute -top-3 left-8 rounded bg-orange-500 px-3 py-1 text-xs font-bold uppercase text-black">Most popular</span>}
                <div className="text-sm uppercase tracking-widest text-neutral-500">{s.tag}</div>
                <h3 className="mt-1 text-3xl font-black uppercase text-white">{s.name}</h3>
                <div className="mt-6 text-4xl font-black text-orange-500 sm:text-5xl">{s.gain}</div>
                <div className="mt-1 text-neutral-400">{s.sub}</div>
                <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-3"><span className="text-orange-500">✓</span>{f}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => handleSelectStageCard(tab, s.name)}
                  className={`mt-8 w-full rounded py-3 text-xs font-bold uppercase tracking-wider transition ${
                    s.hot
                      ? "bg-orange-500 text-black hover:bg-orange-400"
                      : "border border-white/15 text-white hover:border-orange-500 hover:text-orange-500"
                  }`}
                >
                  Select {tab === "engine" ? "Engine" : "Gearbox"} {s.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">How it <span className="text-orange-500">works</span></h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([n, t, d]) => (
            <div key={n}>
              <div className="text-6xl font-black text-white/10">{n}</div>
              <h3 className="mt-2 text-xl font-bold uppercase text-white">{t}</h3>
              <p className="mt-2 text-neutral-400">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-neutral-900 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Book your <span className="text-orange-500">tune</span></h2>
            <p className="mt-4 max-w-md text-neutral-400">Choose your brand, model and tuning stage, and we'll reply with a quote within 24 hours.</p>
            <div className="mt-8 space-y-3 text-neutral-300">
              <p>📍 Unit 7, Performance Park, Your City</p>
              <p>📞 +00 000 000 0000</p>
              <p>✉️ info@maptronic.com</p>
              <p>🕒 Mon–Fri 8:30–18:00 · Sat 9:00–14:00</p>
            </div>
          </div>
          {sent ? (
            <div className="flex items-center justify-center rounded-lg border border-orange-500 bg-neutral-950 p-10 text-center">
              <div>
                <div className="text-5xl">🏁</div>
                <h3 className="mt-4 text-2xl font-black uppercase text-white">Message received</h3>
                {carSummary && (
                  <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-orange-500">
                    {carSummary} · {stageOption}
                  </p>
                )}
                <p className="mt-2 text-neutral-400">We'll be in touch shortly with your software quote.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-orange-500 hover:text-orange-500"
                >
                  Quote another car
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4 rounded-lg border border-white/10 bg-neutral-950 p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Name"
                  className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  required
                  aria-label="Car brand"
                  value={brand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>Select Car Brand</option>
                  {BRAND_LIST.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>

                <select
                  required={!isCustomBrand}
                  aria-label="Car model"
                  value={model}
                  disabled={!brand || isCustomBrand}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>
                    {!brand ? "Select Brand First" : isCustomBrand ? "Enter Car Below" : "Select Model"}
                  </option>
                  {modelsForBrand.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                  {brand && !isCustomBrand && (
                    <option value="Other / Unlisted Model">Other / Unlisted Model</option>
                  )}
                </select>
              </div>

              {(isCustomBrand || isCustomModel) && (
                <input
                  required
                  type="text"
                  value={customCar}
                  onChange={(e) => setCustomCar(e.target.value)}
                  placeholder={isCustomBrand ? "Enter your car brand and model" : `Enter your ${brand} model`}
                  className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500"
                />
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  required
                  aria-label="Car year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>Select Year</option>
                  {CAR_YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>

                <select
                  required
                  aria-label="Engine"
                  value={engine}
                  disabled={!engineReady}
                  onChange={(e) => setEngine(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>{engineReady ? "Select Engine (e.g. 2.0L / 3.0L)" : "Select Model First"}</option>
                  {engineOptions.map((en) => (
                    <option key={en} value={en}>{en}</option>
                  ))}
                </select>
              </div>

              <select
                aria-label="Tuning stage"
                value={stageOption}
                onChange={(e) => setStageOption(e.target.value)}
                className={selectClass}
              >
                <optgroup label="Engine (ECU) Software">
                  <option value="Engine – Stage 1">Engine – Stage 1</option>
                  <option value="Engine – Stage 2">Engine – Stage 2</option>
                  <option value="Engine – Stage 3">Engine – Stage 3</option>
                </optgroup>
                <optgroup label="Gearbox (TCU) Software">
                  <option value="Gearbox – Stage 1">Gearbox – Stage 1</option>
                  <option value="Gearbox – Stage 2">Gearbox – Stage 2</option>
                  <option value="Gearbox – Stage 3">Gearbox – Stage 3</option>
                </optgroup>
                <optgroup label="Combined ECU + TCU">
                  <option value="Engine + Gearbox – Stage 1">Engine + Gearbox – Stage 1</option>
                  <option value="Engine + Gearbox – Stage 2">Engine + Gearbox – Stage 2</option>
                  <option value="Engine + Gearbox – Stage 3">Engine + Gearbox – Stage 3</option>
                </optgroup>
                <optgroup label="Other Software">
                  <option value="Eco Tuning">Eco Tuning</option>
                  <option value="Pops, Bangs & Extras">Pops, Bangs & Extras</option>
                  <option value="Software Fixes & Options">Software Fixes & Options</option>
                  <option value="Not sure yet">Not sure yet</option>
                </optgroup>
              </select>

              <textarea
                rows={3}
                placeholder="Engine size / HP, existing mods (for Stage 2/3), or goals"
                className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500"
              />
              <button className="w-full rounded bg-orange-500 py-4 font-bold uppercase tracking-wider text-black transition hover:bg-orange-400">
                Request Quote
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Maptronic. All rights reserved.
      </footer>
    </div>
  );
}
