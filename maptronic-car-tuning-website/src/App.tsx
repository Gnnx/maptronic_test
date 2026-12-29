import { useState } from "react";
import { BRAND_LIST, CAR_BRANDS, CAR_YEARS } from "./data/cars";
import { getEngines } from "./data/engines";
import logoUrl from "./assets/logo.png";

const HERO = "https://images.pexels.com/photos/4157182/pexels-photo-4157182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800";

const services = [
  { icon: "⚡", title: "Riprogramimi i ECU-së", text: "Kalibrim softuerik i personalizuar që çliron fuqi dhe çift rrotullues të fshehur, duke e mbajtur motorrin të sigurt dhe të besueshëm." },
  { icon: "🔧", title: "Softueri i TCU-së / Transmisionit", text: "Ndryshime më të shpejta të marsheve, limite më të larta të çiftit rrotullues dhe reagim më të mprehtë për DSG, ZF dhe transmisionë të tjera moderne." },
  { icon: "⛽", title: "Tuning Ekonomik", text: "Furnizim më i butë me fuqi dhe ekonomi më e mirë për përdorim të përditshëm dhe për flotat." },
  { icon: "🛠️", title: "Pops, Bangs dhe Ekstra", text: "Kontrolli i nisjes, hartat burble, heqja e kufizuesit të shpejtësisë dhe veçori të tjera softuerike." },
  { icon: "💻", title: "Rregullime dhe Opsione Softuerike", text: "Zgjidhje softuerike për DPF/EGR, çaktivizimi i start-stop dhe rregullime të tjera të veçorive." },
  { icon: "📈", title: "Raporte Performancesh", text: "Shifrat e fuqisë para dhe pas, që të shihni se çfarë ofron tuning-u." },
];

type Stage = { name: string; tag: string; gain: string; sub: string; features: string[]; hot?: boolean };

const stages: Record<"engine" | "gearbox", Stage[]> = {
  engine: [
    { name: "Stage 1", tag: "Makina origjinale", gain: "+25–35%", sub: "Deri në +60 HP", features: ["Kalibrim i personalizuar i ECU-së", "Reagim më i mprehtë ndaj gazit", "Për makina plotësisht origjinale"] },
    { name: "Stage 2", tag: "Më e popullarizuara", gain: "+40–55%", sub: "Deri në +110 HP", features: ["Kalibruar për makina me modifikime (bolt-on) tashmë të instaluara", "Harta të rishikuara të presionit turbo, karburantit dhe ndezjes", "Lista e modifikimeve kontrollohet para se të fillojmë"], hot: true },
    { name: "Stage 3", tag: "Makina të modifikuara", gain: "+70%", sub: "Deri në +200 HP", features: ["Hartë plotësisht e personalizuar për makina shumë të modifikuara", "Strategji e veçantë për karburantin, presionin turbo dhe kohën e ndezjes", "Rishikime derisa të jeni të kënaqur"] },
  ],
  gearbox: [
    { name: "Stage 1", tag: "Makina origjinale", gain: "Faster shifts", sub: "Deri në 30% më të shpejta", features: ["Ndryshime marsheesh më të shpejta dhe më të buta", "Pika të optimizuara të ndërrimit të marsheve", "Për makina plotësisht origjinale"] },
    { name: "Stage 2", tag: "Më e popullarizuara", gain: "+Torque limit", sub: "I rritur për t'u përshtatur me tuning-un e motorrit tuaj", features: ["Limite më të larta të çiftit rrotullues për motorra të tunuar", "Harta më të forta të presionit të friksionit", "Përshtatur me hartën e motorrit tuaj në Stage 1 ose 2"], hot: true },
    { name: "Stage 3", tag: "Makina të modifikuara", gain: "Maximum performance", sub: "Për ndërtime me fuqi të lartë", features: ["Strategji agresive e personalizuar e ndërrimit të marsheve", "Kontrolli i nisjes dhe përgatitja për nisje të shpejtë", "Ndërtuar rreth nivelit tuaj të fuqisë"] },
  ],
};

const steps = [
  ["01", "Rezervimi", "Na tregoni makinën dhe synimet tuaja."],
  ["02", "Leximi", "Lexojmë softuerin tuaj origjinal dhe kontrollojmë makinën."],
  ["03", "Tuning-u", "Harta juaj e personalizuar shkruhet dhe testohet."],
  ["04", "Ngasja", "Softueri i ri ngarkohet dhe ju largoheni duke ngasur."],
];

const selectClass =
  "w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-red-500 disabled:cursor-not-allowed disabled:opacity-50";

