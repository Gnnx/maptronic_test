// Engine options per car.
// EVERY brand|model in cars.ts has its own entry below, so the engine
// dropdown changes with the exact car selected - e.g. a Volkswagen Golf
// only lists Golf-sized engines (1.0-2.0L TSI/TDI), never the 3.0L V6,
// 4.2L V8 or W12 engines that belong to a Touareg / Phaeton.
//
// Shared arrays (const VW_GOLF, BMW_3SERIES, ...) are reused only where
// models genuinely share the same engine range. Performance variants
// (GTI, RS, M, AMG, Cupra, vRS, ...) keep their own specific lists.
//
// BRAND_ENGINES / GENERIC are only fallbacks for when the user picks
// "Other / Unlisted Model" or "Other (Unlisted Brand)" and types the car
// themselves, because then the exact model is unknown.

export const OTHER_ENGINE = "Tjetër / Nuk është në listë";

const GENERIC: string[] = [
  "1.0L Benzinë", "1.0L Turbo Benzinë", "1.2L Benzinë", "1.2L Turbo Benzinë", "1.4L Benzinë", "1.4L Turbo Benzinë",
  "1.5L Benzinë", "1.5L Turbo Benzinë", "1.6L Benzinë", "1.6L Turbo Benzinë", "1.8L Benzinë", "1.8L Turbo Benzinë",
  "2.0L Benzinë", "2.0L Turbo Benzinë", "2.2L Benzinë", "2.4L Benzinë", "2.5L Benzinë", "2.5L Turbo Benzinë",
  "3.0L Benzinë", "3.0L Turbo Benzinë", "3.5L Benzinë", "3.5L Turbo Benzinë", "4.0L Benzinë", "4.0L Turbo Benzinë",
  "5.0L Benzinë", "5.0L me kompresor Benzinë", "6.0L+ Benzinë",
  "1.3L Dizel", "1.5L Dizel", "1.6L Dizel", "1.7L Dizel", "1.9L Dizel", "2.0L Dizel", "2.2L Dizel",
  "2.5L Dizel", "3.0L Dizel", "3.0L V6 Dizel", "4.0L+ V8 Dizel",
  "Hibrid / Plug-in Hibrid",
];

const BRAND_ENGINES: Record<string, string[]> = {
  Audi: [
    "1.0 TFSI (3-cilindrash turbo benzinë)", "1.4 TFSI (turbo benzinë)", "1.5 TFSI (turbo benzinë)", "1.8 TFSI (turbo benzinë)",
    "2.0 TFSI / TSI (turbo benzinë)", "2.5 TFSI (5-cilindrash turbo benzinë)", "2.9 TFSI V6 Bi-Turbo", "3.0 TFSI V6 (me kompresor / turbo benzinë)",
    "4.0 TFSI V8 Bi-Turbo", "4.2 FSI V8", "5.2 FSI V10", "1.6 TDI (dizel)", "2.0 TDI (dizel)", "3.0 TDI V6 (dizel)", "4.2 TDI V8 (dizel)",
  ],
  BMW: [
    "1.5 (B38 3-cilindrash turbo benzinë)", "1.6 (N13 turbo benzinë)", "2.0 (N20 / B48 turbo benzinë)", "3.0 (N54 turbo benzinë)", "3.0 (N55 turbo benzinë)",
    "3.0 (B58 turbo benzinë)", "3.0 (S55 M3 / M4 / M2 Comp)", "3.0 (S58 M3 / M4 / X3M)", "4.4 V8 (N63 / S63 turbo benzinë)", "4.4 V8 (S63 M5 / M8)",
    "4.0 V8 (S65 M3 E9x)", "5.0 V10 (S85 M5 / M6)", "1.5 (B37 dizel)", "2.0 (N47 / B47 dizel)", "3.0 (N57 / B57 dizel)", "3.0 (B57 quad-turbo dizel)",
  ],
  "Mercedes-Benz": [
    "1.3 (M282 turbo benzinë)", "1.6 (M270 turbo benzinë)", "2.0 (M260 / M274 turbo benzinë)", "2.0 AMG (M139 turbo benzinë)", "3.0 (M256 radhë-6 turbo)",
    "3.0 V6 Bi-Turbo (M276)", "4.0 V8 Bi-Turbo (M177 / M178)", "5.5 V8 Bi-Turbo (M157)", "6.0 V12 Bi-Turbo", "1.5 (OM608 dizel)", "1.6 (OM622 dizel)",
    "2.0 (OM654 dizel)", "2.1 (OM651 dizel)", "3.0 V6 (OM642 / OM656 dizel)",
  ],
  Volkswagen: [
    "1.0 TSI (3-cilindrash turbo benzinë)", "1.2 TSI", "1.4 TSI", "1.5 TSI (EVO)", "1.8 TSI", "2.0 TSI (GTI / R)", "3.6 V6 FSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)",
    "3.0 TDI V6 (dizel)", "4.2 TDI V8 (dizel)", "2.5 TDI (dizel)", "Hibrid / Plug-in Hibrid (GTE)",
  ],
  SEAT: ["1.0 TSI", "1.2 TSI", "1.4 TSI", "1.5 TSI", "1.8 TSI", "2.0 TSI (Cupra)", "1.6 TDI (dizel)", "2.0 TDI (dizel)", "Hibrid / Plug-in Hibrid"],
  Cupra: ["1.5 TSI", "2.0 TSI (Cupra)", "Hibrid / Plug-in Hibrid (e-Hibrid)", "2.0 TDI (dizel)"],
  "Škoda": ["1.0 TSI", "1.2 TSI", "1.4 TSI", "1.5 TSI", "1.8 TSI", "2.0 TSI (vRS)", "1.6 TDI (dizel)", "2.0 TDI (dizel)", "Hibrid / Plug-in Hibrid"],
  Ford: [
    "1.0 EcoBoost (3-cilindrash turbo benzinë)", "1.5 EcoBoost (turbo benzinë)", "1.6 EcoBoost (turbo benzinë)", "2.0 EcoBoost (turbo benzinë)", "2.3 EcoBoost (turbo benzinë)",
    "2.7 EcoBoost V6", "3.5 EcoBoost V6", "5.0 V8 (Coyote)", "5.2 V8 (Voodoo / Predator)", "1.5 TDCi (dizel)", "1.6 TDCi (dizel)", "2.0 TDCi / EcoBlue (dizel)",
    "2.0 Bi-Turbo EcoBlue (dizel)", "2.2 TDCi (dizel)", "3.2 TDCi 5-cilindrash (dizel)", "3.0 V6 Power Stroke (dizel)",
  ],
  Vauxhall: ["1.0 Turbo", "1.2 Turbo", "1.4 Turbo", "1.6 Turbo (VXR)", "2.0 Turbo", "2.0 Turbo (VXR)", "2.8 V6 Turbo (VXR)", "1.5 CDTi (dizel)", "1.6 CDTi (dizel)", "2.0 CDTi (dizel)"],
  Opel: ["1.0 Turbo", "1.2 Turbo", "1.4 Turbo", "1.6 Turbo (OPC)", "2.0 Turbo", "2.8 V6 Turbo (OPC)", "1.5 CDTi (dizel)", "1.6 CDTi (dizel)", "2.0 CDTi (dizel)"],
  Porsche: ["2.0 Turbo (flat-4)", "2.5 Turbo (flat-4)", "2.7 (flat-6 pa turbo)", "3.0 Turbo (flat-6)", "3.4 (flat-6 pa turbo)", "3.6 / 3.8 (flat-6 pa turbo)", "3.8 Twin-Turbo (GT2 / Turbo)", "4.0 (flat-6 pa turbo GT3 / GT4)", "2.9 V6 Bi-Turbo", "4.0 V8 Twin-Turbo", "3.0 V6 Turbo", "3.0 V6 Dizel"],
  Toyota: ["1.0 Benzinë", "1.2 Turbo", "1.5 Benzinë", "1.5 Hibrid", "1.6 Turbo (GR Yaris / GR Corolla)", "1.8 Hibrid", "2.0 Benzinë", "2.0 Hibrid", "2.4 Benzinë", "2.5 Hibrid", "2.5 Benzinë", "3.0 Turbo (GR Supra B58)", "3.5 V6", "5.7 V8", "1.4 D-4D (dizel)", "2.0 D-4D (dizel)", "2.4 D-4D (dizel)", "2.8 D-4D (dizel)"],
  Honda: ["1.0 VTEC Turbo", "1.5 VTEC Turbo", "1.6 i-DTEC (dizel)", "1.8 i-VTEC", "2.0 i-VTEC", "2.0 VTEC Turbo (Type R)", "2.2 i-DTEC (dizel)", "2.4 i-VTEC", "3.5 V6"],
  Nissan: ["1.2 DIG-T", "1.3 DIG-T", "1.6 DIG-T", "2.0 Benzinë", "3.0 V6 Twin-Turbo (400Z)", "3.5 V6", "3.7 V6", "3.8 V6 Twin-Turbo (GT-R)", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "2.0 dCi (dizel)", "2.3 dCi (dizel)", "3.0 dCi V6 (dizel)"],
  Hyundai: ["1.0 T-GDi", "1.4 T-GDi", "1.6 T-GDi", "2.0 T-GDi (N)", "2.0 MPi", "2.5 T-GDi", "1.6 CRDi (dizel)", "2.0 CRDi (dizel)", "2.2 CRDi (dizel)", "Hibrid / Plug-in Hibrid"],
  Kia: ["1.0 T-GDi", "1.4 T-GDi", "1.6 T-GDi (GT)", "2.0 T-GDi", "2.5 T-GDi", "3.3 T-GDi V6 (Stinger)", "1.6 CRDi (dizel)", "2.0 CRDi (dizel)", "2.2 CRDi (dizel)", "Hibrid / Plug-in Hibrid"],
  Mazda: ["1.5 Skyactiv-G", "2.0 Skyactiv-G", "2.5 Skyactiv-G", "2.5 Turbo Skyactiv-G", "2.3 DISI Turbo (MPS)", "1.5 Skyactiv-D (dizel)", "2.2 Skyactiv-D (dizel)", "3.3 Skyactiv-D radhë-6 (dizel)", "3.3 Skyactiv-X"],
  Subaru: ["1.6 Boxer", "2.0 Boxer", "2.0 Turbo Boxer (WRX)", "2.5 Turbo Boxer (STI)", "2.4 Turbo Boxer (WRX)", "2.5 Boxer", "2.0 Boxer Dizel"],
  Mitsubishi: ["1.5 Turbo", "1.6 MIVEC", "2.0 MIVEC", "2.0 Turbo (Evo)", "2.4 MIVEC", "3.0 V6", "1.8 DI-D (dizel)", "2.2 DI-D (dizel)", "2.4 DI-D (dizel)", "Plug-in Hibrid (PHEV)"],
  Volvo: ["T2 / T3 (1.5 turbo)", "T4 (2.0 turbo)", "T5 (2.0 turbo)", "T6 (2.0 twin-charged)", "B4 / B5 (2.0 hibrid i butë)", "D3 (2.0 dizel)", "D4 (2.0 dizel)", "D5 (2.0 dizel)", "B4 / B5 dizel (hibrid i butë)", "Plug-in Hibrid (T8)"],
  Renault: ["0.9 TCe", "1.0 TCe", "1.2 TCe", "1.3 TCe", "1.6 TCe (RS)", "1.8 TCe (Alpine / RS Trophy)", "2.0 Benzinë", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "1.9 dCi (dizel)", "2.0 dCi (dizel)", "2.3 dCi (dizel)"],
  Peugeot: ["1.2 PureTech", "1.6 THP / PureTech", "1.6 THP (GTi / RCZ)", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)", "Plug-in Hibrid"],
  "Citroën": ["1.2 PureTech", "1.6 THP", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)", "Plug-in Hibrid"],
  Fiat: ["0.9 TwinAir", "1.0 Hibrid i butë", "1.2 Benzinë", "1.4 T-Jet", "1.4 MultiAir Turbo (Abarth)", "1.3 MultiJet (dizel)", "1.6 MultiJet (dizel)", "2.0 MultiJet (dizel)", "2.3 MultiJet (dizel)"],
  Abarth: ["1.4 T-Jet 135", "1.4 T-Jet 145 / 160", "1.4 T-Jet 180 / 595 Competizione", "1.4 MultiAir Turbo (124 Spider)"],
  "Alfa Romeo": ["1.4 TB MultiAir", "1.75 TBi", "1.8 TBi", "2.0 Turbo (280hp)", "2.9 V6 Bi-Turbo (Quadrifoglio)", "1.6 JTDm (dizel)", "2.0 JTDm (dizel)", "2.2 JTDm (dizel)"],
  "Land Rover": ["2.0 Si4 (turbo benzinë)", "3.0 V6 me kompresor", "3.0 P400 (hibrid i butë)", "4.4 V8 Twin-Turbo", "5.0 V8 me kompresor", "5.0 V8 SVR / SV", "2.0 TD4 / D200 (dizel)", "2.2 SD4 (dizel)", "3.0 TDV6 / SDV6 (dizel)", "3.0 D250 / D300 (dizel)", "4.4 SDV8 (dizel)", "Plug-in Hibrid (P400e / P440e)"],
  Jaguar: ["2.0 Ingenium Turbo", "3.0 V6 me kompresor", "5.0 V8 me kompresor", "5.0 V8 SVR", "2.0 D180 (dizel)", "3.0 V6 (dizel)", "Plug-in Hibrid"],
  MINI: ["1.5 Turbo (3-cilindrash)", "1.6 Turbo (Cooper S / JCW)", "2.0 Turbo (Cooper S / JCW)", "1.6 Benzinë", "1.5 Dizel (Cooper D)", "2.0 Dizel (Cooper SD)"],
  Lexus: ["2.0 Turbo", "2.5 Hibrid", "3.5 V6", "3.5 V6 Hibrid", "4.0 V8", "5.0 V8", "2.0 Hibrid", "3.5 V6 Twin-Turbo"],
  Infiniti: ["2.0 Turbo", "3.0 V6 Twin-Turbo (Red Sport)", "3.5 V6", "3.7 V6", "2.2 Dizel", "5.6 V8"],
  Chevrolet: ["1.4 Turbo", "1.5 Turbo", "1.6 Benzinë", "2.0 Turbo", "2.5 Benzinë", "3.6 V6", "5.3 V8", "6.2 V8 (LT1 / LT4)", "6.2 V8 me kompresor", "2.8 Duramax (dizel)", "3.0 Duramax (dizel)", "6.6 Duramax V8 (dizel)"],
  Dodge: ["2.0 Turbo", "3.6 V6", "5.7 HEMI V8", "6.2 me kompresor HEMI (Hellcat)", "6.4 HEMI V8 (392)", "3.0 EcoDizel V6"],
  Jeep: ["1.3 Turbo", "2.0 Turbo", "2.4 Tigershark", "3.0 EcoDizel V6", "3.6 Pentastar V6", "5.7 HEMI V8", "6.4 HEMI V8", "6.2 me kompresor (Trackhawk)", "2.2 / 2.0 Dizel", "4xe Plug-in Hibrid"],
  Dacia: ["0.9 TCe", "1.0 TCe", "1.0 Bi-Fuel", "1.3 TCe", "1.5 dCi / Blue dCi (dizel)"],
  Suzuki: ["1.0 BoosterJet", "1.2 Dualjet", "1.4 BoosterJet (Swift Sport / Vitara S)", "1.6 Benzinë", "1.5 Hibrid", "1.3 DDiS (dizel)", "1.6 DDiS (dizel)"],
  Lamborghini: ["4.0 V8 Twin-Turbo (Urus)", "5.2 V10 (Huracán / Gallardo)", "6.5 V12 (Aventador)", "6.5 V12 Hibrid (Revuelto)"],
  Ferrari: ["3.0 V6 Hibrid (296)", "3.9 V8 Twin-Turbo", "4.5 V8 (458)", "3.9 V8 Turbo (488 / F8)", "6.3 V12 (F12)", "6.5 V12 (812)"],
  McLaren: ["3.8 V8 Twin-Turbo", "4.0 V8 Twin-Turbo", "3.0 V6 Hibrid (Artura)"],
  Maserati: ["2.0 Turbo", "3.0 V6 Twin-Turbo", "3.8 V8 Twin-Turbo", "4.7 V8", "3.0 V6 Dizel"],
  "Aston Martin": ["4.0 V8 Twin-Turbo", "4.7 V8", "5.2 V12 Twin-Turbo", "6.0 V12"],
  Bentley: ["4.0 V8 Twin-Turbo", "6.0 W12 Twin-Turbo", "6.75 V8 Twin-Turbo", "3.0 V6 Hibrid", "4.0 V8 Dizel"],
  "Rolls-Royce": ["6.6 V12 Twin-Turbo", "6.75 V12 pa turbo"],
  Lotus: ["1.8 me kompresor (Toyota)", "2.0 Turbo (Emira AMG)", "3.5 V6 me kompresor", "3.5 V6 me kompresor (Emira)"],
  Tata: ["1.2 Turbo", "1.5 Benzinë", "1.5 Dizel", "2.0 Dizel (Kryotec)", "2.2 Dizel (Dicor)"],
  Mahindra: ["1.2 Turbo (mStallion)", "2.0 Turbo (mStallion)", "1.5 Dizel", "2.2 Dizel (mHawk)", "2.0 Dizel"],
  Isuzu: ["1.9 Ddi (dizel)", "3.0 Ddi (dizel)", "3.0 Duratec (dizel)", "3.5 V6 Benzinë"],
};

