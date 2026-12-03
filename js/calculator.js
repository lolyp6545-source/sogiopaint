/**
 * SoGio Paint & Flooring — Interactive Instant Estimate Wizard (1:1 static replica).
 * Supports both Painting/Siding mode (homepage) and Flooring mode (/flooring).
 */
(function () {
  "use strict";

  // --- SVG Icons (Lucide 1:1) ---
  const ICONS = {
    clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock3 lucide-clock-3 h-4 w-4 text-primary" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6h4"></path></svg>',
    arrowLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>',
    arrowRight: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
    house: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house mr-3 mt-0.5 h-5 w-5 shrink-0 {COLOR}" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>',
    shieldCheck: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check {CLASS}" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    sparkles: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles mr-3 mt-0.5 h-5 w-5 shrink-0 {COLOR}" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>',
    hammer: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hammer mr-3 mt-0.5 h-5 w-5 shrink-0 {COLOR}" aria-hidden="true"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"></path><path d="m18 15 4-4"></path><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"></path></svg>',
    question: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0 text-primary" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>',
    chevronDown: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 transition {ROTATE}" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>',
    imagePlus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M16 5h6"></path><path d="M19 2v6"></path><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"></path><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path><circle cx="9" cy="9" r="2"></circle></svg>',
    upload: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 shrink-0 text-primary" aria-hidden="true"><path d="M12 3v12"></path><path d="m17 8-5-5-5 5"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path></svg>',
    calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="hidden h-8 w-8 shrink-0 text-primary sm:block" aria-hidden="true"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path><path d="M16 18h.01"></path></svg>',
    xSmall: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>',
  };

  // --- Copy & Options Constants (1:1 with live bundle) ---
  const STEP_LABELS = {
    project: "Project",
    property: "Property",
    scope: "Scope",
    rooms: "Rooms",
    siding: "Siding",
    masonry: "Exterior",
    ceiling: "Ceilings",
    millwork: "Trim",
    details: "Details",
    addons: "Add-ons",
    condition: "Condition",
    priority: "Priority",
    timeline: "Timeline",
    floorType: "Flooring",
    supply: "Material",
    floorArea: "Area",
    demo: "Removal",
    floorExtras: "Extras",
    floorConditions: "Conditions",
    veteran: "Discount",
    floorTimeline: "Timeline",
  };

  const STEP_TITLES = {
    project: "What are you looking to have done?",
    property: "What’s the property address?",
    scope: "What would you like included?",
    rooms: "Which rooms are we painting?",
    siding: "How much siding needs to be replaced?",
    masonry: "How much of your home’s exterior is brick or stone?",
    ceiling: "Ceiling height of most rooms",
    details: "A few project details",
    addons: "Anything extra? (optional)",
    millwork: "What kind of trim and millwork does the home have?",
    condition: "How would you describe the condition of the exterior?",
    priority: "What matters most to you?",
    timeline: "When are you looking to have this project completed?",
    floorType: "What flooring do you want?",
    floorArea: "About how many square feet?",
    supply: "Who supplies the flooring?",
    demo: "What’s on the floor now? Select all that apply.",
    floorExtras: "Baseboards, stairs, toilets and transitions",
    floorConditions: "Conditions and layout",
    veteran: "Is either homeowner a veteran, active military or first responder?",
    floorTimeline: "When would you like to start?",
  };

  const PROJECT_OPTIONS = [
    { value: "interior", title: "Interior Painting", description: "Walls, ceilings, trim, baseboards and doors.", icon: "house" },
    { value: "exterior", title: "Exterior Painting", description: "Refresh the outside of your home.", icon: "shieldCheck" },
    { value: "both", title: "Interior + Exterior", description: "A complete inside-and-out project.", icon: "sparkles" },
    { value: "siding_replacement", title: "Siding Replacement", description: "Replace damaged or aging siding with James Hardie board.", icon: "hammer" },
  ];

  const INTERIOR_SCOPE_OPTIONS = [
    ["walls_only", "Walls only", ""],
    ["walls_ceilings", "Walls + ceilings", ""],
    ["walls_trim_doors", "Walls, trim & doors", "Baseboards, casing and doors — ceilings not included"],
    ["complete_interior", "Complete interior", "Walls, ceilings, trim, baseboards & doors"],
  ];

  const EXTERIOR_SCOPE_OPTIONS = [
    ["full", "Full exterior painting"],
    ["siding_trim", "Siding, stucco & trim"],
    ["trim", "Trim package — fascia, soffit, gutters, garage door & accents"],
    ["fascia_only", "Fascia & soffit only"],
    ["other", "Other exterior areas"],
  ];

  const SIDING_SCOPE_OPTIONS = [
    ["full_replacement", "The whole house", "Every side, all the way around"],
    ["most_of_house", "Most of the house", "Three sides or more"],
    ["two_elevations", "About half", "Two sides — often the front and one side"],
    ["one_elevation", "One side only", "A single elevation"],
    ["fascia_soffit_only", "Fascia and soffit only", "The trim boards under the roofline, no wall siding"],
  ];

  const MASONRY_OPTIONS = [
    ["mostly_masonry", "Mostly brick or stone", "Painted trim, fascia, soffits and doors — very little siding"],
    ["about_half", "About half and half", "A mix of masonry and painted siding or stucco"],
    ["mostly_siding", "Mostly siding or stucco", "Hardie, wood, or stucco across most of the exterior"],
    ["unsure", "Not sure", "We’ll confirm at the walkthrough"],
  ];

  const CEILING_OPTIONS = [
    ["standard", "Standard (8–9 ft)"],
    ["ten_ft", "10 ft"],
    ["vaulted_12plus", "Most rooms vaulted or 12 ft+"],
  ];

  const COLOR_OPTIONS = [
    ["same_or_light", "Same or lighter colors"],
    ["dark_or_deep", "Dark or deep colors"],
  ];

  const DAMAGE_OPTIONS = [
    ["none", "None"],
    ["some", "Some holes or dings"],
    ["heavy", "Heavy damage"],
  ];

  const FURNITURE_OPTIONS = [
    ["empty", "Rooms will be empty"],
    ["protect_only", "Furniture stays — cover and protect"],
    ["move_and_protect", "Move and protect furniture"],
  ];

  const CONDITION_OPTIONS = [
    ["good", "Good", "Minor normal wear."],
    ["moderate", "Moderate", "Some holes, dents, patches or imperfections."],
    ["heavy", "Heavy Repairs", "Significant damage or preparation needed."],
    ["unsure", "Not Sure", "We can help determine it."],
  ];

  const PRIORITY_OPTIONS = [
    ["value", "Best Value", "Two coats of professional-grade paint at our most competitive price."],
    ["premium", "Premium Finish", "Upgraded paint line and extra surface prep for the highest-quality finish."],
    ["fast", "Fastest Completion", "We prioritize your start date and add crew when available."],
  ];

  const PAINT_TIMELINE_OPTIONS = [
    ["asap", "As soon as possible", "We’ll prioritize a prompt response."],
    ["2_4_weeks", "Within 2–4 weeks", "We’ll prioritize a prompt response."],
    ["1_2_months", "Within 1–2 months", "A good time to plan ahead."],
    ["3_plus_months", "3+ months", "No rush — keep researching."],
    ["researching", "Just researching", "We’ll keep you informed."],
  ];

  const FLOOR_TYPE_OPTIONS = [
    ["lvp", "LVP / vinyl plank", "Luxury vinyl plank"],
    ["laminate", "Laminate", ""],
    ["engineered_float", "Engineered wood — floating", ""],
    ["engineered_glue", "Engineered wood — glue-down", "Adhesive billed separately"],
    ["hardwood_nail", "Nail-down hardwood", "Solid hardwood"],
    ["sand_refinish", "Sand & refinish my hardwood", ""],
    ["poly_recoat", "Poly recoat over existing finish", ""],
    ["not_sure", "Not sure", "We’ll price it as LVP"],
  ];

  const DEMO_OPTIONS = [
    ["carpet", "Carpet"],
    ["vinyl_laminate", "Vinyl or laminate"],
    ["tile", "Tile"],
    ["engineered", "Engineered wood"],
    ["hardwood", "Hardwood"],
    ["already_removed", "Bare slab, old floor already removed (leftover thinset or glue)"],
    ["none_new_build", "Nothing — new build or bare subfloor"],
  ];

  const FLOOR_LAYOUT_OPTIONS = [
    ["straight", "Straight"],
    ["diagonal", "Diagonal"],
    ["herringbone", "Herringbone / chevron"],
  ];

  const FLOOR_TIMELINE_OPTIONS = [
    ["asap", "As soon as possible"],
    ["1_2_months", "Within 1–2 months"],
    ["flexible", "Flexible"],
    ["researching", "Just researching"],
  ];

  // --- Pricing Engines (1:1 from public-calculator-model) ---
  const ROOM_SQFT_PAINT = { bedrooms: 160, bathrooms: 60, living: 280, kitchen: 200, halls: 110 };
  const ROOM_SQFT_FLOOR = { bedrooms: 160, living: 280, kitchen: 200, bathrooms: 60, closets: 40, halls: 110 };
  const MAX_SQFT = 15000;
  const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/rsX30joTnT9UzLnJnK0H";
  const WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/pjUlgBxZXz6z4F31uxqm/webhook-trigger/bc761dd6-b2c7-4fb9-a4f5-8d63d991340b";

  const ZIP_MINUTES_PREFIX = {
    760: 40, 761: 40, 750: 50, 751: 55, 752: 50, 753: 50, 762: 45, 764: 90, 754: 90,
    757: 110, 763: 130, 765: 130, 766: 120, 767: 130, 768: 150, 769: 180, 755: 150,
    756: 150, 758: 150, 759: 180, 770: 260, 773: 240, 774: 260, 775: 260, 786: 210,
    787: 200, 781: 290, 782: 290, 799: 600,
  };

  function extractZip(addr) {
    const m = String(addr || "").match(/\b\d{5}(?:-\d{4})?\b/g);
    return m ? m[m.length - 1].slice(0, 5) : null;
  }

  function getTravelInfo(addr) {
    const zip = extractZip(addr);
    const min = zip ? ZIP_MINUTES_PREFIX[zip.slice(0, 3)] ?? null : null;
    if (min == null || min <= 60) return { minutes: min, tier: "local", fee: 0, siteVisit: false };
    if (min <= 120) return { minutes: min, tier: "61_120", fee: 300, siteVisit: false };
    return { minutes: min, tier: "over_120", fee: 400, siteVisit: true };
  }

  const ceil50 = (n) => Math.ceil(Math.round(n * 100) / 100 / 50) * 50;
  const fmtInt = (n) => "$" + Math.round(Number(n) || 0).toLocaleString("en-US");
  const fmtMoney = (n) => "$" + Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

  const MATERIAL_PSF = {
    lvp: 3, not_sure: 3, laminate: 2.5, engineered_float: 4, engineered_glue: 4,
    hardwood_nail: 5.5, sand_refinish: 0, poly_recoat: 0,
  };
  const needsSupply = (ft) => !!ft && (MATERIAL_PSF[ft] || 0) > 0;
  const hasLayout = (ft) => ft !== "sand_refinish" && ft !== "poly_recoat";

  function paintRoomsSqft(rc) {
    return Object.keys(ROOM_SQFT_PAINT).reduce((sum, k) => sum + (rc[k] || 0) * ROOM_SQFT_PAINT[k], 0);
  }
  function getPaintedFloorSqft(st) {
    return st.paintAreaMode === "specific_rooms" ? paintRoomsSqft(st.roomCounts) : Number(st.sqft) || 0;
  }

  function floorRoomsSqft(st) {
    const rc = st.roomCounts;
    return (
      rc.bedrooms * ROOM_SQFT_FLOOR.bedrooms +
      rc.living * ROOM_SQFT_FLOOR.living +
      rc.kitchen * ROOM_SQFT_FLOOR.kitchen +
      rc.bathrooms * ROOM_SQFT_FLOOR.bathrooms +
      rc.halls * ROOM_SQFT_FLOOR.halls +
      (st.flooringClosets || 0) * ROOM_SQFT_FLOOR.closets
    );
  }
  function getFloorAreaSqft(st) {
    return Math.round(
      st.flooringAreaMode === "rooms" ? floorRoomsSqft(st) : Math.max(0, parseFloat(st.flooringSqft || "") || 0)
    );
  }

  function splitDemoArea(types, total) {
    const filtered = types.filter((t) => t !== "none_new_build");
    const out = {};
    if (!filtered.length) return out;
    const base = Math.floor(Math.max(0, Math.round(total)) / filtered.length);
    const rem = Math.max(0, Math.round(total)) - base * filtered.length;
    filtered.forEach((t, idx) => {
      out[t] = String(base + (idx === 0 ? rem : 0));
    });
    return out;
  }

  function getDemoMap(st) {
    const types = st.demoTypes || [];
    const total = getFloorAreaSqft(st);
    if (!types.length) return {};
    if (types.includes("none_new_build")) return { none_new_build: 0 };
    if (types.length === 1) return { [types[0]]: total };
    const map = {};
    types.forEach((t) => {
      map[t] = Math.max(0, Math.round(parseFloat((st.demoSf && st.demoSf[t]) || "") || 0));
    });
    return map;
  }

  function validateDemo(st) {
    const types = st.demoTypes || [];
    if (!types.length) return "Choose what’s on the floor now.";
    if (types.length < 2 || types.includes("none_new_build")) return "";
    const map = getDemoMap(st);
    const vals = types.map((t) => map[t] || 0);
    if (vals.some((v) => v < 1)) return "Enter square feet for each type.";
    if (vals.reduce((a, b) => a + b, 0) > getFloorAreaSqft(st)) return "The areas add up to more than your total square feet";
    return "";
  }

  function getExteriorScope(st) {
    return st.scope === "exterior" ? st.detail : st.detailExterior;
  }

  function getStepSequence(st) {
    if (st.scope === "flooring") {
      const seq = ["property", "floorType"];
      if (needsSupply(st.floorType)) seq.push("supply");
      seq.push("floorArea");
      if (st.flooringAreaMode === "rooms") seq.push("rooms");
      seq.push("demo", "floorExtras", "floorConditions", "veteran", "floorTimeline");
      return seq;
    }
    if (st.scope === "siding_replacement") {
      return ["project", "property", "siding", "masonry", "priority"];
    }
    const seq = ["project", "property"];
    if (st.scope !== "exterior" && st.paintAreaMode === "specific_rooms") seq.push("rooms");
    seq.push("scope");
    const ext = getExteriorScope(st);
    if (st.scope !== "interior" && !["fascia_only", "other", "other_exterior"].includes(ext)) {
      seq.push("masonry");
    }
    if (st.scope !== "exterior") seq.push("ceiling", "details", "addons");
    if (st.scope !== "interior") seq.push("condition");
    seq.push("priority");
    return seq;
  }

  function calcInterior(st) {
    const sqft = getPaintedFloorSqft(st);
    const rates = { walls_only: 3, walls_ceilings: 4, walls_trim_doors: 5.15, complete_interior: 6.4 };
    const ceilMults = { standard: 1, ten_ft: 1.1, vaulted_12plus: 1.25 };
    const colorMults = { same_or_light: 1, dark_or_deep: 1.05 };
    const scope = st.paintScope || "complete_interior";
    const storyMult = st.stories === 2 && (st.paintAreaMode !== "specific_rooms" || st.roomCounts.halls > 0) ? 1.1 : 1;
    const base = sqft * (rates[scope] || 6.4) * (ceilMults[st.ceilingHeight || "standard"] || 1) * storyMult * (colorMults[st.colorChange || "same_or_light"] || 1);

    const lines = [];
    let siteVisit = false;
    if (st.damageLevel === "some") {
      lines.push({ key: "repair_allowance", label: "Wall repair allowance", amount: sqft <= 1500 ? 300 : 500 });
    } else if (st.damageLevel === "heavy") {
      lines.push({ key: "repair_allowance", label: "Repairs priced at walkthrough", amount: 0, siteVisit: true });
      siteVisit = true;
    }
    if (st.furnitureOption === "protect_only") {
      lines.push({ key: "furniture", label: "Surface protection", amount: 150 });
    } else if (st.furnitureOption === "move_and_protect") {
      lines.push({ key: "furniture", label: "Furniture moving & protection", amount: sqft < 1000 ? 250 : sqft <= 2000 ? 300 : 450 });
    }
    const addons = st.addons;
    const allowDoorsPaint = scope !== "walls_trim_doors" && scope !== "complete_interior";
    if (allowDoorsPaint && addons.doorsPaint > 0) {
      lines.push({ key: "doors_paint", label: "Door painting", amount: addons.doorsPaint * 110 });
    }
    if (addons.doorsReplace > 0) {
      lines.push({ key: "doors_replace", label: "Door replacement + spray", amount: addons.doorsReplace * 300 });
    }
    if (addons.cabinetLF > 0) {
      const rate = addons.cabinetType === "inside_outside" ? 150 : 95;
      lines.push({ key: "cabinets", label: addons.cabinetType === "inside_outside" ? "Cabinets, inside + outside" : "Cabinets, exterior only", amount: addons.cabinetLF * rate });
    }
    if (addons.crownLF > 0) {
      const rate = (st.ceilingHeight || "standard") === "standard" ? 3.25 : 4.5;
      lines.push({ key: "crown", label: "Crown molding", amount: addons.crownLF * rate });
    }
    if (st.millworkFlag === "yes") {
      lines.push({ key: "millwork", label: "Millwork priced at walkthrough", amount: 0, siteVisit: true });
      siteVisit = true;
    }
    if (addons.wallpaper) {
      lines.push({ key: "wallpaper", label: "Wallpaper removal priced at walkthrough ($4.00 per sq ft of wall)", amount: 0, siteVisit: true });
      siteVisit = true;
    }
    const discountable = base + lines.reduce((s, l) => s + l.amount, 0);
    return { discountable, lines, siteVisit };
  }

  function takeoffGeometry(homeSqft, stories) {
    const r = Math.min(homeSqft, MAX_SQFT);
    const footprint = r / stories;
    const perim = 4 * Math.sqrt(footprint) * 1.15;
    return {
      eaveLF: perim * 1.1,
      gutterLF: perim * 1.3,
      grossWallSqFt: perim * stories * 10,
      garageDoors: r < 2500 ? 1 : 2,
      exteriorDoors: r < 3500 ? 2 : 3,
      windows: Math.round(r / 165),
      porchCeilingSqFt: 120,
      shutterPairs: Math.round(r / 500),
      columns: r >= 2500 ? 2 : 0,
    };
  }

  function calcExterior(st, homeSqft) {
    const scopeKey = getExteriorScope(st);
    const scopeFactors = {
      full: { includesSiding: true, incidental: 0, extras: true, blend: 1 },
      siding_trim: { includesSiding: true, incidental: 0, extras: false, blend: 1 },
      trim: { includesSiding: false, incidental: 0.25, extras: false, blend: 1 },
      fascia_only: { includesSiding: false, incidental: 0, extras: false, blend: 1 },
      other: { includesSiding: false, incidental: 0, extras: false, blend: 1 },
    }[scopeKey] || { includesSiding: false, incidental: 0, extras: false, blend: 1 };

    const masonryShare = { mostly_masonry: 0.85, about_half: 0.5, mostly_siding: 0.15, unsure: 0.75 }[
      scopeKey === "fascia_only" ? "unsure" : st.masonry || "unsure"
    ] ?? 0.75;

    const g = takeoffGeometry(homeSqft, st.stories === 2 ? 2 : 1);
    const rawLines = [];
    const add = (key, label, qty, rate) => {
      if (qty > 0) rawLines.push({ key, label, amount: Math.round(qty * rate) });
    };
    const isFascia = scopeKey === "fascia_only";
    add("fascia", "Fascia, soffit & eaves", g.eaveLF, 7.5);
    if (!isFascia || st.includeFasciaGutters) add("gutters", "Gutters & downspouts", g.gutterLF, 4.25);
    if (!isFascia || st.includeFasciaGarage) add("garageDoors", "Garage doors", g.garageDoors, 300);
    if (!isFascia) add("porchCeiling", "Porch & patio ceilings", g.porchCeilingSqFt, 2.5);
    const sidingSqft = g.grossWallSqFt * (1 - masonryShare);
    if (scopeFactors.includesSiding) add("siding", "Siding / stucco", sidingSqft, 2.5);
    else if (scopeFactors.incidental > 0) add("incidentalSiding", "Incidental siding & accents", sidingSqft * scopeFactors.incidental, 2.5);
    if (scopeFactors.extras) {
      add("shutters", "Shutters", g.shutterPairs, 140);
      add("columns", "Columns & posts", g.columns, 190);
    }
    if (st.includeWindowTrim) add("windowTrim", "Window trim & sills", g.windows, 95);
    if (st.includeExteriorDoors) add("extDoors", "Exterior doors", g.exteriorDoors, 210);

    const sub = rawLines.reduce((s, l) => s + l.amount, 0) * scopeFactors.blend;
    const access = st.stories === 2 ? 1.1 : 1;
    const cond = { good: 1, moderate: 1.08, heavy: 1.2, unsure: 1.08 }[st.condition || "good"] || 1;
    const prio = { value: 1, premium: 1.1, fast: 1.08 }[st.priority || "value"] || 1;
    return { discountable: sub * access * cond * prio + 450, prepProtection: 450 };
  }

  function applyMinAndDiscount(rawAmount, minCharge, military) {
    const disc = military ? rawAmount * 0.1 : 0;
    const afterDisc = rawAmount - disc;
    const total = Math.round(Math.max(afterDisc, minCharge));
    return {
      componentTotal: total,
      minimumApplied: afterDisc < minCharge,
      discountShown: military ? Math.max(0, rawAmount - total) : 0,
    };
  }

  function calcSidingEstimate(st) {
    const homeSqft = Math.min(MAX_SQFT, Math.max(0, parseFloat(st.sqft) || 0));
    if (!homeSqft || !st.sidingScope) return null;
    const scopeMap = {
      full_replacement: { share: 1, corners: true, fascia: false },
      most_of_house: { share: 0.85, corners: true, fascia: false },
      two_elevations: { share: 0.5, corners: true, fascia: false },
      one_elevation: { share: 0.25, corners: true, fascia: false },
      fascia_soffit_only: { share: 0, corners: false, fascia: true },
    };
    const sc = scopeMap[st.sidingScope];
    const masonryShare = { mostly_masonry: 0.85, about_half: 0.5, mostly_siding: 0.15, unsure: 0.75 }[st.masonry || "unsure"] ?? 0.75;
    const g = takeoffGeometry(homeSqft, st.stories >= 3 ? 3 : st.stories === 2 ? 2 : 1);
    const sidingSqFt = g.grossWallSqFt * (1 - masonryShare) * sc.share;
    const corners = sc.corners ? Math.round(sidingSqFt / 50) : 0;
    const fasciaLF = sc.fascia ? g.eaveLF : 0;
    const downspouts = Math.max(3, Math.round(g.gutterLF / 30));

    const lines = [];
    const pushLine = (key, label, qty, unit, rate) => {
      if (qty > 0) lines.push({ key, label, quantity: Math.round(qty), unit, amount: Math.round(qty * rate) });
    };
    pushLine("sidingLabor", "Siding replacement — labor", sidingSqFt, "sq ft", 7);
    pushLine("sidingMaterial", "Siding material", sidingSqFt * 1.12, "sq ft", 5);
    pushLine("cornerBoards", "Corner boards", corners, "ea", 50);
    pushLine("fasciaSoffit", "Fascia & soffit replacement", fasciaLF, "LF", 22);
    if (st.includePaint !== false) pushLine("paintNew", "Paint new siding", sidingSqFt, "sq ft", 5);
    if (st.includeGutters) {
      pushLine("gutters", "Gutter replacement", g.gutterLF, "LF", 6);
      pushLine("downspouts", "Downspouts", downspouts, "ea", 150);
    }
    const raw = lines.reduce((s, l) => s + l.amount, 0);
    const total = Math.round(Math.max(4500, raw));
    return {
      isSiding: true,
      requiresReview: Math.round(sidingSqFt) > 1500,
      low: Math.round(total * 0.85),
      high: Math.round(total * 1.15),
      lines,
      included: [
        "Tear-off of existing siding",
        "Haul-off and disposal",
        "James Hardie material",
        "Corner boards",
        "Weather barrier as required",
      ],
      excluded: [
        "Rot and substrate repair — quoted separately after the walkthrough. Freddy measures actual rot on site; Wonjin's $950 rot line came from a physical walkthrough, not an allowance. Do not bake a per-sq-ft rot number into an online quote.",
        "Window and door replacement",
        "Structural framing repair",
        "Permits",
      ],
    };
  }

  function calcPaintEstimate(st) {
    if (st.scope === "siding_replacement") return calcSidingEstimate(st);
    const homeSqft = Math.min(MAX_SQFT, Math.max(0, parseFloat(st.sqft) || 0));
    if (!homeSqft || !st.scope) return null;

    const hasInt = st.scope === "interior" || st.scope === "both";
    const hasExt = st.scope === "exterior" || st.scope === "both";
    const extScope = getExteriorScope(st);
    const extOther = hasExt && ["other", "other_exterior"].includes(extScope);
    const gated = homeSqft > 4500 || extOther;

    const comps = [];
    const lines = [];
    let discountTotal = 0;
    let prepProtection = 0;

    if (hasInt && st.paintScope) {
      const intRes = calcInterior(st);
      const comp = applyMinAndDiscount(intRes.discountable, 2500, !!st.militaryDiscount);
      comps.push(comp);
      discountTotal += comp.discountShown;
      lines.push(...intRes.lines);
    }
    if (hasExt && !extOther && extScope) {
      const extRes = calcExterior(st, homeSqft);
      const comp = applyMinAndDiscount(extRes.discountable, 3500, !!st.militaryDiscount);
      comps.push(comp);
      discountTotal += comp.discountShown;
      prepProtection = extRes.prepProtection;
    }

    const travel = getTravelInfo(st.address);
    const lowRaw = comps.reduce((s, c) => s + c.componentTotal, 0) + travel.fee;
    const highRaw = comps.reduce((s, c) => s + (c.minimumApplied ? c.componentTotal : c.componentTotal * 1.15), 0) + travel.fee;
    const allMin = comps.length > 0 && comps.every((c) => c.minimumApplied);

    return {
      isSiding: false,
      requiresReview: gated,
      low: ceil50(lowRaw),
      high: ceil50(allMin ? lowRaw : highRaw),
      lines,
      prepProtection,
      discountAmount: Math.round(discountTotal * 100) / 100,
      travelFee: travel.fee,
    };
  }

  function calcFlooringEstimate(st) {
    if (!st.floorType) return null;
    const area = getFloorAreaSqft(st);
    const product = st.floorType || "not_sure";
    const layout = hasLayout(product) && st.floorLayout ? st.floorLayout : "straight";
    const layoutMult = { straight: 1, diagonal: 1.25, herringbone: 1.45 }[layout] || 1;
    const wasteMult = { straight: 1.1, diagonal: 1.15, herringbone: 1.2 }[layout] || 1.1;
    const demo = getDemoMap(st);

    const demoSell = { carpet: 1, vinyl_laminate: 1, tile: 3.5, engineered: 3.5, hardwood: 3.5, already_removed: 1, none_new_build: 0 };
    const demoNames = { carpet: "Carpet", vinyl_laminate: "Vinyl or laminate", tile: "Tile", engineered: "Engineered wood", hardwood: "Hardwood" };
    const prodSell = { lvp: 2.25, laminate: 2.25, engineered_float: 3.75, engineered_glue: 3.75, hardwood_nail: 3.75, sand_refinish: 3.75, poly_recoat: 1.5, not_sure: 2.25 };
    const prodNames = { lvp: "LVP", laminate: "Laminate", engineered_float: "Engineered wood (floating)", engineered_glue: "Engineered wood (glue-down)", hardwood_nail: "Nail-down hardwood", sand_refinish: "Sand & finish", poly_recoat: "Poly recoat", not_sure: "LVP" };

    const lines = [];
    let removalAmt = 0;
    ["carpet", "vinyl_laminate", "tile", "engineered", "hardwood"].forEach((k) => {
      const sf = demo[k] || 0;
      if (!sf) return;
      const amt = round2(sf * demoSell[k]);
      removalAmt += amt;
      lines.push({ key: "removal_" + k, label: demoNames[k] + " removal — " + sf.toLocaleString() + " sf", amount: amt });
    });

    const slabPrep = round2((demo.already_removed || 0) * demoSell.already_removed);
    if (slabPrep) lines.push({ key: "slab_prep", label: "Slab prep — " + demo.already_removed.toLocaleString() + " sf", amount: slabPrep });

    const totalDemoSf = ["carpet", "vinyl_laminate", "tile", "engineered", "hardwood"].reduce((s, k) => s + (demo[k] || 0), 0);
    const hasHardDemo = ["tile", "engineered", "hardwood"].some((k) => (demo[k] || 0) > 0);
    const dumpster = hasHardDemo || totalDemoSf > 900 ? 450 : 0;

    const supplyBy = needsSupply(product) ? st.supplyBy || "sogio" : "customer";
    const matIncluded = supplyBy === "sogio" && needsSupply(product);
    const matPsf = matIncluded ? MATERIAL_PSF[product] : 0;
    const matSf = matIncluded ? Math.round(area * wasteMult) : 0;
    const matAmt = round2(matSf * matPsf);
    const matTax = matIncluded ? Math.round(matAmt * 0.0825 * 100 + 1e-7) / 100 : 0;
    if (matIncluded) {
      lines.push({ key: "material", label: prodNames[product] + " material allowance at cost (incl. " + Math.round((wasteMult - 1) * 100) + "% waste)", amount: matAmt });
      lines.push({ key: "material_tax", label: "Sales tax on flooring material (pass-through)", amount: matTax });
    }

    const installAmt = round2(area * prodSell[product] * layoutMult);
    const installSuffix = product === "sand_refinish" || product === "poly_recoat" ? "" : layout !== "straight" ? " (" + layout + ")" : "";
    lines.push({ key: "install", label: prodNames[product] + " installation" + installSuffix, amount: installAmt });

    const baseboardLF = st.baseboardReplace === "yes" ? Math.round(area * 0.3) : 0;
    const baseboardAmt = round2(baseboardLF * 5);
    if (baseboardAmt) lines.push({ key: "baseboard", label: "New baseboard — " + baseboardLF.toLocaleString() + " LF", amount: baseboardAmt });

    const stairs = Math.max(0, parseInt(st.stairSteps || "0", 10) || 0);
    const stairAmt = stairs * 100;
    if (stairAmt) lines.push({ key: "stairs", label: "Stair steps — " + stairs, amount: stairAmt });

    const toilets = Math.max(0, parseInt(st.toilets || "0", 10) || 0);
    const toiletAmt = toilets * 150;
    if (toiletAmt) lines.push({ key: "toilets", label: "Toilet pull & reset — " + toilets, amount: toiletAmt });

    const transitions = Math.max(0, parseInt(st.transitions || "0", 10) || 0);
    const transitionAmt = transitions * 45;
    if (transitionAmt) lines.push({ key: "transitions", label: "Transitions — " + transitions, amount: transitionAmt });

    const furnitureAmt = st.occupied === "yes" ? (area > 1500 ? 750 : 550) : 0;
    if (furnitureAmt) lines.push({ key: "furniture", label: "Furniture moving", amount: furnitureAmt });

    const delivery = matIncluded ? 150 : 0;
    if (delivery) lines.push({ key: "delivery", label: "Material delivery", amount: delivery });
    if (dumpster) lines.push({ key: "dumpster", label: "Dumpster", amount: dumpster });

    const travel = getTravelInfo(st.address);
    if (travel.fee) lines.push({ key: "travel", label: "Travel & mobilization", amount: travel.fee });

    const laborSub = round2(installAmt + removalAmt + slabPrep + baseboardAmt + stairAmt + toiletAmt + transitionAmt + furnitureAmt);
    const rawDisc = st.militaryDiscount ? round2(laborSub * 0.1) : 0;
    const discAmt = st.militaryDiscount ? round2(Math.max(0, Math.min(rawDisc, laborSub - 1500))) : 0;
    const afterDisc = round2(laborSub - discAmt);
    const laborTotal = Math.max(afterDisc, 1500);
    const minTopUp = round2(laborTotal - afterDisc);
    if (minTopUp > 0) lines.push({ key: "labor_minimum", label: "Labor minimum adjustment ($1,500 minimum)", amount: minTopUp });
    if (discAmt) lines.push({ key: "discount", label: "Military / first-responder discount (10% of labor)", amount: -discAmt });

    const passthrough = round2(matAmt + matTax + delivery + dumpster);
    const total = round2(laborTotal + passthrough + travel.fee);
    const notes = [];
    if (product === "not_sure") notes.push("Priced as LVP. Your product choice will change the price.");
    if (product === "engineered_glue") notes.push("Adhesive billed separately (about $200 per bucket)");
    if (st.subfloorConcern === "yes") notes.push("Subfloor repairs priced at walkthrough");
    if ((st.demoTypes || []).includes("none_new_build") && st.baseboardReplace !== "yes") {
      notes.push("Quarter round or shoe molding priced at walkthrough if needed.");
    }

    const siteVisitRequired =
      product === "engineered_glue" ||
      product === "not_sure" ||
      stairs > 0 ||
      st.subfloorConcern === "yes" ||
      area > 4000 ||
      (travel.minutes != null && travel.minutes > 120) ||
      !!st.commercial;

    return {
      status: st.commercial ? "review" : "priced",
      supplyBy,
      materialIncluded: matIncluded,
      siteVisitRequired,
      notes,
      lines,
      total,
      quote_low: ceil50(total),
      quote_high: ceil50(total * 1.15),
    };
  }

  // --- Shared UI Helpers ---
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderOptionButton(opts) {
    const selected = !!opts.selected;
    const iconHtml = opts.icon
      ? ICONS[opts.icon].replace("{COLOR}", selected ? "text-primary" : "text-muted-foreground").replace("{CLASS}", "mr-3 mt-0.5 h-5 w-5 shrink-0 " + (selected ? "text-primary" : "text-muted-foreground"))
      : "";
    const checkHtml = selected
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check absolute right-3 top-3 h-5 w-5 shrink-0 text-primary" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>'
      : "";
    const descHtml = opts.description
      ? `<span class="mt-1 block whitespace-pre-line break-words text-sm font-normal leading-5 text-muted-foreground">${esc(opts.description)}</span>`
      : "";
    return `
      <button type="button" ${opts.attrs || ""} class="inline-flex gap-2 text-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground relative h-auto min-h-24 w-full items-start justify-start whitespace-normal rounded-lg border-2 bg-background p-4 pr-10 text-left shadow-none transition hover:border-primary hover:bg-accent/40 ${
        selected ? "border-primary bg-accent/40 ring-2 ring-primary/15" : "border-border"
      }">
        ${iconHtml}
        <span class="min-w-0 flex-1">
          <span class="block break-words text-base font-semibold leading-6 text-foreground">${esc(opts.title)}</span>
          ${descHtml}
        </span>
        ${checkHtml}
      </button>`;
  }

  function initWizard(mount) {
    const mode = mount.getAttribute("data-mode") === "flooring" ? "flooring" : "paint";

    const state = {
      scope: mode === "flooring" ? "flooring" : null,
      address: "",
      sqft: "",
      stories: 1,
      bedrooms: "",
      bathrooms: "",
      detail: "",
      detailExterior: "",
      paintAreaMode: "",
      roomCounts: { bedrooms: 0, bathrooms: 0, living: 0, kitchen: 0, halls: 0 },
      militaryDiscount: false,
      includeFasciaGutters: false,
      includeFasciaGarage: false,
      masonry: "unsure",
      includeWindowTrim: false,
      includeExteriorDoors: false,
      sidingScope: "",
      includePaint: true,
      includeGutters: false,
      paintScope: "",
      ceilingHeight: "standard",
      colorChange: "",
      damageLevel: "",
      furnitureOption: "",
      millworkFlag: "",
      addons: { doorsPaint: 0, doorsReplace: 0, cabinetLF: 0, cabinetType: "exterior_only", crownLF: 0, wallpaper: false },
      condition: "",
      priority: "",
      timeline: "",
      floorType: "",
      supplyBy: "",
      flooringSqft: "",
      flooringAreaMode: "sqft",
      flooringClosets: 0,
      demoTypes: [],
      demoSf: {},
      baseboardReplace: "",
      stairSteps: "0",
      toilets: "0",
      transitions: "0",
      floorLayout: "",
      occupied: "",
      subfloorConcern: "",
      veteranAnswer: "",
      commercial: false,
      name: "",
      lastName: "",
      phone: "",
      email: "",
    };

    let view = "wizard"; // wizard | lead | estimate | photos | booking | confirmed
    let stepIndex = 0;
    let errorMsg = "";
    let leadError = "";
    let fieldErrors = { phone: "", email: "" };
    let showBreakdown = false;
    let photos = [];
    let isFirstRender = true;

    function scrollToWizard() {
      if (isFirstRender) {
        isFirstRender = false;
        return;
      }
      const card = mount.firstElementChild;
      if (!card) return;
      const top = card.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }

    function getValidationError(stepKey) {
      const isFloor = state.scope === "flooring";
      const isSiding = state.scope === "siding_replacement";
      const hasProp = parseFloat(state.sqft) > 0 && state.address.trim().length > 4;

      if (stepKey === "floorType" && !state.floorType) return "Choose the flooring you want.";
      if (stepKey === "supply" && !state.supplyBy) return "Choose who supplies the flooring.";
      if (stepKey === "floorArea" && state.flooringAreaMode !== "rooms" && !(parseFloat(state.flooringSqft || "") > 0)) {
        return "Enter about how many square feet.";
      }
      if (stepKey === "rooms" && isFloor && getFloorAreaSqft(state) <= 0) return "Choose at least one room.";
      if (stepKey === "demo") return validateDemo(state);
      if (stepKey === "floorExtras" && !state.baseboardReplace) return "Answer the baseboard question.";
      if (stepKey === "floorConditions" && (!state.occupied || !state.subfloorConcern || (hasLayout(state.floorType) && !state.floorLayout))) {
        return "Answer each question to continue.";
      }
      if (stepKey === "veteran" && !state.veteranAnswer) return "Choose yes or no.";
      if (stepKey === "floorTimeline" && !state.timeline) return "Choose a timeline to continue.";
      if (stepKey === "project" && !state.scope) return "Choose the type of project you want quoted.";
      if (stepKey === "property" && !hasProp) return "Enter your property address and square footage to continue.";
      if (stepKey === "property" && (state.scope === "interior" || state.scope === "both") && !state.paintAreaMode) {
        return "Choose whole home or specific rooms.";
      }
      if (stepKey === "rooms" && !isFloor && getPaintedFloorSqft(state) <= 0) return "Choose at least one room.";
      if (stepKey === "siding" && !state.sidingScope) return "Choose how much siding needs to be replaced.";
      if (stepKey === "scope" && (!state.detail || (state.scope === "both" && !state.detailExterior))) {
        return "Choose one interior option and one exterior option to continue.";
      }
      if (stepKey === "details" && (!state.colorChange || !state.damageLevel || !state.furnitureOption || !state.millworkFlag)) {
        return "Answer each project detail to continue.";
      }
      if (stepKey === "condition" && !state.condition) return "Choose the condition that best matches your project.";
      if (stepKey === "priority" && !isSiding && !state.priority) return "Choose what matters most to you.";
      if (stepKey === "priority" && !state.timeline) return "Choose a timeline to continue.";
      return "";
    }

    function renderWizardStep(stepKey) {
      const isFloor = state.scope === "flooring";
      const isSiding = state.scope === "siding_replacement";

      if (stepKey === "project") {
        return `<div class="grid gap-3 sm:grid-cols-2">${PROJECT_OPTIONS.map((opt) =>
          renderOptionButton({
            selected: state.scope === opt.value,
            title: opt.title,
            description: opt.description,
            icon: opt.icon,
            attrs: `data-project="${opt.value}"`,
          })
        ).join("")}</div>`;
      }

      if (stepKey === "property") {
        const showAreaMode = state.scope === "interior" || state.scope === "both";
        return `
          <div class="space-y-5">
            <div>
              <div style="font-size:14px;font-weight:700;color:#2D7A3A;margin-bottom:8px;text-align:center">Property address</div>
              <div style="position:relative">
                <input id="sogio-address-input" type="text" aria-label="Property street address" autocomplete="off" placeholder="Start typing your street address…" value="${esc(state.address)}" style="width:100%;height:56px;font-size:17px;border:2px solid #2D7A3A;border-radius:10px;text-align:center;outline:none;box-sizing:border-box;color:#1a1a1a;background:#fff;padding:0 14px" />
                <div id="sogio-address-suggestions" style="display:none;position:absolute;z-index:40;top:60px;left:0;right:0;background:#fff;border:1px solid #e2e2d8;border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.12);overflow:hidden"></div>
              </div>
              <div style="font-size:11px;color:#888888;text-align:center;margin-top:6px;line-height:1.5">We'll pull public home data to pre-fill your square footage — you can adjust it.</div>
              <div style="margin-top:14px">
                <div style="font-size:13px;font-weight:600;color:#555555;margin-bottom:6px;text-align:center">Home square footage </div>
                <div style="font-size:11.5px;color:#888888;text-align:center;margin-bottom:8px;line-height:1.5">Approximate home size — edit this if the public record is not right.</div>
                <input id="sogio-sqft-input" type="number" aria-label="Home square footage" placeholder="e.g. 3,500" min="0" max="15000" value="${esc(state.sqft)}" style="width:100%;height:52px;font-size:20px;border:2px solid #2D7A3A;border-radius:10px;text-align:center;outline:none;box-sizing:border-box;color:#1a1a1a;background:#fff" />
              </div>
              <div style="margin-top:16px;display:flex;gap:10px">
                <div style="flex:1">
                  <div style="font-size:13px;font-weight:600;color:#555555;margin-bottom:6px;text-align:center">Bedrooms</div>
                  <input id="sogio-bedrooms-input" type="number" aria-label="Number of bedrooms" placeholder="e.g. 4" min="0" max="20" value="${esc(state.bedrooms)}" style="width:100%;height:48px;font-size:17px;border:2px solid #2D7A3A;border-radius:10px;text-align:center;outline:none;box-sizing:border-box;color:#1a1a1a;background:#fff" />
                </div>
                <div style="flex:1">
                  <div style="font-size:13px;font-weight:600;color:#555555;margin-bottom:6px;text-align:center">Bathrooms</div>
                  <input id="sogio-bathrooms-input" type="number" aria-label="Number of bathrooms" placeholder="e.g. 2.5" min="0" max="20" step="0.5" value="${esc(state.bathrooms)}" style="width:100%;height:48px;font-size:17px;border:2px solid #2D7A3A;border-radius:10px;text-align:center;outline:none;box-sizing:border-box;color:#1a1a1a;background:#fff" />
                </div>
              </div>
              <div style="margin-top:16px">
                <div style="font-size:13px;font-weight:600;color:#555555;margin-bottom:6px;text-align:center">Home stories</div>
                <div style="display:flex;gap:8px;justify-content:center">
                  ${[1, 2].map((n) => `<button type="button" data-stories="${n}" style="padding:10px 20px;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;border:1.5px solid ${state.stories === n ? "#2D7A3A" : "#e2e2d8"};background:${state.stories === n ? "#F5FFF7" : "#fff"};color:${state.stories === n ? "#2D7A3A" : "#555555"}">${n}-Story</button>`).join("")}
                </div>
              </div>
            </div>
            ${showAreaMode ? `
              <div>
                <h4 class="mb-3 font-semibold">Are we painting the whole home or specific rooms?</h4>
                <div class="grid gap-3 sm:grid-cols-2">
                  ${renderOptionButton({ selected: state.paintAreaMode === "whole_home", title: "Whole home", attrs: 'data-area-mode="whole_home"' })}
                  ${renderOptionButton({ selected: state.paintAreaMode === "specific_rooms", title: "Specific rooms", attrs: 'data-area-mode="specific_rooms"' })}
                </div>
              </div>
            ` : ""}
            <div class="flex items-center gap-2 rounded-lg bg-accent/50 p-3 text-sm text-accent-foreground">
              ${ICONS.shieldCheck.replace("{CLASS}", "h-4 w-4 shrink-0")} Your estimate is based on the details you confirm here.
            </div>
          </div>`;
      }

      if (stepKey === "rooms") {
        const roomLabels = {
          bedrooms: "Bedrooms",
          bathrooms: "Bathrooms",
          living: "Living / family / dining rooms",
          kitchen: "Kitchen",
          halls: "Halls / entry / stairway",
        };
        const rows = Object.keys(roomLabels).map((k) => `
          <div class="flex items-center justify-between gap-4 border-b border-border py-3">
            <span>${roomLabels[k]}</span>
            <div class="flex shrink-0 items-center gap-3">
              <button type="button" data-room-dec="${k}" aria-label="Decrease ${k}" ${state.roomCounts[k] === 0 ? "disabled" : ""} class="inline-flex items-center justify-center rounded-md border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">−</button>
              <output class="w-8 text-center">${state.roomCounts[k]}</output>
              <button type="button" data-room-inc="${k}" aria-label="Increase ${k}" class="inline-flex items-center justify-center rounded-md border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9 cursor-pointer">+</button>
            </div>
          </div>`).join("");
        const closetsRow = isFloor ? `
          <div class="flex items-center justify-between gap-4 border-b border-border py-3">
            <span>Closets</span>
            <div class="flex shrink-0 items-center gap-3">
              <button type="button" data-closet-dec aria-label="Decrease closets" ${!state.flooringClosets ? "disabled" : ""} class="inline-flex items-center justify-center rounded-md border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">−</button>
              <output class="w-8 text-center">${state.flooringClosets}</output>
              <button type="button" data-closet-inc aria-label="Increase closets" class="inline-flex items-center justify-center rounded-md border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9 cursor-pointer">+</button>
            </div>
          </div>` : "";
        const totalSqft = isFloor ? getFloorAreaSqft(state) : getPaintedFloorSqft(state);
        return `<div class="space-y-3">${rows}${closetsRow}<p class="text-sm font-semibold">${totalSqft.toLocaleString()} floor sq ft selected</p></div>`;
      }

      if (stepKey === "scope") {
        let html = "";
        if (state.scope === "both") {
          html += `
            <div class="space-y-7">
              <div>
                <h4 class="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Interior</h4>
                <div class="grid gap-3 sm:grid-cols-2">${INTERIOR_SCOPE_OPTIONS.map(([id, t, d]) =>
                  renderOptionButton({ selected: state.paintScope === id, title: t, description: d, attrs: `data-int-scope="${id}"` })
                ).join("")}</div>
              </div>
              <div>
                <h4 class="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Exterior</h4>
                <div class="grid gap-3 sm:grid-cols-2">${EXTERIOR_SCOPE_OPTIONS.map(([id, t]) =>
                  renderOptionButton({ selected: state.detailExterior === id, title: t, attrs: `data-ext-scope="${id}"` })
                ).join("")}</div>
              </div>
            </div>`;
        } else if (state.scope === "interior") {
          html += `<div class="grid gap-3 sm:grid-cols-2">${INTERIOR_SCOPE_OPTIONS.map(([id, t, d]) =>
            renderOptionButton({ selected: state.paintScope === id, title: t, description: d, attrs: `data-int-scope="${id}"` })
          ).join("")}</div>`;
        } else {
          html += `<div class="grid gap-3 sm:grid-cols-2">${EXTERIOR_SCOPE_OPTIONS.map(([id, t]) =>
            renderOptionButton({ selected: state.detail === id, title: t, attrs: `data-ext-scope="${id}"` })
          ).join("")}</div>`;
        }
        const ext = getExteriorScope(state);
        if (state.scope !== "interior" && ext === "fascia_only") {
          html += `
            <div class="mt-5 space-y-3">
              <label class="flex items-center gap-3 text-sm"><input type="checkbox" data-flag="includeFasciaGutters" ${state.includeFasciaGutters ? "checked" : ""} />Paint gutters &amp; downspouts too</label>
              <label class="flex items-center gap-3 text-sm"><input type="checkbox" data-flag="includeFasciaGarage" ${state.includeFasciaGarage ? "checked" : ""} />Paint garage door(s) too</label>
              <label class="flex items-center gap-3 text-sm"><input type="checkbox" data-flag="includeWindowTrim" ${state.includeWindowTrim ? "checked" : ""} />Include window trim and sills</label>
              <label class="flex items-center gap-3 text-sm"><input type="checkbox" data-flag="includeExteriorDoors" ${state.includeExteriorDoors ? "checked" : ""} />Include exterior doors</label>
            </div>`;
        }
        return html;
      }

      if (stepKey === "siding") {
        return `<div class="grid gap-3 sm:grid-cols-2">${SIDING_SCOPE_OPTIONS.map(([id, t, d]) =>
          renderOptionButton({ selected: state.sidingScope === id, title: t, description: d, attrs: `data-siding-scope="${id}"` })
        ).join("")}</div>`;
      }

      if (stepKey === "masonry") {
        const extra = isSiding ? `
          <div class="space-y-2 rounded-lg border border-border bg-secondary/40 p-4">
            <label class="flex cursor-pointer items-center gap-3 text-sm text-foreground"><input type="checkbox" class="h-4 w-4 accent-primary" data-flag="includePaint" ${state.includePaint !== false ? "checked" : ""} />Paint the new siding</label>
            <label class="flex cursor-pointer items-center gap-3 text-sm text-foreground"><input type="checkbox" class="h-4 w-4 accent-primary" data-flag="includeGutters" ${state.includeGutters ? "checked" : ""} />Replace gutters and downspouts too</label>
          </div>` : `
          <div class="space-y-2 rounded-lg border border-border bg-secondary/40 p-4">
            <label class="flex cursor-pointer items-center gap-3 text-sm text-foreground"><input type="checkbox" class="h-4 w-4 accent-primary" data-flag="includeWindowTrim" ${state.includeWindowTrim ? "checked" : ""} />Include window trim and sills</label>
            <label class="flex cursor-pointer items-center gap-3 text-sm text-foreground"><input type="checkbox" class="h-4 w-4 accent-primary" data-flag="includeExteriorDoors" ${state.includeExteriorDoors ? "checked" : ""} />Include exterior doors</label>
          </div>`;
        return `
          <div class="space-y-5">
            <div class="grid gap-3 sm:grid-cols-2">${MASONRY_OPTIONS.map(([id, t, d]) =>
              renderOptionButton({ selected: state.masonry === id, title: t, description: d, attrs: `data-masonry="${id}"` })
            ).join("")}</div>
            ${extra}
          </div>`;
      }

      if (stepKey === "ceiling") {
        return `<div class="grid gap-3 sm:grid-cols-2">${CEILING_OPTIONS.map(([id, t]) =>
          renderOptionButton({ selected: state.ceilingHeight === id, title: t, attrs: `data-ceiling="${id}"` })
        ).join("")}</div>`;
      }

      if (stepKey === "details") {
        const groups = [
          ["Color change", "colorChange", COLOR_OPTIONS],
          ["Wall damage", "damageLevel", DAMAGE_OPTIONS],
          ["Furniture", "furnitureOption", FURNITURE_OPTIONS],
          ["Coffered ceilings, wainscot, paneling or built-ins?", "millworkFlag", [["yes", "Yes"], ["no", "No"]]],
        ];
        return `<div class="space-y-6">${groups.map(([label, key, opts]) => `
          <div>
            <h4 class="mb-3 font-semibold">${label}</h4>
            <div class="grid gap-3 sm:grid-cols-3">${opts.map(([v, t]) =>
              renderOptionButton({ selected: state[key] === v, title: t, attrs: `data-detail-key="${key}" data-detail-val="${v}"` })
            ).join("")}</div>
          </div>`).join("")}</div>`;
      }

      if (stepKey === "addons") {
        const allowDoorsPaint = ["walls_only", "walls_ceilings"].includes(state.paintScope);
        const fields = [
          ...(allowDoorsPaint ? [["doorsPaint", "Doors to paint"]] : []),
          ["doorsReplace", "Doors to replace"],
          ["cabinetLF", "Cabinets (linear ft)"],
          ["crownLF", "Crown molding (linear ft)"],
        ];
        return `
          <details class="rounded-lg border border-border p-4" open>
            <summary class="cursor-pointer font-semibold">Add doors, cabinets, crown or wallpaper removal</summary>
            <div class="mt-4 grid gap-4 sm:grid-cols-2">
              ${fields.map(([k, lbl]) => `
                <label class="text-sm">${lbl}
                  <input type="number" min="0" inputmode="numeric" data-addon-num="${k}" value="${state.addons[k] || ""}" placeholder="0" class="mt-1 h-11 w-full rounded-md border border-input bg-background px-3" />
                </label>`).join("")}
              ${state.addons.cabinetLF > 0 ? `
                <label class="text-sm">Cabinet painting
                  <select data-addon-cabinet-type class="mt-1 h-11 w-full rounded-md border border-input bg-background px-3">
                    <option value="exterior_only" ${state.addons.cabinetType === "exterior_only" ? "selected" : ""}>Exterior only</option>
                    <option value="inside_outside" ${state.addons.cabinetType === "inside_outside" ? "selected" : ""}>Inside + outside</option>
                  </select>
                </label>` : ""}
              <label class="flex items-center gap-3 text-sm">
                <input type="checkbox" data-addon-wallpaper ${state.addons.wallpaper ? "checked" : ""} />Wallpaper removal
              </label>
            </div>
          </details>`;
      }

      if (stepKey === "condition") {
        return `<div class="grid gap-3 sm:grid-cols-2">${CONDITION_OPTIONS.map(([id, t, d]) =>
          renderOptionButton({ selected: state.condition === id, title: t, description: d, attrs: `data-condition="${id}"` })
        ).join("")}</div>`;
      }

      if (stepKey === "priority") {
        return `
          ${!isSiding ? `<div class="grid gap-3 sm:grid-cols-2">${PRIORITY_OPTIONS.map(([id, t, d]) =>
            renderOptionButton({ selected: state.priority === id, title: t, description: d, attrs: `data-priority="${id}"` })
          ).join("")}</div>` : ""}
          <h4 class="mb-3 mt-7 font-semibold">When are you looking to have this project completed?</h4>
          <div class="grid gap-3 sm:grid-cols-2">${PAINT_TIMELINE_OPTIONS.map(([id, t, d]) =>
            renderOptionButton({ selected: state.timeline === id, title: t, description: d, attrs: `data-timeline="${id}"` })
          ).join("")}</div>`;
      }

      // --- Flooring Steps ---
      if (stepKey === "floorType") {
        return `<div class="grid gap-3 sm:grid-cols-2">${FLOOR_TYPE_OPTIONS.map(([id, t, d]) =>
          renderOptionButton({ selected: state.floorType === id, title: t, description: d, attrs: `data-floor-type="${id}"` })
        ).join("")}</div>`;
      }

      if (stepKey === "supply") {
        return `<div class="grid gap-3 sm:grid-cols-2">
          ${renderOptionButton({ selected: state.supplyBy === "sogio", title: "SoGio supplies it", description: "Material billed at actual cost, no markup", attrs: 'data-supply="sogio"' })}
          ${renderOptionButton({ selected: state.supplyBy === "customer", title: "I’ll supply it", description: "Labor only", attrs: 'data-supply="customer"' })}
        </div>`;
      }

      if (stepKey === "floorArea") {
        return `
          <div class="space-y-5">
            <div class="grid gap-3 sm:grid-cols-2">
              ${renderOptionButton({ selected: state.flooringAreaMode === "sqft", title: "I know the square feet", attrs: 'data-floor-area-mode="sqft"' })}
              ${renderOptionButton({ selected: state.flooringAreaMode === "rooms", title: "I’ll count rooms", attrs: 'data-floor-area-mode="rooms"' })}
            </div>
            ${state.flooringAreaMode !== "rooms" ? `<input id="sogio-floor-sqft" value="${esc(state.flooringSqft)}" inputmode="numeric" aria-label="Flooring square feet" placeholder="Flooring area, sq ft" class="h-12 w-full rounded-md border border-input bg-background px-4 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />` : ""}
          </div>`;
      }

      if (stepKey === "demo") {
        const types = state.demoTypes || [];
        const total = getFloorAreaSqft(state);
        const multi = types.length > 1;
        const demoWarn = validateDemo(state);
        return `
          <div class="space-y-4">
            <div class="grid gap-3 sm:grid-cols-2">
              ${DEMO_OPTIONS.map(([id, lbl]) => `
                <label class="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border-2 bg-background p-4 text-base font-semibold text-foreground ${types.includes(id) ? "border-primary bg-accent/40" : "border-border"}">
                  <input type="checkbox" class="h-5 w-5 accent-primary" data-demo-type="${id}" ${types.includes(id) ? "checked" : ""} aria-label="${esc(lbl)}" />
                  ${esc(lbl)}
                </label>`).join("")}
            </div>
            ${multi ? `
              <div class="space-y-3 rounded-lg border border-border p-4">
                <p class="text-sm text-muted-foreground">Rough numbers are fine. We confirm at the walkthrough.</p>
                ${types.map((id) => {
                  const lbl = (DEMO_OPTIONS.find(([x]) => x === id) || ["", id])[1];
                  return `
                    <label class="flex items-center justify-between gap-4 text-sm">
                      <span>${esc(lbl)}</span>
                      <input data-demo-sf="${id}" value="${esc((state.demoSf && state.demoSf[id]) || "")}" inputmode="numeric" aria-label="${esc(id)} square feet" class="h-10 w-28 rounded-md border border-input bg-background px-3 text-right text-sm" />
                    </label>`;
                }).join("")}
                <p class="text-xs text-muted-foreground">Total project: ${total.toLocaleString()} sq ft</p>
                ${demoWarn ? `<p role="alert" class="text-sm text-destructive">${esc(demoWarn)}</p>` : ""}
              </div>` : ""}
          </div>`;
      }

      if (stepKey === "floorExtras") {
        return `
          <div class="space-y-5">
            <div>
              <p class="mb-2 text-sm font-semibold">Baseboards</p>
              <div class="grid gap-3 sm:grid-cols-2">
                ${renderOptionButton({ selected: state.baseboardReplace === "yes", title: "Replace baseboards", description: "We calculate the length for you", attrs: 'data-baseboard="yes"' })}
                ${renderOptionButton({ selected: state.baseboardReplace === "no", title: "Keep existing", attrs: 'data-baseboard="no"' })}
              </div>
            </div>
            <div class="grid gap-4 sm:grid-cols-3">
              ${[["stairSteps", "Stair steps"], ["toilets", "Toilets"], ["transitions", "Transitions"]].map(([k, lbl]) => `
                <label class="block text-sm font-semibold">${lbl}
                  <input data-floor-extra="${k}" value="${esc(state[k] || "0")}" inputmode="numeric" aria-label="${lbl}" class="mt-2 h-12 w-full rounded-md border border-input bg-background px-4 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
                </label>`).join("")}
            </div>
          </div>`;
      }

      if (stepKey === "floorConditions") {
        return `
          <div class="space-y-5">
            <div>
              <p class="mb-2 text-sm font-semibold">Will the home be furnished or lived in during the work?</p>
              <div class="grid gap-3 sm:grid-cols-2">
                ${renderOptionButton({ selected: state.occupied === "no", title: "Empty", attrs: 'data-occupied="no"' })}
                ${renderOptionButton({ selected: state.occupied === "yes", title: "Occupied / furnished", attrs: 'data-occupied="yes"' })}
              </div>
            </div>
            ${hasLayout(state.floorType) ? `
              <div>
                <p class="mb-2 text-sm font-semibold">Layout</p>
                <div class="grid gap-3 sm:grid-cols-3">
                  ${FLOOR_LAYOUT_OPTIONS.map(([id, t]) => renderOptionButton({ selected: state.floorLayout === id, title: t, attrs: `data-floor-layout="${id}"` })).join("")}
                </div>
              </div>` : ""}
            <div>
              <p class="mb-2 text-sm font-semibold">Any subfloor, squeaks, water or moisture concerns?</p>
              <div class="grid gap-3 sm:grid-cols-3">
                ${[["yes", "Yes"], ["no", "No"], ["not_sure", "Not sure"]].map(([id, t]) => renderOptionButton({ selected: state.subfloorConcern === id, title: t, attrs: `data-subfloor="${id}"` })).join("")}
              </div>
            </div>
            <label class="flex items-start gap-3 text-sm text-foreground">
              <input type="checkbox" data-commercial ${state.commercial ? "checked" : ""} class="mt-1 h-4 w-4 accent-primary" />This is a commercial property
            </label>
          </div>`;
      }

      if (stepKey === "veteran") {
        return `<div class="grid gap-3 sm:grid-cols-2">
          ${renderOptionButton({ selected: state.veteranAnswer === "yes", title: "Yes — save 10% on labor", attrs: 'data-veteran="yes"' })}
          ${renderOptionButton({ selected: state.veteranAnswer === "no", title: "No", attrs: 'data-veteran="no"' })}
        </div>`;
      }

      if (stepKey === "floorTimeline") {
        return `<div class="grid gap-3 sm:grid-cols-2">
          ${FLOOR_TIMELINE_OPTIONS.map(([id, t]) => renderOptionButton({ selected: state.timeline === id, title: t, attrs: `data-timeline="${id}"` })).join("")}
        </div>`;
      }

      return "";
    }

    function render() {
      const seq = getStepSequence(state);
      const isFloor = state.scope === "flooring";
      const isSiding = state.scope === "siding_replacement";

      if (view === "confirmed") {
        mount.innerHTML = `
          <section class="mx-auto max-w-3xl rounded-xl border border-border bg-card p-6 shadow-soft md:p-10" aria-live="polite">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary">
              ${ICONS.check.replace('class="lucide lucide-check"', 'class="h-7 w-7"')}
            </div>
            <h3 class="mt-6 text-center font-display text-4xl text-foreground">You’re on the right track.</h3>
            <p class="mx-auto mt-4 max-w-xl text-center leading-7 text-muted-foreground">Walkthrough request received — watch for a text confirming your time.</p>
            <div class="mt-8 grid gap-3 sm:grid-cols-3">
              ${["Estimate reviewed", "Details received", "Walkthrough requested"].map((t) => `
                <div class="flex items-center gap-2 rounded-lg bg-secondary/60 p-3 text-sm font-medium text-foreground">
                  ${ICONS.check.replace('class="lucide lucide-check"', 'class="h-4 w-4 text-primary"')} ${t}
                </div>`).join("")}
            </div>
          </section>`;
        scrollToWizard();
        return;
      }

      if (view === "booking") {
        mount.innerHTML = `
          <section class="mx-auto max-w-4xl rounded-xl border border-border bg-card p-5 shadow-soft md:p-8">
            <div class="flex items-start justify-between gap-4">
              <div>
                <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Next step</span>
                <h3 class="mt-3 font-display text-4xl text-foreground">Schedule your walkthrough</h3>
                <p class="mt-2 max-w-xl text-muted-foreground">Choose a convenient time for a 15–30 minute walkthrough so we can verify your scope and exact project price.</p>
              </div>
              ${ICONS.calendar}
            </div>
            <div class="mt-6 overflow-hidden rounded-lg border border-border bg-background">
              <iframe title="Schedule your SoGio Paint walkthrough" src="${BOOKING_URL}" class="h-[720px] w-full border-0" loading="lazy"></iframe>
            </div>
            <button type="button" data-confirm-booking class="mt-6 inline-flex h-9 w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 cursor-pointer">
              Walkthrough request received ${ICONS.arrowRight}
            </button>
          </section>`;
        scrollToWizard();
        bindEvents();
        return;
      }

      if (view === "photos") {
        mount.innerHTML = `
          <section class="mx-auto max-w-3xl rounded-xl border border-border bg-card p-6 shadow-soft md:p-10">
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Optional accuracy boost</span>
            <h3 class="mt-3 font-display text-4xl text-foreground">Want a more accurate estimate?</h3>
            <p class="mt-3 leading-7 text-muted-foreground">Upload a few photos of the areas you’re painting. They help us spot repairs, surface condition, special preparation and unusual areas before the walkthrough.</p>
            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" data-photo-pick class="inline-flex h-16 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground cursor-pointer">
                ${ICONS.imagePlus} Add photos <span class="text-muted-foreground">(${photos.length}/8)</span>
              </button>
              <input id="sogio-photo-input" type="file" accept="image/*" multiple capture="environment" class="hidden" />
              <div class="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-4 text-sm text-muted-foreground">
                ${ICONS.upload} Photos are optional and stored securely.
              </div>
            </div>
            ${photos.length > 0 ? `
              <div class="mt-5 grid grid-cols-4 gap-3">
                ${photos.map((p, idx) => `
                  <div class="relative aspect-square overflow-hidden rounded-md bg-muted">
                    <img src="${p.url}" alt="Selected project photo ${idx + 1}" class="h-full w-full object-cover" />
                    <button type="button" data-remove-photo="${idx}" aria-label="Remove photo ${idx + 1}" class="absolute right-1 top-1 rounded-full bg-foreground/80 p-1 text-background cursor-pointer">${ICONS.xSmall}</button>
                  </div>`).join("")}
              </div>` : ""}
            <div class="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" data-go-booking class="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground cursor-pointer">Skip for now</button>
              <button type="button" data-go-booking class="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 cursor-pointer">
                ${photos.length ? "Upload & schedule" : "Continue to scheduling"} ${ICONS.arrowRight}
              </button>
            </div>
          </section>`;
        scrollToWizard();
        bindEvents();
        return;
      }

      if (view === "lead") {
        const calc = isFloor ? calcFlooringEstimate(state) : calcPaintEstimate(state);
        const gated = isFloor ? calc && calc.status === "review" : calc && calc.requiresReview;
        mount.innerHTML = `
          <section class="mx-auto max-w-2xl rounded-xl border border-border bg-card p-6 shadow-soft md:p-10" aria-live="polite">
            <div class="text-center">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Last step</span>
              <h3 class="mt-3 font-display text-4xl leading-none text-foreground md:text-5xl">${gated ? "We'll Prepare a Custom Estimate" : "Your Estimate Is Ready"}</h3>
              <div class="mt-4 space-y-3 text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
                ${gated ? (isFloor
                  ? "<p>We’d like to talk this one through with you. Leave your details and we’ll reach out.</p>"
                  : "<p>Homes of this size are quoted individually to make sure we get the pricing right. Leave your details and we’ll reach out with a custom estimate.</p>")
                  : `<p>We've calculated your preliminary project estimate based on your home's size, project scope, condition, and the information you provided.</p><p>Ready to receive your estimate immediately? Where should we send the details?</p>`}
              </div>
            </div>
            <div class="mt-8 space-y-4">
              <div class="grid gap-4 sm:grid-cols-2">
                <input id="lead-first" value="${esc(state.name)}" aria-label="First name" placeholder="First Name" autocomplete="given-name" class="h-12 w-full rounded-md border border-input bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
                <input id="lead-last" value="${esc(state.lastName)}" aria-label="Last name" placeholder="Last Name" autocomplete="family-name" class="h-12 w-full rounded-md border border-input bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
              </div>
              <input id="lead-phone" value="${esc(state.phone)}" aria-label="Mobile number" placeholder="Mobile Number" autocomplete="tel" inputmode="tel" class="h-12 w-full rounded-md border border-input bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
              ${fieldErrors.phone ? `<p role="alert" class="text-sm text-destructive">${esc(fieldErrors.phone)}</p>` : ""}
              <input id="lead-email" value="${esc(state.email)}" aria-label="Email address" placeholder="Email" autocomplete="email" type="email" class="h-12 w-full rounded-md border border-input bg-background px-4 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
            </div>
            ${fieldErrors.email ? `<p role="alert" class="mt-2 text-sm text-destructive">${esc(fieldErrors.email)}</p>` : ""}
            ${!isFloor ? `
              <label class="mt-5 flex items-start gap-3 text-sm text-foreground">
                <input type="checkbox" data-lead-military ${state.militaryDiscount ? "checked" : ""} class="mt-1 h-4 w-4 accent-primary" />I'm a veteran, active-duty service member, or first responder — save 10%
              </label>` : ""}
            ${leadError ? `<p class="mt-4 text-sm text-destructive">${esc(leadError)}</p>` : ""}
            <button type="button" data-submit-lead class="mt-6 inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 cursor-pointer">SHOW MY ESTIMATE</button>
            <div class="mt-4 text-center">
              <button type="button" data-back-wizard class="text-sm text-muted-foreground hover:text-foreground cursor-pointer">Back to details</button>
            </div>
          </section>`;
        scrollToWizard();
        bindEvents();
        return;
      }

      if (view === "estimate") {
        if (isFloor) {
          const M = calcFlooringEstimate(state);
          const showMatBanner = M.supplyBy === "sogio" && M.materialIncluded;
          mount.innerHTML = `
            <section class="mx-auto max-w-4xl rounded-xl border border-border bg-card p-5 shadow-soft md:p-10" aria-live="polite">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">SOGIO PRELIMINARY FLOORING ESTIMATE</span>
              ${M.status === "review" ? `
                <h3 class="mt-3 font-display text-4xl">Let’s talk it through.</h3>
                <p class="mt-3 leading-7 text-muted-foreground">Commercial flooring is bid by hand. We’ll reach out to walk the space and put a price together.</p>
              ` : `
                <h3 class="mt-3 font-display text-4xl text-foreground md:text-5xl">${fmtInt(M.quote_low)} – ${fmtInt(M.quote_high)}</h3>
                ${showMatBanner ? `
                  <div class="mt-5 rounded-md border-l-4 border-primary bg-accent/60 p-4 text-sm leading-6 text-foreground">
                    <p><strong>Flooring material costs vary widely by product.</strong> Your labor price is set by the type of flooring you choose, but your overall estimate will change if you select a higher-priced material. This estimate uses a mid-range material allowance, and material is billed at actual cost with no markup once your product is selected.</p>
                  </div>` : ""}
                ${M.siteVisitRequired ? `<p class="mt-4 text-sm font-semibold text-foreground">A walkthrough is required to finalize this estimate.</p>` : ""}
                ${M.notes.length ? `<ul class="mt-3 space-y-1 text-sm text-muted-foreground">${M.notes.map((n) => `<li>• ${esc(n)}</li>`).join("")}</ul>` : ""}
                <div class="mt-6">
                  <h4 class="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Estimate details</h4>
                  <ul class="mt-4 divide-y divide-border text-sm">
                    ${M.lines.map((l) => `
                      <li class="flex items-start justify-between gap-4 py-2">
                        <span class="text-muted-foreground">${esc(l.label)}</span>
                        <span class="shrink-0 font-medium tabular-nums text-foreground">${l.amount < 0 ? "−" + fmtMoney(-l.amount) : fmtMoney(l.amount)}</span>
                      </li>`).join("")}
                    <li class="flex items-start justify-between gap-4 py-3 font-semibold text-foreground">
                      <span>Project Total (preliminary)</span>
                      <span class="tabular-nums">${fmtMoney(M.total)}</span>
                    </li>
                  </ul>
                </div>
                <p class="mt-4 max-w-2xl leading-7 text-muted-foreground">This is a preliminary estimate to give you an idea of cost. We confirm square footage and project details with a phone call and walkthrough, and the final price is set from those measurements.</p>
              `}
              <div class="mt-8 border-t border-border pt-8">
                <h4 class="font-display text-3xl text-foreground">Book your walkthrough</h4>
                <p class="mt-2 text-sm leading-6 text-muted-foreground">We confirm square footage and details in person and set your final price.</p>
                <div class="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button type="button" data-go-booking class="inline-flex h-9 w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 cursor-pointer">Book your walkthrough ${ICONS.arrowRight}</button>
                  <button type="button" data-go-photos class="inline-flex h-9 w-full sm:w-auto items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground cursor-pointer">Add photos (optional)</button>
                </div>
              </div>
            </section>`;
        } else {
          const res = calcPaintEstimate(state);
          const mil = state.militaryDiscount && !isSiding;
          const incItems = res.isSiding
            ? res.included
            : [
                ...(state.scope === "both"
                  ? [(INTERIOR_SCOPE_OPTIONS.find(([k]) => k === state.paintScope) || ["", "Interior painting"])[1], (EXTERIOR_SCOPE_OPTIONS.find(([k]) => k === state.detailExterior) || ["", "Exterior painting"])[1]]
                  : state.scope === "interior"
                    ? [(INTERIOR_SCOPE_OPTIONS.find(([k]) => k === state.paintScope) || ["", "Interior painting"])[1]]
                    : [(EXTERIOR_SCOPE_OPTIONS.find(([k]) => k === state.detail) || ["", "Exterior painting"])[1]]),
                "Sherwin Williams premium paint — Duration and Emerald lines",
                "Full surface prep",
                "Professional masking and drop cloth protection",
                "Cleanup after the work",
              ];
          const excItems = res.isSiding
            ? res.excluded
            : [
                "Surface condition and repairs",
                "Accessibility, furniture or high ceilings",
                "Additional colors or scope changes",
                "Conditions that cannot be verified online",
                ...(state.scope !== "exterior" ? ["SoGio does not install or hang back pictures, mirrors, wall hangings or decor."] : []),
              ];
          mount.innerHTML = `
            <section class="mx-auto max-w-4xl rounded-xl border border-border bg-card p-5 shadow-soft md:p-10" aria-live="polite">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">SOGIO PRELIMINARY PROJECT ESTIMATE</span>
                  ${res.requiresReview ? `
                    <h3 class="mt-3 font-display text-4xl">This one needs eyes on it.</h3>
                    <p class="mt-3 leading-7 text-muted-foreground">${isSiding ? "We’ll measure your selected scope at a walkthrough before putting a price in writing." : "Homes like yours get a custom estimate. Book your walkthrough below."}</p>
                  ` : `
                    <h3 class="mt-3 font-display text-4xl text-foreground md:text-5xl">${res.low === res.high ? fmtInt(res.low) : fmtInt(res.low) + " – " + fmtInt(res.high)}</h3>
                    ${!res.isSiding && (res.lines.length || res.prepProtection || mil || res.travelFee > 0) ? `
                      <ul class="mt-5 divide-y divide-border rounded-lg border border-border text-sm">
                        ${res.lines.map((l) => `<li class="flex justify-between gap-3 px-4 py-2"><span>${esc(l.label)}</span><strong>${l.amount ? fmtInt(l.amount) : "At walkthrough"}</strong></li>`).join("")}
                        ${res.prepProtection ? `<li class="flex justify-between gap-3 px-4 py-2"><span>Prep &amp; protection — masking, plastic &amp; tape</span><strong>${fmtInt(res.prepProtection)}</strong></li>` : ""}
                        ${mil ? `<li class="flex justify-between gap-3 px-4 py-2"><span>Military / first-responder discount (10%)</span><strong>−${fmtInt(res.discountAmount)}</strong></li>` : ""}
                        ${res.travelFee > 0 ? `<li class="flex justify-between gap-3 px-4 py-2"><span>Travel &amp; mobilization</span><strong>${fmtInt(res.travelFee)}</strong></li>` : ""}
                      </ul>` : ""}
                    ${mil ? `<p class="mt-2 text-sm text-muted-foreground">Discount confirmed at your walkthrough with a valid veteran, military, or first-responder ID.</p>` : ""}
                    <p class="mt-4 max-w-2xl leading-7 text-muted-foreground">${isSiding ? "Your online estimate is based on your home’s public records and will be confirmed at your walkthrough." : "This is a preliminary estimate to give you an idea of cost. We confirm square footage and project details with a phone call and walkthrough, and the final price is set from those measurements."}</p>
                  `}
                </div>
                ${ICONS.shieldCheck.replace("{CLASS}", "hidden h-9 w-9 shrink-0 text-primary sm:block")}
              </div>
              ${res.isSiding && !res.requiresReview ? `
                <div class="mt-8 overflow-hidden rounded-lg border border-border">
                  <div class="border-b border-border bg-secondary/60 px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Scope of work</div>
                  <ul class="divide-y divide-border">
                    ${res.lines.map((l) => `
                      <li class="flex items-start justify-between gap-4 px-4 py-3 text-sm">
                        <span><span class="block font-medium text-foreground">${esc(l.label)}</span><span class="text-muted-foreground">${l.quantity.toLocaleString()} ${esc(l.unit)}</span></span>
                        <span class="shrink-0 font-semibold text-foreground">${fmtInt(l.amount)}</span>
                      </li>`).join("")}
                  </ul>
                </div>` : ""}
              <div class="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 class="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">What’s included</h4>
                  <ul class="mt-4 space-y-3 text-sm text-muted-foreground">
                    ${incItems.map((item) => `<li class="flex gap-3">${ICONS.check.replace('class="lucide lucide-check"', 'class="h-4 w-4 shrink-0 text-primary"')} ${esc(item)}</li>`).join("")}
                  </ul>
                </div>
                <div>
                  <h4 class="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">${res.isSiding ? "Quoted separately" : "What can change the final price?"}</h4>
                  <ul class="mt-4 space-y-3 text-sm text-muted-foreground">
                    ${excItems.map((item) => `<li class="flex gap-3">${ICONS.question} ${esc(item)}</li>`).join("")}
                  </ul>
                </div>
              </div>
              <button type="button" data-toggle-breakdown class="mt-7 flex items-center gap-2 text-sm font-semibold text-primary cursor-pointer">
                ${showBreakdown ? "Hide" : "Show"} how we build this estimate ${ICONS.chevronDown.replace("{ROTATE}", showBreakdown ? "rotate-180" : "")}
              </button>
              ${showBreakdown ? `
                <div class="mt-4 rounded-lg bg-secondary/60 p-4 text-sm leading-6 text-muted-foreground">
                  Your estimate considers home size, number of stories, project scope, surface condition, preparation requirements, paint/material requirements and overall project complexity. We keep the pricing engine automatic so the estimate stays consistent and the walkthrough can focus on verifying the work.
                </div>` : ""}
              <div class="mt-8 border-t border-border pt-8">
                <h4 class="font-display text-3xl text-foreground">Want us to verify your estimate?</h4>
                <p class="mt-2 text-sm leading-6 text-muted-foreground">Schedule a quick 15 min walkthrough so we can confirm the exact scope and price.</p>
                <div class="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button type="button" data-go-booking class="inline-flex h-9 w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 cursor-pointer">Schedule walkthrough ${ICONS.arrowRight}</button>
                  <button type="button" data-go-photos class="inline-flex h-9 w-full sm:w-auto items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground cursor-pointer">Add photos (optional)</button>
                </div>
              </div>
            </section>`;
        }
        scrollToWizard();
        bindEvents();
        return;
      }

      // Default: Wizard View
      const clampedStep = Math.min(stepIndex, seq.length - 1);
      stepIndex = clampedStep;
      const stepKey = seq[clampedStep];
      const title = isSiding && stepKey === "priority" ? "When are you looking to have this project completed?" : STEP_TITLES[stepKey];

      const subtitles = {
        property: "Your address gives us your home’s square footage and basic info so you don’t have to enter everything manually. You can correct anything that looks off.",
        siding: "A rough answer is fine — we measure everything at the walkthrough.",
        masonry: isSiding
          ? "Brick and stone don’t get re-sided, so this changes the price a lot. A rough guess is fine — we confirm everything at the walkthrough."
          : "Brick and stone don’t get painted, so this changes the price a lot. A rough guess is fine — we confirm everything at the walkthrough.",
        ceiling: "If only the entry or one room is tall, choose the height of most rooms. We price tall areas at the walkthrough.",
      };

      const invalid = !!getValidationError(stepKey);

      mount.innerHTML = `
        <section class="mx-auto max-w-4xl rounded-xl border border-border bg-card p-5 shadow-soft md:p-10">
          <div class="flex items-center justify-between gap-4">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Instant estimate</span>
              <p class="mt-2 text-sm text-muted-foreground">Step ${clampedStep + 1} of ${seq.length}</p>
            </div>
            <div class="flex items-center gap-2 text-sm font-medium text-muted-foreground">${ICONS.clock} About 2 minutes</div>
          </div>
          <div class="mt-5 grid auto-cols-fr grid-flow-col gap-1.5" aria-label="Step ${clampedStep + 1} of ${seq.length}">
            ${seq.map((k, idx) => `
              <div class="min-w-0">
                <div class="h-1.5 rounded-full ${idx <= clampedStep ? "bg-primary" : "bg-muted"}"></div>
                <span class="mt-2 hidden truncate text-[10px] uppercase tracking-wider sm:block ${idx === clampedStep ? "font-semibold text-foreground" : "text-muted-foreground"}">${STEP_LABELS[k] || k}</span>
              </div>`).join("")}
          </div>
          <div class="mt-9">
            <h3 class="font-display text-4xl leading-none text-foreground md:text-5xl">${title}</h3>
            ${subtitles[stepKey] ? `<p class="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">${subtitles[stepKey]}</p>` : ""}
          </div>
          <div class="mt-7">${renderWizardStep(stepKey)}</div>
          ${errorMsg ? `<p class="mt-5 text-sm font-medium text-destructive" role="alert">${esc(errorMsg)}</p>` : ""}
          <div class="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button data-wiz-back class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2" type="button" ${clampedStep === 0 ? "disabled" : ""}>${ICONS.arrowLeft} Back</button>
            <button data-wiz-next class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 w-full sm:w-auto" type="button" ${invalid ? "disabled" : ""}>${clampedStep === seq.length - 1 ? "Get my estimate" : "Continue"} ${ICONS.arrowRight}</button>
          </div>
        </section>`;

      scrollToWizard();
      bindEvents();
    }

    function updateNextButtonState() {
      const btn = mount.querySelector("[data-wiz-next]");
      if (!btn) return;
      const seq = getStepSequence(state);
      const stepKey = seq[Math.min(stepIndex, seq.length - 1)];
      btn.disabled = !!getValidationError(stepKey);
    }

    function bindEvents() {
      // Wizard nav
      const backBtn = mount.querySelector("[data-wiz-back]");
      const nextBtn = mount.querySelector("[data-wiz-next]");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          errorMsg = "";
          if (stepIndex > 0) stepIndex -= 1;
          render();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          const seq = getStepSequence(state);
          const stepKey = seq[Math.min(stepIndex, seq.length - 1)];
          const err = getValidationError(stepKey);
          if (err) {
            errorMsg = err;
            render();
            return;
          }
          errorMsg = "";
          if (stepIndex < seq.length - 1) stepIndex += 1;
          else view = "lead";
          render();
        });
      }

      // Project type
      mount.querySelectorAll("[data-project]").forEach((el) => {
        el.addEventListener("click", function () {
          const val = el.getAttribute("data-project");
          state.scope = val;
          state.detail = "";
          state.detailExterior = "";
          state.paintAreaMode = "";
          state.paintScope = "";
          state.millworkFlag = "";
          state.condition = "";
          state.priority = val === "siding_replacement" ? "value" : "";
          state.includeFasciaGutters = false;
          state.includeFasciaGarage = false;
          errorMsg = "";
          render();
        });
      });

      // Property inputs (live update without full re-render to keep focus)
      const addrInput = mount.querySelector("#sogio-address-input");
      const suggBox = mount.querySelector("#sogio-address-suggestions");
      if (addrInput) {
        let addrTimer = null;
        let currentSuggestions = [];

        function formatOsmAddress(item) {
          const a = item.address || {};
          const street = [a.house_number, a.road].filter(Boolean).join(" ");
          const city = a.city || a.town || a.village || a.hamlet || a.county || "";
          const stateCode = a.state || "";
          const zip = a.postcode ? " " + a.postcode : "";
          const parts = [street || item.display_name.split(",")[0], city, stateCode ? stateCode + zip : "", "USA"].filter(Boolean);
          return parts.join(", ");
        }

        function renderSuggestions(list) {
          if (!suggBox) return;
          if (!list.length) {
            suggBox.style.display = "none";
            suggBox.innerHTML = "";
            return;
          }
          suggBox.innerHTML = list
            .map(
              (text, idx) =>
                `<button type="button" data-addr-idx="${idx}" style="display:block;width:100%;text-align:left;padding:12px 14px;font-size:14px;background:#fff;border:none;border-bottom:1px solid #f1f1ea;cursor:pointer;color:#333">${esc(text)}</button>`
            )
            .join("");
          suggBox.style.display = "block";
          suggBox.querySelectorAll("[data-addr-idx]").forEach((btn) => {
            btn.addEventListener("mousedown", (e) => e.preventDefault());
            btn.addEventListener("click", () => {
              const picked = list[Number(btn.getAttribute("data-addr-idx"))];
              state.address = picked;
              addrInput.value = picked;
              currentSuggestions = [];
              suggBox.style.display = "none";
              updateNextButtonState();
            });
          });
        }

        addrInput.addEventListener("input", function () {
          state.address = addrInput.value;
          updateNextButtonState();
          if (addrTimer) clearTimeout(addrTimer);
          const q = addrInput.value.trim();
          if (q.length < 4) {
            currentSuggestions = [];
            renderSuggestions([]);
            return;
          }
          addrTimer = setTimeout(async () => {
            try {
              const url = "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=us&limit=5&q=" + encodeURIComponent(q);
              const res = await fetch(url, { headers: { Accept: "application/json" } });
              if (!res.ok) return;
              const data = await res.json();
              currentSuggestions = (Array.isArray(data) ? data : []).map(formatOsmAddress);
              renderSuggestions(currentSuggestions);
            } catch (_) {
              currentSuggestions = [];
              renderSuggestions([]);
            }
          }, 300);
        });

        addrInput.addEventListener("focus", function () {
          if (currentSuggestions.length && suggBox) suggBox.style.display = "block";
        });

        addrInput.addEventListener("blur", function () {
          setTimeout(() => {
            if (suggBox) suggBox.style.display = "none";
          }, 150);
        });
      }
      const sqftInput = mount.querySelector("#sogio-sqft-input");
      if (sqftInput) {
        sqftInput.addEventListener("input", function () {
          const num = parseFloat(sqftInput.value);
          if (num > MAX_SQFT) sqftInput.value = String(MAX_SQFT);
          state.sqft = sqftInput.value;
          updateNextButtonState();
        });
      }
      const bedInput = mount.querySelector("#sogio-bedrooms-input");
      if (bedInput) bedInput.addEventListener("input", () => { state.bedrooms = bedInput.value; });
      const bathInput = mount.querySelector("#sogio-bathrooms-input");
      if (bathInput) bathInput.addEventListener("input", () => { state.bathrooms = bathInput.value; });

      mount.querySelectorAll("[data-stories]").forEach((el) => {
        el.addEventListener("click", function () {
          state.stories = Number(el.getAttribute("data-stories"));
          render();
        });
      });

      mount.querySelectorAll("[data-area-mode]").forEach((el) => {
        el.addEventListener("click", function () {
          state.paintAreaMode = el.getAttribute("data-area-mode");
          render();
        });
      });

      // Room counters
      mount.querySelectorAll("[data-room-dec]").forEach((el) => {
        el.addEventListener("click", function () {
          const k = el.getAttribute("data-room-dec");
          state.roomCounts[k] = Math.max(0, state.roomCounts[k] - 1);
          render();
        });
      });
      mount.querySelectorAll("[data-room-inc]").forEach((el) => {
        el.addEventListener("click", function () {
          const k = el.getAttribute("data-room-inc");
          state.roomCounts[k] = Math.min(100, state.roomCounts[k] + 1);
          render();
        });
      });
      const closetDec = mount.querySelector("[data-closet-dec]");
      if (closetDec) closetDec.addEventListener("click", () => { state.flooringClosets = Math.max(0, state.flooringClosets - 1); render(); });
      const closetInc = mount.querySelector("[data-closet-inc]");
      if (closetInc) closetInc.addEventListener("click", () => { state.flooringClosets = Math.min(100, state.flooringClosets + 1); render(); });

      // Scope options
      mount.querySelectorAll("[data-int-scope]").forEach((el) => {
        el.addEventListener("click", function () {
          const id = el.getAttribute("data-int-scope");
          state.paintScope = id;
          state.detail = id === "walls_only" ? "walls" : id === "walls_ceilings" ? "walls_ceilings" : "full";
          render();
        });
      });
      mount.querySelectorAll("[data-ext-scope]").forEach((el) => {
        el.addEventListener("click", function () {
          const id = el.getAttribute("data-ext-scope");
          if (state.scope === "both") {
            state.detailExterior = id;
          } else {
            state.detail = id;
          }
          if (id === "fascia_only") state.masonry = "unsure";
          render();
        });
      });

      // Siding, masonry, ceiling, details, condition, priority, timeline
      mount.querySelectorAll("[data-siding-scope]").forEach((el) => {
        el.addEventListener("click", () => { state.sidingScope = el.getAttribute("data-siding-scope"); errorMsg = ""; render(); });
      });
      mount.querySelectorAll("[data-masonry]").forEach((el) => {
        el.addEventListener("click", () => { state.masonry = el.getAttribute("data-masonry"); render(); });
      });
      mount.querySelectorAll("[data-flag]").forEach((el) => {
        el.addEventListener("change", () => { state[el.getAttribute("data-flag")] = el.checked; });
      });
      mount.querySelectorAll("[data-ceiling]").forEach((el) => {
        el.addEventListener("click", () => { state.ceilingHeight = el.getAttribute("data-ceiling"); render(); });
      });
      mount.querySelectorAll("[data-detail-key]").forEach((el) => {
        el.addEventListener("click", () => {
          state[el.getAttribute("data-detail-key")] = el.getAttribute("data-detail-val");
          render();
        });
      });
      mount.querySelectorAll("[data-addon-num]").forEach((el) => {
        el.addEventListener("input", () => {
          const k = el.getAttribute("data-addon-num");
          const prevCab = state.addons.cabinetLF > 0;
          state.addons[k] = Math.max(0, Math.min(5000, Math.round(Number(el.value) || 0)));
          if (k === "cabinetLF" && (state.addons.cabinetLF > 0) !== prevCab) render();
        });
      });
      const cabSel = mount.querySelector("[data-addon-cabinet-type]");
      if (cabSel) cabSel.addEventListener("change", () => { state.addons.cabinetType = cabSel.value; });
      const wallCb = mount.querySelector("[data-addon-wallpaper]");
      if (wallCb) wallCb.addEventListener("change", () => { state.addons.wallpaper = wallCb.checked; });

      mount.querySelectorAll("[data-condition]").forEach((el) => {
        el.addEventListener("click", () => { state.condition = el.getAttribute("data-condition"); render(); });
      });
      mount.querySelectorAll("[data-priority]").forEach((el) => {
        el.addEventListener("click", () => { state.priority = el.getAttribute("data-priority"); render(); });
      });
      mount.querySelectorAll("[data-timeline]").forEach((el) => {
        el.addEventListener("click", () => { state.timeline = el.getAttribute("data-timeline"); render(); });
      });

      // Flooring controls
      mount.querySelectorAll("[data-floor-type]").forEach((el) => {
        el.addEventListener("click", () => {
          const ft = el.getAttribute("data-floor-type");
          state.floorType = ft;
          if (!hasLayout(ft)) state.floorLayout = "";
          if (!needsSupply(ft)) state.supplyBy = "";
          errorMsg = "";
          render();
        });
      });
      mount.querySelectorAll("[data-supply]").forEach((el) => {
        el.addEventListener("click", () => { state.supplyBy = el.getAttribute("data-supply"); render(); });
      });
      mount.querySelectorAll("[data-floor-area-mode]").forEach((el) => {
        el.addEventListener("click", () => { state.flooringAreaMode = el.getAttribute("data-floor-area-mode"); render(); });
      });
      const flSqft = mount.querySelector("#sogio-floor-sqft");
      if (flSqft) {
        flSqft.addEventListener("input", () => {
          const clean = flSqft.value.replace(/[^0-9.]/g, "");
          flSqft.value = clean;
          state.flooringSqft = clean;
          if ((state.demoTypes || []).length > 1) state.demoSf = splitDemoArea(state.demoTypes, Math.round(Number(clean) || 0));
          updateNextButtonState();
        });
      }
      mount.querySelectorAll("[data-demo-type]").forEach((el) => {
        el.addEventListener("change", () => {
          const id = el.getAttribute("data-demo-type");
          const cur = state.demoTypes || [];
          let next;
          if (id === "none_new_build") {
            next = cur.includes(id) ? [] : [id];
          } else {
            next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur.filter((x) => x !== "none_new_build"), id];
          }
          state.demoTypes = next;
          state.demoSf = next.length > 1 ? splitDemoArea(next, getFloorAreaSqft(state)) : {};
          errorMsg = "";
          render();
        });
      });
      mount.querySelectorAll("[data-demo-sf]").forEach((el) => {
        el.addEventListener("input", () => {
          const id = el.getAttribute("data-demo-sf");
          el.value = el.value.replace(/[^0-9]/g, "");
          state.demoSf = { ...state.demoSf, [id]: el.value };
          updateNextButtonState();
        });
      });
      mount.querySelectorAll("[data-baseboard]").forEach((el) => {
        el.addEventListener("click", () => { state.baseboardReplace = el.getAttribute("data-baseboard"); render(); });
      });
      mount.querySelectorAll("[data-floor-extra]").forEach((el) => {
        el.addEventListener("input", () => {
          const k = el.getAttribute("data-floor-extra");
          el.value = el.value.replace(/[^0-9]/g, "").slice(0, 3);
          state[k] = el.value;
        });
      });
      mount.querySelectorAll("[data-occupied]").forEach((el) => {
        el.addEventListener("click", () => { state.occupied = el.getAttribute("data-occupied"); render(); });
      });
      mount.querySelectorAll("[data-floor-layout]").forEach((el) => {
        el.addEventListener("click", () => { state.floorLayout = el.getAttribute("data-floor-layout"); render(); });
      });
      mount.querySelectorAll("[data-subfloor]").forEach((el) => {
        el.addEventListener("click", () => { state.subfloorConcern = el.getAttribute("data-subfloor"); render(); });
      });
      const commCb = mount.querySelector("[data-commercial]");
      if (commCb) commCb.addEventListener("change", () => { state.commercial = commCb.checked; });
      mount.querySelectorAll("[data-veteran]").forEach((el) => {
        el.addEventListener("click", () => {
          const v = el.getAttribute("data-veteran");
          state.veteranAnswer = v;
          state.militaryDiscount = v === "yes";
          render();
        });
      });

      // Lead step
      const lFirst = mount.querySelector("#lead-first");
      if (lFirst) lFirst.addEventListener("input", () => { state.name = lFirst.value; });
      const lLast = mount.querySelector("#lead-last");
      if (lLast) lLast.addEventListener("input", () => { state.lastName = lLast.value; });
      const lPhone = mount.querySelector("#lead-phone");
      if (lPhone) lPhone.addEventListener("input", () => { state.phone = lPhone.value; });
      const lEmail = mount.querySelector("#lead-email");
      if (lEmail) lEmail.addEventListener("input", () => { state.email = lEmail.value; });
      const lMil = mount.querySelector("[data-lead-military]");
      if (lMil) lMil.addEventListener("change", () => { state.militaryDiscount = lMil.checked; });

      const backWiz = mount.querySelector("[data-back-wizard]");
      if (backWiz) backWiz.addEventListener("click", () => { view = "wizard"; render(); });

      const submitLead = mount.querySelector("[data-submit-lead]");
      if (submitLead) {
        submitLead.addEventListener("click", async () => {
          if (!state.name.trim() || !state.lastName.trim() || !state.phone.trim() || !state.email.trim()) {
            leadError = "Please enter your first name, last name, mobile phone, and email.";
            render();
            return;
          }
          const digits = state.phone.replace(/\D/g, "");
          const normPhone = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
          const validPhone = normPhone.length === 10;
          const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim());
          fieldErrors = {
            phone: validPhone ? "" : "Enter a 10-digit US mobile number.",
            email: validEmail ? "" : "Enter a valid email address.",
          };
          leadError = "";
          if (!validPhone || !validEmail) {
            render();
            return;
          }

          const isFloor = state.scope === "flooring";
          const calc = isFloor ? calcFlooringEstimate(state) : calcPaintEstimate(state);
          const needsReview = isFloor ? !!(calc && calc.status === "review") : !!(calc && calc.requiresReview);
          const estLow = needsReview ? 0 : (isFloor ? (calc ? calc.quote_low : 0) : (calc ? calc.low : 0));
          const estHigh = needsReview ? 0 : (isFloor ? (calc ? calc.quote_high : 0) : (calc ? calc.high : 0));

          let pdfUrl = "";
          if (!needsReview && estLow > 0) {
            try {
              const pdfRes = await fetch("/api/estimate-pdf", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  quote_type: state.scope || "",
                  estimate_low: estLow,
                  estimate_high: estHigh,
                  full_name: state.name.trim() + " " + state.lastName.trim(),
                  address: state.address.trim(),
                  phone: state.phone.trim(),
                  email: state.email.trim(),
                  home_sqft: Number(state.sqft) || 0,
                  stories: state.stories,
                }),
              });
              if (pdfRes.ok) {
                const pdfData = await pdfRes.json();
                pdfUrl = pdfData.url || "";
              }
            } catch (_) {
              pdfUrl = "";
            }
          }

          const payload = {
            source: "Calculator",
            timestamp: new Date().toISOString(),
            first_name: state.name.trim(),
            last_name: state.lastName.trim(),
            full_name: state.name.trim() + " " + state.lastName.trim(),
            phone: state.phone.trim(),
            phone_normalized: "+1" + normPhone,
            email: state.email.trim(),
            address: state.address.trim(),
            quote_type: state.scope || "",
            home_sqft: Number(state.sqft) || 0,
            stories: state.stories,
            bedrooms: state.bedrooms.trim(),
            bathrooms: state.bathrooms.trim(),
            military_discount: !!state.militaryDiscount,
            estimate_low: estLow,
            estimate_high: estHigh,
            estimate_pdf_url: pdfUrl,
            requires_estimator_review: needsReview,
            timeline: state.timeline || "",
            project_details: {
              paint_area_mode: isFloor ? "" : (state.paintAreaMode || ""),
              paint_scope: isFloor ? "" : (state.paintScope || ""),
              exterior_scope: isFloor ? "" : (getExteriorScope(state) || ""),
              siding_scope: isFloor ? "" : (state.sidingScope || ""),
              masonry: isFloor ? "" : (state.masonry || ""),
              ceiling_height: isFloor ? "" : (state.ceilingHeight || ""),
              color_change: isFloor ? "" : (state.colorChange || ""),
              damage_level: isFloor ? "" : (state.damageLevel || ""),
              furniture_option: isFloor ? "" : (state.furnitureOption || ""),
              millwork_flag: isFloor ? "" : (state.millworkFlag || ""),
              addons: isFloor
                ? { doorsPaint: 0, doorsReplace: 0, cabinetLF: 0, cabinetType: "", crownLF: 0, wallpaper: false }
                : state.addons,
              condition: isFloor ? "" : (state.condition || ""),
              priority: isFloor ? "" : (state.priority || ""),
              floor_type: isFloor ? (state.floorType || "") : "",
              supply_by: isFloor ? (state.supplyBy || "") : "",
              flooring_sqft: isFloor ? getFloorAreaSqft(state) : 0,
              demo_types: isFloor ? (state.demoTypes || []) : [],
              baseboard_replace: isFloor ? (state.baseboardReplace || "") : "",
              stair_steps: isFloor ? (state.stairSteps || "0") : "0",
              toilets: isFloor ? (state.toilets || "0") : "0",
              transitions: isFloor ? (state.transitions || "0") : "0",
              floor_layout: isFloor ? (state.floorLayout || "") : "",
              occupied: isFloor ? (state.occupied || "") : "",
              subfloor_concern: isFloor ? (state.subfloorConcern || "") : "",
              commercial: isFloor ? !!state.commercial : false,
            },
          };

          fetch(WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            keepalive: true,
          }).catch(() => {});

          view = "estimate";
          render();
        });
      }

      // Estimate, Photos & Booking actions
      const toggleBk = mount.querySelector("[data-toggle-breakdown]");
      if (toggleBk) toggleBk.addEventListener("click", () => { showBreakdown = !showBreakdown; render(); });

      mount.querySelectorAll("[data-go-booking]").forEach((el) => {
        el.addEventListener("click", () => { view = "booking"; render(); });
      });
      mount.querySelectorAll("[data-go-photos]").forEach((el) => {
        el.addEventListener("click", () => { view = "photos"; render(); });
      });
      const confirmBk = mount.querySelector("[data-confirm-booking]");
      if (confirmBk) confirmBk.addEventListener("click", () => { view = "confirmed"; render(); });

      const pickBtn = mount.querySelector("[data-photo-pick]");
      const photoInput = mount.querySelector("#sogio-photo-input");
      if (pickBtn && photoInput) {
        pickBtn.addEventListener("click", () => photoInput.click());
        photoInput.addEventListener("change", () => {
          const files = Array.from(photoInput.files || []).filter((f) => f.type.startsWith("image/")).slice(0, 8 - photos.length);
          files.forEach((f) => {
            photos.push({ file: f, url: URL.createObjectURL(f) });
          });
          render();
        });
      }
      mount.querySelectorAll("[data-remove-photo]").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.getAttribute("data-remove-photo"));
          photos = photos.filter((_, i) => i !== idx);
          render();
        });
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-sogio-calculator]").forEach(initWizard);
  });
})();