export default function App() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [open, setOpen] = useState(false);

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [customCar, setCustomCar] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");
  const [stageOption, setStageOption] = useState("Motorri – Stage 1");

  const isCustomBrand = brand === "Tjetër (Markë jashtë listës)";
  const isCustomModel = model === "Model tjetër / jashtë listës";
  const modelsForBrand = brand && !isCustomBrand ? CAR_BRANDS[brand] ?? [] : [];

  const engineReady = !!brand && (isCustomBrand || !!model);
  const engineOptions = engineReady ? getEngines(brand, isCustomModel || isCustomBrand ? "" : model, year) : [];

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    setModel("");
    setEngine("");
  };

  const handleModelChange = (nextModel: string) => {
    setModel(nextModel);
    setEngine("");
  };

  const handleYearChange = (nextYear: string) => {
    setYear(nextYear);
    // Engines depend on the year too: if the engine already picked did not
    // exist in the newly selected year, clear it so the user re-picks.
    if (engine && engineReady && !getEngines(brand, isCustomModel || isCustomBrand ? "" : model, nextYear).includes(engine)) {
      setEngine("");
    }
  };

  const handleSelectStageCard = (type: "engine" | "gearbox", stageName: string) => {
    const prefix = type === "engine" ? "Motorri" : "Transmisioni";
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
          <a href="#top" className="flex items-center" aria-label="Maptronic Performance - faqja kryesore">
            <img src={logoUrl} alt="Maptronic Performance" className="h-10 w-auto sm:h-11" />
          </a>
          <nav className="hidden gap-8 text-sm font-medium uppercase tracking-wider md:flex">
            {([["Shërbimet", "services"], ["Stages", "stages"], ["Procesi", "process"], ["Kontakti", "contact"]] as const).map(([l, id]) => (
              <a key={id} href={`#${id}`} className="transition hover:text-red-500">{l}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded bg-red-600 px-5 py-2 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-500 md:block">
            Rezervoni tuning-un
          </a>
          <button onClick={() => setOpen(!open)} className="text-2xl md:hidden" aria-label="Menu">☰</button>
        </div>
        {open && (
          <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 md:hidden">
            {([["Shërbimet", "services"], ["Stages", "stages"], ["Procesi", "process"], ["Kontakti", "contact"]] as const).map(([l, id]) => (
              <a key={id} onClick={() => setOpen(false)} href={`#${id}`} className="uppercase tracking-wider">{l}</a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-center">
        <img src={HERO} alt="Makina performante" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/30" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-40 pb-12">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red-500">Specialistë të Tuning-ut të Performancës</p>
          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[1.08] text-white sm:text-7xl">
            Çlironi fuqinë <span className="text-red-500">për të cilën u ndërtua makina juaj.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">
            Maptronic ofron tuning softuerik preciz të ECU-së dhe TCU-së. Ju merrni më shumë fuqi, një drejtim më të mprehtë dhe të njëjtën besueshmëri, pa asnjë pjesë të ndryshuar.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="rounded bg-red-600 px-8 py-4 font-bold uppercase tracking-wider text-white transition hover:bg-red-500">Merrni një ofertë</a>
            <a href="#services" className="rounded border border-white/30 px-8 py-4 font-bold uppercase tracking-wider text-white transition hover:border-red-500 hover:text-red-500">Çfarë bëjmë</a>
          </div>
          <div className="mt-16 grid max-w-md grid-cols-2 gap-6 border-t border-white/15 pt-8">
            {[["350+", "Makina të punuara"], ["+35%", "Rritje mesatare e fuqisë"]].map(([n, l]) => (
              <div key={l}>
                <div className="text-3xl font-black text-white">{n}</div>
                <div className="text-xs uppercase tracking-wider text-neutral-400">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Çfarë <span className="text-red-500">bëjmë</span></h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-lg border border-white/10 bg-neutral-900 p-7 transition hover:-translate-y-1 hover:border-red-500/60">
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
          <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Llojet e <span className="text-red-500">stage</span></h2>
          <p className="mt-3 text-neutral-400">Tuning vetëm softuerik. Stage 2 dhe 3 janë për makina që tashmë kanë modifikimet mbështetëse të instaluara. Ne ndryshojmë vetëm softuerin. Shifrat e sakta varen nga makina juaj.</p>
          {(["engine", "gearbox"] as const).map((type) => (
            <div key={type} className={type === "engine" ? "mt-10" : "mt-16"}>
              <h3 className="text-xl font-black uppercase tracking-wider text-white">
                {type === "engine" ? <>Softueri i motorrit <span className="text-red-500">(ECU)</span></> : <>Softueri i transmisionit <span className="text-red-500">(TCU)</span></>}
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {stages[type].map((s, stageIndex) => (
                  <div key={s.name} className={`relative flex flex-col rounded-lg p-8 ${s.hot ? "border-2 border-red-500 bg-neutral-950" : "border border-white/10 bg-neutral-950"}`}>
                    {s.hot && <span className="absolute -top-3 left-8 rounded bg-red-600 px-3 py-1 text-xs font-bold uppercase text-white">Më e popullarizuara</span>}
                    <div className="text-sm uppercase tracking-widest text-neutral-500">{s.tag}</div>
                    <h3 className="mt-1 text-3xl font-black uppercase text-white">{s.name}</h3>
                    <div className="mt-6 text-3xl font-black text-red-500 sm:text-4xl">{s.gain}</div>
                    <div className="mt-1 text-neutral-400">{s.sub}</div>
                    <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                      {s.features.map((f) => (
                        <li key={f} className="flex gap-3"><span className="text-red-500">✓</span>{f}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handleSelectStageCard(type, `Stage ${stageIndex + 1}`)}
                      className={`mt-8 w-full rounded py-3 text-xs font-bold uppercase tracking-wider transition ${
                        s.hot
                          ? "bg-red-600 text-white hover:bg-red-500"
                          : "border border-white/15 text-white hover:border-red-500 hover:text-red-500"
                      }`}
                    >
                      Zgjidh {type === "engine" ? "Motorrin" : "Transmisionin"} – {s.name}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Si <span className="text-red-500">funksionon</span></h2>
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
            <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Rezervoni <span className="text-red-500">tuning-un</span></h2>
            <p className="mt-4 max-w-md text-neutral-400">Zgjidhni markën, modelin dhe stage e tuning-ut, dhe ne do t'ju përgjigjemi me një ofertë brenda 24 orëve.</p>
            <div className="mt-8 space-y-3 text-neutral-300">
              <p>📍 Istog, Kosovë</p>
              <p>📞 +383 45-945-146</p>
              <p>📞 +383 45-930-171</p>
              <p>✉️ info@maptronic.com</p>
              <p>🕒 E hënë–e premte 09:00–16:00</p>
              <p className="text-sm text-neutral-400">Punojmë edhe jashtë orarit normal të punës.</p>
            </div>
          </div>
          {sent ? (
            <div className="flex items-center justify-center rounded-lg border border-red-500 bg-neutral-950 p-10 text-center">
              <div>
                <div className="text-5xl">🏁</div>
                <h3 className="mt-4 text-2xl font-black uppercase text-white">Mesazhi u pranua</h3>
                {carSummary && (
                  <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-red-500">
                    {carSummary} · {stageOption}
                  </p>
                )}
                <p className="mt-2 text-neutral-400">Do t'ju kontaktojmë së shpejti me ofertën për softuerin tuaj.</p>
                <button
                  type="button"
                  onClick={() => {
                    setBrand("");
                    setModel("");
                    setCustomCar("");
                    setYear("");
                    setEngine("");
                    setStageOption("Motorri – Stage 1");
                    setSendError(false);
                    setSent(false);
                  }}
                  className="mt-6 rounded border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-red-500 hover:text-red-500"
                >
                  Kërkoni ofertë për një makinë tjetër
                </button>
              </div>
            </div>
          ) : (
            <form
              action="https://sendm8.com/f/genci123.lo@gmail.com"
              method="POST"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = Object.fromEntries(new FormData(form).entries());
                // Replying to the notification email should answer the visitor.
                if (data.Email) data._replyto = data.Email;
                setSending(true);
                setSendError(false);
                // Cap the wait so the button never hangs forever.
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), 10000);
                try {
                  const res = await fetch(
                    "https://sendm8.com/f/genci123.lo@gmail.com",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                      },
                      body: JSON.stringify(data),
                      signal: controller.signal,
                    }
                  );
                  const json = await res.json().catch(() => null);
                  // sendm8 answers { ok: true } on success (including the
                  // first submission, which is stored until the owner
                  // confirms the form once by email) and
                  // { ok: false, error: {...} } otherwise.
                  if (!res.ok || !json || json.ok !== true) {
                    throw new Error("Dërgimi dështoi");
                  }
                  setSent(true);
                } catch (err) {
                  console.error("Form submission failed:", err);
                  setSendError(true);
                } finally {
                  clearTimeout(timer);
                  setSending(false);
                }
              }}
              className="space-y-4 rounded-lg border border-white/10 bg-neutral-950 p-8"
            >
              <input type="hidden" name="_subject" value="Kërkesë e re për ofertë — Maptronic" />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  name="Emri"
                  placeholder="Emri"
                  className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-red-500"
                />
                <input
                  required
                  type="email"
                  name="Email"
                  placeholder="Email"
                  className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-red-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  required
                  name="Marka"
                  aria-label="Marka e makinës"
                  value={brand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>Zgjidhni markën e makinës</option>
                  {BRAND_LIST.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>

                <select
                  required={!isCustomBrand}
                  name="Modeli"
                  aria-label="Modeli i makinës"
                  value={model}
                  disabled={!brand || isCustomBrand}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>
                    {!brand ? "Zgjidhni fillimisht markën" : isCustomBrand ? "Shkruani makinën më poshtë" : "Zgjidhni modelin"}
                  </option>
                  {modelsForBrand.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                  {brand && !isCustomBrand && (
                    <option value="Model tjetër / jashtë listës">Model tjetër / jashtë listës</option>
                  )}
                </select>
              </div>

              {(isCustomBrand || isCustomModel) && (
                <input
                  required
                  type="text"
                  name="Makina tjetër"
                  value={customCar}
                  onChange={(e) => setCustomCar(e.target.value)}
                  placeholder={isCustomBrand ? "Shkruani markën dhe modelin e makinës" : `Shkruani modelin e ${brand}`}
                  className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-red-500"
                />
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  required
                  name="Viti"
                  aria-label="Viti i makinës"
                  value={year}
                  onChange={(e) => handleYearChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>Zgjidhni vitin</option>
                  {CAR_YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>

                <select
                  required
                  name="Motori"
                  aria-label="Motori"
                  value={engine}
                  disabled={!engineReady}
                  onChange={(e) => setEngine(e.target.value)}
                  className={selectClass}
                >
                  <option value="" disabled>{engineReady ? "Zgjidhni motorrin (p.sh. 2.0L / 3.0L)" : "Zgjidhni fillimisht modelin"}</option>
                  {engineOptions.map((en) => (
                    <option key={en} value={en}>{en}</option>
                  ))}
                </select>
              </div>

              <select
                name="Stage"
                aria-label="Tuning stage"
                value={stageOption}
                onChange={(e) => setStageOption(e.target.value)}
                className={selectClass}
              >
                <optgroup label="Motorri (ECU) Software">
                  <option value="Motorri – Stage 1">Motorri – Stage 1</option>
                  <option value="Motorri – Stage 2">Motorri – Stage 2</option>
                  <option value="Motorri – Stage 3">Motorri – Stage 3</option>
                </optgroup>
                <optgroup label="Transmisioni (TCU) Software">
                  <option value="Transmisioni – Stage 1">Transmisioni – Stage 1</option>
                  <option value="Transmisioni – Stage 2">Transmisioni – Stage 2</option>
                  <option value="Transmisioni – Stage 3">Transmisioni – Stage 3</option>
                </optgroup>
                <optgroup label="Combined ECU + TCU">
                  <option value="Motorri + Transmisioni – Stage 1">Motorri + Transmisioni – Stage 1</option>
                  <option value="Motorri + Transmisioni – Stage 2">Motorri + Transmisioni – Stage 2</option>
                  <option value="Motorri + Transmisioni – Stage 3">Motorri + Transmisioni – Stage 3</option>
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
                name="Mesazhi"
                placeholder="Madhësia e motorrit / HP, modifikimet ekzistuese (për Stage 2/3), ose synimet tuaja"
                className="w-full rounded border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-red-500"
              />
              <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
              {sendError && (
                <p className="rounded border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  Dërgimi nuk u krye. Ju lutem provoni përsëri, ose na shkruani direkt në{" "}
                  <a href="mailto:genci123.lo@gmail.com" className="font-bold underline">genci123.lo@gmail.com</a>.
                </p>
              )}
              <button disabled={sending} className="w-full rounded bg-red-600 py-4 font-bold uppercase tracking-wider text-white transition hover:bg-red-500 disabled:opacity-60">
                {sending ? "Dërgimi..." : "Kërkoni ofertë"}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-neutral-500">
        <img src={logoUrl} alt="Maptronic Performance" className="mx-auto mb-5 h-12 w-auto" />
        <p>© {new Date().getFullYear()} Maptronic. Të gjitha të drejtat e rezervuara.</p>
      </footer>
    </div>
  );
}