// ---- Shared per-model engine ranges ----
const ABARTH_595: string[] = ["1.4 T-Jet 135", "1.4 T-Jet 145 / 160", "1.4 T-Jet 180 (595 Competizione)"];
const ABARTH_124: string[] = ["1.4 MultiAir Turbo (124 Spider)"];
const ABARTH_PUNTO: string[] = ["1.4 T-Jet (Grande Punto Abarth)", "1.4 T-Jet Esseesse (165hp)", "1.4 MultiAir Turbo (Punto Evo)"];
const ACURA_ILX: string[] = ["2.0 pa turbo (150hp)", "2.4 pa turbo (201hp)"];
const ACURA_INTEGRA: string[] = ["1.5 VTEC Turbo", "2.0 VTEC Turbo (Type S)"];
const ACURA_MDX: string[] = ["3.5 V6 pa turbo", "3.0 V6 Turbo (Type S)"];
const ACURA_NSX: string[] = ["3.0 V6 pa turbo (original NSX)", "3.2 V6 pa turbo (original NSX)", "3.5 V6 Hibrid Twin-Turbo (NC1)"];
const ACURA_RDX: string[] = ["2.3 Turbo (221hp)", "3.5 V6 pa turbo", "2.0 VTEC Turbo"];
const ACURA_RSX: string[] = ["2.0 pa turbo (K20 base)", "2.0 pa turbo (K20 Type S)"];
const ACURA_TL: string[] = ["3.2 V6 pa turbo", "3.5 V6 pa turbo", "3.7 V6 pa turbo (TL SH-AWD)"];
const ACURA_TLX: string[] = ["2.4 pa turbo", "2.0 VTEC Turbo", "3.5 V6 pa turbo", "3.0 V6 Turbo (Type S)"];
const ACURA_TSX: string[] = ["2.4 pa turbo (K24)", "3.5 V6 pa turbo"];
const ALFA_4C: string[] = ["1.75 TBi (240hp)"];
const ALFA_147: string[] = ["1.6 Twin Spark", "2.0 Twin Spark", "3.2 V6 (147 GTA)", "1.9 JTD (dizel)", "1.9 JTDm (dizel)"];
const ALFA_156: string[] = ["1.6 Twin Spark", "1.8 Twin Spark", "2.0 Twin Spark", "2.5 V6", "3.2 V6 (156 GTA)", "1.9 JTD (dizel)", "2.4 JTD (dizel)"];
const ALFA_159: string[] = ["1.8 TBi", "2.2 JTS", "3.2 V6 JTS", "1.9 JTDm (dizel)", "2.0 JTDm (dizel)", "2.4 JTDm (dizel)"];
const ALFA_BRERA: string[] = ["2.2 JTS", "3.2 V6 JTS", "1.75 TBi", "2.0 JTDm (dizel)", "2.4 JTDm (dizel)"];
const ALFA_GIULIA: string[] = ["2.0 Turbo (280hp)", "2.9 V6 Bi-Turbo (Quadrifoglio)", "2.2 JTDm (dizel)"];
const ALFA_GIULIETTA: string[] = ["1.4 TB MultiAir", "1.75 TBi (QV)", "1.6 JTDm (dizel)", "2.0 JTDm (dizel)"];
const ALFA_GT: string[] = ["1.8 Twin Spark", "2.0 JTS", "3.2 V6", "1.9 JTDm (dizel)"];
const ALFA_MITO: string[] = ["0.9 TwinAir", "1.4 TB MultiAir", "1.4 TB (MultiAir QV)", "1.3 MultiJet (dizel)", "1.6 MultiJet (dizel)"];
const ALFA_SPIDER: string[] = ["2.0 Twin Spark", "3.0 V6", "3.2 V6", "2.2 JTS", "1.75 TBi", "2.0 JTDm (dizel)", "2.4 JTDm (dizel)"];
const ALFA_STELVIO: string[] = ["2.0 Turbo (280hp)", "2.9 V6 Bi-Turbo (Quadrifoglio)", "2.2 JTDm (dizel)"];
const ALFA_TONALE: string[] = ["1.5 Hibrid i butë (turbo benzinë)", "2.0 Turbo (280hp)", "1.6 Dizel", "1.3 Plug-in Hibrid"];
const ALPINA_B4: string[] = ["3.0 Bi-Turbo (BMW N55-based)", "3.0 Bi-Turbo (BMW B58-based)"];
const ALPINA_B5_B7_B8_XB7: string[] = ["4.4 V8 Bi-Turbo (BMW N63 / S63-based)"];
const ALPINA_D: string[] = ["3.0 Dizel Tri-Turbo (BMW B57-based)"];
const ALPINE_A110: string[] = ["1.8 Turbo (252hp)"];
const ALPINE_A110_GT_S: string[] = ["1.8 Turbo (300hp)"];
const ALPINE_A110_R: string[] = ["1.8 Turbo (340hp)"];
const ASTON_CYGNET: string[] = ["1.33 pa turbo (1332cc)"];
const ASTON_DB7: string[] = ["3.2 Radhë-6 me kompresor", "5.9 V12 (Vantage / GT)"];
const ASTON_DB9: string[] = ["5.9 V12 pa turbo", "6.0 V12 pa turbo"];
const ASTON_DB11: string[] = ["4.0 V8 Twin-Turbo", "5.2 V12 Twin-Turbo"];
const ASTON_DB12: string[] = ["4.0 V8 Twin-Turbo (680hp)"];
const ASTON_DBS: string[] = ["5.9 V12 pa turbo", "5.2 V12 Twin-Turbo (Superleggera)"];
const ASTON_DBX: string[] = ["4.0 V8 Twin-Turbo", "4.0 V8 Twin-Turbo (707)"];
const ASTON_RAPIDE: string[] = ["5.9 V12 pa turbo", "6.0 V12 pa turbo"];
const ASTON_VALHALLA: string[] = ["4.0 V8 Twin-Turbo Hibrid (PHEV)"];
const ASTON_VANQUISH: string[] = ["5.9 V12 pa turbo", "6.0 V12 pa turbo", "5.2 V12 Twin-Turbo"];
const ASTON_VANTAGE: string[] = ["4.7 V8 pa turbo", "5.9 V12 pa turbo (V12 Vantage)", "4.0 V8 Twin-Turbo"];
const AUDI_A1: string[] = ["1.0 TFSI (3-cilindrash turbo benzinë)", "1.2 TFSI", "1.4 TFSI", "1.5 TFSI", "1.6 TDI (dizel)"];
const AUDI_S1: string[] = ["2.0 TFSI (231hp)"];
const AUDI_A2: string[] = ["1.4 pa turbo", "1.6 FSI", "1.4 TDI (dizel)"];
const AUDI_A3: string[] = ["1.0 TFSI", "1.2 TFSI", "1.4 TFSI", "1.5 TFSI / eTSI", "1.8 TFSI", "2.0 TFSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)", "1.4 TFSI e-tron (Plug-in Hibrid)"];
const AUDI_A4: string[] = ["1.8 TFSI", "2.0 TFSI", "3.2 FSI V6", "2.0 TDI (dizel)", "3.0 TDI V6 (dizel)", "2.0 TFSI e (Plug-in Hibrid)"];
const AUDI_A5: string[] = ["1.8 TFSI", "2.0 TFSI", "3.2 FSI V6", "2.7 TDI V6 (dizel)", "2.0 TDI (dizel)", "3.0 TDI V6 (dizel)"];
const AUDI_S5: string[] = ["4.2 FSI V8", "3.0 TFSI V6 (me kompresor)", "3.0 TFSI V6 (turbo)", "3.0 TDI V6 (dizel)"];
const AUDI_A6: string[] = ["1.8 TFSI", "2.0 TFSI", "2.8 FSI V6", "3.0 TFSI V6", "3.2 FSI V6", "2.0 TDI (dizel)", "2.7 TDI V6 (dizel)", "3.0 TDI V6 (dizel)", "4.2 TDI V8 (dizel)"];
const AUDI_S6: string[] = ["4.2 FSI V8", "5.2 FSI V10", "4.0 TFSI V8 Bi-Turbo", "4.0 TDI V8 (dizel)"];
const AUDI_A7: string[] = ["2.0 TFSI", "2.8 FSI V6", "3.0 TFSI V6", "2.0 TDI (dizel)", "3.0 TDI V6 (dizel)", "2.7 TDI V6 (dizel)"];
const AUDI_S7: string[] = ["4.2 FSI V8", "4.0 TFSI V8 Bi-Turbo"];
const AUDI_A8: string[] = ["3.0 TFSI V6", "4.0 TFSI V8", "4.2 FSI V8", "6.3 W12", "2.0 TFSI e (Plug-in Hibrid)", "3.0 TDI V6 (dizel)", "4.2 TDI V8 (dizel)"];
const AUDI_S8: string[] = ["4.2 V8 pa turbo", "6.3 W12", "5.2 FSI V10", "4.0 TFSI V8 Bi-Turbo"];
const AUDI_Q2: string[] = ["1.0 TFSI", "1.4 TFSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const AUDI_SQ2: string[] = ["2.0 TFSI (300hp)"];
const AUDI_Q3: string[] = ["1.4 TFSI", "1.5 TFSI", "2.0 TFSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const AUDI_RSQ3: string[] = ["2.5 TFSI 5-cilindrash (400hp)"];
const AUDI_Q5: string[] = ["2.0 TFSI", "3.2 FSI V6", "2.0 TDI (dizel)", "3.0 TDI V6 (dizel)", "2.0 TFSI Plug-in Hibrid"];
const AUDI_SQ5: string[] = ["3.0 TFSI V6 (me kompresor)", "3.0 TFSI V6 (turbo)", "3.0 TDI V6 (dizel)"];
const AUDI_Q7: string[] = ["3.6 V6 FSI", "3.0 TFSI V6", "4.0 TFSI V8", "3.0 TDI V6 (dizel)", "4.2 TDI V8 (dizel)", "6.0 V12 TDI (dizel)", "2.5 TDI (dizel)", "3.0 TFSI Plug-in Hibrid"];
const AUDI_SQ7: string[] = ["4.0 TFSI V8 Bi-Turbo", "4.0 TDI V8 (dizel)"];
const AUDI_Q8: string[] = ["3.0 TFSI V6", "3.0 TDI V6 (dizel)", "3.0 TFSI Plug-in Hibrid"];
const AUDI_SQ8: string[] = ["4.0 TFSI V8 Bi-Turbo", "4.0 TDI V8 (dizel)"];
const AUDI_RSQ8: string[] = ["4.0 TFSI V8 Bi-Turbo (600hp)"];
const AUDI_TT: string[] = ["1.8 TFSI", "2.0 TFSI", "3.2 V6 (VR6)", "2.0 TDI (dizel)"];
const AUDI_TTS: string[] = ["2.0 TFSI (272hp)", "2.0 TFSI (286hp)", "2.0 TFSI (320hp)"];
const BENTLEY_ARNAGE: string[] = ["4.4 V8 (BMW V8)", "6.75 V8 Twin-Turbo"];
const BENTLEY_AZURE_BROOKLANDS: string[] = ["6.75 V8 Twin-Turbo"];
const BENTLEY_BENTAYGA: string[] = ["3.0 V6 Plug-in Hibrid", "4.0 V8 Twin-Turbo", "6.0 W12 Twin-Turbo", "4.0 V8 TDI (dizel)"];
const BENTLEY_CONTINENTAL: string[] = ["3.0 V6 Hibrid Twin-Turbo", "4.0 V8 Twin-Turbo", "6.0 W12 Twin-Turbo"];
const BENTLEY_MULSANNE: string[] = ["6.75 V8 Twin-Turbo"];
const BMW_1SERIES: string[] = ["1.5 (B38 3-cilindrash turbo benzinë)", "1.6 (N13 turbo benzinë)", "2.0 (N20 / B48 turbo benzinë)", "1.5 (B37 dizel)", "2.0 (N47 / B47 dizel)"];
const BMW_2SERIES: string[] = ["1.5 (B38 3-cilindrash turbo benzinë)", "1.6 (N13 turbo benzinë)", "2.0 (N20 / B48 turbo benzinë)", "1.5 (B37 dizel)", "2.0 (N47 / B47 dizel)"];
const BMW_3SERIES: string[] = ["1.5 (B38 turbo benzinë)", "1.6 (N13 turbo benzinë)", "2.0 (N20 / B48 turbo benzinë)", "2.0 Plug-in Hibrid (330e)", "2.0 (N47 / B47 dizel)", "3.0 (N57 / B57 dizel)"];
const BMW_4SERIES: string[] = ["2.0 (B48 turbo benzinë)", "3.0 (B58 turbo benzinë)", "2.0 (B47 dizel)", "3.0 (B57 dizel)"];
const BMW_5SERIES: string[] = ["2.0 (B48 turbo benzinë)", "3.0 (B58 turbo benzinë)", "2.0 Plug-in Hibrid (530e)", "2.0 (B47 dizel)", "3.0 (B57 dizel)"];
const BMW_6SERIES: string[] = ["3.0 (N54 / N55 turbo benzinë)", "4.4 V8 (N63 turbo benzinë)", "2.0 Dizel (B47)", "3.0 (N57 / B57 dizel)"];
const BMW_M6: string[] = ["5.0 V10 (S85)", "4.4 V8 Twin-Turbo (S63)"];
const BMW_7SERIES: string[] = ["3.0 (B58 turbo benzinë)", "4.4 V8 (N63 turbo benzinë)", "6.6 V12 (N74 turbo benzinë)", "2.0 Plug-in Hibrid (745e)", "3.0 (B57 dizel)", "3.0 (B57 quad-turbo dizel)"];
const BMW_8SERIES: string[] = ["3.0 (B58 turbo benzinë)", "4.4 V8 (N63 turbo benzinë)", "3.0 (B57 dizel)"];
const BMW_M850I: string[] = ["4.4 V8 Twin-Turbo (N63 / S63)"];
const BMW_M8: string[] = ["4.4 V8 Twin-Turbo (S63)"];
const BMW_X1_X2: string[] = ["1.5 (B38 turbo benzinë)", "2.0 (B48 turbo benzinë)", "1.5 Plug-in Hibrid", "1.5 (B37 dizel)", "2.0 (B47 dizel)"];
const BMW_X3_X4: string[] = ["2.0 (B48 turbo benzinë)", "3.0 (B58 turbo benzinë)", "2.0 Plug-in Hibrid", "2.0 (B47 dizel)", "3.0 (B57 dizel)"];
const BMW_X3M_X4M: string[] = ["3.0 (S58 turbo benzinë)"];
const BMW_X5_X6: string[] = ["3.0 (B58 turbo benzinë)", "4.4 V8 (N63 turbo benzinë)", "3.0 Plug-in Hibrid (45e)", "3.0 (B57 dizel)"];
const BMW_X5M_X6M: string[] = ["4.4 V8 Twin-Turbo (S63)"];
const BMW_X7: string[] = ["3.0 (B58 turbo benzinë)", "4.4 V8 (N63 turbo benzinë)", "3.0 (B57 dizel)"];
const BMW_XM: string[] = ["4.4 V8 Plug-in Hibrid (S68 M Hibrid)"];
const BMW_Z3: string[] = ["1.8 (M43 / M44)", "1.9 (M44)", "2.2 (M54)", "2.5 (M52 / M54)", "2.8 (M52)", "3.0 (M54)", "3.2 (S50 / S54 M Roadster)"];
const BMW_Z4: string[] = ["2.0 (N20 / B48 turbo benzinë)", "2.5 (N52)", "3.0 (N52)", "3.2 (S54 M)", "3.0 Twin-Turbo (N54, 35i)", "3.0 (B58, M40i)"];
const BUGATTI_W16: string[] = ["8.0 W16 Quad-Turbo"];
const BUGATTI_EB110: string[] = ["3.5 V12 Quad-Turbo"];
const BUICK_ENCLAVE: string[] = ["3.6 V6", "2.5 Turbo"];
const BUICK_ENCORE: string[] = ["1.4 Turbo"];
const BUICK_ENVISION: string[] = ["1.5 Turbo", "2.0 Turbo", "2.5 pa turbo"];
const BUICK_LACROSSE: string[] = ["2.4 pa turbo", "2.5 pa turbo", "3.6 V6", "2.0 Turbo", "1.5 Turbo"];
const BUICK_REGAL: string[] = ["1.5 Turbo", "2.0 Turbo", "2.4 pa turbo", "2.0 Dizel"];
const BUICK_VERANO: string[] = ["2.4 pa turbo", "1.5 Turbo", "2.0 Turbo"];
const BYD_HYBRID: string[] = ["1.5 Plug-in Hibrid (DM-i)", "1.5 Turbo Plug-in Hibrid (DM-i / DM-p)"];
const BYD_HAN_TANG: string[] = ["1.5 Turbo Plug-in Hibrid (DM-i)", "2.0 Turbo Plug-in Hibrid (DM-p)"];
const CADILLAC_ATS: string[] = ["2.0 Turbo", "2.5 pa turbo", "3.6 V6"];
const CADILLAC_ATSV: string[] = ["3.6 V6 Twin-Turbo (ATS-V)"];
const CADILLAC_CT4: string[] = ["2.0 Turbo", "2.7 Turbo"];
const CADILLAC_CT4BW: string[] = ["3.6 V6 Twin-Turbo (Blackwing)"];
const CADILLAC_CT5: string[] = ["2.0 Turbo", "2.7 Turbo", "3.0 V6 Twin-Turbo"];
const CADILLAC_CT5BW: string[] = ["6.2 V8 me kompresor (Blackwing)"];
const CADILLAC_CT6: string[] = ["2.0 Turbo", "3.6 V6", "3.0 V6 Twin-Turbo", "4.2 V8 Twin-Turbo (V-Sport)"];
const CADILLAC_CTS: string[] = ["2.0 Turbo", "2.5 pa turbo", "3.6 V6", "3.6 V6 Twin-Turbo (V-Sport)"];
const CADILLAC_CTSV: string[] = ["6.2 V8 me kompresor (LT4)"];
const CADILLAC_ESCALADE: string[] = ["6.2 V8 pa turbo", "3.0 Radhë-6 Dizel"];
const CADILLAC_SRX: string[] = ["2.8 V6 Turbo", "3.0 V6", "3.6 V6"];
const CADILLAC_XT4: string[] = ["2.0 Turbo"];
const CADILLAC_XT5: string[] = ["2.0 Turbo", "3.6 V6"];
const CADILLAC_XT6: string[] = ["2.0 Turbo", "3.6 V6"];
const CATERHAM_170: string[] = ["0.66 3-cilindrash Turbo (Suzuki)"];
const CATERHAM_275: string[] = ["1.6 pa turbo (Ford Sigma)"];
const CATERHAM_360_420: string[] = ["2.0 pa turbo (Ford Duratec)"];
const CATERHAM_620: string[] = ["2.0 me kompresor (Ford Duratec)"];
const CHERY_SMALL: string[] = ["1.5 pa turbo", "1.5 Turbo", "1.6 Turbo"];
const CHERY_SUV: string[] = ["1.5 Turbo", "1.6 Turbo", "2.0 Turbo"];
const CHEVY_AVEO: string[] = ["1.2 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "1.3 Dizel"];
const CHEVY_BLAZER: string[] = ["2.0 Turbo", "3.6 V6"];
const CHEVY_CAPTIVA: string[] = ["2.4 Benzinë", "2.0 Dizel", "3.0 V6"];
const CHEVY_COLORADO: string[] = ["2.5 pa turbo", "2.7 Turbo", "3.6 V6", "2.8 Duramax Dizel"];
const CHEVY_CRUZE: string[] = ["1.4 Turbo", "1.6 pa turbo", "1.8 pa turbo", "1.5 pa turbo", "2.0 Dizel"];
const CHEVY_EQUINOX: string[] = ["1.5 Turbo", "2.0 Turbo", "1.6 Dizel"];
const CHEVY_IMPALA: string[] = ["2.4 pa turbo", "2.5 pa turbo", "3.6 V6", "3.9 V6"];
const CHEVY_MALIBU: string[] = ["1.5 Turbo", "2.0 Turbo", "1.8 Hibrid"];
const CHEVY_SILVERADO: string[] = ["2.7 Turbo", "5.3 V8", "6.2 V8", "3.0 Duramax Dizel", "5.7 V8"];
const CHEVY_SPARK: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.4 pa turbo"];
const CHEVY_FULLSIZE_SUV: string[] = ["5.3 V8", "6.2 V8", "3.0 Duramax Dizel"];
const CHEVY_TRAILBLAZER: string[] = ["1.2 Turbo", "1.3 Turbo"];
const CHEVY_TRAVERSE: string[] = ["3.6 V6", "2.5 Turbo"];
const CHRYSLER_200: string[] = ["2.4 Tigershark", "3.6 Pentastar V6"];
const CHRYSLER_300: string[] = ["2.7 V6", "3.5 V6", "3.6 Pentastar V6", "5.7 HEMI V8", "6.1 HEMI SRT8", "3.0 CRD Dizel"];
const CHRYSLER_CROSSFIRE: string[] = ["3.2 V6", "3.2 V6 me kompresor (SRT-6)"];
const CHRYSLER_VOYAGER: string[] = ["3.3 V6", "3.8 V6", "3.6 Pentastar V6", "2.8 CRD Dizel", "2.5 Dizel"];
const CHRYSLER_PACIFICA: string[] = ["3.5 V6", "3.6 Pentastar V6", "3.6 Plug-in Hibrid"];
const CHRYSLER_PT: string[] = ["1.6 pa turbo", "2.0 pa turbo", "2.4 Turbo", "2.2 CRD Dizel"];
const CHRYSLER_SEBRING: string[] = ["2.0 pa turbo", "2.4 pa turbo", "2.7 V6", "3.5 V6", "2.0 CRD Dizel"];
const CITROEN_BERLINGO: string[] = ["1.2 PureTech", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "Elektrike"];
const CITROEN_C1: string[] = ["1.0 pa turbo", "1.2 pa turbo"];
const CITROEN_C2: string[] = ["1.1 Benzinë", "1.4 Benzinë", "1.6 Benzinë (VTS)", "1.4 HDi Dizel"];
const CITROEN_C3: string[] = ["1.0 pa turbo", "1.2 PureTech", "1.4 Benzinë", "1.6 Benzinë", "1.4 HDi (dizel)", "1.6 HDi (dizel)"];
const CITROEN_C3_AIRCROSS: string[] = ["1.2 PureTech", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)"];
const CITROEN_C4: string[] = ["1.2 PureTech", "1.4 VTi", "1.6 VTi", "1.6 THP", "1.6 BlueHDi (dizel)", "2.0 HDi (dizel)", "Elektrike"];
const CITROEN_C4_CACTUS: string[] = ["1.2 PureTech", "1.6 BlueHDi (dizel)"];
const CITROEN_PICASSO: string[] = ["1.2 PureTech", "1.6 THP", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)"];
const CITROEN_C5: string[] = ["1.6 THP", "1.8 Benzinë", "2.0 Benzinë", "3.0 V6", "1.6 HDi (dizel)", "2.0 HDi (dizel)", "2.2 HDi (dizel)"];
const CITROEN_C5_AIRCROSS: string[] = ["1.2 PureTech", "1.6 Plug-in Hibrid", "1.5 BlueHDi (dizel)"];
const CITROEN_C5X: string[] = ["1.2 PureTech", "1.6 THP", "1.6 Plug-in Hibrid"];
const CITROEN_C6: string[] = ["3.0 V6 Benzinë", "2.2 HDi (dizel)", "2.7 V6 HDi (dizel)", "3.0 V6 HDi (dizel)"];
const CITROEN_C8: string[] = ["1.8 Benzinë", "2.0 Benzinë", "2.2 Benzinë", "3.0 V6", "2.0 HDi (dizel)", "2.2 HDi (dizel)"];
const CITROEN_DISPATCH: string[] = ["1.6 Dizel", "2.0 BlueHDi (dizel)", "Elektrike"];
const CITROEN_DS3: string[] = ["1.2 PureTech", "1.6 THP", "1.6 BlueHDi (dizel)", "Elektrike (E-Tense)"];
const CITROEN_DS4: string[] = ["1.2 PureTech", "1.6 THP", "1.6 BlueHDi (dizel)", "1.6 Plug-in Hibrid"];
const CITROEN_DS5: string[] = ["1.6 THP", "1.6 Hibrid Dizel (Dizel Hibrid)", "2.0 BlueHDi (dizel)"];
const CITROEN_RELAY: string[] = ["2.0 BlueHDi (dizel)", "2.2 Dizel", "3.0 Dizel"];
const CUPRA_ATECA: string[] = ["1.5 TSI", "2.0 TSI (Cupra)", "2.0 TDI (dizel)"];
const CUPRA_TERRAMAR: string[] = ["1.5 eTSI Hibrid i butë", "2.0 TSI (Cupra)", "1.5 e-Hibrid Plug-in Hibrid"];
const DACIA_DOKKER: string[] = ["1.2 TCe", "1.6 pa turbo", "1.5 dCi (dizel)"];
const DACIA_DUSTER: string[] = ["1.0 TCe", "1.2 TCe", "1.3 TCe", "1.6 pa turbo", "1.5 dCi / Blue dCi (dizel)", "1.2 Hibrid"];
const DACIA_JOGGER: string[] = ["1.0 TCe", "1.0 Benzinë/Gaz (LPG)", "1.6 Hibrid"];
const DACIA_LODGY: string[] = ["1.2 TCe", "1.6 pa turbo", "1.5 dCi (dizel)"];
const DACIA_LOGAN_SANDERO: string[] = ["0.9 TCe", "1.0 TCe", "1.0 Benzinë/Gaz (LPG)", "1.2 pa turbo", "1.6 pa turbo", "1.5 dCi (dizel)"];
const DAEWOO_SMALL: string[] = ["0.8 pa turbo", "1.0 pa turbo", "1.2 pa turbo"];
const DAEWOO_KALOS: string[] = ["0.8 pa turbo", "1.2 pa turbo", "1.4 pa turbo"];
const DAEWOO_LACETTI: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "2.0 Dizel"];
const DAEWOO_LANOS: string[] = ["1.3 pa turbo", "1.4 pa turbo", "1.5 pa turbo", "1.6 pa turbo"];
const DAEWOO_LEGANZA: string[] = ["2.0 pa turbo", "2.2 pa turbo"];
const DAEWOO_NUBIRA: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo"];
const DAIHATSU_CHARADE: string[] = ["1.0 pa turbo", "1.3 pa turbo", "1.5 Dizel"];
const DAIHATSU_COPEN: string[] = ["0.7 Turbo", "1.3 pa turbo", "1.5 pa turbo"];
const DAIHATSU_CUORE: string[] = ["0.8 pa turbo", "1.0 pa turbo"];
const DAIHATSU_MATERIA: string[] = ["1.5 pa turbo", "1.5 Dizel"];
const DAIHATSU_SIRION: string[] = ["1.0 pa turbo", "1.3 pa turbo", "1.5 pa turbo"];
const DAIHATSU_TERIOS: string[] = ["1.3 pa turbo", "1.5 pa turbo", "1.5 Dizel"];
const DODGE_AVENGER: string[] = ["2.0 pa turbo", "2.4 pa turbo", "3.6 Pentastar V6", "2.0 CRD (dizel)"];
const DODGE_CALIBER: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.4 pa turbo", "2.0 CRD (dizel)"];
const DODGE_DART: string[] = ["1.4 Turbo", "2.0 pa turbo", "2.4 pa turbo"];
const DODGE_DURANGO: string[] = ["3.6 Pentastar V6", "5.7 HEMI V8", "6.4 HEMI V8 (SRT)", "3.0 EcoDizel V6"];
const DODGE_HORNET: string[] = ["2.0 Turbo", "1.3 Turbo Plug-in Hibrid"];
const DODGE_JOURNEY: string[] = ["2.4 pa turbo", "3.6 Pentastar V6", "2.0 CRD (dizel)"];
const DODGE_MAGNUM: string[] = ["2.7 V6", "3.5 V6", "5.7 HEMI V8", "6.1 HEMI SRT8", "3.0 CRD (dizel)"];
const DODGE_NITRO: string[] = ["3.7 V6", "4.0 V6", "2.8 CRD (dizel)"];
const DODGE_RAM: string[] = ["3.6 Pentastar V6", "4.7 V8", "5.7 HEMI V8", "6.2 me kompresor HEMI"];
const DODGE_VIPER: string[] = ["8.0 V10", "8.3 V10", "8.4 V10"];
const DS_3: string[] = ["1.2 PureTech", "1.6 THP", "1.5 BlueHDi (dizel)", "Elektrike (E-Tense)"];
const DS_4: string[] = ["1.2 PureTech", "1.6 Plug-in Hibrid", "1.5 BlueHDi (dizel)"];
const DS_5: string[] = ["1.6 THP", "1.6 Hibrid Dizel", "2.0 BlueHDi (dizel)"];
const DS_7: string[] = ["1.6 Plug-in Hibrid", "1.5 BlueHDi (dizel)", "2.0 BlueHDi (dizel)"];
const DS_9: string[] = ["1.6 Plug-in Hibrid"];
const FERRARI_296: string[] = ["3.0 V6 Hibrid Twin-Turbo"];
const FERRARI_360: string[] = ["3.6 V8 pa turbo"];
const FERRARI_430: string[] = ["4.3 V8 pa turbo"];
const FERRARI_458: string[] = ["4.5 V8 pa turbo"];
const FERRARI_599_612: string[] = ["6.0 V12 pa turbo"];
const FERRARI_612S: string[] = ["5.7 V12 pa turbo"];
const FERRARI_CALIFORNIA: string[] = ["4.3 V8 pa turbo", "3.9 V8 Twin-Turbo"];
const FERRARI_F12_FF: string[] = ["6.3 V12 pa turbo"];
const FERRARI_GTC4: string[] = ["6.5 V12 pa turbo", "3.9 V8 Twin-Turbo (Lusso T)"];
const FERRARI_39: string[] = ["3.9 V8 Twin-Turbo"];
const FERRARI_PURO: string[] = ["6.5 V12 pa turbo"];
const FERRARI_SF90: string[] = ["4.0 V8 Twin-Turbo Hibrid (Plug-in Hibrid)"];
const FIAT_124: string[] = ["1.4 MultiAir Turbo"];
const FIAT_500: string[] = ["0.9 TwinAir Turbo", "1.0 Hibrid i butë", "1.2 pa turbo", "1.4 pa turbo", "1.3 MultiJet (dizel)"];
const FIAT_500L_500X: string[] = ["0.9 TwinAir Turbo", "1.4 MultiAir Turbo", "1.4 pa turbo", "1.3 MultiJet (dizel)", "1.6 MultiJet (dizel)"];
const FIAT_BRAVO: string[] = ["1.4 T-Jet", "1.4 MultiAir Turbo", "1.6 MultiJet (dizel)", "1.9 MultiJet (dizel)", "2.0 MultiJet (dizel)"];
const FIAT_DOBLO: string[] = ["1.4 pa turbo", "1.4 T-Jet", "1.6 MultiJet (dizel)", "2.0 MultiJet (dizel)"];
const FIAT_DUCATO: string[] = ["2.2 Dizel", "2.3 MultiJet (dizel)", "3.0 MultiJet (dizel)"];
const FIAT_FIORINO: string[] = ["1.4 pa turbo", "1.3 MultiJet (dizel)"];
const FIAT_FREEMONT: string[] = ["2.4 Benzinë", "3.6 V6", "2.0 MultiJet (dizel)"];
const FIAT_FULLBACK: string[] = ["2.4 Dizel", "2.5 Dizel"];
const FIAT_PUNTO: string[] = ["1.2 pa turbo", "1.4 pa turbo", "1.4 T-Jet", "1.3 MultiJet (dizel)"];
const FIAT_PANDA: string[] = ["0.9 TwinAir Turbo", "1.0 Hibrid i butë", "1.1 pa turbo", "1.2 pa turbo", "1.3 MultiJet (dizel)"];
const FIAT_QUBO: string[] = ["1.4 pa turbo", "1.3 MultiJet (dizel)"];
const FIAT_SCUDO: string[] = ["2.0 Benzinë", "1.6 MultiJet (dizel)", "2.0 MultiJet (dizel)"];
const FIAT_TALENTO: string[] = ["1.6 dCi (dizel)", "2.0 dCi (dizel)"];
const FIAT_TIPO: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.3 MultiJet (dizel)", "1.6 MultiJet (dizel)"];
const FORD_BMAX: string[] = ["1.0 EcoBoost (3-cilindrash turbo benzinë)", "1.4 pa turbo", "1.6 pa turbo", "1.5 TDCi (dizel)"];
const FORD_BRONCO: string[] = ["2.3 EcoBoost", "2.7 EcoBoost V6", "3.0 EcoBoost V6 (Raptor)"];
const FORD_CMAX: string[] = ["1.0 EcoBoost", "1.5 EcoBoost", "1.6 EcoBoost", "1.6 TDCi (dizel)", "2.0 TDCi (dizel)"];
const FORD_ECOSPORT: string[] = ["1.0 EcoBoost (3-cilindrash turbo benzinë)", "1.5 pa turbo", "1.6 pa turbo", "1.5 TDCi (dizel)"];
const FORD_EDGE: string[] = ["2.0 EcoBoost", "2.7 EcoBoost V6", "3.5 V6", "3.7 V6", "2.0 TDCi (dizel)"];
const FORD_ESCAPE: string[] = ["1.5 EcoBoost", "1.6 EcoBoost", "2.0 EcoBoost", "2.5 pa turbo", "2.5 Hibrid", "2.0 TDCi (dizel)"];
const FORD_EXPEDITION: string[] = ["5.4 Triton V8", "3.5 EcoBoost V6"];
const FORD_EXPLORER: string[] = ["2.3 EcoBoost", "3.0 EcoBoost V6", "3.5 EcoBoost V6", "3.5 V6", "4.0 V6", "3.3 Hibrid V6"];
const FORD_F150: string[] = ["3.3 V6", "2.7 EcoBoost V6", "3.5 EcoBoost V6", "5.0 V8 (Coyote)", "3.0 Power Stroke V6 (dizel)"];
const FORD_SUPERDUTY: string[] = ["6.8 V10", "6.2 V8", "7.3 V8 (Godzilla)", "6.7 Power Stroke V8 (dizel)"];
const FORD_FIESTA: string[] = ["1.0 EcoBoost (3-cilindrash turbo benzinë)", "1.25 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "1.6 TDCi (dizel)", "1.5 TDCi (dizel)"];
const FORD_FOCUS: string[] = ["1.0 EcoBoost", "1.5 EcoBoost", "1.6 EcoBoost", "1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "1.5 TDCi (dizel)", "1.6 TDCi (dizel)", "1.8 TDCi (dizel)", "2.0 TDCi / EcoBlue (dizel)"];
const FORD_FUSION: string[] = ["1.5 EcoBoost", "1.6 EcoBoost", "2.0 EcoBoost", "2.5 pa turbo", "1.8 pa turbo", "2.0 Hibrid / Plug-in Hibrid", "2.0 TDCi (dizel)"];
const FORD_GALAXY_SMAX: string[] = ["1.5 EcoBoost", "1.6 EcoBoost", "2.0 EcoBoost", "1.8 TDCi (dizel)", "2.0 TDCi / EcoBlue (dizel)"];
const FORD_KA: string[] = ["1.2 pa turbo", "1.3 pa turbo", "1.3 TDCi (dizel)"];
const FORD_KUGA: string[] = ["1.5 EcoBoost", "1.6 EcoBoost", "2.0 EcoBoost", "2.5 Hibrid / Plug-in Hibrid", "2.0 TDCi / EcoBlue (dizel)"];
const FORD_MAVERICK: string[] = ["2.0 EcoBoost", "2.5 Hibrid"];
const FORD_PUMA: string[] = ["1.0 EcoBoost Hibrid i butë", "1.5 EcoBlue (dizel)"];
const FORD_TOURNEO: string[] = ["1.8 TDCi (dizel)", "2.0 TDCi (dizel)", "2.2 TDCi (dizel)", "2.0 EcoBlue (dizel)", "2.4 TDCi (dizel)"];
const FORD_TRANSIT: string[] = ["2.3 Benzinë", "2.0 EcoBoost (Plug-in Hibrid)", "1.8 TDCi (dizel)", "2.0 TDCi / EcoBlue (dizel)", "2.2 TDCi (dizel)", "2.4 TDCi (dizel)", "3.2 TDCi (dizel)"];
const FORD_TRANSIT_CUSTOM: string[] = ["2.0 EcoBlue (dizel)", "1.8 TDCi (dizel)", "2.2 TDCi (dizel)", "2.0 EcoBoost Plug-in Hibrid"];
const GEELY_ATLAS: string[] = ["1.5 Turbo", "1.8 Turbo", "2.0 pa turbo", "2.4 pa turbo", "1.5 Hibrid"];
const GEELY_COOLRAY: string[] = ["1.5 Turbo", "1.5 Hibrid"];
const GEELY_EMGRAND: string[] = ["1.4 Turbo", "1.5 pa turbo"];
const GEELY_MONJARO_TUGELLA: string[] = ["2.0 Turbo"];
const GENESIS_G70: string[] = ["2.0 Turbo", "3.3 V6 Twin-Turbo"];
const GENESIS_G80: string[] = ["2.5 Turbo", "3.5 V6 Twin-Turbo", "2.2 CRDi (dizel)"];
const GENESIS_G90: string[] = ["3.8 V6", "3.3 V6 Twin-Turbo", "3.5 V6 Twin-Turbo", "5.0 V8"];
const GENESIS_GV70: string[] = ["2.5 Turbo", "3.5 V6 Twin-Turbo", "2.2 CRDi (dizel)"];
const GENESIS_GV80: string[] = ["2.5 Turbo", "3.5 V6 Twin-Turbo", "3.0 CRDi (dizel)"];
const GMC_ACADIA: string[] = ["2.4 pa turbo", "2.0 Turbo", "2.5 pa turbo", "3.6 V6"];
const GMC_CANYON: string[] = ["2.5 pa turbo", "2.7 Turbo", "3.6 V6", "2.8 Duramax (dizel)"];
const GMC_SAVANA: string[] = ["4.3 V6", "6.0 V8", "6.6 Duramax V8 (dizel)"];
const GMC_SIERRA1500: string[] = ["2.7 Turbo", "5.3 V8", "6.2 V8", "3.0 Duramax (dizel)"];
const GMC_SIERRAHD: string[] = ["6.6 V8 Benzinë", "6.6 Duramax V8 (dizel)"];
const GMC_TERRAIN: string[] = ["1.5 Turbo", "2.0 Turbo", "2.4 pa turbo"];
const GMC_YUKON: string[] = ["5.3 V8", "6.2 V8", "3.0 Duramax (dizel)"];
const HAVAL_DARGO_F7: string[] = ["1.5 Turbo", "2.0 Turbo"];
const HAVAL_H2: string[] = ["1.5 pa turbo", "1.5 Turbo"];
const HAVAL_H6: string[] = ["1.5 Turbo", "2.0 Turbo", "1.5 Hibrid"];
const HAVAL_H9: string[] = ["2.0 Turbo (benzinë)", "2.4 Turbo (benzinë)", "2.0 Dizel"];
const HAVAL_JOLION: string[] = ["1.5 pa turbo", "1.5 Turbo", "1.5 Hibrid"];
const HOLDEN_ASTRA: string[] = ["1.4 Turbo", "1.6 pa turbo", "1.6 Turbo", "1.8 pa turbo", "2.0 Turbo (GTC)", "1.7 Dizel", "2.0 CDTi (dizel)"];
const HOLDEN_BARINA: string[] = ["1.2 pa turbo", "1.4 pa turbo", "1.6 pa turbo"];
const HOLDEN_CAPTIVA: string[] = ["2.4 Benzinë", "3.0 V6", "3.2 V6", "2.0 Dizel"];
const HOLDEN_COLORADO: string[] = ["3.6 V6 Benzinë", "2.5 Dizel", "2.8 Dizel"];
const HOLDEN_COMMODORE: string[] = ["3.8 V6 (ECOTEC)", "3.6 V6 (Alloytec)", "2.0 Turbo", "3.0 V6 Turbo", "2.8 V6 Turbo", "5.7 V8 (LS1)", "6.0 V8 (L98)", "6.2 V8 (LS3)", "3.0 Dizel"];
const HOLDEN_CRUZE: string[] = ["1.4 Turbo", "1.6 pa turbo", "1.8 pa turbo", "2.0 Dizel"];
const HOLDEN_HSV: string[] = ["6.2 V8", "6.2 V8 me kompresor (LSA)", "7.0 V8 (LS7)"];
const HOLDEN_MONARO: string[] = ["5.7 V8", "6.0 V8"];
const HOLDEN_STATESMAN: string[] = ["3.8 V6", "3.6 V6", "5.7 V8", "6.0 V8"];
const HOLDEN_TRAX: string[] = ["1.4 Turbo", "1.6 pa turbo", "1.8 pa turbo"];
const HONDA_ACCORD: string[] = ["1.5 VTEC Turbo", "2.0 pa turbo", "2.0 VTEC Turbo", "2.4 pa turbo", "3.5 V6", "2.0 Hibrid", "2.2 i-DTEC (dizel)"];
const HONDA_CITY: string[] = ["1.2 pa turbo", "1.5 pa turbo", "1.5 VTEC Turbo"];
const HONDA_CIVIC: string[] = ["1.0 VTEC Turbo", "1.5 VTEC Turbo", "1.8 i-VTEC", "2.0 i-VTEC", "2.0 Hibrid", "1.6 i-DTEC (dizel)", "2.2 i-DTEC (dizel)"];
const HONDA_CIVIC_SI: string[] = ["2.0 i-VTEC pa turbo (EP3)", "2.4 i-VTEC pa turbo", "1.5 VTEC Turbo (Si)"];
const HONDA_CRV: string[] = ["1.5 VTEC Turbo", "2.0 pa turbo", "2.4 pa turbo", "2.0 Hibrid", "1.6 i-DTEC (dizel)"];
const HONDA_CRZ: string[] = ["1.5 Hibrid (IMA)"];
const HONDA_FRV: string[] = ["1.8 i-VTEC", "2.0 i-VTEC", "2.2 i-CTDi (dizel)"];
const HONDA_HRV: string[] = ["1.5 pa turbo", "1.8 pa turbo", "1.5 Hibrid (e:HEV)", "1.6 i-DTEC (dizel)"];
const HONDA_INTEGRA: string[] = ["1.5 VTEC Turbo", "1.8 pa turbo", "2.0 pa turbo (Type R DC2)", "2.0 VTEC Turbo (Type S)"];
const HONDA_JAZZ: string[] = ["1.2 pa turbo", "1.3 pa turbo", "1.5 pa turbo", "1.5 Hibrid (e:HEV)"];
const HONDA_LEGEND: string[] = ["3.2 V6", "3.5 V6", "2.0 V6 Hibrid (Sport Hibrid SH-AWD)"];
const HONDA_ODYSSEY: string[] = ["2.4 pa turbo", "3.0 V6", "3.5 V6"];
const HONDA_PILOT: string[] = ["3.5 V6"];
const HONDA_PRELUDE: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.2 pa turbo (VTEC)", "2.3 pa turbo"];
const HONDA_RIDGELINE: string[] = ["3.5 V6"];
const HONDA_S2000: string[] = ["2.0 (F20C)", "2.2 (F22C)"];
const HONDA_ZRV: string[] = ["1.5 VTEC Turbo", "2.0 Hibrid (e:HEV)"];
const HUMMER_H1: string[] = ["5.7 V8 Benzinë", "6.2 Dizel V8", "6.5 Dizel V8"];
const HUMMER_H2: string[] = ["6.0 V8", "6.2 V8"];
const HUMMER_H3: string[] = ["2.9 Radhë-5", "3.7 Radhë-5", "5.3 V8 (Alpha)"];
const HYUNDAI_ACCENT: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.5 CRDi (dizel)"];
const HYUNDAI_BAYON: string[] = ["1.0 T-GDi", "1.2 pa turbo"];
const HYUNDAI_COUPE: string[] = ["1.6 pa turbo", "2.0 pa turbo", "2.7 V6"];
const HYUNDAI_ELANTRA_N: string[] = ["1.6 T-GDi", "2.0 MPi", "2.0 T-GDi (N)", "1.6 CRDi (dizel)"];
const HYUNDAI_GENESIS_COUPE: string[] = ["2.0 Turbo", "3.8 V6"];
const HYUNDAI_GETZ: string[] = ["1.1 pa turbo", "1.3 pa turbo", "1.4 pa turbo", "1.5 CRDi (dizel)"];
const HYUNDAI_I10: string[] = ["1.0 pa turbo", "1.1 pa turbo", "1.2 pa turbo"];
const HYUNDAI_I20: string[] = ["1.0 T-GDi", "1.2 pa turbo", "1.4 pa turbo", "1.25 CRDi (dizel)"];
const HYUNDAI_I30: string[] = ["1.0 T-GDi", "1.4 T-GDi", "1.5 T-GDi Hibrid i butë", "1.6 T-GDi", "1.6 CRDi (dizel)"];
const HYUNDAI_I40: string[] = ["1.6 GDi", "2.0 MPi", "1.7 CRDi (dizel)"];
const HYUNDAI_IX20: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.4 CRDi (dizel)", "1.6 CRDi (dizel)"];
const HYUNDAI_IX35: string[] = ["2.0 MPi", "2.0 CRDi (dizel)", "1.7 CRDi (dizel)"];
const HYUNDAI_KONA: string[] = ["1.0 T-GDi", "1.6 T-GDi", "2.0 MPi", "1.6 Hibrid", "1.6 CRDi (dizel)", "Elektrike"];
const HYUNDAI_PALISADE: string[] = ["3.5 V6", "3.8 V6", "2.2 CRDi (dizel)"];
const HYUNDAI_SANTAFE: string[] = ["1.6 Turbo Hibrid / Plug-in Hibrid", "2.0 MPi", "2.4 MPi", "2.5 Turbo", "1.6 CRDi (dizel)", "2.2 CRDi (dizel)"];
const HYUNDAI_SONATA: string[] = ["1.6 T-GDi", "2.0 T-GDi", "2.5 T-GDi", "2.0 Hibrid", "2.2 CRDi (dizel)"];
const HYUNDAI_STARIA: string[] = ["3.5 MPi Benzinë", "2.2 CRDi (dizel)", "1.6 Turbo Hibrid"];
const HYUNDAI_TUCSON: string[] = ["1.6 T-GDi", "1.6 Turbo Hibrid / Plug-in Hibrid", "2.0 MPi", "2.5 MPi", "1.7 CRDi (dizel)", "2.0 CRDi (dizel)"];
const INFINITI_EX: string[] = ["3.5 V6", "3.7 V6", "3.0 Dizel V6"];
const INFINITI_FX: string[] = ["3.5 V6", "3.7 V6", "5.0 V8", "3.0 Dizel V6"];
const INFINITI_G: string[] = ["3.5 V6 (G35)", "3.7 V6 (G37)"];
const INFINITI_M: string[] = ["3.5 V6 (M35)", "3.7 V6 (M37)", "5.6 V8 (M56)", "3.0 Dizel (M30d)"];
const INFINITI_Q30: string[] = ["1.6 Turbo", "2.0 Turbo", "1.5 Dizel", "2.2 Dizel"];
const INFINITI_Q50: string[] = ["2.0 Turbo", "3.0 V6 Twin-Turbo", "3.5 V6 Hibrid", "2.2 Dizel"];
const INFINITI_Q60: string[] = ["2.0 Turbo", "3.7 V6", "3.0 V6 Twin-Turbo (Red Sport)"];
const INFINITI_Q70: string[] = ["3.7 V6", "5.6 V8", "3.5 V6 Hibrid", "2.2 Dizel"];
const INFINITI_QX30: string[] = ["1.6 Turbo", "2.0 Turbo", "1.5 Dizel", "2.2 Dizel"];
const INFINITI_QX50: string[] = ["3.7 V6", "2.0 VC-Turbo", "3.0 Dizel V6"];
const INFINITI_QX55: string[] = ["2.0 VC-Turbo"];
const INFINITI_QX60: string[] = ["3.5 V6", "2.0 Turbo Hibrid"];
const INFINITI_QX70: string[] = ["3.7 V6", "5.0 V8", "3.0 Dizel V6"];
const INFINITI_QX80: string[] = ["5.6 V8", "3.5 V6 Twin-Turbo"];
const ISUZU_DMAX_MUX: string[] = ["1.9 Ddi (dizel)", "3.0 Ddi (dizel)"];
const ISUZU_RODEO: string[] = ["2.5 Dizel", "3.0 Dizel", "3.2 V6 Benzinë"];
const ISUZU_TROOPER: string[] = ["2.8 Dizel", "3.0 Dizel", "3.1 Dizel", "3.5 V6 Benzinë"];
const IVECO_DAILY: string[] = ["2.3 Dizel", "3.0 Dizel"];
const IVECO_EUROCARGO: string[] = ["3.9 Dizel", "5.9 Dizel", "5.9 CNG (dizel / gaz)"];
const IVECO_MASSIF: string[] = ["2.3 Dizel", "3.0 Dizel"];
const JAGUAR_EPACE: string[] = ["2.0 Ingenium Turbo", "2.0 Ingenium (dizel)", "1.5 Plug-in Hibrid", "2.0 Plug-in Hibrid"];
const JAGUAR_FPACE: string[] = ["2.0 Ingenium Turbo", "3.0 V6 me kompresor", "3.0 P400 Hibrid i butë", "2.0 D180 (dizel)", "3.0 V6 (dizel)"];
const JAGUAR_FPACE_SVR: string[] = ["5.0 V8 me kompresor (SVR)"];
const JAGUAR_XJ: string[] = ["2.0 Ingenium Turbo", "4.2 V8 pa turbo", "5.0 V8 pa turbo", "3.0 V6 me kompresor", "5.0 V8 me kompresor", "2.0 D180 (dizel)", "3.0 V6 (dizel)"];
const JAGUAR_XK: string[] = ["4.2 V8 pa turbo", "4.2 V8 me kompresor (XKR)", "5.0 V8 me kompresor (XKR)", "3.0 V6 me kompresor"];
const JAGUAR_STYPE: string[] = ["2.5 V6", "3.0 V6", "4.2 V8", "2.7 Dizel V6"];
const JAGUAR_XTYPE: string[] = ["2.0 V6", "2.5 V6", "3.0 V6", "2.0 Dizel", "2.2 Dizel"];
const JEEP_AVENGER: string[] = ["1.2 Turbo Hibrid", "Elektrike"];
const JEEP_CHEROKEE: string[] = ["2.4 Tigershark", "3.2 Pentastar V6", "2.0 Turbo", "2.0 CRD (dizel)"];
const JEEP_COMMANDER: string[] = ["3.7 V6", "4.7 V8", "5.7 HEMI V8", "3.0 CRD (dizel)"];
const JEEP_COMPASS: string[] = ["1.3 Turbo", "1.3 Turbo Plug-in Hibrid (4xe)", "1.5 Hibrid i butë", "2.0 pa turbo", "2.4 Tigershark", "1.6 Dizel", "2.0 Dizel"];
const JEEP_GLADIATOR: string[] = ["3.6 Pentastar V6", "2.0 Turbo", "3.0 EcoDizel V6"];
const JEEP_GCHEROKEE: string[] = ["3.6 Pentastar V6", "5.7 HEMI V8", "2.0 Turbo Plug-in Hibrid (4xe)", "3.0 EcoDizel V6"];
const JEEP_PATRIOT: string[] = ["2.0 pa turbo", "2.4 Tigershark", "2.0 CRD (dizel)"];
const JEEP_RENEGADE: string[] = ["1.0 Turbo", "1.3 Turbo", "1.5 Hibrid i butë", "1.3 Turbo Plug-in Hibrid (4xe)", "1.6 Dizel", "2.0 Dizel"];
const KIA_CARENS: string[] = ["1.6 pa turbo", "2.0 pa turbo", "1.7 CRDi (dizel)", "2.0 CRDi (dizel)"];
const KIA_CARNIVAL: string[] = ["3.5 V6", "1.6 Turbo Hibrid", "2.2 CRDi (dizel)"];
const KIA_CEED: string[] = ["1.0 T-GDi", "1.4 T-GDi", "1.5 T-GDi", "1.6 T-GDi", "1.6 CRDi (dizel)", "2.0 CRDi (dizel)"];
const KIA_PROCEED_GT: string[] = ["1.6 T-GDi (GT)"];
const KIA_CERATO: string[] = ["1.6 pa turbo", "2.0 pa turbo", "1.6 CRDi (dizel)"];
const KIA_NIRO: string[] = ["1.6 Hibrid", "1.6 Plug-in Hibrid", "Elektrike"];
const KIA_OPTIMA: string[] = ["1.6 T-GDi", "2.0 T-GDi", "2.5 T-GDi", "2.4 pa turbo", "2.0 Hibrid", "1.7 CRDi (dizel)"];
const KIA_PICANTO: string[] = ["1.0 pa turbo", "1.0 Turbo", "1.1 pa turbo", "1.2 pa turbo"];
const KIA_RIO: string[] = ["1.0 T-GDi", "1.2 pa turbo", "1.4 pa turbo", "1.5 CRDi (dizel)"];
const KIA_SELTOS: string[] = ["1.5 pa turbo", "1.6 Turbo", "2.0 pa turbo", "1.4 Turbo", "1.5 CRDi (dizel)"];
const KIA_SORENTO: string[] = ["1.6 Turbo Hibrid / Plug-in Hibrid", "2.5 Turbo", "2.4 pa turbo", "3.5 V6", "2.2 CRDi (dizel)"];
const KIA_SOUL: string[] = ["1.6 pa turbo", "2.0 pa turbo", "1.6 CRDi (dizel)", "Elektrike"];
const KIA_SPORTAGE: string[] = ["1.6 T-GDi", "1.6 Turbo Hibrid / Plug-in Hibrid", "2.0 pa turbo", "2.5 pa turbo", "1.7 CRDi (dizel)", "2.0 CRDi (dizel)"];
const KIA_STINGER: string[] = ["2.0 T-GDi", "3.3 T-GDi V6"];
const KIA_STONIC: string[] = ["1.0 T-GDi", "1.2 pa turbo", "1.4 pa turbo", "1.6 CRDi (dizel)"];
const KIA_TELLURIDE: string[] = ["3.8 V6"];
const KIA_VENGA: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.4 CRDi (dizel)"];
const KOENIGSEGG_50V8TT: string[] = ["5.0 V8 Twin-Turbo"];
const KOENIGSEGG_CCX: string[] = ["4.7 V8 me kompresor"];
const KOENIGSEGG_GEMERA: string[] = ["2.0 3-cilindrash Hibrid (Freevalve)", "5.0 V8 Hibrid"];
const KTM_XBOW: string[] = ["2.0 TFSI (Audi)"];
const KTM_GTXR: string[] = ["2.5 TFSI 5-cilindrash (Audi)"];
const LADA_GRANTA: string[] = ["1.6 pa turbo"];
const LADA_KALINA: string[] = ["1.4 pa turbo", "1.6 pa turbo"];
const LADA_NIVA: string[] = ["1.7 pa turbo", "1.8 pa turbo", "1.9 Dizel"];
const LADA_PRIORA: string[] = ["1.6 pa turbo", "1.8 pa turbo"];
const LADA_VESTA: string[] = ["1.6 pa turbo", "1.8 pa turbo"];
const LADA_XRAY: string[] = ["1.6 pa turbo", "1.8 pa turbo"];
const LAMBO_DIABLO: string[] = ["5.7 V12", "6.0 V12"];
const LAMBO_GALLARDO: string[] = ["5.0 V10", "5.2 V10"];
const LAMBO_MURCI: string[] = ["6.2 V12", "6.5 V12"];
const LAMBO_REVUELTO: string[] = ["6.5 V12 Hibrid"];
const LANCIA_DELTA: string[] = ["1.4 TB", "1.8 TBi", "1.6 MultiJet (dizel)", "1.9 MultiJet (dizel)", "2.0 MultiJet (dizel)"];
const LANCIA_MUSA: string[] = ["1.4 pa turbo", "1.3 MultiJet (dizel)", "1.6 MultiJet (dizel)"];
const LANCIA_PHEDRA: string[] = ["2.0 Benzinë", "2.2 Benzinë", "3.0 V6 Benzinë", "2.0 Dizel", "2.2 Dizel"];
const LANCIA_THESIS: string[] = ["2.0 pa turbo", "2.4 JTD (dizel)", "2.4 V6", "3.0 V6", "3.2 V6"];
const LANCIA_VOYAGER: string[] = ["3.6 V6", "3.8 V6", "2.8 Dizel"];
const LANCIA_YPSILON: string[] = ["0.9 TwinAir Turbo", "1.0 Hibrid i butë", "1.2 pa turbo", "1.4 pa turbo", "1.3 MultiJet (dizel)"];
const LANDROVER_DISCOVERY_SPORT_EVOQUE: string[] = ["2.0 Si4 (turbo benzinë)", "2.0 Ingenium (dizel)", "1.5 Plug-in Hibrid", "2.0 Plug-in Hibrid", "2.0 TD4 (dizel)"];
const LANDROVER_FREELANDER: string[] = ["1.8 Benzinë", "2.5 V6 Benzinë", "2.0 TD (dizel)", "2.2 TD4 (dizel)"];
const LANDROVER_VELAR: string[] = ["2.0 Si4 (turbo benzinë)", "3.0 P400 (hibrid i butë)", "2.0 Plug-in Hibrid", "2.0 D200 (dizel)", "3.0 D250 / D300 (dizel)"];
const LEXUS_CT: string[] = ["1.8 Hibrid"];
const LEXUS_ES: string[] = ["2.0 pa turbo", "2.5 pa turbo", "2.5 Hibrid", "3.5 V6"];
const LEXUS_GS: string[] = ["2.0 Turbo", "2.5 pa turbo", "3.0 V6", "3.5 V6", "3.5 Hibrid", "4.6 V8"];
const LEXUS_GSF: string[] = ["5.0 V8 (GS F)"];
const LEXUS_GX: string[] = ["4.0 V6", "4.6 V8", "3.4 V6 Twin-Turbo"];
const LEXUS_IS: string[] = ["2.0 Turbo", "2.5 pa turbo", "2.5 Hibrid", "3.5 V6", "2.2 Dizel (IS220d)"];
const LEXUS_ISF_RCF: string[] = ["5.0 V8"];
const LEXUS_LC: string[] = ["3.5 V6 Hibrid", "5.0 V8"];
const LEXUS_LS: string[] = ["3.5 V6", "3.5 V6 Twin-Turbo", "3.5 V6 Hibrid", "4.3 V8", "4.6 V8", "5.0 V8 Hibrid"];
const LEXUS_LX: string[] = ["4.7 V8", "5.7 V8", "3.4 V6 Twin-Turbo Hibrid", "4.5 V8 Dizel"];
const LEXUS_NX: string[] = ["2.0 pa turbo", "2.0 Turbo", "2.4 Turbo", "2.5 pa turbo", "2.5 Hibrid", "2.5 Plug-in Hibrid"];
const LEXUS_RC: string[] = ["2.0 Turbo", "3.5 V6", "3.5 Hibrid"];
const LEXUS_RX: string[] = ["2.0 Turbo", "2.4 Turbo Hibrid", "3.5 V6", "3.5 Hibrid", "2.2 Dizel"];
const LEXUS_SC: string[] = ["3.0 Radhë-6", "4.0 V8", "4.3 V8 (SC430)"];
const LEXUS_TX: string[] = ["2.4 Turbo Hibrid", "3.5 V6 Hibrid"];
const LEXUS_UX: string[] = ["2.0 pa turbo", "2.0 Hibrid"];
const LINCOLN_AVIATOR: string[] = ["3.0 V6 Twin-Turbo"];
const LINCOLN_CONTINENTAL: string[] = ["2.0 Turbo", "3.7 V6", "2.7 V6 Twin-Turbo"];
const LINCOLN_CORSAIR: string[] = ["2.0 EcoBoost", "2.3 EcoBoost", "2.5 Hibrid / Plug-in Hibrid"];
const LINCOLN_MKC: string[] = ["2.0 EcoBoost", "2.3 EcoBoost"];
const LINCOLN_MKS_MKT_MKX: string[] = ["3.7 V6", "3.5 EcoBoost V6", "2.7 EcoBoost V6", "2.0 EcoBoost"];
const LINCOLN_MKZ: string[] = ["2.0 EcoBoost", "3.0 V6 Twin-Turbo", "2.0 Hibrid"];
const LINCOLN_NAUTILUS: string[] = ["2.0 Turbo", "2.7 V6 Twin-Turbo", "2.0 Hibrid"];
const LINCOLN_NAVIGATOR: string[] = ["5.4 V8", "3.5 EcoBoost V6"];
const LOTUS_ELISE_EXIGE: string[] = ["1.6 pa turbo (Toyota)", "1.8 pa turbo (Toyota 1ZZ)", "1.8 me kompresor (Toyota 2ZZ)", "3.5 V6 me kompresor (Exige)"];
const LOTUS_EMIRA: string[] = ["2.0 Turbo (AMG)", "3.5 V6 me kompresor"];
const LOTUS_ESPRIT: string[] = ["2.0 Turbo Radhë-4", "2.2 Turbo Radhë-4", "3.5 V8 Twin-Turbo"];
const LOTUS_EUROPA: string[] = ["2.0 Turbo (Opel)"];
const LOTUS_EVORA: string[] = ["3.5 V6 pa turbo", "3.5 V6 me kompresor"];
const LYNK_SMALL: string[] = ["1.5 Turbo", "1.5 Plug-in Hibrid", "2.0 Turbo"];
const LYNK_02_06: string[] = ["1.5 Turbo", "2.0 Turbo", "1.5 Hibrid / Plug-in Hibrid", "Elektrike"];
const LYNK_09: string[] = ["2.0 Turbo", "2.0 Turbo Hibrid (Plug-in Hibrid)"];
const MAHINDRA_BOLERO: string[] = ["1.5 Dizel", "2.2 Dizel (mHawk)", "2.5 Dizel"];
const MAHINDRA_PICKUP_SCORPIO: string[] = ["2.2 Dizel (mHawk)", "2.5 Dizel", "2.0 Turbo Benzinë (mStallion)"];
const MAHINDRA_THAR: string[] = ["2.0 Turbo Benzinë (mStallion)", "1.5 Dizel", "2.2 Dizel (mHawk)"];
const MAHINDRA_XUV300: string[] = ["1.2 Turbo Benzinë (mStallion)", "1.5 Dizel"];
const MAHINDRA_XUV500_700: string[] = ["2.2 Dizel (mHawk)", "2.0 Turbo Benzinë (mStallion)"];
const MAN_TGE: string[] = ["2.0 TDI (dizel)"];
const MASERATI_3200: string[] = ["3.2 V8 Twin-Turbo", "4.2 V8 pa turbo"];
const MASERATI_GHIBLI_QUATTRO: string[] = ["2.0 Turbo", "3.0 V6 Twin-Turbo", "3.8 V8 Twin-Turbo (Trofeo)", "4.2 V8 pa turbo", "4.7 V8 pa turbo", "3.0 V6 Dizel"];
const MASERATI_GRANCABRIO_GRANTURISMO: string[] = ["4.2 V8 pa turbo", "4.7 V8 pa turbo", "3.8 V8 Twin-Turbo"];
const MASERATI_GRECALE: string[] = ["2.0 Hibrid i butë", "3.0 V6 Twin-Turbo (Trofeo)", "Elektrike"];
const MASERATI_LEVANTE: string[] = ["3.0 V6 Twin-Turbo", "3.8 V8 Twin-Turbo", "3.0 V6 Dizel"];
const MASERATI_MC20: string[] = ["3.0 V6 Twin-Turbo (Nettuno)"];
const MAZDA_2: string[] = ["1.3 pa turbo", "1.5 Skyactiv-G", "1.5 Skyactiv-D (dizel)"];
const MAZDA_3: string[] = ["1.5 Skyactiv-G", "1.6 pa turbo", "2.0 Skyactiv-G", "2.5 Skyactiv-G", "2.0 Hibrid i butë", "1.5 Skyactiv-D (dizel)", "2.2 Skyactiv-D (dizel)"];
const MAZDA_5: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.5 pa turbo", "2.0 Dizel"];
const MAZDA_6: string[] = ["1.8 pa turbo", "2.0 Skyactiv-G", "2.5 Skyactiv-G", "2.5 Turbo Skyactiv-G", "3.0 V6", "2.0 Dizel", "2.2 Skyactiv-D (dizel)"];
const MAZDA_BT50: string[] = ["2.5 Benzinë", "2.2 Dizel", "3.0 Dizel", "3.2 Dizel"];
const MAZDA_CX3: string[] = ["1.5 Skyactiv-G", "2.0 Skyactiv-G", "1.5 Skyactiv-D (dizel)"];
const MAZDA_CX30: string[] = ["1.5 Skyactiv-G", "2.0 Skyactiv-G Hibrid i butë", "2.5 Skyactiv-G", "2.5 Turbo Skyactiv-G"];
const MAZDA_CX5: string[] = ["2.0 Skyactiv-G", "2.5 Skyactiv-G", "2.5 Turbo Skyactiv-G", "2.2 Skyactiv-D (dizel)"];
const MAZDA_CX50: string[] = ["2.5 Skyactiv-G", "2.5 Turbo Skyactiv-G", "2.5 Hibrid"];
const MAZDA_CX60_CX80_CX90: string[] = ["3.3 Radhë-6 Benzinë (Skyactiv-G)", "3.3 Radhë-6 Dizel (Skyactiv-D)", "2.5 Plug-in Hibrid"];
const MAZDA_CX8: string[] = ["2.5 Skyactiv-G", "2.5 Turbo Skyactiv-G", "2.2 Skyactiv-D (dizel)"];
const MAZDA_CX9: string[] = ["3.7 V6", "2.5 Turbo Skyactiv-G"];
const MAZDA_RX7: string[] = ["1.3 Motor rrotullues 13B pa turbo", "1.3 Motor rrotullues 13B Twin-Turbo"];
const MAZDA_RX8: string[] = ["1.3 Motor rrotullues Renesis (13B-MSP)"];
const MCLAREN_38: string[] = ["3.8 V8 Twin-Turbo"];
const MCLAREN_40: string[] = ["4.0 V8 Twin-Turbo"];
const MCLAREN_ARTURA_P1: string[] = ["3.0 V6 Hibrid Twin-Turbo", "3.8 V8 Hibrid Twin-Turbo (P1)"];
const MCLAREN_P1: string[] = ["3.8 V8 Hibrid Twin-Turbo (P1)"];
const MERC_A_B_CLA_GLA_GLB: string[] = ["1.3 (M282 turbo benzinë)", "1.6 (M270 turbo benzinë)", "2.0 (M260 / M274 turbo benzinë)", "1.5 (OM608 dizel)", "2.0 (OM654 dizel)"];
const MERC_C_E: string[] = ["1.5 (M264 turbo benzinë)", "1.6 (M270 turbo benzinë)", "1.8 (M271 turbo benzinë)", "2.0 (M274 turbo benzinë)", "3.0 V6 (M276)", "3.5 V6 (M276)", "2.0 (OM654 dizel)", "2.1 (OM651 dizel)", "3.0 V6 (OM642 dizel)", "3.0 (OM656 dizel)", "2.0 Plug-in Hibrid"];
const MERC_CL: string[] = ["3.5 V6 (M276)", "4.7 V8 Bi-Turbo (M278)", "5.5 V8 Bi-Turbo (M157)", "6.0 V12 Bi-Turbo"];
const MERC_CLK: string[] = ["1.8 (M271 turbo benzinë)", "2.0 (M111)", "3.0 V6 (M272)", "3.2 V6 (M112)", "3.5 V6 (M272)", "5.0 V8 (M113)", "5.4 V8 (M113 AMG)", "2.2 (OM646 dizel)", "2.7 (OM647 dizel)", "3.2 (OM648 dizel)"];
const MERC_CLS: string[] = ["1.8 (M271 turbo benzinë)", "3.5 V6 (M272)", "4.7 V8 Bi-Turbo", "5.5 V8 Bi-Turbo", "3.0 (M256 radhë-6 turbo)", "2.0 (OM654 dizel)", "3.0 V6 (OM642 dizel)"];
const MERC_CLS_AMG: string[] = ["3.0 (M256 radhë-6, CLS53)", "4.0 V8 Bi-Turbo (M177, CLS63)", "5.5 V8 Bi-Turbo (M157, CLS63)"];
const MERC_G: string[] = ["3.0 (M256 radhë-6 turbo)", "4.0 V8 Bi-Turbo (M176)", "2.9 (OM656 dizel)", "3.0 (OM642 dizel)"];
const MERC_GLC: string[] = ["2.0 (M274 turbo benzinë)", "3.0 V6 (M276)", "2.0 Plug-in Hibrid", "2.0 (OM654 dizel)", "2.2 (OM651 dizel)", "3.0 (OM656 dizel)"];
const MERC_GLC_AMG: string[] = ["3.0 V6 Bi-Turbo (GLC43)", "2.0 Hibrid Turbo (GLC63 S E Performance)"];
const MERC_GLE: string[] = ["2.0 (M274 turbo benzinë)", "3.0 (M256 radhë-6 turbo)", "4.0 V8 Bi-Turbo", "2.0 Plug-in Hibrid", "3.0 (OM656 dizel)"];
const MERC_GLE_AMG: string[] = ["3.0 (M256 radhë-6 hibrid, GLE53)", "4.0 V8 Bi-Turbo (M177, GLE63)"];
const MERC_GLA_AMG: string[] = ["2.0 AMG (M139 turbo benzinë)", "2.0 (M260 turbo benzinë)"];
const MERC_CLA_AMG: string[] = ["2.0 AMG (M139 turbo benzinë)", "2.0 (M260 turbo benzinë)"];
const MERC_GLK_ML: string[] = ["2.5 V6 (M272)", "3.0 V6 (M272 / M276)", "3.5 V6 (M272)", "4.6 V8 (M278)", "5.5 V8 (M273)", "2.2 (OM651 dizel)", "3.0 V6 (OM642 dizel)"];
const MERC_GLS_R: string[] = ["3.0 (M256 radhë-6 turbo)", "3.5 V6 (M272)", "4.7 V8 Bi-Turbo", "5.5 V8 Bi-Turbo", "3.0 (OM656 dizel)"];
const MERC_S: string[] = ["2.0 Plug-in Hibrid", "3.0 (M256 radhë-6 turbo)", "3.0 V6 (M276)", "3.5 V6 (M272)", "4.0 V8 Bi-Turbo", "4.7 V8 Bi-Turbo", "5.5 V8 Bi-Turbo", "6.0 V12 Bi-Turbo", "2.2 (OM651 dizel)", "3.0 (OM656 dizel)"];
const MERC_S_AMG: string[] = ["4.0 V8 Bi-Turbo (S63)", "5.5 V8 Bi-Turbo (S63)", "6.0 V12 Bi-Turbo (S65)"];
const MERC_SL: string[] = ["2.0 (M274 turbo benzinë)", "3.0 (M256 radhë-6 turbo)", "3.5 V6 (M272)", "4.7 V8 Bi-Turbo", "5.5 V8 Bi-Turbo", "6.0 V12 Bi-Turbo"];
const MERC_SLK_SLC: string[] = ["1.8 (M271 turbo benzinë)", "2.0 (M274 turbo benzinë)", "3.5 V6 (M272)", "5.4 V8 (M113, SLK55)", "5.5 V8 (M152, SLC43)", "2.2 (OM651 dizel)"];
const MERC_SPRINTER: string[] = ["2.0 (OM654 dizel)", "2.2 (OM651 dizel)", "3.0 V6 (OM642 dizel)", "1.8 Benzinë", "3.5 V6 Benzinë"];
const MERC_VCLASS_VITO: string[] = ["3.5 V6 Benzinë (M272)", "2.0 (M274 benzinë)", "2.2 (OM651 dizel)", "3.0 (OM642 dizel)", "2.0 (OM654 dizel)"];
const MERC_XCLASS: string[] = ["2.5 Benzinë", "2.3 (OM699 dizel)", "3.0 V6 (OM642 dizel)"];
const MERCURY_COUGAR: string[] = ["2.0 pa turbo", "2.5 V6"];
const MERCURY_GRAND_MARQUIS: string[] = ["4.6 V8"];
const MERCURY_MARINER_MILAN: string[] = ["2.3 pa turbo", "2.5 pa turbo", "3.0 V6", "2.0 EcoBoost", "2.5 Hibrid"];
const MERCURY_MOUNTAINEER: string[] = ["4.0 V6", "4.6 V8"];
const MG_GS: string[] = ["1.5 Turbo", "2.0 pa turbo", "1.8 Dizel"];
const MG_HS: string[] = ["1.5 Turbo", "2.0 Turbo", "1.5 Plug-in Hibrid"];
const MG_3: string[] = ["1.0 pa turbo", "1.5 pa turbo", "1.5 Hibrid"];
const MG_5: string[] = ["1.5 pa turbo", "Elektrike (MG5 EV)"];
const MG_6: string[] = ["1.5 Turbo", "1.8 pa turbo", "1.9 Dizel"];
const MG_7: string[] = ["1.5 Turbo", "2.0 Turbo"];
const MG_TF: string[] = ["1.6 pa turbo", "1.8 pa turbo"];
const MG_ZR: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "2.0 Dizel"];
const MG_ZS: string[] = ["1.0 Turbo", "1.5 pa turbo", "1.5 Hibrid", "Elektrike (ZS EV)"];
const MG_ZT: string[] = ["1.8 Turbo", "2.5 V6", "4.6 V8 (260)", "2.0 Dizel (CDTi)"];
const MINI_CLUBMAN_CONVERTIBLE: string[] = ["1.5 Turbo (3-cilindrash, Cooper)", "1.6 Turbo (Cooper S / JCW)", "2.0 Turbo (Cooper S / JCW all4)", "1.6 Benzinë (Cooper, R55/R57)", "1.5 Dizel (Cooper D)", "1.6 Dizel (Cooper D, R55/R57)", "2.0 Dizel (Cooper SD)"];
const MINI_COUNTRYMAN: string[] = ["1.5 Turbo (3-cilindrash)", "1.6 Turbo (Cooper S)", "2.0 Turbo (Cooper S / JCW)", "1.6 Benzinë", "1.6 Dizel (Cooper D)", "2.0 Dizel (Cooper SD)", "1.5 Plug-in Hibrid (Cooper SE Countryman)", "Elektrike (Cooper SE)"];
const MINI_COUPE_ROADSTER_PACEMAN: string[] = ["1.6 Benzinë", "1.6 Turbo (Cooper S)", "1.6 Dizel (Cooper SD)"];
const MINI_HATCH: string[] = ["1.2 Turbo (One)", "1.5 Turbo (3-cilindrash)", "1.6 Turbo (Cooper S)", "2.0 Turbo (Cooper S)", "1.6 Benzinë", "1.5 Dizel (Cooper D)", "2.0 Dizel (Cooper SD)"];
const MITSU_3000GT: string[] = ["3.0 V6 pa turbo", "3.0 V6 Twin-Turbo"];
const MITSU_ASX: string[] = ["1.0 Turbo", "1.3 Turbo Hibrid i butë", "1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "1.5 Dizel", "2.2 Dizel", "2.0 Plug-in Hibrid", "1.6 Hibrid"];
const MITSU_COLT: string[] = ["1.0 pa turbo", "1.1 pa turbo", "1.3 pa turbo", "1.5 pa turbo", "1.5 Dizel"];
const MITSU_ECLIPSE: string[] = ["2.0 pa turbo", "2.4 pa turbo", "3.8 V6"];
const MITSU_ECLIPSE_CROSS: string[] = ["1.5 Turbo", "2.0 pa turbo", "2.2 Dizel"];
const MITSU_GALANT: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.4 pa turbo", "2.5 V6", "3.0 V6", "2.0 Dizel"];
const MITSU_GRANDIS: string[] = ["2.0 pa turbo", "2.4 pa turbo", "2.0 Dizel"];
const MITSU_L200: string[] = ["2.4 Benzinë", "2.0 Dizel", "2.4 Dizel", "2.5 Dizel"];
const MITSU_LANCER: string[] = ["1.3 pa turbo", "1.5 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.4 pa turbo", "1.8 Dizel"];
const MITSU_MIRAGE: string[] = ["1.0 pa turbo", "1.1 pa turbo", "1.2 pa turbo"];
const MITSU_OUTLANDER: string[] = ["2.0 pa turbo", "2.4 pa turbo", "2.5 Turbo", "3.0 V6", "2.2 Dizel", "2.4 Plug-in Hibrid"];
const MITSU_PAJERO: string[] = ["2.4 Benzinë", "3.0 V6 Benzinë", "3.5 V6 Benzinë", "3.8 V6 Benzinë", "2.5 Dizel", "2.8 Dizel", "3.2 Dizel"];
const MORGAN_AERO8: string[] = ["4.4 V8 (BMW)", "4.8 V8 (BMW)"];
const MORGAN_PLUSFOUR: string[] = ["2.0 Turbo (BMW)"];
const MORGAN_PLUSSIX: string[] = ["3.0 Radhë-6 Turbo (BMW)"];
const MORGAN_PLUS4: string[] = ["1.6 pa turbo (Ford)", "2.0 pa turbo (Ford Duratec)"];
const MORGAN_PLUS8: string[] = ["4.8 V8 (BMW)"];
const MORGAN_ROADSTER: string[] = ["3.0 V6 (Ford)", "3.7 V6 (Ford)"];
const NISSAN_400Z: string[] = ["3.0 V6 Twin-Turbo (400Z)"];
const NISSAN_ALMERA: string[] = ["1.5 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "1.5 dCi (dizel)"];
const NISSAN_ALTIMA: string[] = ["2.5 pa turbo", "3.5 V6", "2.0 VC-Turbo"];
const NISSAN_ARMADA_TITAN: string[] = ["5.6 V8", "5.0 V8 Dizel (Titan)"];
const NISSAN_CUBE: string[] = ["1.5 pa turbo", "1.6 pa turbo", "1.8 pa turbo"];
const NISSAN_FRONTIER: string[] = ["2.5 Benzinë", "3.3 V6", "4.0 V6", "2.3 dCi (dizel)", "2.5 Dizel"];
const NISSAN_JUKE: string[] = ["1.2 DIG-T", "1.6 DIG-T", "1.6 pa turbo", "1.5 dCi (dizel)", "1.6 Hibrid"];
const NISSAN_MAXIMA: string[] = ["3.0 V6", "3.5 V6", "4.0 V6"];
const NISSAN_MICRA: string[] = ["0.9 Turbo", "1.0 pa turbo", "1.0 Turbo", "1.2 pa turbo", "1.5 dCi (dizel)"];
const NISSAN_MURANO: string[] = ["3.5 V6", "2.5 Hibrid"];
const NISSAN_NOTE: string[] = ["1.2 pa turbo", "1.2 me kompresor", "1.5 dCi (dizel)", "1.6 e-Power Hibrid"];
const NISSAN_NV: string[] = ["1.6 Benzinë", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "2.3 dCi (dizel)"];
const NISSAN_PATHFINDER: string[] = ["3.5 V6", "4.0 V6", "2.5 Hibrid", "2.5 Dizel"];
const NISSAN_PATROL: string[] = ["2.8 Dizel", "3.0 Dizel", "4.0 Radhë-6 Benzinë", "4.2 Dizel", "4.8 Radhë-6 Benzinë", "5.6 V8"];
const NISSAN_PRIMASTAR: string[] = ["2.0 Benzinë", "2.0 Dizel", "2.5 Dizel"];
const NISSAN_PRIMERA: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.2 Dizel"];
const NISSAN_PULSAR: string[] = ["1.2 DIG-T", "1.6 DIG-T", "1.5 dCi (dizel)"];
const NISSAN_ROGUE_XTRAIL: string[] = ["2.0 pa turbo", "2.5 pa turbo", "1.5 VC-Turbo Hibrid (e-Power)", "2.0 Dizel", "1.6 Dizel"];
const NISSAN_SENTRA: string[] = ["1.8 pa turbo", "2.0 pa turbo", "1.6 Turbo (Nismo)", "2.5 pa turbo"];
const NISSAN_SILVIA: string[] = ["1.8 Turbo (CA18DET)", "2.0 Turbo (SR20DET)"];
const NISSAN_SKYLINE: string[] = ["2.0 pa turbo", "2.5 pa turbo", "3.0 pa turbo", "3.5 V6", "2.6 Twin-Turbo (RB26)"];
const NISSAN_TERRANO: string[] = ["1.6 pa turbo", "2.0 pa turbo", "2.4 pa turbo", "2.7 Dizel", "3.0 Dizel"];
const OPEL_ADAM: string[] = ["1.0 Turbo", "1.2 pa turbo", "1.4 pa turbo", "1.4 Turbo"];
const OPEL_AGILA: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.3 CDTi (dizel)"];
const OPEL_ANTARA: string[] = ["2.4 pa turbo", "3.0 V6", "3.2 V6", "2.2 CDTi (dizel)"];
const OPEL_ASTRA: string[] = ["1.2 Turbo", "1.4 Turbo", "1.6 pa turbo", "1.6 Turbo", "1.8 pa turbo", "1.3 CDTi (dizel)", "1.5 CDTi (dizel)", "1.6 CDTi (dizel)", "1.7 CDTi (dizel)", "2.0 CDTi (dizel)", "1.6 Plug-in Hibrid"];
const OPEL_CASCADA: string[] = ["1.4 Turbo", "1.6 Turbo", "2.0 CDTi (dizel)"];
const OPEL_COMBO: string[] = ["1.4 pa turbo", "1.2 Turbo", "1.3 CDTi (dizel)", "1.5 CDTi (dizel)", "1.6 CDTi (dizel)", "Elektrike"];
const OPEL_CORSA: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.2 Turbo", "1.4 pa turbo", "1.4 Turbo", "1.3 CDTi (dizel)", "1.5 CDTi (dizel)", "Elektrike"];
const OPEL_CROSSLAND: string[] = ["1.2 pa turbo", "1.2 Turbo", "1.5 CDTi (dizel)"];
const OPEL_FRONTERA: string[] = ["1.2 Turbo Hibrid i butë", "2.4 Benzinë", "3.2 V6 Benzinë", "2.2 Dizel"];
const OPEL_GRANDLAND: string[] = ["1.2 Turbo", "1.6 Plug-in Hibrid", "1.5 CDTi (dizel)", "1.6 CDTi (dizel)"];
const OPEL_GT: string[] = ["1.9 pa turbo", "2.0 Turbo", "2.4 pa turbo"];
const OPEL_INSIGNIA: string[] = ["1.4 Turbo", "1.6 Turbo", "1.8 pa turbo", "2.0 Turbo", "1.6 CDTi (dizel)", "2.0 CDTi (dizel)", "2.2 CDTi (dizel)"];
const OPEL_INSIGNIA_OPC: string[] = ["2.8 V6 Turbo (OPC)", "2.0 Turbo (GSi)"];
const OPEL_KARL: string[] = ["1.0 pa turbo"];
const OPEL_MERIVA: string[] = ["1.4 Turbo", "1.4 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "1.3 CDTi (dizel)", "1.7 CDTi (dizel)"];
const OPEL_MOKKA: string[] = ["1.2 Turbo", "1.4 Turbo", "1.6 pa turbo", "1.8 pa turbo", "1.5 CDTi (dizel)", "1.6 CDTi (dizel)", "1.7 CDTi (dizel)", "Elektrike"];
const OPEL_MOVANO: string[] = ["1.9 Dizel", "2.2 Dizel", "2.3 CDTi (dizel)", "2.5 Dizel"];
const OPEL_OMEGA: string[] = ["2.0 pa turbo", "2.2 pa turbo", "2.5 V6", "3.0 V6", "3.2 V6", "2.2 Dizel (Dti)", "2.5 Dizel (TD)"];
const OPEL_SIGNUM: string[] = ["1.8 pa turbo", "2.2 pa turbo", "2.0 Turbo", "3.2 V6", "1.9 CDTi (dizel)", "2.2 CDTi (dizel)"];
const OPEL_TIGRA: string[] = ["1.4 pa turbo", "1.8 pa turbo", "1.3 CDTi (dizel)"];
const OPEL_VECTRA: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.2 pa turbo", "2.5 V6", "3.2 V6", "1.9 CDTi (dizel)", "2.2 CDTi (dizel)"];
const OPEL_VIVARO: string[] = ["2.0 Benzinë", "1.9 Dizel (dCi)", "2.5 Dizel (dCi)", "1.6 CDTi (dizel)", "2.0 CDTi (dizel)", "Elektrike"];
const OPEL_ZAFIRA: string[] = ["1.4 Turbo", "1.6 pa turbo", "1.6 Turbo", "1.8 pa turbo", "2.0 Turbo", "2.2 pa turbo", "1.7 CDTi (dizel)", "1.9 CDTi (dizel)", "2.0 CDTi (dizel)"];
const PAGANI_60V12TT: string[] = ["6.0 V12 Twin-Turbo"];
const PAGANI_ZONDA: string[] = ["6.0 V12 pa turbo", "7.3 V12 pa turbo"];
const PEUGEOT_107_108: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.4 HDi (dizel)"];
const PEUGEOT_206: string[] = ["1.1 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "2.0 pa turbo (GTi)", "1.4 HDi (dizel)", "1.6 HDi (dizel)", "2.0 HDi (dizel)"];
const PEUGEOT_207: string[] = ["1.4 pa turbo", "1.6 pa turbo", "1.6 THP", "1.4 HDi (dizel)", "1.6 HDi (dizel)"];
const PEUGEOT_208: string[] = ["1.0 pa turbo", "1.2 PureTech", "1.6 pa turbo", "1.4 HDi (dizel)", "1.5 BlueHDi (dizel)", "Elektrike"];
const PEUGEOT_301: string[] = ["1.2 pa turbo", "1.6 pa turbo", "1.6 BlueHDi (dizel)"];
const PEUGEOT_307: string[] = ["1.4 pa turbo", "1.6 pa turbo", "2.0 pa turbo", "1.6 HDi (dizel)", "2.0 HDi (dizel)"];
const PEUGEOT_308: string[] = ["1.2 PureTech", "1.6 pa turbo", "1.6 THP", "1.6 Plug-in Hibrid", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)", "Elektrike"];
const PEUGEOT_407: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.2 pa turbo", "3.0 V6", "1.6 HDi (dizel)", "2.0 HDi (dizel)", "2.2 HDi (dizel)"];
const PEUGEOT_408: string[] = ["1.2 PureTech", "1.6 THP", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)"];
const PEUGEOT_508: string[] = ["1.6 THP", "1.8 pa turbo", "2.0 pa turbo", "1.6 Plug-in Hibrid", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)", "2.2 HDi (dizel)"];
const PEUGEOT_508PSE: string[] = ["1.6 Plug-in Hibrid (508 PSE)"];
const PEUGEOT_807: string[] = ["2.0 pa turbo", "2.2 pa turbo", "3.0 V6", "2.0 HDi (dizel)", "2.2 HDi (dizel)"];
const PEUGEOT_2008: string[] = ["1.2 PureTech", "1.6 pa turbo", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "Elektrike"];
const PEUGEOT_3008: string[] = ["1.2 PureTech", "1.6 THP", "1.6 Plug-in Hibrid", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)", "Elektrike"];
const PEUGEOT_4007: string[] = ["2.4 pa turbo", "3.0 V6", "2.2 HDi (dizel)"];
const PEUGEOT_4008: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "1.6 BlueHDi (dizel)", "2.2 Dizel"];
const PEUGEOT_5008: string[] = ["1.2 PureTech", "1.6 THP", "1.6 Hibrid / Plug-in Hibrid", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "2.0 BlueHDi (dizel)"];
const PEUGEOT_BOXER_EXPERT_TRAVELLER: string[] = ["2.0 Dizel", "2.2 Dizel", "3.0 Dizel", "1.6 Dizel", "Elektrike"];
const PEUGEOT_PARTNER_RIFTER: string[] = ["1.2 PureTech", "1.6 Benzinë", "1.5 BlueHDi (dizel)", "1.6 BlueHDi (dizel)", "Elektrike"];
const POLESTAR_1: string[] = ["2.0 Twin-Engine Plug-in Hibrid"];
const POLESTAR_VOLVO_PE: string[] = ["2.0 Twin-Charged Plug-in Hibrid (T8)"];
const PONTIAC_BONNEVILLE: string[] = ["3.8 V6", "4.0 V6", "4.6 V8"];
const PONTIAC_FIREBIRD: string[] = ["2.8 V6", "3.1 V6", "3.4 V6", "3.8 V6", "5.0 V8", "5.7 V8"];
const PONTIAC_G6: string[] = ["2.4 pa turbo", "2.0 Turbo", "3.5 V6", "3.9 V6"];
const PONTIAC_G8: string[] = ["3.6 V6", "6.0 V8", "6.2 V8 (GXP)"];
const PONTIAC_GRANDAM: string[] = ["2.4 pa turbo", "3.1 V6", "3.3 V6", "3.4 V6"];
const PONTIAC_GRANDPRIX: string[] = ["3.1 V6", "3.8 V6", "3.8 V6 me kompresor", "5.3 V8"];
const PONTIAC_GTO: string[] = ["6.5 V8 (original GTO)", "5.7 V8 (LS1)", "6.0 V8 (LS2)"];
const PONTIAC_SOLSTICE: string[] = ["2.4 pa turbo", "2.0 Turbo (GXP)"];
const PONTIAC_VIBE: string[] = ["1.8 pa turbo", "2.4 pa turbo"];
const PORSCHE_911_CARRERA: string[] = ["3.4 Flat-6 pa turbo (Carrera)", "3.6 Flat-6 pa turbo (Carrera)", "3.8 Flat-6 pa turbo (Carrera S)", "3.0 Flat-6 Twin-Turbo (992 Carrera)"];
const PORSCHE_918: string[] = ["4.6 V8 Hibrid"];
const PORSCHE_BOXSTER_OLD: string[] = ["2.5 Flat-6 pa turbo", "2.7 Flat-6 pa turbo", "2.9 Flat-6 pa turbo", "3.2 Flat-6 pa turbo", "3.4 Flat-6 pa turbo"];
const PORSCHE_CAYMAN_OLD: string[] = ["2.7 Flat-6 pa turbo", "2.9 Flat-6 pa turbo", "3.4 Flat-6 pa turbo"];
const PROTON_EXORA: string[] = ["1.6 pa turbo", "1.6 Turbo (CPS / CamPro)"];
const PROTON_GEN2_PERSONA: string[] = ["1.6 pa turbo", "1.3 pa turbo", "1.5 pa turbo"];
const PROTON_IRIZ_SAGA: string[] = ["1.3 pa turbo", "1.5 pa turbo", "1.6 pa turbo"];
const PROTON_PREVE: string[] = ["1.6 pa turbo", "1.6 Turbo"];
const PROTON_SATRIA: string[] = ["1.3 pa turbo", "1.6 pa turbo"];
const PROTON_SUPRIMA: string[] = ["1.6 Turbo"];
const PROTON_X50: string[] = ["1.5 Turbo"];
const PROTON_X70: string[] = ["1.5 Turbo", "1.8 Turbo"];
const PROTON_X90: string[] = ["1.5 Turbo Hibrid i butë"];
const RAM_2500_3500: string[] = ["5.7 HEMI V8", "6.4 HEMI V8", "6.7 Cummins Dizel"];
const RAM_PROMASTER: string[] = ["3.6 Pentastar V6", "3.0 EcoDizel"];
const RENAULT_ARKANA: string[] = ["1.3 TCe Hibrid i butë", "1.6 Hibrid (E-Tech)"];
const RENAULT_AUSTRAL_SYMBIOZ: string[] = ["1.2 Hibrid i butë", "1.2 Full Hibrid (E-Tech)"];
const RENAULT_CAPTUR: string[] = ["0.9 TCe", "1.0 TCe", "1.2 TCe", "1.3 TCe Hibrid i butë", "1.5 dCi (dizel)", "1.6 Hibrid (E-Tech)"];
const RENAULT_CLIO: string[] = ["0.9 TCe", "1.0 TCe", "1.2 pa turbo / TCe", "1.3 TCe Hibrid i butë", "1.5 dCi (dizel)", "1.6 Hibrid (E-Tech)", "1.0 Benzinë/Gaz (LPG)"];
const RENAULT_ESPACE_SCENIC: string[] = ["1.2 TCe", "1.4 TCe", "1.6 pa turbo / TCe", "1.8 pa turbo", "2.0 pa turbo", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "1.9 dCi (dizel)", "2.0 dCi (dizel)", "1.6 Hibrid (E-Tech)"];
const RENAULT_FLUENCE: string[] = ["1.6 pa turbo", "2.0 pa turbo", "1.5 dCi (dizel)"];
const RENAULT_GRAND_SCENIC: string[] = ["1.2 TCe", "1.4 TCe", "1.6 pa turbo", "2.0 pa turbo", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "1.9 dCi (dizel)"];
const RENAULT_KADJAR_ARKANA2: string[] = ["1.2 TCe", "1.6 pa turbo", "1.6 TCe", "1.5 dCi (dizel)", "1.7 dCi (dizel)"];
const RENAULT_KANGOO: string[] = ["1.2 TCe", "1.6 pa turbo", "1.5 dCi (dizel)", "1.6 Dizel"];
const RENAULT_KOLEOS: string[] = ["2.0 pa turbo", "2.5 pa turbo", "1.6 dCi (dizel)", "2.0 dCi (dizel)"];
const RENAULT_LAGUNA: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo / Turbo", "3.0 V6", "1.5 dCi (dizel)", "1.9 dCi (dizel)", "2.0 dCi (dizel)", "2.2 dCi (dizel)"];
const RENAULT_LATITUDE: string[] = ["1.8 pa turbo", "2.0 Turbo", "2.5 V6", "2.0 dCi (dizel)", "3.0 dCi (dizel)"];
const RENAULT_MASTER: string[] = ["2.3 dCi (dizel)"];
const RENAULT_MEGANE: string[] = ["0.9 TCe", "1.2 TCe", "1.3 TCe", "1.6 pa turbo", "2.0 pa turbo", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "1.9 dCi (dizel)", "1.6 Plug-in Hibrid (E-Tech)"];
const RENAULT_MODUS: string[] = ["1.2 pa turbo / TCe", "1.4 pa turbo", "1.6 pa turbo", "1.5 dCi (dizel)"];
const RENAULT_RAFALE: string[] = ["1.2 Hibrid i butë", "1.2 Plug-in Hibrid (E-Tech)"];
const RENAULT_TALISMAN: string[] = ["1.6 TCe", "1.8 TCe", "2.0 pa turbo", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "2.0 Blue dCi (dizel)"];
const RENAULT_TRAFIC: string[] = ["2.0 Benzinë", "1.9 dCi (dizel)", "2.5 dCi (dizel)", "1.6 dCi (dizel)", "2.0 dCi (dizel)", "Elektrike"];
const RENAULT_TWINGO: string[] = ["1.0 pa turbo", "1.1 pa turbo", "1.2 pa turbo", "0.9 TCe", "Elektrike"];
const RENAULT_VELSATIS: string[] = ["2.0 Turbo", "3.0 V6 Benzinë", "3.5 V6 Benzinë", "2.2 dCi (dizel)", "3.0 dCi (dizel)"];
const ROLLS_V12TT: string[] = ["6.75 V12 Twin-Turbo"];
const ROLLS_GHOST: string[] = ["6.6 V12 Twin-Turbo", "6.75 V12 Twin-Turbo"];
const ROLLS_SERAPH: string[] = ["5.4 V12 pa turbo"];
const ROVER_25_45: string[] = ["1.1 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.0 Dizel (L-Series)"];
const ROVER_75: string[] = ["1.8 pa turbo", "2.0 V6", "2.5 V6", "4.6 V8", "2.0 Dizel (CDTi)"];
const ROVER_TF: string[] = ["1.6 pa turbo (K-Series)", "1.8 pa turbo (K-Series)", "1.8 VVC (K-Series)"];
const SAAB_93: string[] = ["1.8 pa turbo / Turbo", "2.0 Turbo", "2.8 V6 Turbo", "1.9 TiD (dizel)", "2.2 TiD (dizel)"];
const SAAB_94X: string[] = ["2.8 V6 Turbo", "3.0 V6"];
const SAAB_95: string[] = ["2.0 Turbo", "2.3 Turbo", "3.0 V6 Turbo", "2.8 V6 Turbo", "1.9 TiD (dizel)", "2.2 TiD (dizel)"];
const SAAB_97X: string[] = ["4.2 Radhë-6", "5.3 V8", "6.0 V8"];
const SAAB_900: string[] = ["2.0 pa turbo / Turbo", "2.1 pa turbo", "2.3 pa turbo / Turbo", "2.5 V6", "3.0 V6", "2.2 Dizel"];
const SAAB_9000: string[] = ["2.0 pa turbo / Turbo", "2.3 pa turbo / Turbo", "3.0 V6", "2.2 Dizel"];
const SCION_FRS: string[] = ["2.0 Boxer pa turbo (FA20)"];
const SCION_IA: string[] = ["1.5 pa turbo (Mazda Skyactiv-G)"];
const SCION_IM_XD: string[] = ["1.8 pa turbo (2ZR-FE)"];
const SCION_TC: string[] = ["2.4 pa turbo (2AZ-FE)", "2.5 pa turbo (2AR-FE)"];
const SCION_XA_XB: string[] = ["1.5 pa turbo (1NZ-FE)", "1.8 pa turbo (2ZR-FE)", "2.4 pa turbo (2AZ-FE)"];
const SEAT_ALHAMBRA: string[] = ["1.4 TSI", "1.8 TSI", "2.0 TSI", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const SEAT_ALTEA: string[] = ["1.2 TSI", "1.4 TSI", "1.6 MPI", "1.8 TSI", "2.0 TFSI", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const SEAT_ARONA: string[] = ["1.0 TSI", "1.6 MPI"];
const SEAT_ATECA: string[] = ["1.0 TSI", "1.4 TSI", "1.5 TSI", "2.0 TSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const SEAT_CORDOBA: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "1.9 SDi / TDI (dizel)"];
const SEAT_EXEO: string[] = ["1.6 MPI", "1.8 TSI / Turbo", "2.0 TSI", "2.0 TDI (dizel)"];
const SEAT_IBIZA: string[] = ["1.0 MPI / TSI", "1.2 TSI", "1.4 MPI / TSI", "1.5 TSI", "1.6 MPI", "1.4 TDI (dizel)", "1.6 TDI (dizel)", "1.9 TDI (dizel)"];
const SEAT_LEON: string[] = ["1.0 TSI", "1.2 TSI", "1.4 TSI", "1.5 TSI", "1.6 MPI", "1.8 TSI", "2.0 TSI", "1.4 Plug-in Hibrid (e-Hibrid)", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const SEAT_MII: string[] = ["1.0 pa turbo", "Elektrike (Mii Elektrike)"];
const SEAT_TARRACO: string[] = ["1.4 TSI", "1.5 TSI", "2.0 TSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const SEAT_TOLEDO: string[] = ["1.0 TSI", "1.2 TSI", "1.4 TSI", "1.6 MPI", "1.8 Turbo", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const SKODA_CITIGO: string[] = ["1.0 MPI", "Elektrike (Citigo iV)"];
const SKODA_ENYAQ: string[] = ["Elektrike (motor i vetëm)", "Elektrike (dy motorra AWD)"];
const SKODA_FABIA: string[] = ["1.0 MPI / TSI", "1.2 TSI", "1.4 MPI / TSI", "1.6 MPI", "1.4 TDI (dizel)", "1.9 TDI (dizel)"];
const SKODA_KAMIQ: string[] = ["1.0 TSI", "1.5 TSI"];
const SKODA_KAROQ: string[] = ["1.0 TSI", "1.4 TSI", "1.5 TSI", "2.0 TSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const SKODA_KODIAQ: string[] = ["1.4 TSI", "1.5 TSI", "2.0 TSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)", "2.0 TDI BiTurbo (dizel)"];
const SKODA_OCTAVIA: string[] = ["1.0 TSI", "1.2 TSI", "1.4 TSI", "1.5 TSI / eTSI", "1.6 MPI", "1.8 TSI", "2.0 TSI", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)", "1.4 Plug-in Hibrid (iV)"];
const SKODA_RAPID: string[] = ["1.0 MPI / TSI", "1.2 TSI", "1.4 TSI", "1.6 MPI", "1.6 TDI (dizel)"];
const SKODA_ROOMSTER: string[] = ["1.2 TSI / HTP", "1.4 MPI", "1.6 MPI", "1.4 TDI (dizel)", "1.9 TDI (dizel)"];
const SKODA_SCALA: string[] = ["1.0 TSI", "1.5 TSI"];
const SKODA_SUPERB: string[] = ["1.4 TSI", "1.5 TSI", "1.8 TSI", "2.0 TSI", "2.8 V6", "3.6 V6", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)", "1.4 Plug-in Hibrid (iV)"];
const SKODA_YETI: string[] = ["1.2 TSI", "1.4 TSI", "1.8 TSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const SMART_FORFOUR: string[] = ["0.9 Turbo (3-cilindrash)", "1.0 pa turbo", "1.1 pa turbo", "1.3 pa turbo", "1.5 Dizel (cdi)", "Elektrike"];
const SMART_FORTWO: string[] = ["0.7 Turbo (3-cilindrash)", "0.8 Dizel (cdi)", "0.9 Turbo (TT)", "1.0 pa turbo / Turbo", "Elektrike"];
const SMART_ROADSTER: string[] = ["0.7 Turbo (3-cilindrash)"];
const SSANGYONG_ACTYON_MUSSO: string[] = ["2.0 Benzinë", "2.3 Benzinë", "2.0 Dizel", "2.2 Dizel"];
const SSANGYONG_KORANDO: string[] = ["1.5 Turbo", "2.0 Benzinë", "2.0 Dizel", "Elektrike (Korando e-Motion)"];
const SSANGYONG_KYRON: string[] = ["2.3 Benzinë", "3.2 V6 Benzinë", "2.7 Dizel"];
const SSANGYONG_REXTOn: string[] = ["3.2 V6 Benzinë", "2.0 Turbo Benzinë", "2.9 Dizel", "2.2 Dizel"];
const SSANGYONG_RODIUS: string[] = ["3.2 V6 Benzinë", "2.7 Dizel", "2.2 Dizel"];
const SSANGYONG_TIVOLI: string[] = ["1.2 Turbo", "1.5 Turbo", "1.6 Benzinë", "1.6 Dizel"];
const SSANGYONG_TORRES: string[] = ["1.5 Turbo", "Elektrike (Torres EVX)"];
const SUBARU_AScent: string[] = ["2.4 Turbo Boxer"];
const SUBARU_BRZ: string[] = ["2.0 Boxer pa turbo (FA20)", "2.4 Boxer pa turbo (FA24, GR86 / BRZ)"];
const SUBARU_CROSSTREK: string[] = ["1.6 Boxer pa turbo", "2.0 Boxer pa turbo", "2.5 Boxer pa turbo", "2.0 Boxer Hibrid", "2.0 Boxer Dizel"];
const SUBARU_FORESTER: string[] = ["2.0 Boxer pa turbo", "2.5 Boxer pa turbo", "2.0 Turbo Boxer (XT)", "2.0 Boxer Dizel"];
const SUBARU_IMPREZA: string[] = ["1.5 Boxer pa turbo", "1.6 Boxer pa turbo", "2.0 Boxer pa turbo", "2.5 Boxer pa turbo", "2.0 Boxer Dizel"];
const SUBARU_LEGACY_OUTBACK: string[] = ["2.0 Boxer pa turbo", "2.5 Boxer pa turbo", "2.5 Turbo Boxer", "3.0 Flat-6", "3.6 Flat-6", "2.0 Boxer Dizel"];
const SUBARU_LEVORG: string[] = ["1.6 Turbo Boxer", "2.0 Turbo Boxer", "2.4 Turbo Boxer (STI Sport)"];
const SUBARU_TRIBECA: string[] = ["3.0 Flat-6", "3.6 Flat-6"];
const SUZUKI_ACROSS: string[] = ["2.5 Plug-in Hibrid"];
const SUZUKI_ALTO_CELERIO: string[] = ["0.8 pa turbo", "1.0 pa turbo"];
const SUZUKI_BALENO: string[] = ["1.0 BoosterJet", "1.2 Dualjet", "1.4 BoosterJet", "1.5 Hibrid (Dualjet)", "1.3 DDiS (dizel)"];
const SUZUKI_GRAND_VITARA: string[] = ["1.5 pa turbo", "1.6 pa turbo", "2.0 pa turbo", "2.4 pa turbo", "1.9 DDiS (dizel)", "2.0 Dizel"];
const SUZUKI_IGNIS: string[] = ["1.2 Dualjet", "1.2 Hibrid", "1.3 DDiS (dizel)"];
const SUZUKI_JIMNY: string[] = ["1.3 pa turbo", "1.5 pa turbo"];
const SUZUKI_KIZASHI: string[] = ["2.4 pa turbo"];
const SUZUKI_LIANA: string[] = ["1.3 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "1.4 Dizel"];
const SUZUKI_SCROSS_VITARA: string[] = ["1.0 BoosterJet", "1.4 BoosterJet", "1.5 Hibrid", "1.6 pa turbo", "1.3 DDiS (dizel)", "1.6 DDiS (dizel)"];
const SUZUKI_SPLASH: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.3 Dizel"];
const SUZUKI_SWACE: string[] = ["1.8 Hibrid"];
const SUZUKI_SWIFT: string[] = ["1.0 BoosterJet", "1.2 Dualjet Hibrid i butë", "1.3 pa turbo", "1.3 DDiS (dizel)"];
const SUZUKI_SWIFT_SPORT: string[] = ["1.4 BoosterJet (Swift Sport)", "1.6 pa turbo (Swift Sport)"];
const SUZUKI_SX4: string[] = ["1.5 pa turbo", "1.6 pa turbo", "2.0 pa turbo", "1.6 DDiS (dizel)", "1.9 DDiS (dizel)"];
const TATA_HARRIER: string[] = ["2.0 Dizel (Kryotec)"];
const TATA_HEXA: string[] = ["2.2 Dizel (Dicor)"];
const TATA_INDICA: string[] = ["1.2 pa turbo", "1.4 pa turbo", "1.4 Dizel", "1.5 Dizel"];
const TATA_NEXON: string[] = ["1.2 Turbo", "1.5 Benzinë Turbo", "1.5 Dizel", "Elektrike"];
const TATA_SAFARI: string[] = ["2.0 Dizel (Kryotec)", "2.2 Dizel (Dicor)", "1.5 Turbo Benzinë"];
const TATA_TIAGO: string[] = ["1.2 pa turbo", "1.2 Turbo", "Elektrike"];
const TATA_XENON: string[] = ["2.2 Dizel (Dicor)", "2.5 Dizel", "3.0 Benzinë"];
const TOYOTA_4RUNNER: string[] = ["2.7 Radhë-4", "4.0 V6", "4.7 V8", "2.4 Turbo Hibrid"];
const TOYOTA_ALPHARD: string[] = ["2.4 pa turbo", "3.0 V6", "3.5 V6", "2.5 Hibrid", "2.4 Turbo Hibrid"];
const TOYOTA_AURIS_COROLLA: string[] = ["1.2 Turbo", "1.4 pa turbo", "1.5 pa turbo", "1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "1.8 Hibrid", "2.0 Hibrid", "1.2 Turbo (Corolla)", "1.4 D-4D (dizel)", "1.6 Valvematic (dizel)", "2.0 D-4D (dizel)", "2.2 D-4D (dizel)"];
const TOYOTA_AVALON_CAMRY: string[] = ["1.8 Hibrid", "2.0 pa turbo", "2.5 pa turbo", "2.5 Hibrid", "3.5 V6", "2.4 Turbo Hibrid"];
const TOYOTA_AVENSIS: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo (D-4)", "2.0 D-4D (dizel)", "2.2 D-4D (dizel)"];
const TOYOTA_CELICA: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.2 pa turbo"];
const TOYOTA_CHR: string[] = ["1.2 Turbo", "1.8 Hibrid", "2.0 Hibrid", "1.5 Benzinë"];
const TOYOTA_CROWN: string[] = ["2.0 Turbo", "2.5 Hibrid", "3.5 V6 Hibrid", "3.5 V6", "3.0 Dizel"];
const TOYOTA_FJ: string[] = ["4.0 V6"];
const TOYOTA_FORTUNER: string[] = ["2.7 Benzinë", "2.4 D-4D (dizel)", "2.8 D-4D (dizel)"];
const TOYOTA_HIACE_PROACE: string[] = ["2.5 Benzinë", "2.7 Benzinë", "2.5 Dizel", "2.8 Dizel", "3.0 Dizel", "1.6 Dizel", "2.0 Dizel", "2.2 Dizel", "Elektrike"];
const TOYOTA_HIGHLANDER: string[] = ["2.7 Radhë-4", "3.5 V6", "3.5 V6 Hibrid", "2.4 Turbo Hibrid"];
const TOYOTA_HILUX: string[] = ["2.0 Benzinë", "2.7 Benzinë", "2.4 D-4D (dizel)", "2.5 D-4D (dizel)", "2.8 D-4D (dizel)", "3.0 D-4D (dizel)"];
const TOYOTA_IQ: string[] = ["1.0 pa turbo", "1.3 pa turbo", "1.4 D-4D (dizel)"];
const TOYOTA_LANDCRUISER: string[] = ["2.7 Benzinë", "4.0 V6 Benzinë", "4.7 V8 Benzinë", "5.7 V8 Benzinë", "2.8 D-4D (dizel)", "3.0 D-4D (dizel)", "3.3 D-4D (dizel)", "4.5 D-4D V8 (dizel)"];
const TOYOTA_MR2: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.2 pa turbo"];
const TOYOTA_PRIUS: string[] = ["1.5 Hibrid", "1.8 Hibrid", "2.0 Hibrid", "2.0 Plug-in Hibrid"];
const TOYOTA_RAV4: string[] = ["1.8 pa turbo", "2.0 pa turbo", "2.4 pa turbo", "2.5 pa turbo", "2.5 Hibrid", "2.5 Plug-in Hibrid", "2.2 D-4D (dizel)", "2.0 D-4D (dizel)"];
const TOYOTA_SEQUOIA: string[] = ["4.7 V8", "5.7 V8", "3.4 V6 Twin-Turbo Hibrid"];
const TOYOTA_SIENNA: string[] = ["2.7 Radhë-4", "3.5 V6", "3.5 V6 Hibrid", "2.5 Hibrid"];
const TOYOTA_TACOMA: string[] = ["2.4 Turbo", "2.4 Turbo Hibrid", "2.7 Radhë-4", "3.5 V6", "4.0 V6"];
const TOYOTA_TUNDRA: string[] = ["4.0 V6", "4.6 V8", "5.7 V8", "3.4 V6 Twin-Turbo", "3.4 V6 Twin-Turbo Hibrid"];
const TOYOTA_URBAN_CRUISER: string[] = ["1.3 pa turbo", "1.4 D-4D (dizel)", "1.5 Hibrid i butë"];
const TOYOTA_AYGO: string[] = ["1.0 pa turbo", "1.0 Turbo", "1.2 pa turbo"];
const TOYOTA_VERSO: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.2 D-4D (dizel)"];
const TOYOTA_YARIS: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.3 pa turbo", "1.5 pa turbo", "1.5 Hibrid", "1.4 D-4D (dizel)"];
const VAUXHALL_MONARO: string[] = ["5.7 V8", "6.0 V8"];
const VAUXHALL_VX220: string[] = ["2.2 pa turbo", "2.0 Turbo"];
const VW_AMAROK: string[] = ["2.0 TSI Benzinë", "2.0 TDI Bi-Turbo (dizel)", "2.5 TDI (dizel)", "3.0 TDI V6 (dizel)"];
const VW_ARTEON: string[] = ["1.5 TSI (EVO)", "2.0 TSI", "1.4 TSI Plug-in Hibrid (eHibrid)", "2.0 TDI (dizel)"];
const VW_ARTEON_R: string[] = ["2.0 TSI (320hp, Arteon R)"];
const VW_BEETLE_BORA: string[] = ["1.2 TSI", "1.4 TSI", "1.6 pa turbo", "1.8 TSI", "2.0 pa turbo", "2.0 TDI (dizel)", "1.9 TDI (dizel)", "2.5 Radhë-5 (US)"];
const VW_CADDY: string[] = ["1.2 TSI", "1.4 TSI", "1.6 pa turbo", "2.0 Benzinë", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const VW_TRANSPORTER_FAMILY: string[] = ["1.9 TDI (dizel)", "2.0 TDI (dizel)", "2.5 TDI (dizel)", "2.0 TSI", "3.2 V6 FSI", "2.0 Plug-in Hibrid (eHibrid)"];
const VW_CC: string[] = ["1.4 TSI", "1.8 TSI", "2.0 TSI", "3.6 V6 FSI", "2.0 TDI (dizel)"];
const VW_CRAFTER: string[] = ["2.0 TDI (dizel)", "2.0 BiTDI (dizel)", "2.5 TDI (dizel)", "Elektrike"];
const VW_EOS: string[] = ["1.4 TSI", "2.0 TSI", "3.2 V6 FSI", "3.6 V6 FSI", "2.0 TDI (dizel)"];
const VW_FOX_LUPO: string[] = ["1.0 pa turbo", "1.2 pa turbo", "1.4 pa turbo", "1.6 pa turbo", "1.7 SDI (dizel)", "1.9 TDI (dizel)"];
const VW_GOLF: string[] = ["1.0 TSI (3-cilindrash turbo benzinë)", "1.2 TSI", "1.4 TSI", "1.5 TSI (EVO) / eTSI Hibrid i butë", "1.6 MPI (pa turbo benzinë)", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)", "1.4 TSI Plug-in Hibrid (eHibrid)", "1.5 TSI Plug-in Hibrid (eHibrid)"];
const VW_GOLF_GTE: string[] = ["1.4 TSI Plug-in Hibrid (GTE)"];
const VW_JETTA: string[] = ["1.2 TSI", "1.4 TSI", "1.5 TSI", "1.6 pa turbo", "1.8 TSI", "2.0 pa turbo", "2.5 Radhë-5 (US)", "1.4 TSI Plug-in Hibrid", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const VW_PASSAT: string[] = ["1.4 TSI", "1.5 TSI", "1.6 pa turbo", "1.8 TSI", "2.0 TSI", "2.8 V6", "3.6 V6 FSI", "4.0 W8 (B5)", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)", "2.0 Plug-in Hibrid (GTE)"];
const VW_PHAETON: string[] = ["3.2 V6 FSI", "3.6 V6 FSI", "4.2 V8 FSI", "6.0 W12", "3.0 TDI V6 (dizel)", "5.0 TDI V10 (dizel)"];
const VW_POLO: string[] = ["1.0 MPI", "1.0 TSI (3-cilindrash turbo benzinë)", "1.2 TSI", "1.4 pa turbo", "1.6 pa turbo", "1.4 TDI (dizel)", "1.9 TDI (dizel)"];
const VW_SCIROCCO: string[] = ["1.4 TSI", "2.0 TSI", "2.0 TDI (dizel)"];
const VW_SHARAN_TOURAN: string[] = ["1.4 TSI", "1.5 TSI", "1.6 pa turbo", "1.8 TSI", "2.0 TSI", "2.8 V6", "1.6 TDI (dizel)", "1.9 TDI (dizel)", "2.0 TDI (dizel)"];
const VW_TCROSS_TAIGO: string[] = ["1.0 TSI (3-cilindrash turbo benzinë)", "1.5 TSI (EVO)"];
const VW_TROC: string[] = ["1.0 TSI", "1.5 TSI (EVO)", "2.0 TSI", "1.6 TDI (dizel)", "2.0 TDI (dizel)", "1.5 Plug-in Hibrid"];
const VW_TROC_R_TIGUAN_R: string[] = ["2.0 TSI (T-Roc R / Tiguan R)"];
const VW_TIGUAN: string[] = ["1.4 TSI", "1.5 TSI", "2.0 TSI", "1.4 Plug-in Hibrid (eHibrid)", "1.6 TDI (dizel)", "2.0 TDI (dizel)"];
const VW_TOUREG: string[] = ["3.6 V6 FSI", "3.0 TFSI V6", "2.5 TDI (dizel)", "3.0 TDI V6 (dizel)", "4.2 TDI V8 (dizel)", "5.0 TDI V10 (dizel)", "3.0 TFSI Plug-in Hibrid (eHibrid)"];
const VW_UP: string[] = ["1.0 MPI", "1.0 TSI (Up! GTI)", "Elektrike (e-Up!)"];
const VOLVO_C30_S40_V40_V50: string[] = ["1.6 pa turbo", "1.8 pa turbo", "2.0 pa turbo", "2.4 pa turbo / 2.4i", "2.5 Turbo (T5)", "1.5 Turbo (T3)", "1.6 Turbo (T4 GTDi)", "2.0 Turbo (T4 / T5)", "2.0 Dizel (D3 / D4)", "1.6 Dizel (D2)"];
const VOLVO_C70: string[] = ["2.0 Turbo", "2.4 pa turbo", "2.5 Turbo (T5)", "3.2 Radhë-6", "2.0 Dizel (D3)", "2.4 Dizel (D5)"];
const VOLVO_S60_V60: string[] = ["1.6 Turbo (T4)", "2.0 Turbo (T5)", "2.5 Turbo (T5)", "3.0 Turbo Radhë-6 (T6)", "3.2 Radhë-6", "2.0 Hibrid i butë (B5)", "2.0 Plug-in Hibrid (T8)", "2.0 Dizel (D3 / D4)", "2.4 Dizel (D5)"];
const VOLVO_S80_V70_XC70: string[] = ["2.0 Turbo", "2.5 Turbo (2.5T)", "2.9 Radhë-6 (T6)", "3.0 Turbo Radhë-6 (T6)", "3.2 Radhë-6", "4.4 V8", "2.0 Dizel (D3 / D4)", "2.4 Dizel (D5)", "2.5 Dizel (D5)"];
const VOLVO_90SERIES: string[] = ["2.0 Turbo (T5)", "2.0 Twin-Charged (T6)", "2.0 Plug-in Hibrid (T8)", "2.0 Hibrid i butë (B5 / B6)", "2.0 Dizel (D4 / D5)"];
const VOLVO_XC40: string[] = ["1.5 Turbo (T3)", "2.0 Turbo (T4 / T5)", "2.0 Hibrid i butë (B4 / B5)", "Elektrike (C40 / XC40 Recharge)"];
const VOLVO_XC60: string[] = ["2.0 Turbo (T5)", "3.0 Turbo (T6)", "2.0 Twin-Charged (T6)", "2.0 Plug-in Hibrid (T8)", "2.0 Hibrid i butë (B5 / B6)", "2.0 Dizel (D4 / D5)"];

// Build "Brand|Model" -> engines entries for a group of models sharing a range.
const group = (brand: string, engines: string[], models: string[]): Record<string, string[]> =>
  Object.fromEntries(models.map((m) => [`${brand}|${m}`, engines]));

const MODEL_ENGINES: Record<string, string[]> = {
  "Audi|RS3": ["2.5 TFSI 5-cilindrash (367hp)", "2.5 TFSI 5-cilindrash (400hp)"],
  "Audi|TTRS": ["2.5 TFSI 5-cilindrash (340hp)", "2.5 TFSI 5-cilindrash (400hp)"],
  "Audi|RS6": ["4.0 TFSI V8 Bi-Turbo", "4.2 FSI V8", "5.0 TFSI V10 Twin-Turbo"],
  "Audi|RS7": ["4.0 TFSI V8 Bi-Turbo"],
  "Audi|RS4": ["2.9 TFSI V6 Bi-Turbo", "4.2 FSI V8", "4.2 FSI V8 (RS4 B7)"],
  "Audi|RS5": ["2.9 TFSI V6 Bi-Turbo", "4.2 FSI V8"],
  "Audi|S3": ["2.0 TFSI (300hp)", "2.0 TFSI (310hp)"],
  "Audi|S4": ["3.0 TFSI V6 (me kompresor)", "3.0 TFSI V6 (turbo)", "3.0 TDI V6 (dizel)"],
  "Audi|R8": ["4.2 FSI V8", "5.2 FSI V10", "5.2 FSI V10 Plus"],
  "BMW|M2": ["3.0 (N55 turbo, M2 / M2 Competition S55)", "3.0 (S55)", "3.0 (S58)"],
  "BMW|M3": ["3.0 (S55 turbo)", "3.0 (S58 turbo)", "4.0 V8 (S65 pa turbo)", "3.2 (S54 pa turbo)"],
  "BMW|M4": ["3.0 (S55 turbo)", "3.0 (S58 turbo)"],
  "BMW|M5": ["4.4 V8 Twin-Turbo (S63)", "5.0 V10 (S85)", "4.4 V8 (S62)"],
  "BMW|M135i / M140i": ["3.0 (N55)", "3.0 (B58)"],
  "BMW|M235i / M240i": ["3.0 (N55)", "3.0 (B58)"],
  "BMW|M340i / M340d": ["3.0 (B58 benzinë)", "3.0 (B57 dizel)"],
  "BMW|M440i / M440d": ["3.0 (B58 benzinë)", "3.0 (B57 dizel)"],
  "BMW|M550i / M550d": ["4.4 V8 (N63)", "3.0 (B57 quad-turbo dizel)"],
  "Mercedes-Benz|AMG A35 / A45": ["2.0 (M260 turbo, A35)", "2.0 (M139 turbo, A45 / A45 S)"],
  "Mercedes-Benz|AMG C43 / C63": ["3.0 V6 Bi-Turbo (C43)", "4.0 V8 Bi-Turbo (C63)", "6.2 V8 pa turbo (C63 M156)"],
  "Mercedes-Benz|AMG E53 / E63": ["3.0 (M256 radhë-6, E53)", "4.0 V8 Bi-Turbo (E63)"],
  "Mercedes-Benz|AMG G63": ["4.0 V8 Bi-Turbo"],
  "Mercedes-Benz|AMG GT": ["4.0 V8 Bi-Turbo", "4.0 V8 Bi-Turbo (GT R / Black Series)"],
  "Volkswagen|Golf GTI": ["2.0 TSI (220hp)", "2.0 TSI (230hp Performance)", "2.0 TSI (245hp Clubsport)", "2.0 TSI (265hp / 300hp Clubsport)"],
  "Volkswagen|Golf R": ["2.0 TSI (265hp)", "2.0 TSI (300hp)", "2.0 TSI (320hp)", "3.2 V6 (R32)"],
  "Volkswagen|Polo GTI": ["1.8 TSI", "2.0 TSI", "1.4 TSI (twin-charged)"],
  "Volkswagen|Golf GTD": ["2.0 TDI (184hp)", "2.0 TDI (200hp)"],
  "Volkswagen|Scirocco R": ["2.0 TSI (265hp)"],
  "Ford|Fiesta ST": ["1.6 EcoBoost (182hp / 200hp)", "1.5 EcoBoost 3-cilindrash (200hp)"],
  "Ford|Focus ST": ["2.0 EcoBoost (250hp)", "2.3 EcoBoost (280hp)", "2.5 5-cilindrash Turbo (225hp)", "2.0 TDCi (dizel)"],
  "Ford|Focus RS": ["2.3 EcoBoost (350hp / 370hp)", "2.5 5-cilindrash Turbo (305hp)"],
  "Ford|Mustang": ["2.3 EcoBoost", "3.7 V6", "5.0 V8 (Coyote)", "5.2 V8 (GT350 Voodoo)", "5.2 me kompresor V8 (GT500)"],
  "Ford|Puma ST": ["1.5 EcoBoost 3-cilindrash (200hp)"],
  "Ford|Ranger Raptor": ["2.0 Bi-Turbo EcoBlue (dizel)", "3.0 V6 EcoBoost (Raptor)"],
  "Ford|Ranger": ["2.0 EcoBlue (dizel)", "2.0 Bi-Turbo EcoBlue (dizel)", "2.2 TDCi (dizel)", "3.2 TDCi (dizel)", "3.0 V6 Dizel"],
  "Honda|Civic Type R": ["2.0 VTEC Turbo (FK2 310hp)", "2.0 VTEC Turbo (FK8 320hp)", "2.0 VTEC Turbo (FL5 330hp)", "2.0 i-VTEC pa turbo (FN2 / EP3)"],
  "Honda|NSX": ["3.0 V6 Hibrid Twin-Turbo", "3.0 / 3.2 V6 pa turbo"],
  "Hyundai|i30 N": ["2.0 T-GDi (250hp)", "2.0 T-GDi (275hp)"],
  "Hyundai|i20 N": ["1.6 T-GDi (204hp)"],
  "Hyundai|Kona N": ["2.0 T-GDi (280hp)"],
  "Hyundai|Veloster / Veloster N": ["1.6 T-GDi", "2.0 T-GDi (N)"],
  "Toyota|GR Yaris": ["1.6 Turbo 3-cilindrash (261hp)", "1.6 Turbo 3-cilindrash (280hp)"],
  "Toyota|Supra / GR Supra": ["2.0 Turbo (B48)", "3.0 Turbo (B58 340hp)", "3.0 Turbo (B58 387hp)", "3.0 Turbo (2JZ-GTE MkIV)"],
  "Toyota|86 / GT86 / GR86": ["2.0 Boxer pa turbo (FA20)", "2.4 Boxer pa turbo (GR86)"],
  "Toyota|GR Corolla": ["1.6 Turbo 3-cilindrash (300hp)"],
  "Nissan|GT-R": ["3.8 V6 Twin-Turbo (VR38)", "2.6 Twin-Turbo (RB26 R32/R33/R34)"],
  "Nissan|370Z": ["3.7 V6 pa turbo"],
  "Nissan|350Z": ["3.5 V6 pa turbo"],
  "Nissan|Juke Nismo": ["1.6 DIG-T (200hp / 218hp)"],
  "Nissan|Qashqai": ["1.2 DIG-T", "1.3 DIG-T Hibrid i butë", "1.6 DIG-T", "1.5 dCi (dizel)", "1.6 dCi (dizel)", "e-Power Hibrid"],
  "Subaru|WRX": ["2.0 Turbo Boxer (WRX)", "2.4 Turbo Boxer (WRX 2022+)"],
  "Subaru|WRX STI": ["2.5 Turbo Boxer (STI)", "2.0 Turbo Boxer (STI)"],
  "Mitsubishi|Lancer Evolution (Evo)": ["2.0 Turbo 4G63 (Evo VII-IX)", "2.0 Turbo 4B11 (Evo X)"],
  "Mazda|MX-5": ["1.5 Skyactiv-G", "2.0 Skyactiv-G", "1.8 Benzinë (NB / NC)", "1.6 Benzinë (pa turbo)"],
  "Mazda|Mazda3 MPS": ["2.3 DISI Turbo (260hp)"],
  "Mazda|Mazda6 MPS": ["2.3 DISI Turbo (260hp)"],
  "Mazda|CX-7": ["2.3 DISI Turbo", "2.2 MZR-CD (dizel)"],
  "Renault|Megane RS": ["2.0 Turbo (RS 250 / 265 / 275)", "1.8 TCe (RS 280 / 300 / Trophy-R)"],
  "Renault|Clio RS": ["2.0 16V pa turbo (RS 172 / 182 / 200)", "1.6 Turbo (RS 200 / 220 / 225)"],
  "Peugeot|208 GTi": ["1.6 THP (200hp / 208hp)"],
  "Peugeot|308 GTi": ["1.6 THP (250hp / 270hp)"],
  "Peugeot|RCZ": ["1.6 THP (156 / 200 / 270hp)", "2.0 HDi (dizel)"],
  "SEAT|Leon Cupra": ["2.0 TSI (265hp / 280hp / 290hp / 300hp)"],
  "SEAT|Ibiza Cupra": ["1.4 TSI (Twincharger 180hp)", "1.8 TSI (192hp)"],
  "Cupra|Formentor": ["1.5 TSI (150hp)", "2.0 TSI (190hp / 245hp / 310hp)", "Plug-in Hibrid (e-Hibrid)", "2.0 TDI (150hp)"],
  "Cupra|Leon": ["1.4 TSI e-Hibrid", "2.0 TSI (245hp / 300hp / 310hp)", "1.5 TSI"],
  "Škoda|Octavia vRS": ["2.0 TSI (220hp / 230hp / 245hp)", "2.0 TDI (184hp)", "Plug-in Hibrid (245hp)"],
  "Škoda|Fabia vRS": ["1.4 TSI (180hp)", "1.9 TDI PD (130hp)"],
  "Škoda|Kodiaq vRS": ["2.0 TSI (245hp)", "2.0 BiTDI (240hp)"],
  "Vauxhall|Astra VXR": ["2.0 Turbo (237hp / 280hp)"],
  "Vauxhall|Corsa VXR": ["1.6 Turbo (192hp / 205hp)"],
  "Vauxhall|Insignia VXR": ["2.8 V6 Turbo (325hp)"],
  "Vauxhall|VXR8": ["6.2 V8 me kompresor"],
  "Opel|Astra OPC / VXR": ["2.0 Turbo (237hp / 280hp)"],
  "Opel|Corsa OPC / VXR": ["1.6 Turbo (192hp / 205hp)"],
  "Alpina|B3": ["3.0 Bi-Turbo (BMW N55-based)", "3.0 Bi-Turbo (B58-based)"],
  "Porsche|911 Turbo / Turbo S": ["3.6 Turbo (997.1)", "3.8 Twin-Turbo (991)", "3.7 Twin-Turbo (991.2)", "3.8 Twin-Turbo (992)"],
  "Porsche|911 GT2 / GT3": ["3.6 pa turbo (GT3 996 / 997)", "3.8 pa turbo (GT3 997.2)", "4.0 pa turbo (GT3 991 / 992)", "3.6 Twin-Turbo (GT2 996 / 997)", "3.8 Twin-Turbo (GT2 RS)"],
  "Porsche|718 Cayman": ["2.0 Turbo (718)", "2.5 Turbo (718 S / GTS)", "4.0 pa turbo (GT4 / GTS 4.0)"],
  "Porsche|718 Boxster": ["2.0 Turbo (718)", "2.5 Turbo (718 S / GTS)", "4.0 pa turbo (GTS 4.0 / Spyder)"],
  "Porsche|Macan": ["2.0 Turbo", "2.9 V6 Bi-Turbo (GTS)", "3.0 V6 Turbo (S)", "3.6 V6 Twin-Turbo (Turbo)", "3.0 V6 Dizel (S Dizel)"],
  "Porsche|Cayenne": ["3.0 V6 Turbo", "2.9 V6 Bi-Turbo (S)", "4.0 V8 Twin-Turbo (Turbo / GTS)", "3.0 V6 Dizel", "4.2 V8 Dizel"],
  "Porsche|Panamera": ["2.9 V6 Bi-Turbo", "3.0 V6 Turbo", "4.0 V8 Twin-Turbo", "3.0 V6 Dizel", "Plug-in Hibrid"],
  "Land Rover|Defender": ["2.0 P300 (turbo benzinë)", "3.0 P400 (hibrid i butë)", "5.0 V8 me kompresor", "2.0 D200 / D240 (dizel)", "3.0 D250 / D300 / D350 (dizel)", "Plug-in Hibrid (P400e)"],
  "Land Rover|Range Rover Sport": ["3.0 V6 me kompresor", "5.0 V8 me kompresor", "3.0 P400 (hibrid i butë)", "4.4 V8 Twin-Turbo", "3.0 TDV6 / SDV6 (dizel)", "3.0 D250 / D300 (dizel)", "4.4 SDV8 (dizel)", "Plug-in Hibrid"],
  "Land Rover|Range Rover": ["3.0 V6 me kompresor", "5.0 V8 me kompresor", "4.4 V8 Twin-Turbo", "3.0 P400 (hibrid i butë)", "3.0 TDV6 / SDV6 (dizel)", "3.0 D250 / D300 (dizel)", "4.4 SDV8 (dizel)", "Plug-in Hibrid"],
  "Land Rover|Discovery": ["2.0 Si4 (turbo benzinë)", "3.0 V6 me kompresor", "2.0 SD4 (dizel)", "2.7 TDV6 (dizel)", "3.0 TDV6 / SDV6 (dizel)", "3.0 D250 / D300 (dizel)"],
  "Jaguar|F-Type": ["2.0 Turbo (296hp)", "3.0 V6 me kompresor (340 / 380hp)", "5.0 V8 me kompresor (R / SVR)"],
  "Jaguar|XE": ["2.0 Ingenium Turbo", "2.0 D180 (dizel)", "3.0 V6 me kompresor (S)"],
  "Jaguar|XF": ["2.0 Ingenium Turbo", "3.0 V6 me kompresor", "2.0 D180 (dizel)", "3.0 V6 (dizel)", "5.0 V8 me kompresor"],
  "MINI|John Cooper Works (JCW)": ["1.6 Turbo (R56 JCW)", "2.0 Turbo (F56 JCW)", "2.0 Turbo (F56 GP3 / JCW GP)"],
  "Lamborghini|Urus": ["4.0 V8 Twin-Turbo"],
  "Lamborghini|Huracán": ["5.2 V10 pa turbo"],
  "Lamborghini|Aventador": ["6.5 V12 pa turbo"],
  "Ferrari|488": ["3.9 V8 Twin-Turbo"],
  "Ferrari|F8 Tributo": ["3.9 V8 Twin-Turbo"],
  "Ferrari|812 Superfast": ["6.5 V12 pa turbo"],
  "McLaren|720S": ["4.0 V8 Twin-Turbo"],
  "McLaren|570S / 570GT": ["3.8 V8 Twin-Turbo"],
  "Chevrolet|Corvette": ["5.7 V8 (LS1 / LS6)", "6.0 V8 (LS2)", "6.2 V8 (LS3 / LT1)", "6.2 V8 me kompresor (LT4 / ZR1)", "5.5 V8 Flat-Plane (Z06)"],
  "Chevrolet|Camaro": ["2.0 Turbo", "3.6 V6", "6.2 V8 (LT1 / LS3)", "6.2 V8 me kompresor (ZL1 / LT4)"],
  "Dodge|Challenger": ["3.6 V6", "5.7 HEMI V8", "6.4 HEMI V8 (392)", "6.2 me kompresor HEMI (Hellcat)", "6.2 me kompresor HEMI (Demon / Redeye)"],
  "Dodge|Charger": ["3.6 V6", "5.7 HEMI V8", "6.4 HEMI V8 (392)", "6.2 me kompresor HEMI (Hellcat)"],
  "Jeep|Grand Cherokee Trackhawk / SRT": ["6.2 me kompresor HEMI (Trackhawk)", "6.4 HEMI V8 (SRT)"],
  "Jeep|Wrangler": ["2.0 Turbo", "3.6 V6", "3.0 EcoDizel V6", "2.2 Dizel", "4xe Plug-in Hibrid"],
  "RAM|1500 TRX": ["6.2 me kompresor HEMI"],
  "RAM|1500": ["3.6 V6", "5.7 HEMI V8", "3.0 EcoDizel V6", "3.0 Hurricane Turbo I6"],
  ...group("Abarth", ABARTH_595, ["500 / 595 / 695"]),
  ...group("Abarth", ABARTH_124, ["124 Spider"]),
  ...group("Abarth", ABARTH_PUNTO, ["Grande Punto", "Punto Evo"]),
  ...group("Acura", ACURA_ILX, ["ILX"]),
  ...group("Acura", ACURA_INTEGRA, ["Integra"]),
  ...group("Acura", ACURA_MDX, ["MDX"]),
  ...group("Acura", ACURA_NSX, ["NSX"]),
  ...group("Acura", ACURA_RDX, ["RDX"]),
  ...group("Acura", ACURA_RSX, ["RSX"]),
  ...group("Acura", ACURA_TL, ["TL"]),
  ...group("Acura", ACURA_TLX, ["TLX"]),
  ...group("Acura", ACURA_TSX, ["TSX"]),
  ...group("Alfa Romeo", ALFA_4C, ["4C"]),
  ...group("Alfa Romeo", ALFA_147, ["147"]),
  ...group("Alfa Romeo", ALFA_156, ["156"]),
  ...group("Alfa Romeo", ALFA_159, ["159"]),
  ...group("Alfa Romeo", ALFA_BRERA, ["Brera"]),
  ...group("Alfa Romeo", ALFA_GIULIA, ["Giulia"]),
  ...group("Alfa Romeo", ALFA_GIULIETTA, ["Giulietta"]),
  ...group("Alfa Romeo", ALFA_GT, ["GT"]),
  ...group("Alfa Romeo", ALFA_MITO, ["MiTo"]),
  ...group("Alfa Romeo", ALFA_SPIDER, ["Spider"]),
  ...group("Alfa Romeo", ALFA_STELVIO, ["Stelvio"]),
  ...group("Alfa Romeo", ALFA_TONALE, ["Tonale"]),
  ...group("Alpina", ALPINA_B4, ["B4"]),
  ...group("Alpina", ALPINA_B5_B7_B8_XB7, ["B5", "B7", "B8", "XB7"]),
  ...group("Alpina", ALPINA_D, ["D3", "D4", "D5", "XD3", "XD4"]),
  ...group("Alpine", ALPINE_A110, ["A110"]),
  ...group("Alpine", ALPINE_A110_GT_S, ["A110 GT", "A110 S"]),
  ...group("Alpine", ALPINE_A110_R, ["A110 R"]),
  ...group("Aston Martin", ASTON_CYGNET, ["Cygnet"]),
  ...group("Aston Martin", ASTON_DB7, ["DB7"]),
  ...group("Aston Martin", ASTON_DB9, ["DB9"]),
  ...group("Aston Martin", ASTON_DB11, ["DB11"]),
  ...group("Aston Martin", ASTON_DB12, ["DB12"]),
  ...group("Aston Martin", ASTON_DBS, ["DBS"]),
  ...group("Aston Martin", ASTON_DBX, ["DBX"]),
  ...group("Aston Martin", ASTON_RAPIDE, ["Rapide"]),
  ...group("Aston Martin", ASTON_VALHALLA, ["Valhalla"]),
  ...group("Aston Martin", ASTON_VANQUISH, ["Vanquish"]),
  ...group("Aston Martin", ASTON_VANTAGE, ["Vantage"]),
  ...group("Audi", AUDI_A1, ["A1"]),
  ...group("Audi", AUDI_S1, ["S1"]),
  ...group("Audi", AUDI_A2, ["A2"]),
  ...group("Audi", AUDI_A3, ["A3"]),
  ...group("Audi", AUDI_A4, ["A4"]),
  ...group("Audi", AUDI_A5, ["A5"]),
  ...group("Audi", AUDI_S5, ["S5"]),
  ...group("Audi", AUDI_A6, ["A6"]),
  ...group("Audi", AUDI_S6, ["S6"]),
  ...group("Audi", AUDI_A7, ["A7"]),
  ...group("Audi", AUDI_S7, ["S7"]),
  ...group("Audi", AUDI_A8, ["A8"]),
  ...group("Audi", AUDI_S8, ["S8"]),
  ...group("Audi", AUDI_Q2, ["Q2"]),
  ...group("Audi", AUDI_SQ2, ["SQ2"]),
  ...group("Audi", AUDI_Q3, ["Q3"]),
  ...group("Audi", AUDI_RSQ3, ["RSQ3"]),
  ...group("Audi", AUDI_Q5, ["Q5"]),
  ...group("Audi", AUDI_SQ5, ["SQ5"]),
  ...group("Audi", AUDI_Q7, ["Q7"]),
  ...group("Audi", AUDI_SQ7, ["SQ7"]),
  ...group("Audi", AUDI_Q8, ["Q8"]),
  ...group("Audi", AUDI_SQ8, ["SQ8"]),
  ...group("Audi", AUDI_RSQ8, ["RSQ8"]),
  ...group("Audi", AUDI_TT, ["TT"]),
  ...group("Audi", AUDI_TTS, ["TTS"]),
  ...group("Bentley", BENTLEY_ARNAGE, ["Arnage"]),
  ...group("Bentley", BENTLEY_AZURE_BROOKLANDS, ["Azure", "Brooklands"]),
  ...group("Bentley", BENTLEY_BENTAYGA, ["Bentayga"]),
  ...group("Bentley", BENTLEY_CONTINENTAL, ["Continental GT", "Continental Flying Spur", "Flying Spur"]),
  ...group("Bentley", BENTLEY_MULSANNE, ["Mulsanne"]),
  ...group("BMW", BMW_1SERIES, ["1 Series"]),
  ...group("BMW", BMW_2SERIES, ["2 Series"]),
  ...group("BMW", BMW_3SERIES, ["3 Series"]),
  ...group("BMW", BMW_4SERIES, ["4 Series"]),
  ...group("BMW", BMW_5SERIES, ["5 Series"]),
  ...group("BMW", BMW_6SERIES, ["6 Series"]),
  ...group("BMW", BMW_M6, ["M6"]),
  ...group("BMW", BMW_7SERIES, ["7 Series"]),
  ...group("BMW", BMW_8SERIES, ["8 Series"]),
  ...group("BMW", BMW_M850I, ["M850i"]),
  ...group("BMW", BMW_M8, ["M8"]),
  ...group("BMW", BMW_X1_X2, ["X1", "X2"]),
  ...group("BMW", BMW_X3_X4, ["X3", "X4"]),
  ...group("BMW", BMW_X3M_X4M, ["X3 M", "X4 M"]),
  ...group("BMW", BMW_X5_X6, ["X5", "X6"]),
  ...group("BMW", BMW_X5M_X6M, ["X5 M", "X6 M"]),
  ...group("BMW", BMW_X7, ["X7"]),
  ...group("BMW", BMW_XM, ["XM"]),
  ...group("BMW", BMW_Z3, ["Z3"]),
  ...group("BMW", BMW_Z4, ["Z4"]),
  ...group("Bugatti", BUGATTI_W16, ["Chiron", "Veyron"]),
  ...group("Bugatti", BUGATTI_EB110, ["EB110"]),
  ...group("Buick", BUICK_ENCLAVE, ["Enclave"]),
  ...group("Buick", BUICK_ENCORE, ["Encore"]),
  ...group("Buick", BUICK_ENVISION, ["Envision"]),
  ...group("Buick", BUICK_LACROSSE, ["LaCrosse"]),
  ...group("Buick", BUICK_REGAL, ["Regal"]),
  ...group("Buick", BUICK_VERANO, ["Verano"]),
  ...group("BYD", BYD_HYBRID, ["Destroyer 05", "DM-i Hybrid", "Qin Plus", "Seal U DM-i", "Song Plus"]),
  ...group("BYD", BYD_HAN_TANG, ["Han DM", "Tang DM"]),
  ...group("Cadillac", CADILLAC_ATS, ["ATS"]),
  ...group("Cadillac", CADILLAC_ATSV, ["ATS-V"]),
  ...group("Cadillac", CADILLAC_CT4, ["CT4"]),
  ...group("Cadillac", CADILLAC_CT4BW, ["CT4-V Blackwing"]),
  ...group("Cadillac", CADILLAC_CT5, ["CT5"]),
  ...group("Cadillac", CADILLAC_CT5BW, ["CT5-V Blackwing"]),
  ...group("Cadillac", CADILLAC_CT6, ["CT6"]),
  ...group("Cadillac", CADILLAC_CTS, ["CTS"]),
  ...group("Cadillac", CADILLAC_CTSV, ["CTS-V"]),
  ...group("Cadillac", CADILLAC_ESCALADE, ["Escalade"]),
  ...group("Cadillac", CADILLAC_SRX, ["SRX"]),
  ...group("Cadillac", CADILLAC_XT4, ["XT4"]),
  ...group("Cadillac", CADILLAC_XT5, ["XT5"]),
  ...group("Cadillac", CADILLAC_XT6, ["XT6"]),
  ...group("Caterham", CATERHAM_170, ["Seven 170"]),
  ...group("Caterham", CATERHAM_275, ["Seven 275"]),
  ...group("Caterham", CATERHAM_360_420, ["Seven 360", "Seven 420"]),
  ...group("Caterham", CATERHAM_620, ["Seven 620"]),
  ...group("Chery", CHERY_SMALL, ["Arrizo", "Omoda 5", "Tiggo 4"]),
  ...group("Chery", CHERY_SUV, ["Tiggo 7 Pro", "Tiggo 8 Pro"]),
  ...group("Chevrolet", CHEVY_AVEO, ["Aveo"]),
  ...group("Chevrolet", CHEVY_BLAZER, ["Blazer"]),
  ...group("Chevrolet", CHEVY_CAPTIVA, ["Captiva"]),
  ...group("Chevrolet", CHEVY_COLORADO, ["Colorado"]),
  ...group("Chevrolet", CHEVY_CRUZE, ["Cruze"]),
  ...group("Chevrolet", CHEVY_EQUINOX, ["Equinox"]),
  ...group("Chevrolet", CHEVY_IMPALA, ["Impala"]),
  ...group("Chevrolet", CHEVY_MALIBU, ["Malibu"]),
  ...group("Chevrolet", CHEVY_SILVERADO, ["Silverado"]),
  ...group("Chevrolet", CHEVY_SPARK, ["Spark"]),
  ...group("Chevrolet", CHEVY_FULLSIZE_SUV, ["Suburban", "Tahoe"]),
  ...group("Chevrolet", CHEVY_TRAILBLAZER, ["Trailblazer"]),
  ...group("Chevrolet", CHEVY_TRAVERSE, ["Traverse"]),
  ...group("Chrysler", CHRYSLER_200, ["200"]),
  ...group("Chrysler", CHRYSLER_300, ["300 / 300C"]),
  ...group("Chrysler", CHRYSLER_CROSSFIRE, ["Crossfire"]),
  ...group("Chrysler", CHRYSLER_VOYAGER, ["Grand Voyager"]),
  ...group("Chrysler", CHRYSLER_PACIFICA, ["Pacifica"]),
  ...group("Chrysler", CHRYSLER_PT, ["PT Cruiser"]),
  ...group("Chrysler", CHRYSLER_SEBRING, ["Sebring"]),
  ...group("Citroën", CITROEN_BERLINGO, ["Berlingo"]),
  ...group("Citroën", CITROEN_C1, ["C1"]),
  ...group("Citroën", CITROEN_C2, ["C2"]),
  ...group("Citroën", CITROEN_C3, ["C3"]),
  ...group("Citroën", CITROEN_C3_AIRCROSS, ["C3 Aircross"]),
  ...group("Citroën", CITROEN_C4, ["C4"]),
  ...group("Citroën", CITROEN_C4_CACTUS, ["C4 Cactus"]),
  ...group("Citroën", CITROEN_PICASSO, ["C4 Picasso / SpaceTourer"]),
  ...group("Citroën", CITROEN_C5, ["C5"]),
  ...group("Citroën", CITROEN_C5_AIRCROSS, ["C5 Aircross"]),
  ...group("Citroën", CITROEN_C5X, ["C5 X"]),
  ...group("Citroën", CITROEN_C6, ["C6"]),
  ...group("Citroën", CITROEN_C8, ["C8"]),
  ...group("Citroën", CITROEN_DISPATCH, ["Dispatch / Jumpy"]),
  ...group("Citroën", CITROEN_DS3, ["DS3"]),
  ...group("Citroën", CITROEN_DS4, ["DS4"]),
  ...group("Citroën", CITROEN_DS5, ["DS5"]),
  ...group("Citroën", CITROEN_RELAY, ["Relay / Jumper"]),
  ...group("Cupra", CUPRA_ATECA, ["Ateca"]),
  ...group("Cupra", CUPRA_TERRAMAR, ["Terramar"]),
  ...group("Dacia", DACIA_DOKKER, ["Dokker"]),
  ...group("Dacia", DACIA_DUSTER, ["Duster"]),
  ...group("Dacia", DACIA_JOGGER, ["Jogger"]),
  ...group("Dacia", DACIA_LODGY, ["Lodgy"]),
  ...group("Dacia", DACIA_LOGAN_SANDERO, ["Logan", "Sandero", "Sandero Stepway"]),
  ...group("Daewoo", DAEWOO_SMALL, ["Matiz"]),
  ...group("Daewoo", DAEWOO_KALOS, ["Kalos"]),
  ...group("Daewoo", DAEWOO_LACETTI, ["Lacetti"]),
  ...group("Daewoo", DAEWOO_LANOS, ["Lanos"]),
  ...group("Daewoo", DAEWOO_LEGANZA, ["Leganza"]),
  ...group("Daewoo", DAEWOO_NUBIRA, ["Nubira"]),
  ...group("Daihatsu", DAIHATSU_CHARADE, ["Charade"]),
  ...group("Daihatsu", DAIHATSU_COPEN, ["Copen"]),
  ...group("Daihatsu", DAIHATSU_CUORE, ["Cuore"]),
  ...group("Daihatsu", DAIHATSU_MATERIA, ["Materia"]),
  ...group("Daihatsu", DAIHATSU_SIRION, ["Sirion"]),
  ...group("Daihatsu", DAIHATSU_TERIOS, ["Terios"]),
  ...group("Dodge", DODGE_AVENGER, ["Avenger"]),
  ...group("Dodge", DODGE_CALIBER, ["Caliber"]),
  ...group("Dodge", DODGE_DART, ["Dart"]),
  ...group("Dodge", DODGE_DURANGO, ["Durango"]),
  ...group("Dodge", DODGE_HORNET, ["Hornet"]),
  ...group("Dodge", DODGE_JOURNEY, ["Journey"]),
  ...group("Dodge", DODGE_MAGNUM, ["Magnum"]),
  ...group("Dodge", DODGE_NITRO, ["Nitro"]),
  ...group("Dodge", DODGE_RAM, ["RAM"]),
  ...group("Dodge", DODGE_VIPER, ["Viper"]),
  ...group("DS Automobiles", DS_3, ["DS 3"]),
  ...group("DS Automobiles", DS_4, ["DS 4"]),
  ...group("DS Automobiles", DS_5, ["DS 5"]),
  ...group("DS Automobiles", DS_7, ["DS 7"]),
  ...group("DS Automobiles", DS_9, ["DS 9"]),
  ...group("Ferrari", FERRARI_296, ["296 GTB / GTS"]),
  ...group("Ferrari", FERRARI_360, ["360"]),
  ...group("Ferrari", FERRARI_430, ["430"]),
  ...group("Ferrari", FERRARI_458, ["458"]),
  ...group("Ferrari", FERRARI_599_612, ["599"]),
  ...group("Ferrari", FERRARI_612S, ["612"]),
  ...group("Ferrari", FERRARI_CALIFORNIA, ["California / T"]),
  ...group("Ferrari", FERRARI_F12_FF, ["F12", "FF"]),
  ...group("Ferrari", FERRARI_GTC4, ["GTC4Lusso"]),
  ...group("Ferrari", FERRARI_39, ["Portofino", "Roma"]),
  ...group("Ferrari", FERRARI_PURO, ["Purosangue"]),
  ...group("Ferrari", FERRARI_SF90, ["SF90"]),
  ...group("Fiat", FIAT_124, ["124 Spider"]),
  ...group("Fiat", FIAT_500, ["500"]),
  ...group("Fiat", FIAT_500L_500X, ["500L", "500X"]),
  ...group("Fiat", FIAT_BRAVO, ["Bravo"]),
  ...group("Fiat", FIAT_DOBLO, ["Doblo"]),
  ...group("Fiat", FIAT_DUCATO, ["Ducato"]),
  ...group("Fiat", FIAT_FIORINO, ["Fiorino"]),
  ...group("Fiat", FIAT_FREEMONT, ["Freemont"]),
  ...group("Fiat", FIAT_FULLBACK, ["Fullback"]),
  ...group("Fiat", FIAT_PUNTO, ["Grande Punto", "Punto"]),
  ...group("Fiat", FIAT_PANDA, ["Panda"]),
  ...group("Fiat", FIAT_QUBO, ["Qubo"]),
  ...group("Fiat", FIAT_SCUDO, ["Scudo"]),
  ...group("Fiat", FIAT_TALENTO, ["Talento"]),
  ...group("Fiat", FIAT_TIPO, ["Tipo"]),
  ...group("Ford", FORD_BMAX, ["B-Max"]),
  ...group("Ford", FORD_BRONCO, ["Bronco"]),
  ...group("Ford", FORD_CMAX, ["C-Max"]),
  ...group("Ford", FORD_ECOSPORT, ["EcoSport"]),
  ...group("Ford", FORD_EDGE, ["Edge"]),
  ...group("Ford", FORD_ESCAPE, ["Escape"]),
  ...group("Ford", FORD_EXPEDITION, ["Expedition"]),
  ...group("Ford", FORD_EXPLORER, ["Explorer"]),
  ...group("Ford", FORD_F150, ["F-150"]),
  ...group("Ford", FORD_SUPERDUTY, ["F-250 / Super Duty"]),
  ...group("Ford", FORD_FIESTA, ["Fiesta"]),
  ...group("Ford", FORD_FOCUS, ["Focus"]),
  ...group("Ford", FORD_FUSION, ["Fusion / Mondeo"]),
  ...group("Ford", FORD_GALAXY_SMAX, ["Galaxy", "S-Max"]),
  ...group("Ford", FORD_KA, ["Ka"]),
  ...group("Ford", FORD_KUGA, ["Kuga"]),
  ...group("Ford", FORD_MAVERICK, ["Maverick"]),
  ...group("Ford", FORD_PUMA, ["Puma"]),
  ...group("Ford", FORD_TOURNEO, ["Tourneo"]),
  ...group("Ford", FORD_TRANSIT, ["Transit"]),
  ...group("Ford", FORD_TRANSIT_CUSTOM, ["Transit Custom"]),
  ...group("Geely", GEELY_ATLAS, ["Atlas"]),
  ...group("Geely", GEELY_COOLRAY, ["Coolray"]),
  ...group("Geely", GEELY_EMGRAND, ["Emgrand"]),
  ...group("Geely", GEELY_MONJARO_TUGELLA, ["Monjaro", "Tugella"]),
  ...group("Genesis", GENESIS_G70, ["G70"]),
  ...group("Genesis", GENESIS_G80, ["G80"]),
  ...group("Genesis", GENESIS_G90, ["G90"]),
  ...group("Genesis", GENESIS_GV70, ["GV70"]),
  ...group("Genesis", GENESIS_GV80, ["GV80"]),
  ...group("GMC", GMC_ACADIA, ["Acadia"]),
  ...group("GMC", GMC_CANYON, ["Canyon"]),
  ...group("GMC", GMC_SAVANA, ["Savana"]),
  ...group("GMC", GMC_SIERRA1500, ["Sierra 1500"]),
  ...group("GMC", GMC_SIERRAHD, ["Sierra HD"]),
  ...group("GMC", GMC_TERRAIN, ["Terrain"]),
  ...group("GMC", GMC_YUKON, ["Yukon"]),
  ...group("Haval", HAVAL_DARGO_F7, ["Dargo", "F7"]),
  ...group("Haval", HAVAL_H2, ["H2"]),
  ...group("Haval", HAVAL_H6, ["H6"]),
  ...group("Haval", HAVAL_H9, ["H9"]),
  ...group("Haval", HAVAL_JOLION, ["Jolion"]),
  ...group("Holden", HOLDEN_ASTRA, ["Astra"]),
  ...group("Holden", HOLDEN_BARINA, ["Barina"]),
  ...group("Holden", HOLDEN_CAPTIVA, ["Captiva"]),
  ...group("Holden", HOLDEN_COLORADO, ["Colorado"]),
  ...group("Holden", HOLDEN_COMMODORE, ["Commodore"]),
  ...group("Holden", HOLDEN_CRUZE, ["Cruze"]),
  ...group("Holden", HOLDEN_HSV, ["HSV Maloo / GTS"]),
  ...group("Holden", HOLDEN_MONARO, ["Monaro"]),
  ...group("Holden", HOLDEN_STATESMAN, ["Statesman"]),
  ...group("Holden", HOLDEN_TRAX, ["Trax"]),
  ...group("Honda", HONDA_ACCORD, ["Accord"]),
  ...group("Honda", HONDA_CITY, ["City"]),
  ...group("Honda", HONDA_CIVIC, ["Civic"]),
  ...group("Honda", HONDA_CIVIC_SI, ["Civic Si"]),
  ...group("Honda", HONDA_CRV, ["CR-V"]),
  ...group("Honda", HONDA_CRZ, ["CR-Z"]),
  ...group("Honda", HONDA_FRV, ["FR-V"]),
  ...group("Honda", HONDA_HRV, ["HR-V"]),
  ...group("Honda", HONDA_INTEGRA, ["Integra"]),
  ...group("Honda", HONDA_JAZZ, ["Jazz / Fit"]),
  ...group("Honda", HONDA_LEGEND, ["Legend"]),
  ...group("Honda", HONDA_ODYSSEY, ["Odyssey"]),
  ...group("Honda", HONDA_PILOT, ["Pilot"]),
  ...group("Honda", HONDA_PRELUDE, ["Prelude"]),
  ...group("Honda", HONDA_RIDGELINE, ["Ridgeline"]),
  ...group("Honda", HONDA_S2000, ["S2000"]),
  ...group("Honda", HONDA_ZRV, ["ZR-V"]),
  ...group("Hummer", HUMMER_H1, ["H1"]),
  ...group("Hummer", HUMMER_H2, ["H2"]),
  ...group("Hummer", HUMMER_H3, ["H3"]),
  ...group("Hyundai", HYUNDAI_ACCENT, ["Accent"]),
  ...group("Hyundai", HYUNDAI_BAYON, ["Bayon"]),
  ...group("Hyundai", HYUNDAI_COUPE, ["Coupe / Tiburon"]),
  ...group("Hyundai", HYUNDAI_ELANTRA_N, ["Elantra / i30 Sedan N"]),
  ...group("Hyundai", HYUNDAI_GENESIS_COUPE, ["Genesis Coupe"]),
  ...group("Hyundai", HYUNDAI_GETZ, ["Getz"]),
  ...group("Hyundai", HYUNDAI_I10, ["i10"]),
  ...group("Hyundai", HYUNDAI_I20, ["i20"]),
  ...group("Hyundai", HYUNDAI_I30, ["i30"]),
  ...group("Hyundai", HYUNDAI_I40, ["i40"]),
  ...group("Hyundai", HYUNDAI_IX20, ["ix20"]),
  ...group("Hyundai", HYUNDAI_IX35, ["ix35"]),
  ...group("Hyundai", HYUNDAI_KONA, ["Kona"]),
  ...group("Hyundai", HYUNDAI_PALISADE, ["Palisade"]),
  ...group("Hyundai", HYUNDAI_SANTAFE, ["Santa Fe"]),
  ...group("Hyundai", HYUNDAI_SONATA, ["Sonata"]),
  ...group("Hyundai", HYUNDAI_STARIA, ["Staria"]),
  ...group("Hyundai", HYUNDAI_TUCSON, ["Tucson"]),
  ...group("Infiniti", INFINITI_EX, ["EX"]),
  ...group("Infiniti", INFINITI_FX, ["FX"]),
  ...group("Infiniti", INFINITI_G, ["G35 / G37"]),
  ...group("Infiniti", INFINITI_M, ["M35 / M37"]),
  ...group("Infiniti", INFINITI_Q30, ["Q30"]),
  ...group("Infiniti", INFINITI_Q50, ["Q50"]),
  ...group("Infiniti", INFINITI_Q60, ["Q60"]),
  ...group("Infiniti", INFINITI_Q70, ["Q70"]),
  ...group("Infiniti", INFINITI_QX30, ["QX30"]),
  ...group("Infiniti", INFINITI_QX50, ["QX50"]),
  ...group("Infiniti", INFINITI_QX55, ["QX55"]),
  ...group("Infiniti", INFINITI_QX60, ["QX60"]),
  ...group("Infiniti", INFINITI_QX70, ["QX70"]),
  ...group("Infiniti", INFINITI_QX80, ["QX80"]),
  ...group("Isuzu", ISUZU_DMAX_MUX, ["D-Max", "MU-X"]),
  ...group("Isuzu", ISUZU_RODEO, ["Rodeo"]),
  ...group("Isuzu", ISUZU_TROOPER, ["Trooper"]),
  ...group("Iveco", IVECO_DAILY, ["Daily"]),
  ...group("Iveco", IVECO_EUROCARGO, ["Eurocargo"]),
  ...group("Iveco", IVECO_MASSIF, ["Massif"]),
  ...group("Jaguar", JAGUAR_EPACE, ["E-Pace"]),
  ...group("Jaguar", JAGUAR_FPACE, ["F-Pace"]),
  ...group("Jaguar", JAGUAR_FPACE_SVR, ["F-Pace SVR"]),
  ...group("Jaguar", JAGUAR_XJ, ["XJ"]),
  ...group("Jaguar", JAGUAR_XK, ["XK / XKR"]),
  ...group("Jaguar", JAGUAR_STYPE, ["S-Type"]),
  ...group("Jaguar", JAGUAR_XTYPE, ["X-Type"]),
  ...group("Jeep", JEEP_AVENGER, ["Avenger"]),
  ...group("Jeep", JEEP_CHEROKEE, ["Cherokee"]),
  ...group("Jeep", JEEP_COMMANDER, ["Commander"]),
  ...group("Jeep", JEEP_COMPASS, ["Compass"]),
  ...group("Jeep", JEEP_GLADIATOR, ["Gladiator"]),
  ...group("Jeep", JEEP_GCHEROKEE, ["Grand Cherokee"]),
  ...group("Jeep", JEEP_PATRIOT, ["Patriot"]),
  ...group("Jeep", JEEP_RENEGADE, ["Renegade"]),
  ...group("Kia", KIA_CARENS, ["Carens"]),
  ...group("Kia", KIA_CARNIVAL, ["Carnival"]),
  ...group("Kia", KIA_CEED, ["Ceed", "XCeed"]),
  ...group("Kia", KIA_PROCEED_GT, ["Proceed GT"]),
  ...group("Kia", KIA_CERATO, ["Cerato / Forte"]),
  ...group("Kia", KIA_NIRO, ["Niro"]),
  ...group("Kia", KIA_OPTIMA, ["Optima / K5"]),
  ...group("Kia", KIA_PICANTO, ["Picanto"]),
  ...group("Kia", KIA_RIO, ["Rio"]),
  ...group("Kia", KIA_SELTOS, ["Seltos"]),
  ...group("Kia", KIA_SORENTO, ["Sorento"]),
  ...group("Kia", KIA_SOUL, ["Soul"]),
  ...group("Kia", KIA_SPORTAGE, ["Sportage"]),
  ...group("Kia", KIA_STINGER, ["Stinger"]),
  ...group("Kia", KIA_STONIC, ["Stonic"]),
  ...group("Kia", KIA_TELLURIDE, ["Telluride"]),
  ...group("Kia", KIA_VENGA, ["Venga"]),
  ...group("Koenigsegg", KOENIGSEGG_50V8TT, ["Agera", "Jesko", "Regera"]),
  ...group("Koenigsegg", KOENIGSEGG_CCX, ["CCX"]),
  ...group("Koenigsegg", KOENIGSEGG_GEMERA, ["Gemera"]),
  ...group("KTM", KTM_XBOW, ["X-Bow", "X-Bow GT"]),
  ...group("KTM", KTM_GTXR, ["X-Bow GT-XR"]),
  ...group("Lada", LADA_GRANTA, ["Granta"]),
  ...group("Lada", LADA_KALINA, ["Kalina"]),
  ...group("Lada", LADA_NIVA, ["Niva"]),
  ...group("Lada", LADA_PRIORA, ["Priora"]),
  ...group("Lada", LADA_VESTA, ["Vesta"]),
  ...group("Lada", LADA_XRAY, ["XRAY"]),
  ...group("Lamborghini", LAMBO_DIABLO, ["Diablo"]),
  ...group("Lamborghini", LAMBO_GALLARDO, ["Gallardo"]),
  ...group("Lamborghini", LAMBO_MURCI, ["Murciélago"]),
  ...group("Lamborghini", LAMBO_REVUELTO, ["Revuelto"]),
  ...group("Lancia", LANCIA_DELTA, ["Delta"]),
  ...group("Lancia", LANCIA_MUSA, ["Musa"]),
  ...group("Lancia", LANCIA_PHEDRA, ["Phedra"]),
  ...group("Lancia", LANCIA_THESIS, ["Thesis"]),
  ...group("Lancia", LANCIA_VOYAGER, ["Voyager"]),
  ...group("Lancia", LANCIA_YPSILON, ["Ypsilon"]),
  ...group("Land Rover", LANDROVER_DISCOVERY_SPORT_EVOQUE, ["Discovery Sport", "Range Rover Evoque"]),
  ...group("Land Rover", LANDROVER_FREELANDER, ["Freelander"]),
  ...group("Land Rover", LANDROVER_VELAR, ["Range Rover Velar"]),
  ...group("Lexus", LEXUS_CT, ["CT"]),
  ...group("Lexus", LEXUS_ES, ["ES"]),
  ...group("Lexus", LEXUS_GS, ["GS"]),
  ...group("Lexus", LEXUS_GSF, ["GS F"]),
  ...group("Lexus", LEXUS_GX, ["GX"]),
  ...group("Lexus", LEXUS_IS, ["IS"]),
  ...group("Lexus", LEXUS_ISF_RCF, ["IS F", "RC F"]),
  ...group("Lexus", LEXUS_LC, ["LC"]),
  ...group("Lexus", LEXUS_LS, ["LS"]),
  ...group("Lexus", LEXUS_LX, ["LX"]),
  ...group("Lexus", LEXUS_NX, ["NX"]),
  ...group("Lexus", LEXUS_RC, ["RC"]),
  ...group("Lexus", LEXUS_RX, ["RX"]),
  ...group("Lexus", LEXUS_SC, ["SC"]),
  ...group("Lexus", LEXUS_TX, ["TX"]),
  ...group("Lexus", LEXUS_UX, ["UX"]),
  ...group("Lincoln", LINCOLN_AVIATOR, ["Aviator"]),
  ...group("Lincoln", LINCOLN_CONTINENTAL, ["Continental"]),
  ...group("Lincoln", LINCOLN_CORSAIR, ["Corsair"]),
  ...group("Lincoln", LINCOLN_MKC, ["MKC"]),
  ...group("Lincoln", LINCOLN_MKS_MKT_MKX, ["MKS", "MKT", "MKX"]),
  ...group("Lincoln", LINCOLN_MKZ, ["MKZ"]),
  ...group("Lincoln", LINCOLN_NAUTILUS, ["Nautilus"]),
  ...group("Lincoln", LINCOLN_NAVIGATOR, ["Navigator"]),
  ...group("Lotus", LOTUS_ELISE_EXIGE, ["Elise", "Exige"]),
  ...group("Lotus", LOTUS_EMIRA, ["Emira"]),
  ...group("Lotus", LOTUS_ESPRIT, ["Esprit"]),
  ...group("Lotus", LOTUS_EUROPA, ["Europa"]),
  ...group("Lotus", LOTUS_EVORA, ["Evora"]),
  ...group("Lynk & Co", LYNK_SMALL, ["01", "03 / 03+", "05"]),
  ...group("Lynk & Co", LYNK_02_06, ["02", "06"]),
  ...group("Lynk & Co", LYNK_09, ["09"]),
  ...group("Mahindra", MAHINDRA_BOLERO, ["Bolero"]),
  ...group("Mahindra", MAHINDRA_PICKUP_SCORPIO, ["Pik-Up", "Scorpio"]),
  ...group("Mahindra", MAHINDRA_THAR, ["Thar"]),
  ...group("Mahindra", MAHINDRA_XUV300, ["XUV300"]),
  ...group("Mahindra", MAHINDRA_XUV500_700, ["XUV500", "XUV700"]),
  ...group("MAN", MAN_TGE, ["TGE"]),
  ...group("Maserati", MASERATI_3200, ["3200 GT / 4200 GT"]),
  ...group("Maserati", MASERATI_GHIBLI_QUATTRO, ["Ghibli", "Quattroporte"]),
  ...group("Maserati", MASERATI_GRANCABRIO_GRANTURISMO, ["GranCabrio", "GranTurismo"]),
  ...group("Maserati", MASERATI_GRECALE, ["Grecale"]),
  ...group("Maserati", MASERATI_LEVANTE, ["Levante"]),
  ...group("Maserati", MASERATI_MC20, ["MC20"]),
  ...group("Mazda", MAZDA_2, ["Mazda2"]),
  ...group("Mazda", MAZDA_3, ["Mazda3"]),
  ...group("Mazda", MAZDA_5, ["Mazda5"]),
  ...group("Mazda", MAZDA_6, ["Mazda6"]),
  ...group("Mazda", MAZDA_BT50, ["BT-50"]),
  ...group("Mazda", MAZDA_CX3, ["CX-3"]),
  ...group("Mazda", MAZDA_CX30, ["CX-30"]),
  ...group("Mazda", MAZDA_CX5, ["CX-5"]),
  ...group("Mazda", MAZDA_CX50, ["CX-50"]),
  ...group("Mazda", MAZDA_CX60_CX80_CX90, ["CX-60", "CX-80", "CX-90"]),
  ...group("Mazda", MAZDA_CX8, ["CX-8"]),
  ...group("Mazda", MAZDA_CX9, ["CX-9"]),
  ...group("Mazda", MAZDA_RX7, ["RX-7"]),
  ...group("Mazda", MAZDA_RX8, ["RX-8"]),
  ...group("McLaren", MCLAREN_38, ["540C", "600LT", "620R", "650S", "675LT", "MP4-12C"]),
  ...group("McLaren", MCLAREN_40, ["750S", "765LT", "GT / GTS", "Senna"]),
  ...group("McLaren", MCLAREN_ARTURA_P1, ["Artura"]),
  ...group("McLaren", MCLAREN_P1, ["P1"]),
  ...group("Mercedes-Benz", MERC_A_B_CLA_GLA_GLB, ["A-Class", "B-Class", "CLA", "GLA", "GLB"]),
  ...group("Mercedes-Benz", MERC_C_E, ["C-Class", "E-Class"]),
  ...group("Mercedes-Benz", MERC_CL, ["CL-Class"]),
  ...group("Mercedes-Benz", MERC_CLK, ["CLK"]),
  ...group("Mercedes-Benz", MERC_CLS, ["CLS"]),
  ...group("Mercedes-Benz", MERC_CLS_AMG, ["AMG CLS53 / CLS63"]),
  ...group("Mercedes-Benz", MERC_G, ["G-Class"]),
  ...group("Mercedes-Benz", MERC_GLC, ["GLC"]),
  ...group("Mercedes-Benz", MERC_GLC_AMG, ["AMG GLC43 / GLC63"]),
  ...group("Mercedes-Benz", MERC_GLE, ["GLE"]),
  ...group("Mercedes-Benz", MERC_GLE_AMG, ["AMG GLE53 / GLE63"]),
  ...group("Mercedes-Benz", MERC_GLA_AMG, ["AMG GLA35 / GLA45"]),
  ...group("Mercedes-Benz", MERC_CLA_AMG, ["AMG CLA35 / CLA45"]),
  ...group("Mercedes-Benz", MERC_GLK_ML, ["GLK", "ML-Class"]),
  ...group("Mercedes-Benz", MERC_GLS_R, ["GLS", "R-Class"]),
  ...group("Mercedes-Benz", MERC_S, ["S-Class"]),
  ...group("Mercedes-Benz", MERC_S_AMG, ["AMG S63 / S65"]),
  ...group("Mercedes-Benz", MERC_SL, ["SL"]),
  ...group("Mercedes-Benz", MERC_SLK_SLC, ["SLC / SLK"]),
  ...group("Mercedes-Benz", MERC_SPRINTER, ["Sprinter"]),
  ...group("Mercedes-Benz", MERC_VCLASS_VITO, ["V-Class / Viano", "Vito"]),
  ...group("Mercedes-Benz", MERC_XCLASS, ["X-Class"]),
  ...group("Mercury", MERCURY_COUGAR, ["Cougar"]),
  ...group("Mercury", MERCURY_GRAND_MARQUIS, ["Grand Marquis"]),
  ...group("Mercury", MERCURY_MARINER_MILAN, ["Mariner", "Milan"]),
  ...group("Mercury", MERCURY_MOUNTAINEER, ["Mountaineer"]),
  ...group("MG", MG_GS, ["GS"]),
  ...group("MG", MG_HS, ["HS"]),
  ...group("MG", MG_3, ["MG3"]),
  ...group("MG", MG_5, ["MG5"]),
  ...group("MG", MG_6, ["MG6"]),
  ...group("MG", MG_7, ["MG7"]),
  ...group("MG", MG_TF, ["TF"]),
  ...group("MG", MG_ZR, ["ZR"]),
  ...group("MG", MG_ZS, ["ZS"]),
  ...group("MG", MG_ZT, ["ZT"]),
  ...group("MINI", MINI_CLUBMAN_CONVERTIBLE, ["Clubman", "Convertible"]),
  ...group("MINI", MINI_COUNTRYMAN, ["Countryman"]),
  ...group("MINI", MINI_COUPE_ROADSTER_PACEMAN, ["Coupe", "Paceman", "Roadster"]),
  ...group("MINI", MINI_HATCH, ["Hatch (One / Cooper / Cooper S / Cooper D)"]),
  ...group("Mitsubishi", MITSU_3000GT, ["3000GT"]),
  ...group("Mitsubishi", MITSU_ASX, ["ASX / Outlander Sport"]),
  ...group("Mitsubishi", MITSU_COLT, ["Colt"]),
  ...group("Mitsubishi", MITSU_ECLIPSE, ["Eclipse"]),
  ...group("Mitsubishi", MITSU_ECLIPSE_CROSS, ["Eclipse Cross"]),
  ...group("Mitsubishi", MITSU_GALANT, ["Galant"]),
  ...group("Mitsubishi", MITSU_GRANDIS, ["Grandis"]),
  ...group("Mitsubishi", MITSU_L200, ["L200 / Triton"]),
  ...group("Mitsubishi", MITSU_LANCER, ["Lancer"]),
  ...group("Mitsubishi", MITSU_MIRAGE, ["Mirage"]),
  ...group("Mitsubishi", MITSU_OUTLANDER, ["Outlander"]),
  ...group("Mitsubishi", MITSU_PAJERO, ["Pajero / Shogun"]),
  ...group("Morgan", MORGAN_AERO8, ["Aero 8"]),
  ...group("Morgan", MORGAN_PLUSFOUR, ["Plus Four"]),
  ...group("Morgan", MORGAN_PLUSSIX, ["Plus Six"]),
  ...group("Morgan", MORGAN_PLUS4, ["Plus 4"]),
  ...group("Morgan", MORGAN_PLUS8, ["Plus 8"]),
  ...group("Morgan", MORGAN_ROADSTER, ["Roadster"]),
  ...group("Nissan", NISSAN_400Z, ["400Z / Z"]),
  ...group("Nissan", NISSAN_ALMERA, ["Almera"]),
  ...group("Nissan", NISSAN_ALTIMA, ["Altima"]),
  ...group("Nissan", NISSAN_ARMADA_TITAN, ["Armada", "Titan"]),
  ...group("Nissan", NISSAN_CUBE, ["Cube"]),
  ...group("Nissan", NISSAN_FRONTIER, ["Frontier / Navara"]),
  ...group("Nissan", NISSAN_JUKE, ["Juke"]),
  ...group("Nissan", NISSAN_MAXIMA, ["Maxima"]),
  ...group("Nissan", NISSAN_MICRA, ["Micra"]),
  ...group("Nissan", NISSAN_MURANO, ["Murano"]),
  ...group("Nissan", NISSAN_NOTE, ["Note"]),
  ...group("Nissan", NISSAN_NV, ["NV200 / NV300 / NV400"]),
  ...group("Nissan", NISSAN_PATHFINDER, ["Pathfinder"]),
  ...group("Nissan", NISSAN_PATROL, ["Patrol"]),
  ...group("Nissan", NISSAN_PRIMASTAR, ["Primastar"]),
  ...group("Nissan", NISSAN_PRIMERA, ["Primera"]),
  ...group("Nissan", NISSAN_PULSAR, ["Pulsar"]),
  ...group("Nissan", NISSAN_ROGUE_XTRAIL, ["Rogue", "X-Trail"]),
  ...group("Nissan", NISSAN_SENTRA, ["Sentra"]),
  ...group("Nissan", NISSAN_SILVIA, ["Silvia / 200SX"]),
  ...group("Nissan", NISSAN_SKYLINE, ["Skyline"]),
  ...group("Nissan", NISSAN_TERRANO, ["Terrano"]),
  ...group("Opel", OPEL_ADAM, ["Adam"]),
  ...group("Opel", OPEL_AGILA, ["Agila"]),
  ...group("Opel", OPEL_ANTARA, ["Antara"]),
  ...group("Opel", OPEL_ASTRA, ["Astra"]),
  ...group("Opel", OPEL_CASCADA, ["Cascada"]),
  ...group("Opel", OPEL_COMBO, ["Combo"]),
  ...group("Opel", OPEL_CORSA, ["Corsa"]),
  ...group("Opel", OPEL_CROSSLAND, ["Crossland"]),
  ...group("Opel", OPEL_FRONTERA, ["Frontera"]),
  ...group("Opel", OPEL_GRANDLAND, ["Grandland"]),
  ...group("Opel", OPEL_GT, ["GT"]),
  ...group("Opel", OPEL_INSIGNIA, ["Insignia"]),
  ...group("Opel", OPEL_INSIGNIA_OPC, ["Insignia OPC"]),
  ...group("Opel", OPEL_KARL, ["Karl"]),
  ...group("Opel", OPEL_MERIVA, ["Meriva"]),
  ...group("Opel", OPEL_MOKKA, ["Mokka"]),
  ...group("Opel", OPEL_MOVANO, ["Movano"]),
  ...group("Opel", OPEL_OMEGA, ["Omega"]),
  ...group("Opel", OPEL_SIGNUM, ["Signum"]),
  ...group("Opel", OPEL_TIGRA, ["Tigra"]),
  ...group("Opel", OPEL_VECTRA, ["Vectra"]),
  ...group("Opel", OPEL_VIVARO, ["Vivaro"]),
  ...group("Opel", OPEL_ZAFIRA, ["Zafira"]),
  ...group("Pagani", PAGANI_60V12TT, ["Huayra", "Utopia"]),
  ...group("Pagani", PAGANI_ZONDA, ["Zonda"]),
  ...group("Peugeot", PEUGEOT_107_108, ["107", "108"]),
  ...group("Peugeot", PEUGEOT_206, ["206"]),
  ...group("Peugeot", PEUGEOT_207, ["207"]),
  ...group("Peugeot", PEUGEOT_208, ["208"]),
  ...group("Peugeot", PEUGEOT_301, ["301"]),
  ...group("Peugeot", PEUGEOT_307, ["307"]),
  ...group("Peugeot", PEUGEOT_308, ["308"]),
  ...group("Peugeot", PEUGEOT_407, ["407"]),
  ...group("Peugeot", PEUGEOT_408, ["408"]),
  ...group("Peugeot", PEUGEOT_508, ["508"]),
  ...group("Peugeot", PEUGEOT_508PSE, ["508 PSE"]),
  ...group("Peugeot", PEUGEOT_807, ["807"]),
  ...group("Peugeot", PEUGEOT_2008, ["2008"]),
  ...group("Peugeot", PEUGEOT_3008, ["3008"]),
  ...group("Peugeot", PEUGEOT_4007, ["4007"]),
  ...group("Peugeot", PEUGEOT_4008, ["4008"]),
  ...group("Peugeot", PEUGEOT_5008, ["5008"]),
  ...group("Peugeot", PEUGEOT_BOXER_EXPERT_TRAVELLER, ["Boxer", "Expert", "Traveller"]),
  ...group("Peugeot", PEUGEOT_PARTNER_RIFTER, ["Partner", "Rifter"]),
  ...group("Polestar", POLESTAR_1, ["Polestar 1"]),
  ...group("Polestar", POLESTAR_VOLVO_PE, ["Volvo S60 / V60 Polestar Engineered"]),
  ...group("Pontiac", PONTIAC_BONNEVILLE, ["Bonneville"]),
  ...group("Pontiac", PONTIAC_FIREBIRD, ["Firebird / Trans Am"]),
  ...group("Pontiac", PONTIAC_G6, ["G6"]),
  ...group("Pontiac", PONTIAC_G8, ["G8"]),
  ...group("Pontiac", PONTIAC_GRANDAM, ["Grand Am"]),
  ...group("Pontiac", PONTIAC_GRANDPRIX, ["Grand Prix"]),
  ...group("Pontiac", PONTIAC_GTO, ["GTO"]),
  ...group("Pontiac", PONTIAC_SOLSTICE, ["Solstice"]),
  ...group("Pontiac", PONTIAC_VIBE, ["Vibe"]),
  ...group("Porsche", PORSCHE_911_CARRERA, ["911 Carrera"]),
  ...group("Porsche", PORSCHE_918, ["918 Spyder"]),
  ...group("Porsche", PORSCHE_BOXSTER_OLD, ["Boxster (986 / 987 / 981)"]),
  ...group("Porsche", PORSCHE_CAYMAN_OLD, ["Cayman (987 / 981)"]),
  ...group("Proton", PROTON_EXORA, ["Exora"]),
  ...group("Proton", PROTON_GEN2_PERSONA, ["Gen-2", "Persona"]),
  ...group("Proton", PROTON_IRIZ_SAGA, ["Iriz", "Saga"]),
  ...group("Proton", PROTON_PREVE, ["Prevé"]),
  ...group("Proton", PROTON_SATRIA, ["Satria Neo"]),
  ...group("Proton", PROTON_SUPRIMA, ["Suprima S"]),
  ...group("Proton", PROTON_X50, ["X50"]),
  ...group("Proton", PROTON_X70, ["X70"]),
  ...group("Proton", PROTON_X90, ["X90"]),
  ...group("RAM", RAM_2500_3500, ["2500", "3500"]),
  ...group("RAM", RAM_PROMASTER, ["ProMaster"]),
  ...group("Renault", RENAULT_ARKANA, ["Arkana"]),
  ...group("Renault", RENAULT_AUSTRAL_SYMBIOZ, ["Austral", "Symbioz"]),
  ...group("Renault", RENAULT_CAPTUR, ["Captur"]),
  ...group("Renault", RENAULT_CLIO, ["Clio"]),
  ...group("Renault", RENAULT_ESPACE_SCENIC, ["Espace", "Scenic"]),
  ...group("Renault", RENAULT_FLUENCE, ["Fluence"]),
  ...group("Renault", RENAULT_GRAND_SCENIC, ["Grand Scenic"]),
  ...group("Renault", RENAULT_KADJAR_ARKANA2, ["Kadjar"]),
  ...group("Renault", RENAULT_KANGOO, ["Kangoo"]),
  ...group("Renault", RENAULT_KOLEOS, ["Koleos"]),
  ...group("Renault", RENAULT_LAGUNA, ["Laguna"]),
  ...group("Renault", RENAULT_LATITUDE, ["Latitude"]),
  ...group("Renault", RENAULT_MASTER, ["Master"]),
  ...group("Renault", RENAULT_MEGANE, ["Megane"]),
  ...group("Renault", RENAULT_MODUS, ["Modus"]),
  ...group("Renault", RENAULT_RAFALE, ["Rafale"]),
  ...group("Renault", RENAULT_TALISMAN, ["Talisman"]),
  ...group("Renault", RENAULT_TRAFIC, ["Trafic"]),
  ...group("Renault", RENAULT_TWINGO, ["Twingo"]),
  ...group("Renault", RENAULT_VELSATIS, ["Vel Satis"]),
  ...group("Rolls-Royce", ROLLS_V12TT, ["Cullinan", "Dawn", "Phantom", "Wraith"]),
  ...group("Rolls-Royce", ROLLS_GHOST, ["Ghost"]),
  ...group("Rolls-Royce", ROLLS_SERAPH, ["Silver Seraph"]),
  ...group("Rover", ROVER_25_45, ["25", "45"]),
  ...group("Rover", ROVER_75, ["75"]),
  ...group("Rover", ROVER_TF, ["MG Rover TF"]),
  ...group("Saab", SAAB_93, ["9-3"]),
  ...group("Saab", SAAB_94X, ["9-4X"]),
  ...group("Saab", SAAB_95, ["9-5"]),
  ...group("Saab", SAAB_97X, ["9-7X"]),
  ...group("Saab", SAAB_900, ["900"]),
  ...group("Saab", SAAB_9000, ["9000"]),
  ...group("Scion", SCION_FRS, ["FR-S"]),
  ...group("Scion", SCION_IA, ["iA"]),
  ...group("Scion", SCION_IM_XD, ["iM", "xD"]),
  ...group("Scion", SCION_TC, ["tC"]),
  ...group("Scion", SCION_XA_XB, ["xA", "xB"]),
  ...group("SEAT", SEAT_ALHAMBRA, ["Alhambra"]),
  ...group("SEAT", SEAT_ALTEA, ["Altea"]),
  ...group("SEAT", SEAT_ARONA, ["Arona"]),
  ...group("SEAT", SEAT_ATECA, ["Ateca"]),
  ...group("SEAT", SEAT_CORDOBA, ["Cordoba"]),
  ...group("SEAT", SEAT_EXEO, ["Exeo"]),
  ...group("SEAT", SEAT_IBIZA, ["Ibiza"]),
  ...group("SEAT", SEAT_LEON, ["Leon"]),
  ...group("SEAT", SEAT_MII, ["Mii"]),
  ...group("SEAT", SEAT_TARRACO, ["Tarraco"]),
  ...group("SEAT", SEAT_TOLEDO, ["Toledo"]),
  ...group("Škoda", SKODA_CITIGO, ["Citigo"]),
  ...group("Škoda", SKODA_ENYAQ, ["Enyaq"]),
  ...group("Škoda", SKODA_FABIA, ["Fabia"]),
  ...group("Škoda", SKODA_KAMIQ, ["Kamiq"]),
  ...group("Škoda", SKODA_KAROQ, ["Karoq"]),
  ...group("Škoda", SKODA_KODIAQ, ["Kodiaq"]),
  ...group("Škoda", SKODA_OCTAVIA, ["Octavia"]),
  ...group("Škoda", SKODA_RAPID, ["Rapid"]),
  ...group("Škoda", SKODA_ROOMSTER, ["Roomster"]),
  ...group("Škoda", SKODA_SCALA, ["Scala"]),
  ...group("Škoda", SKODA_SUPERB, ["Superb"]),
  ...group("Škoda", SKODA_YETI, ["Yeti"]),
  ...group("Smart", SMART_FORFOUR, ["Forfour"]),
  ...group("Smart", SMART_FORTWO, ["Fortwo"]),
  ...group("Smart", SMART_ROADSTER, ["Roadster"]),
  ...group("SsangYong / KGM", SSANGYONG_ACTYON_MUSSO, ["Actyon", "Musso"]),
  ...group("SsangYong / KGM", SSANGYONG_KORANDO, ["Korando"]),
  ...group("SsangYong / KGM", SSANGYONG_KYRON, ["Kyron"]),
  ...group("SsangYong / KGM", SSANGYONG_REXTOn, ["Rexton"]),
  ...group("SsangYong / KGM", SSANGYONG_RODIUS, ["Rodius / Turismo"]),
  ...group("SsangYong / KGM", SSANGYONG_TIVOLI, ["Tivoli"]),
  ...group("SsangYong / KGM", SSANGYONG_TORRES, ["Torres"]),
  ...group("Subaru", SUBARU_AScent, ["Ascent"]),
  ...group("Subaru", SUBARU_BRZ, ["BRZ"]),
  ...group("Subaru", SUBARU_CROSSTREK, ["Crosstrek / XV"]),
  ...group("Subaru", SUBARU_FORESTER, ["Forester"]),
  ...group("Subaru", SUBARU_IMPREZA, ["Impreza"]),
  ...group("Subaru", SUBARU_LEGACY_OUTBACK, ["Legacy", "Outback"]),
  ...group("Subaru", SUBARU_LEVORG, ["Levorg"]),
  ...group("Subaru", SUBARU_TRIBECA, ["Tribeca"]),
  ...group("Suzuki", SUZUKI_ACROSS, ["Across"]),
  ...group("Suzuki", SUZUKI_ALTO_CELERIO, ["Alto", "Celerio"]),
  ...group("Suzuki", SUZUKI_BALENO, ["Baleno"]),
  ...group("Suzuki", SUZUKI_GRAND_VITARA, ["Grand Vitara"]),
  ...group("Suzuki", SUZUKI_IGNIS, ["Ignis"]),
  ...group("Suzuki", SUZUKI_JIMNY, ["Jimny"]),
  ...group("Suzuki", SUZUKI_KIZASHI, ["Kizashi"]),
  ...group("Suzuki", SUZUKI_LIANA, ["Liana"]),
  ...group("Suzuki", SUZUKI_SCROSS_VITARA, ["S-Cross", "Vitara"]),
  ...group("Suzuki", SUZUKI_SPLASH, ["Splash"]),
  ...group("Suzuki", SUZUKI_SWACE, ["Swace"]),
  ...group("Suzuki", SUZUKI_SWIFT, ["Swift"]),
  ...group("Suzuki", SUZUKI_SWIFT_SPORT, ["Swift Sport"]),
  ...group("Suzuki", SUZUKI_SX4, ["SX4"]),
  ...group("Tata", TATA_HARRIER, ["Harrier"]),
  ...group("Tata", TATA_HEXA, ["Hexa"]),
  ...group("Tata", TATA_INDICA, ["Indica"]),
  ...group("Tata", TATA_NEXON, ["Nexon"]),
  ...group("Tata", TATA_SAFARI, ["Safari"]),
  ...group("Tata", TATA_TIAGO, ["Tiago"]),
  ...group("Tata", TATA_XENON, ["Xenon"]),
  ...group("Toyota", TOYOTA_4RUNNER, ["4Runner"]),
  ...group("Toyota", TOYOTA_ALPHARD, ["Alphard"]),
  ...group("Toyota", TOYOTA_AURIS_COROLLA, ["Auris", "Corolla"]),
  ...group("Toyota", TOYOTA_AVALON_CAMRY, ["Avalon", "Camry"]),
  ...group("Toyota", TOYOTA_AVENSIS, ["Avensis"]),
  ...group("Toyota", TOYOTA_CELICA, ["Celica"]),
  ...group("Toyota", TOYOTA_CHR, ["C-HR"]),
  ...group("Toyota", TOYOTA_CROWN, ["Crown"]),
  ...group("Toyota", TOYOTA_FJ, ["FJ Cruiser"]),
  ...group("Toyota", TOYOTA_FORTUNER, ["Fortuner"]),
  ...group("Toyota", TOYOTA_HIACE_PROACE, ["Hiace", "Proace"]),
  ...group("Toyota", TOYOTA_HIGHLANDER, ["Highlander"]),
  ...group("Toyota", TOYOTA_HILUX, ["Hilux"]),
  ...group("Toyota", TOYOTA_IQ, ["IQ"]),
  ...group("Toyota", TOYOTA_LANDCRUISER, ["Land Cruiser"]),
  ...group("Toyota", TOYOTA_MR2, ["MR2"]),
  ...group("Toyota", TOYOTA_PRIUS, ["Prius"]),
  ...group("Toyota", TOYOTA_RAV4, ["RAV4"]),
  ...group("Toyota", TOYOTA_SEQUOIA, ["Sequoia"]),
  ...group("Toyota", TOYOTA_SIENNA, ["Sienna"]),
  ...group("Toyota", TOYOTA_TACOMA, ["Tacoma"]),
  ...group("Toyota", TOYOTA_TUNDRA, ["Tundra"]),
  ...group("Toyota", TOYOTA_URBAN_CRUISER, ["Urban Cruiser"]),
  ...group("Toyota", TOYOTA_AYGO, ["Aygo / Aygo X"]),
  ...group("Toyota", TOYOTA_VERSO, ["Verso"]),
  ...group("Toyota", TOYOTA_YARIS, ["Yaris"]),
  ...group("Vauxhall", OPEL_ADAM, ["Adam"]),
  ...group("Vauxhall", OPEL_AGILA, ["Agila"]),
  ...group("Vauxhall", OPEL_ANTARA, ["Antara"]),
  ...group("Vauxhall", OPEL_ASTRA, ["Astra"]),
  ...group("Vauxhall", OPEL_CASCADA, ["Cascada"]),
  ...group("Vauxhall", OPEL_COMBO, ["Combo"]),
  ...group("Vauxhall", OPEL_CORSA, ["Corsa"]),
  ...group("Vauxhall", OPEL_CROSSLAND, ["Crossland"]),
  ...group("Vauxhall", OPEL_FRONTERA, ["Frontera"]),
  ...group("Vauxhall", OPEL_GRANDLAND, ["Grandland"]),
  ...group("Vauxhall", OPEL_INSIGNIA, ["Insignia"]),
  ...group("Vauxhall", OPEL_MERIVA, ["Meriva"]),
  ...group("Vauxhall", OPEL_MOKKA, ["Mokka"]),
  ...group("Vauxhall", VAUXHALL_MONARO, ["Monaro"]),
  ...group("Vauxhall", OPEL_MOVANO, ["Movano"]),
  ...group("Vauxhall", OPEL_SIGNUM, ["Signum"]),
  ...group("Vauxhall", OPEL_TIGRA, ["Tigra"]),
  ...group("Vauxhall", OPEL_VECTRA, ["Vectra"]),
  ...group("Vauxhall", OPEL_VIVARO, ["Vivaro"]),
  ...group("Vauxhall", VAUXHALL_VX220, ["VX220"]),
  ...group("Vauxhall", OPEL_ZAFIRA, ["Zafira"]),
  ...group("Volkswagen", VW_AMAROK, ["Amarok"]),
  ...group("Volkswagen", VW_ARTEON, ["Arteon"]),
  ...group("Volkswagen", VW_ARTEON_R, ["Arteon R"]),
  ...group("Volkswagen", VW_BEETLE_BORA, ["Beetle", "Bora"]),
  ...group("Volkswagen", VW_CADDY, ["Caddy"]),
  ...group("Volkswagen", VW_TRANSPORTER_FAMILY, ["California", "Caravelle", "Multivan", "Transporter (T4 / T5 / T6 / T6.1 / T7)"]),
  ...group("Volkswagen", VW_CC, ["CC"]),
  ...group("Volkswagen", VW_CRAFTER, ["Crafter"]),
  ...group("Volkswagen", VW_EOS, ["Eos"]),
  ...group("Volkswagen", VW_FOX_LUPO, ["Fox", "Lupo"]),
  ...group("Volkswagen", VW_GOLF, ["Golf"]),
  ...group("Volkswagen", VW_GOLF_GTE, ["Golf GTE"]),
  ...group("Volkswagen", VW_JETTA, ["Jetta"]),
  ...group("Volkswagen", VW_PASSAT, ["Passat"]),
  ...group("Volkswagen", VW_PHAETON, ["Phaeton"]),
  ...group("Volkswagen", VW_POLO, ["Polo"]),
  ...group("Volkswagen", VW_SCIROCCO, ["Scirocco"]),
  ...group("Volkswagen", VW_SHARAN_TOURAN, ["Sharan", "Touran"]),
  ...group("Volkswagen", VW_TCROSS_TAIGO, ["T-Cross", "Taigo"]),
  ...group("Volkswagen", VW_TROC, ["T-Roc"]),
  ...group("Volkswagen", VW_TROC_R_TIGUAN_R, ["T-Roc R", "Tiguan R"]),
  ...group("Volkswagen", VW_TIGUAN, ["Tiguan"]),
  ...group("Volkswagen", VW_TOUREG, ["Touareg"]),
  ...group("Volkswagen", VW_UP, ["Up! / Up! GTI"]),
  ...group("Volvo", VOLVO_C30_S40_V40_V50, ["C30", "S40", "V40", "V50"]),
  ...group("Volvo", VOLVO_C70, ["C70"]),
  ...group("Volvo", VOLVO_S60_V60, ["S60", "V60"]),
  ...group("Volvo", VOLVO_S80_V70_XC70, ["S80", "V70", "XC70"]),
  ...group("Volvo", VOLVO_90SERIES, ["S90", "V90", "XC90"]),
  ...group("Volvo", VOLVO_XC40, ["XC40"]),
  ...group("Volvo", VOLVO_XC60, ["XC60"]),
};

// --- Year filtering -------------------------------------------------------
// Engines also depend on the year of the car: a 2017 Golf never had the
// 1.9 TDI (that engine ended in 2009), and a 2006 Golf never had the
// 1.0 TSI (from 2014). The rules below give each engine family an
// approximate production window [fromYear, toYear]; engines with no rule
// are always offered. If no year is selected yet, nothing is filtered.

export function parseEngineYear(year?: string | number | null): number | null {
  if (year == null || year === "") return null;
  if (typeof year === "number") return Number.isFinite(year) ? year : null;
  if (year === "Para vitit 1995") return 1994;
  const parsed = parseInt(year, 10);
  return Number.isNaN(parsed) ? null : parsed;
}

interface EngineYearRule {
  match: RegExp;
  from?: number;
  to?: number;
}

// Model-specific corrections on top of the general rules (brand/model are
// the exact values from cars.ts).
const ENGINE_YEAR_OVERRIDES: (EngineYearRule & { brand: string; model?: string })[] = [
  { brand: "Volkswagen", model: "Golf", match: /^1\.6 MPI/, to: 2012 }, // Golf MPI ended with the Mk6
  { brand: "Audi", model: "Q7", match: /^4\.2 TDI/, from: 2005, to: 2015 }, // Q7 II (2015+) has no 4.2 TDI V8
  { brand: "Audi", model: "Q7", match: /^6\.0 V12 TDI/, from: 2008, to: 2011 }, // Q7 V12 TDI existed only 2008-2011
];

const ENGINE_YEAR_RULES: EngineYearRule[] = [
  // Pure electric cars need a modern year.
  { match: /^Elektrike/, from: 2010 },
  // Plug-in hybrids.
  { match: /plug-in|ehybrid|e-hibrid|phev/i, from: 2012 },
  // Combined-name engines (e.g. "1.2 TSI / HTP") keep the older engine too.
  { match: /HTP/ },
  // Volkswagen Group diesels.
  { match: /^1\.9 (TDI|SDi)/, to: 2009 },
  { match: /^1\.7 SDI/, to: 2009 },
  { match: /^1\.4 TDI/, from: 2003, to: 2009 },
  { match: /^1\.6 TDI/, from: 2009 },
  { match: /^2\.0 (BiTDI|TDI)/, from: 2003 },
  { match: /^3\.0 TDI/, from: 2003 },
  { match: /^4\.0 (TDI V8|V8 TDI)/, from: 2005 },
  { match: /^4\.2 TDI/, from: 2005, to: 2018 },
  { match: /^5\.0 TDI/, to: 2010 },
  { match: /^2\.5 TDI/, to: 2009 },
  { match: /^2\.7 TDI/, from: 2004, to: 2011 },
  // Volkswagen Group petrol turbos.
  { match: /^1\.0 TSI/, from: 2014 },
  { match: /^1\.2 TSI/, from: 2009 },
  { match: /^1\.4 TSI/, from: 2005 },
  { match: /^1\.5 TSI/, from: 2017 },
  { match: /^1\.8 TSI/, from: 2007 },
  { match: /^1\.6 FSI/, to: 2008 },
  { match: /^1\.0 TFSI/, from: 2015 },
  { match: /^1\.2 TFSI/, from: 2012 },
  { match: /^1\.4 TFSI/, from: 2006 },
  { match: /^1\.5 TFSI/, from: 2016 },
  { match: /^1\.8 TFSI/, from: 2007 },
  { match: /^2\.0 TFSI/, from: 2004 },
  { match: /^2\.5 TFSI/, from: 2009 },
  { match: /^2\.9 TFSI/, from: 2016 },
  { match: /^3\.0 TFSI/, from: 2008 },
  { match: /^4\.0 TFSI/, from: 2011 },
  { match: /^5\.0 TFSI/, from: 2005 },
  // Ford.
  { match: /^1\.0 EcoBoost/, from: 2012 },
  { match: /^1\.5 EcoBoost/, from: 2012 },
  { match: /^1\.6 EcoBoost/, from: 2010 },
  { match: /^2\.0 EcoBoost/, from: 2010 },
  { match: /^2\.3 EcoBoost/, from: 2015 },
  { match: /EcoBlue/, from: 2016 },
  { match: /^1\.3 TDCi/, from: 2003 },
  { match: /^1\.5 TDCi/, from: 2012 },
  { match: /^1\.6 TDCi/, from: 2004 },
  { match: /^1\.8 TDCi/, from: 2001 },
  { match: /^2\.0 TDCi/, from: 2000 },
  { match: /^2\.2 TDCi/, from: 2006 },
  // PSA (Peugeot/Citroën/DS) diesels and French petrol turbos.
  { match: /^1\.4 HDi/, from: 2002 },
  { match: /^1\.6 HDi/, from: 2004 },
  { match: /^2\.0 HDi/, from: 1999 },
  { match: /^2\.2 HDi/, from: 2000 },
  { match: /^1\.5 BlueHDi/, from: 2017 },
  { match: /^1\.6 BlueHDi/, from: 2014 },
  { match: /^2\.0 BlueHDi/, from: 2013 },
  { match: /^2\.7 V6 HDi/, from: 2005 },
  { match: /^3\.0 V6 HDi/, from: 2009 },
  { match: /^1\.2 PureTech/, from: 2012 },
  { match: /^0\.9 TCe/, from: 2012 },
  { match: /^1\.0 TCe/, from: 2019 },
  { match: /^1\.2 TCe/, from: 2012 },
  { match: /^1\.3 TCe/, from: 2018 },
  { match: /^1\.8 TCe/, from: 2017 },
  // Renault/Nissan dCi diesels.
  { match: /^1\.5 dCi/, from: 2001 },
  { match: /^1\.6 dCi/, from: 2011 },
  { match: /^1\.9 dCi/, from: 2001, to: 2009 },
  { match: /^2\.0 dCi/, from: 2005 },
  { match: /^2\.2 dCi/, from: 2001 },
  { match: /^2\.3 dCi/, from: 2010 },
  { match: /^2\.5 (Dizel \(dCi\)|dCi)/, from: 2005 },
  { match: /^1\.7 dCi/, from: 2018 },
  { match: /^3\.0 dCi/, from: 2009 },
  // Opel/Vauxhall CDTi diesels.
  { match: /^1\.3 CDTi/, from: 2003 },
  { match: /^1\.5 CDTi/, from: 2018 },
  { match: /^1\.6 CDTi/, from: 2013 },
  { match: /^1\.7 CDTi/, from: 2003, to: 2013 },
  { match: /^1\.9 CDTi/, from: 2004, to: 2011 },
  { match: /^2\.0 CDTi/, from: 2008 },
  { match: /^2\.3 CDTi/, from: 2010 },
  // Hyundai/Kia T-GDi petrol turbos.
  { match: /^1\.0 T-GDi/, from: 2015 },
  { match: /^1\.4 T-GDi/, from: 2015 },
  { match: /^1\.5 T-GDi/, from: 2019 },
  { match: /^1\.6 T-GDi/, from: 2011 },
  { match: /^2\.0 T-GDi/, from: 2009 },
  { match: /^2\.5 T-GDi/, from: 2019 },
  { match: /^3\.3 T-GDi/, from: 2017 },
  // Toyota GR cars (before the generic /B58/ rule below catches the Supra).
  { match: /GR Yaris/, from: 2020 },
  { match: /GR Supra/, from: 2019 },
  // BMW / MINI / Alpina engine codes. Combined-name strings (e.g.
  // "N20 / B48") come first so the window starts with the older code;
  // the S55 rule also covers the "N55 turbo, M2 Competition S55" string.
  { match: /S55/, from: 2013, to: 2021 },
  { match: /N54 \/ N55/, from: 2006, to: 2019 },
  { match: /N54/, from: 2006, to: 2016 },
  { match: /N55/, from: 2009, to: 2019 },
  { match: /S58/, from: 2019 },
  { match: /B58/, from: 2015 },
  { match: /N63 \/ S63/, from: 2008 },
  { match: /^4\.4 V8 \(S63/, from: 2011 },
  { match: /N63/, from: 2008 },
  { match: /^4\.0 V8 \(S65/, from: 2007, to: 2013 },
  { match: /^5\.0 V10 \(S85/, from: 2005, to: 2010 },
  { match: /N20 \/ B48/, from: 2011 },
  { match: /B48/, from: 2014 },
  { match: /N47 \/ B47/, from: 2007 },
  { match: /B47/, from: 2014 },
  { match: /N57 \/ B57/, from: 2008 },
  { match: /quad-turbo/, from: 2019 },
  { match: /B57/, from: 2015 },
  { match: /B38/, from: 2013 },
  { match: /B37/, from: 2014 },
  { match: /N13/, from: 2011, to: 2017 },
  { match: /M54/, from: 2000, to: 2006 },
  { match: /N52/, from: 2004, to: 2015 },
  { match: /S50 \/ S54/, from: 2000, to: 2006 },
  { match: /M43 \/ M44/, from: 1994, to: 2004 },
  // Mercedes-Benz engine codes.
  { match: /M272 \/ M276/, from: 2004 },
  { match: /M272/, from: 2004, to: 2010 },
  { match: /M276/, from: 2010 },
  { match: /M113/, from: 1998, to: 2006 },
  { match: /M278/, from: 2010, to: 2018 },
  { match: /M260 \/ M274/, from: 2011 },
  { match: /M274/, from: 2011 },
  { match: /M260/, from: 2018 },
  { match: /M270/, from: 2011 },
  { match: /M282/, from: 2018 },
  { match: /M139/, from: 2019 },
  { match: /M157/, from: 2010 },
  { match: /M177/, from: 2014 },
  { match: /OM642 \/ OM656/, from: 2005 },
  { match: /OM642/, from: 2005 },
  { match: /OM656/, from: 2017 },
  { match: /OM651/, from: 2008 },
  { match: /OM654/, from: 2016 },
  { match: /OM622/, from: 2013 },
  { match: /OM608/, from: 2018 },
  // Toyota and Honda diesels / turbos.
  { match: /D-4D/, from: 2001 },
  { match: /i-CTDi/, from: 2005, to: 2012 },
  { match: /i-DTEC/, from: 2008 },
  { match: /^1\.0 VTEC Turbo/, from: 2016 },
  { match: /^1\.5 VTEC Turbo/, from: 2015 },
  { match: /^2\.0 VTEC Turbo/, from: 2015 },
  // Nissan, Mazda and Suzuki families.
  { match: /^1\.3 DIG-T/, from: 2019 },
  { match: /DIG-T/, from: 2010 },
  { match: /VC-Turbo/, from: 2017 },
  { match: /e-Power/, from: 2016 },
  { match: /Skyactiv-X/, from: 2019 },
  { match: /Skyactiv-D/, from: 2012 },
  { match: /Skyactiv/, from: 2011 },
  { match: /BoosterJet/, from: 2015 },
  // Hyundai/Kia common-rail diesels and GDI petrols (after the T-GDi rules).
  { match: /CRDi/, from: 2002 },
  { match: /GDi/, from: 2009 },
  { match: /Blue dCi/, from: 2018 },
  // Fiat / Alfa Romeo / Jeep diesels and MultiAir petrols.
  { match: /MultiJet/, from: 2003 },
  { match: /JTD/, from: 1997 },
  { match: /MultiAir/, from: 2009 },
  // Mitsubishi DI-D diesels.
  { match: /^1\.8 DI-D/, from: 2010 },
  { match: /^2\.2 DI-D/, from: 2006 },
  { match: /^2\.4 DI-D/, from: 2015 },
  // Volvo diesels.
  { match: /\(D4 \/ D5\)/, from: 2014 },
  { match: /^D5 \(2\.0/, from: 2014 },
  { match: /^2\.[45] Dizel \(D5\)/, from: 2001, to: 2016 },
  { match: /\(D3 \/ D4\)/, from: 2010 },
  { match: /Twin-Charged \(T6\)/, from: 2013 },
  // Jaguar / Land Rover diesels.
  { match: /Ingenium/, from: 2015 },
  { match: /SDV6/, from: 2009 },
  { match: /TDV6/, from: 2004 },
  { match: /SDV8/, from: 2010 },
  { match: /SD4/, from: 2011 },
  { match: /TD4/, from: 2006 },
  { match: /^3\.0 D(250|300)/, from: 2020 },
  { match: /^2\.0 D200/, from: 2020 },
  // Remaining Audi and Ford families.
  { match: /^4\.2 (FSI V8|V8 FSI)/, from: 2005 },
  { match: /^5\.2 FSI V10/, from: 2008 },
  { match: /EcoBoost V6|V6 EcoBoost/, from: 2010 },
  { match: /^3\.2 TDCi/, from: 2006, to: 2012 },
  // Niche engines that ended long ago.
  { match: /13B Twin-Turbo/, to: 2002 },
  { match: /RB26/, to: 2002 },
  // Mild hybrids appeared in the mid-2010s.
  { match: /Hibrid i butë|eTSI|M256|mild/i, from: 2016 },
  // Full hybrids exist since the late 1990s (first Prius, 1997).
  { match: /Hibrid/i, from: 1997 },
];

function engineOfferedInYear(engine: string, brand: string, model: string, year: number): boolean {
  const within = (rule: EngineYearRule) =>
    (rule.from == null || year >= rule.from) && (rule.to == null || year <= rule.to);
  for (const override of ENGINE_YEAR_OVERRIDES) {
    if (override.brand === brand && (override.model == null || override.model === model) && override.match.test(engine)) {
      return within(override);
    }
  }
  for (const rule of ENGINE_YEAR_RULES) {
    if (rule.match.test(engine)) return within(rule);
  }
  return true;
}

export function getEngines(brand: string, model: string, year?: string | number | null): string[] {
  // Model-specific list if the exact car is known; brand-wide list only for
  // "Other / Unlisted Model" (model === ""); generic list for custom brands.
  // When a year is given, engines that did not exist in that year are removed.
  const specific = MODEL_ENGINES[`${brand}|${model}`];
  const list = specific ?? BRAND_ENGINES[brand] ?? GENERIC;
  const y = parseEngineYear(year);
  const filtered = y == null ? list : list.filter((e) => engineOfferedInYear(e, brand, model, y));
  return [...filtered, OTHER_ENGINE];
}
