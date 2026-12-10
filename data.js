/* =====================================================================
   AI ALIGNMENT FUNDING RADAR: ALL THE CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   How to edit (on GitHub: open data.js, click the pencil icon, edit, then
   "Commit changes"; the site updates in about a minute):
   - Change a score: find the axis, then the model, and change "score" (1-5).
   - Change an evidence note: edit the "note" text next to that score.
   - Keep every quote mark ( " ) and comma in place. If the page goes
     blank after an edit, a missing quote or comma is the usual cause.
   ===================================================================== */

window.RADAR = {

  // ---------- Page text ----------
  title: "AI Alignment Funding Chart",
  intro: "Funding for AI alignment efforts is an underrepresented but complex problem. By examining the potential benefits and drawbacks of various funding methods, we can approach the mission of AI safety from every angle. Select a funding method to see the rubric it’s judged on and the evidence behind my scoring.",
  byline: "Prisha Goswami · ISM Original Work",

  // ---------- Funding models (order = order on the page) ----------
  // id: short code used below (don't change it)   color: line color
  models: [
    { id: "lg", name: "Large grants", color: "#4cc3ff",
      description: "Big philanthropic funders backing established orgs (e.g., Coefficient Giving)" },
    { id: "sg", name: "Small grants", color: "#2f6bff",
      description: "Grants to individual researchers (e.g., BlueDot Impact)" },
    { id: "tv", name: "Traditional VC", color: "#b26bff",
      description: "Generalist venture funds focused on financial returns" },
    { id: "sv", name: "Safety VC", color: "#d81fb4",
      description: "Mission-driven funds investing only in AI safety (e.g., Juniper Ventures)" },
    { id: "dt", name: "Deep-tech VC", color: "#5a4fd6",
      description: "Patient venture capital with technical teams" },
    { id: "gv", name: "Government (ARIA)", color: "#7a3cc2",
      description: "Public \"create the wave\" research funding" }
  ],

  // Models shown by the "Grants vs. VC" button
  compareButton: ["lg", "sg", "tv", "sv"],

  // ---------- Axes, rubric, scores and evidence ----------
  axes: [
    {
      id: "speed", name: "Speed", shortName: "Speed",
      question: "How quickly can funding reach a project?",
      rubric: { 1: "More than a year before money arrives", 3: "3–6 months", 5: "A few weeks" },
      scores: {
        lg: { score: 2, note: "Grant cycles are slow (Singla)." },
        sg: { score: 4, note: "Smaller programs can approve funding faster." },
        tv: { score: 3, note: "Moves fast once a deal is agreed." },
        sv: { score: 4, note: "Founders keep control and investors mostly want quarterly updates (Juniper)." },
        dt: { score: 2, note: "Longer technical due diligence." },
        gv: { score: 2, note: "Program-based funding calls take time." }
      }
    },
    {
      id: "stab", name: "Stability", shortName: "Stability",
      question: "How reliable is the funding over time?",
      rubric: { 1: "Can disappear with one funder or cycle", 3: "Multi-year, but renewal uncertain", 5: "Long-term committed capital" },
      scores: {
        lg: { score: 3, note: "Depends on a few grant makers who can leave (Singla)." },
        sg: { score: 2, note: "Small, one-off amounts; renewal not guaranteed (Williams-King)." },
        tv: { score: 3, note: "Follow-on money depends on traction; only 10% of 241 funds hit their promised 3× (Peters, LSE)." },
        sv: { score: 3, note: "Betting on a market that is \"not yet big\" (Juniper)." },
        dt: { score: 4, note: "Patient capital that can wait years (Assessment #2)." },
        gv: { score: 4, note: "Public backing, though it depends on political support." }
      }
    },
    {
      id: "long", name: "Long-timeline tolerance", shortName: "Long timelines",
      question: "Can it support research that takes years or decades?",
      rubric: { 1: "Needs results in under 2 years", 3: "Can wait 5–10 years", 5: "Can wait decades" },
      scores: {
        lg: { score: 4, note: "Supports established organizations over many years (Williams-King)." },
        sg: { score: 2, note: "Small grants suit short projects." },
        tv: { score: 1, note: "Funds run on 6–10-year timelines and need exits (Assessment #2)." },
        sv: { score: 2, note: "Patient about the market, but still wants customers (Juniper)." },
        dt: { score: 4, note: "Can wait years, sometimes decades (Assessment #2)." },
        gv: { score: 5, note: "\"VCs ride the wave. ARIA tries to create it.\" (Assessment #3)" }
      }
    },
    {
      id: "early", name: "Early-research support", shortName: "Early research",
      question: "Can it fund ideas that have not shown results yet?",
      rubric: { 1: "Needs revenue or customers", 3: "Needs a prototype or early results", 5: "Funds a pure idea" },
      scores: {
        lg: { score: 4, note: "Funds research with no product attached (Williams-King)." },
        sg: { score: 4, note: "Funds individual researchers’ early ideas (Williams-King)." },
        tv: { score: 1, note: "Wants clear market potential before investing (Assessment #2)." },
        sv: { score: 2, note: "Wants a demo, a data room and ideally paying customers (Juniper)." },
        dt: { score: 3, note: "Technical teams can judge early science (Assessment #2)." },
        gv: { score: 5, note: "Funds unconventional ideas with uncertain outcomes (Assessment #3)." }
      }
    },
    {
      id: "acc", name: "New-researcher access", shortName: "New researchers",
      question: "Can independent or emerging researchers get funded?",
      rubric: { 1: "Needs a network and track record", 3: "Open but competitive; vouching helps", 5: "Open to individuals with no track record" },
      scores: {
        lg: { score: 2, note: "Mostly backs established organizations (Williams-King)." },
        sg: { score: 4, note: "Open to individuals, though \"research taste\" and vouching matter (Williams-King)." },
        tv: { score: 2, note: "Deals come mostly through networks." },
        sv: { score: 2, note: "Mission-alignment vetting is its own gate (Juniper)." },
        dt: { score: 2, note: "Expert teams tend to favor proven researchers." },
        gv: { score: 3, note: "Open program calls, but competitive." }
      }
    },
    {
      id: "gp", name: "Governance products", shortName: "Gov. products",
      question: "Can it fund governance tools with real buyers (evals, compliance, insurance)?",
      rubric: { 1: "No fit", 3: "Some fit", 5: "Strong fit" },
      scores: {
        lg: { score: 2, note: "Not a product funder." },
        sg: { score: 2, note: "Not a product funder." },
        tv: { score: 2, note: "Only where a large market already exists (Assessment #2)." },
        sv: { score: 4, note: "Insurance, risk tools and evals for governments (Juniper)." },
        dt: { score: 2, note: "Focused on technical breakthroughs." },
        gv: { score: 3, note: "Governments are buyers of evals themselves." }
      }
    },
    {
      id: "gr", name: "Governance research", shortName: "Gov. research",
      question: "Can it fund policy work that produces no commercial product?",
      rubric: { 1: "No fit for non-commercial policy work", 3: "Possible but uncommon", 5: "A core focus" },
      scores: {
        lg: { score: 3, note: "Possible, but governance is underfunded compared to technical work (Williams-King, Kare)." },
        sg: { score: 3, note: "Same gap as large grants (Kare)." },
        tv: { score: 1, note: "No commercial return to invest in." },
        sv: { score: 1, note: "\"Not all research should be privately funded\" (Juniper)." },
        dt: { score: 1, note: "No commercial product to back." },
        gv: { score: 2, note: "Focused on technical R&D (Assessment #3)." }
      }
    }
  ],

  // ---------- "Which model fits my project?" presets ----------
  // weights: which axes matter and how much (axis id: weight)
  presets: [
    { name: "Early technical research", example: "like representation engineering", weights: {early: 3, long: 2, stab: 1} },
    { name: "Safety product with customers", example: "like an evals tool", weights: {speed: 3, gp: 2, stab: 1} },
    { name: "Governance or policy research", example: "", weights: {gr: 3, stab: 2, long: 1} },
    { name: "New independent researcher", example: "", weights: {acc: 3, early: 2, speed: 1} }
  ],

  // ---------- Sources (shown at the bottom of the page) ----------
  // Wrap a title in _underscores_ to make it italic.
  sources: [
    "Agarwal, Lovkush. “VC Spotlight with Juniper Ventures.” _It's Not Obvious_, Substack, 25 Nov. 2024. (Assessment #11)",
    "Singla, Nitish. “Why AI Safety Should Be For-Profit?” LessWrong, 21 Apr. 2026. (Original Work Assessment #1)",
    "Kannan, Akshat. “A Timeline and Analysis for Representation Plasticity in Large Language Models.” Non-Trivial, 2024. (Assessment #6)",
    "Research Assessment #2: deep-tech venture capital and fund timelines.",
    "Research Assessment #3: ARIA, the UK's Advanced Research and Invention Agency (Ilan Gur).",
    "Peters, Nils. Study of 241 venture capital funds, London School of Economics. (Research Assessment #1)",
    "Interview with David Williams-King, Senior Research Manager, ERA Cambridge.",
    "Interview with Tanvi Kare, course assistant, LEAF."
  ]
};
