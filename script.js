function makeBlueprintSVG(title, subtitle, accentColor, motif) {
  const motifs = {
    brake: `
      <circle cx="320" cy="200" r="88" fill="none" stroke="${accentColor}" stroke-width="2" stroke-dasharray="6 6" opacity="0.5"/>
      <path d="M250 140 C285 95, 365 95, 395 150 L375 265 C340 280, 290 275, 255 245 Z" fill="none" stroke="#1f2937" stroke-width="2.5"/>
      <circle cx="320" cy="185" r="24" fill="none" stroke="#1f2937" stroke-width="2"/>
      <circle cx="285" cy="238" r="10" fill="${accentColor}" opacity="0.25" stroke="${accentColor}" stroke-width="1.5"/>
      <circle cx="358" cy="238" r="10" fill="${accentColor}" opacity="0.25" stroke="${accentColor}" stroke-width="1.5"/>
      <line x1="210" y1="185" x2="430" y2="185" stroke="#9ca3af" stroke-width="1" stroke-dasharray="3 4"/>
    `,
    sneaker: `
      <path d="M170 245 C235 252, 395 252, 470 232 C482 228, 480 206, 452 198 C410 185, 365 142, 315 135 C290 158, 258 162, 232 142 C210 158, 195 190, 175 215 Z" fill="none" stroke="#1f2937" stroke-width="2.5"/>
      <path d="M170 245 C240 264, 400 264, 472 242" fill="none" stroke="${accentColor}" stroke-width="2.5"/>
      <path d="M235 218 Q315 170 390 205" fill="none" stroke="${accentColor}" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="M350 155 Q372 200 365 245" fill="none" stroke="#9ca3af" stroke-width="1.2"/>
    `,
    bluecue: `
      <circle cx="220" cy="195" r="42" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="220" cy="195" r="18" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
      <circle cx="320" cy="195" r="42" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="320" cy="195" r="18" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="420" cy="195" r="42" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>
      <circle cx="420" cy="195" r="18" fill="#1e40af" stroke="#dbeafe" stroke-width="1.5"/>
    `,
    spinsaver: `
      <circle cx="320" cy="195" r="76" fill="none" stroke="${accentColor}" stroke-width="1.8" stroke-dasharray="8 6"/>
      <rect x="292" y="135" width="56" height="120" rx="14" fill="none" stroke="#1f2937" stroke-width="2.5"/>
      <line x1="320" y1="100" x2="320" y2="290" stroke="#9ca3af" stroke-width="1.2" stroke-dasharray="4 4"/>
      <path d="M380 140 A85 85 0 0 1 380 250" fill="none" stroke="${accentColor}" stroke-width="2.2"/>
    `,
    armrest: `
      <path d="M200 235 L295 235 Q335 235 355 198 L430 165" fill="none" stroke="#1f2937" stroke-width="2.5"/>
      <rect x="215" y="198" width="120" height="24" rx="12" fill="${accentColor}" opacity="0.16" stroke="${accentColor}" stroke-width="2"/>
      <circle cx="355" cy="198" r="10" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    `,
    software: `
      <rect x="195" y="115" width="250" height="165" rx="10" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
      <line x1="195" y1="145" x2="445" y2="145" stroke="#e5e7eb" stroke-width="1.5"/>
      <rect x="215" y="162" width="110" height="14" rx="4" fill="${accentColor}" opacity="0.22"/>
      <rect x="215" y="188" width="210" height="10" rx="3" fill="#e5e7eb"/>
      <rect x="215" y="208" width="175" height="10" rx="3" fill="#e5e7eb"/>
      <rect x="215" y="236" width="84" height="24" rx="6" fill="${accentColor}"/>
    `,
    revit: `
      <polygon points="210,235 320,170 430,235 320,285" fill="none" stroke="#1f2937" stroke-width="2"/>
      <polygon points="210,185 320,120 430,185 320,235" fill="${accentColor}" opacity="0.12" stroke="${accentColor}" stroke-width="2"/>
      <line x1="210" y1="185" x2="210" y2="235" stroke="#1f2937" stroke-width="1.8"/>
      <line x1="320" y1="235" x2="320" y2="285" stroke="#1f2937" stroke-width="1.8"/>
      <line x1="430" y1="185" x2="430" y2="235" stroke="#1f2937" stroke-width="1.8"/>
    `,
    chair: `
      <path d="M265 255 L278 135 L360 135 L365 205 L272 205" fill="none" stroke="#1f2937" stroke-width="2.5"/>
      <line x1="365" y1="205" x2="375" y2="255" stroke="#1f2937" stroke-width="2.5"/>
      <circle cx="395" cy="125" r="24" fill="${accentColor}" opacity="0.18"/>
    `,
    bottle: `
      <path d="M295 125 L345 125 L345 148 C375 162, 378 225, 355 262 L285 262 C262 225, 265 162, 295 148 Z" fill="${accentColor}" opacity="0.12" stroke="#1f2937" stroke-width="2.5"/>
      <line x1="312" y1="125" x2="312" y2="108" stroke="#1f2937" stroke-width="2.5"/>
      <line x1="312" y1="108" x2="348" y2="108" stroke="#1f2937" stroke-width="2.5"/>
    `,
    phone: `
      <rect x="275" y="105" width="90" height="180" rx="18" fill="#ffffff" stroke="#1f2937" stroke-width="2.5"/>
      <rect x="288" y="122" width="32" height="32" rx="8" fill="${accentColor}" opacity="0.18" stroke="${accentColor}" stroke-width="1.5"/>
      <circle cx="298" cy="132" r="4" fill="#1f2937"/>
      <circle cx="310" cy="144" r="4" fill="#1f2937"/>
    `
  };

  return `
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
      <defs>
        <pattern id="grid-${motif}" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#e8e8e6" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#f7f7f5"/>
      <rect width="640" height="400" fill="url(#grid-${motif})"/>
      ${motifs[motif] || ""}
      <text x="32" y="352" font-family="JetBrains Mono, monospace" font-size="11" fill="#888888" letter-spacing="1">${subtitle.toUpperCase()}</text>
    </svg>
  `;
}

const projects = [
  {
    id: "bike-caliper-brake",
    title: "3D Printed Bike Caliper Brake",
    date: "Spring 2026",
    category: "Mechanical CAD, FEA & Topology Optimization",
    summary: "ISO 4210-compliant SLS Nylon-12 bike caliper brake engineered through Basquin fatigue analysis, Siemens NX topology optimization, FEA, and physical load testing.",
    tags: ["SOLIDWORKS", "Siemens NX", "FEA", "Topology Optimization", "SLS Nylon-12"],
    role: "CAD & Manufacturing Lead (Team of 5, ME 240)",
    tools: "SOLIDWORKS, Siemens NX (FEA & Topology Optimization), SLS Nylon-12",
    timeline: "Spring 2026",
    motif: "brake",
    accent: "#1d4ed8",
    subtitle: "FEA & Topology Optimization",
    heroImage: "images/brake/hero.jpg",
    heroFit: "contain",
    metrics: [
      { value: "55.2 g", label: "Final weight (45% under 100 g ideal target)" },
      { value: "47 m → 9 m", label: "Stopping distance cut; ISO 4210-2 & 4210-4 compliant at 25 kph" },
      { value: "~60 → 15 MPa", label: "Right caliper peak stress cut via I-beam & wall rework" }
    ],
    overview: "Designed, analyzed, and physically tested a functional 3D-printed bicycle caliper brake assembly made of SLS Nylon-12. Starting from geometric wheel/frame clearances and ISO 4210-2 / 4210-4 safety standards, our team established a 23.35 MPa working fatigue stress limit (54,750 cycles via Basquin's law) and iterated between Siemens NX topology optimization, FEA, and physical bike testing.",
    highlights: [
      "Defined the 3D design space by modeling wheel, frame, pivot, and brake-pad clearances, then built constrained caliper CAD models in SOLIDWORKS.",
      "Translated Siemens NX topology optimization load paths into manufacturable triangular truss cutouts, fillets, and bolt-clearance bosses for the first 19 g SLS Nylon-12 prototype.",
      "Diagnosed first physical test failures: Excessive right-arm deflection, a 47 m stopping distance, and a mounting-hole fracture during screw installation.",
      "Reworked the CAD by nearly doubling arm thickness, adding an I-beam profile to the right arm, and resizing hole clearances.",
      "Validated the revised 55.2 g assembly in final testing. Stopping distance dropped to 9 m at 25 kph with zero fractures, 4-minute installation time, and full ISO 4210 compliance, followed by DFM recommendations for aluminum casting, forging + CNC, and low-volume CNC."
    ],
    gallery: [
      {
        src: "images/brake/design-space.jpg",
        title: "Design Space & Clearances",
        caption: "Subtracted wheel, frame, pivot bolt, and brake pad envelopes from a bounding volume to lock in geometric constraints before modeling.",
        wide: true
      },
      {
        src: "images/brake/to-right.jpg",
        title: "Topology Optimization (Right Caliper)",
        caption: "Siemens NX load-path study highlighting triangular truss geometry around the cable mount and pivot."
      },
      {
        src: "images/brake/to-left.jpg",
        title: "Topology Optimization (Left Caliper)",
        caption: "Identified straight-beam structural paths linking the central pivot, cable feed, and brake pad mount."
      },
      {
        src: "images/brake/fea-initial.jpg",
        title: "Initial Testing FEA (~60 MPa Peak Stress)",
        caption: "First SLS Nylon-12 print came in at 19 g but deflected excessively on the right arm (47 m stopping distance), showing the need for higher stiffness.",
        wide: true
      },
      {
        src: "images/brake/final-right.jpg",
        title: "Final Reworked Right Caliper CAD",
        caption: "Nearly doubled arm thickness, tightened triangular cutouts, and added an I-beam cross-section along the curved arm to eliminate imbalance."
      },
      {
        src: "images/brake/final-left.jpg",
        title: "Final Reworked Left Caliper CAD",
        caption: "Adjusted brake-pad hole offsets for thicker walls, smoothed cable-feed transitions, and refined screw-hole tolerances to prevent fracture."
      },
      {
        src: "images/brake/fea-final.jpg",
        title: "Final FEA Validation (~15 MPa Right / ~30 MPa Left)",
        caption: "Reworked geometry cut right-caliper peak stress by 75% and brought stopping distance down to 9 m at 25 kph at a final weight of 55.2 g.",
        wide: true
      }
    ],
    reflection: "Our first physical test was the turning point of this project. Our initial 19 g print looked promising on paper, but real clamping loads exposed asymmetric right-arm bending and a screw-hole fracture that idealized FEA hadn't flagged. Having plenty of weight budget left under the 100 g target let us double down on stiffness. Adding an I-beam profile, more material, and cleaner load paths turned a fragile prototype into a 55.2 g, ISO-compliant brake."
  },
  {
    id: "jewelry-software",
    title: "Jewelry Business Inventory & Checkout Software",
    date: "Summer 2025",
    category: "Java Application, Excel Sync & Label Automation",
    summary: "A custom Java desktop app to replace handwritten sales tickets and manual spreadsheet management across a 30+ year master Excel database. Automates live checkout, inventory management (such as repricing and updating records), sold-item inventory updates, customer and Mailchimp syncing, barcode generation, and DYMO label printing.",
    tags: ["Java UI", "Excel Sync", "Mailchimp", "DYMO Labels", "Custom Receipts"],
    role: "Developer & UI Designer",
    tools: "Java Desktop UI, Excel Spreadsheet Integration, Website Photo Lookup, Mailchimp Integration, DYMO Label Automation",
    timeline: "Summer 2025",
    motif: "software",
    accent: "#4338ca",
    subtitle: "Checkout, Excel Sync, DYMO Labels & Receipts",
    heroImage: "images/jewelry/hero.jpg",
    heroFit: "contain",
    wideModal: true,
    metrics: [
      { value: "30+ Years", label: "Legacy master Excel inventory & customer history unified" },
      { value: "Zero Paperwork", label: "Replaced handwritten tickets, manual task logs & sold-inventory sheet updates" },
      { value: "End-to-End", label: "Barcode lookup/generation, Mailchimp sync, DYMO labels & printed receipts" }
    ],
    overview: "Running live sales and managing decades of retail spreadsheets by hand meant writing paper tickets, manually moving sold items between Excel sheets, jotting down follow-up tasks, and updating customer records and Mailchimp lists one by one — costing hours of tedious, error-prone labor.",
    highlights: [
      "<strong>Live Sales &amp; Checkout Automation:</strong> Eliminated handwritten tickets by processing multi-item carts with discounts and tax, printing branded receipts, automatically transferring purchased items out of inventory into the sold sheet, updating customer Excel records, adding new emails to Mailchimp, and logging custom-work or follow-up tasks via 'Add Action Item'.",
      "<strong>Barcode-Driven Inventory Management:</strong> Replaced manual row-by-row spreadsheet editing with a scan-based UI that pulls only the relevant Excel columns (paired with the product photo from the website) for any scanned SKU, keeping inventory records synced automatically.",
      "<strong>New Stock &amp; DYMO Label Automation:</strong> Built workflows to log new inventory items, generate barcodes, and automatically format .dymo files, launching DYMO Connect to print new or repriced labels."
    ],
    galleryRows: [
      {
        cols: "0.72fr 1.28fr",
        items: [
          {
            src: "images/jewelry/lookup-and-excel-sync.jpg",
            title: "Item Lookup & Editable Excel Specs",
            caption: "Pulls up a scanned SKU's attributes, editable tag lines, and pricing directly from Excel alongside its website photo, allowing quick updates while keeping inventory records synced automatically."
          },
          {
            src: "images/jewelry/connected-website.jpg",
            title: "Connected Website Product Photo Source",
            caption: "Live product listing (SKU: 23025081) that supplies the item's product picture in the updated app while descriptions, specs, and pricing come from Excel."
          }
        ]
      },
      {
        cols: "0.74fr 1.26fr",
        items: [
          {
            src: "images/jewelry/label-lookup-and-log.jpg",
            title: "Tag Lookup & Automatic Excel Backup / DYMO Launch",
            caption: "Looks up a scanned or entered tag ID across Excel sheets, lets you edit item details or price directly, creates a timestamped workbook backup, and generates the .dymo file to launch DYMO automatically."
          },
          {
            src: "images/jewelry/dymo-tag-preview.jpg",
            title: "Live DYMO Tag Preview",
            caption: "Opens DYMO Connect automatically with a live preview of the barcode, price, and formatted tag lines ready for label printing."
          }
        ]
      },
      {
        cols: "0.88fr 1.12fr",
        items: [
          {
            src: "images/jewelry/checkout-cart.jpg",
            title: "Customer Database Search, Multi-Item Cart & Mailchimp List",
            caption: "Queries customer records from Excel as details are entered, saves new customer emails to an Excel sheet formatted for Mailchimp import, stages multi-item carts with discounts and tax, and logs custom-work or follow-up tasks via 'Add Action Item'."
          },
          {
            src: "images/jewelry/custom-receipt-full.jpg",
            title: "Automatically Generated Custom Receipt",
            caption: "Prints a branded receipt on checkout completion with ticket number, date, customer info, itemized inventory numbers and descriptions, discounts, tax, and total.",
            bordered: true
          }
        ]
      }
    ],
    reflection: "Unifying these processes into one Java workflow eliminated repetitive manual steps across live sales and inventory prep while keeping decades of spreadsheet records intact."
  },
  {
    id: "solidworks-sneaker",
    title: "SOLIDWORKS Sneaker Model (Reebok)",
    date: "Spring 2026",
    category: "Hybrid Solid & Surface Modeling",
    summary: "Complete Reebok sneaker modeled in SOLIDWORKS, pairing solid modeling for the custom diamond-tread sole with 3D-sketch surface modeling for the body and toe box.",
    tags: ["SOLIDWORKS", "Surface Modeling", "3D Sketches", "Lofts & Knits"],
    role: "Solo CAD Project (DSGN 321)",
    tools: "SOLIDWORKS (Solid & Surface Modeling)",
    timeline: "Spring 2026",
    motif: "sneaker",
    accent: "#334155",
    subtitle: "Hybrid Solid + Surface CAD",
    heroImage: "images/sneaker/hero.jpg",
    heroFit: "contain",
    docLink: {
      url: "docs/sneaker-modeling-strategy.pdf",
      label: "View Full Modeling Strategy Report (PDF) ↗"
    },
    overview: "Tasked with modeling an everyday object in SOLIDWORKS, I built a full-scale Reebok sneaker using a hybrid workflow: solid modeling for the sculpted sole, custom tread, and recessed logos, paired with surface modeling for the curved shoe body and toe box.",
    highlights: [
      "Built the sole with extruded splines and contoured cuts and trims. Added embossed sidewall detailing and a custom-patterned diamond outsole perfectly wrapped around a recessed Reebok logo.",
      "Constructed the curved shoe body and toe box from reference image overlays and 3D sketches, shaping surfaces with multi-guide-curve lofts and finishing them with knits and wraps.",
      "Documented the end-to-end modeling strategy, sole rework iterations, and surfacing troubleshooting in a 10-page process report linked above."
    ],
    gallery: [
      {
        src: "images/sneaker/shoe4.jpg",
        title: "Outsole & Sidewall Detailing",
        caption: "Custom diamond-pattern tread integrated seamlessly around the recessed Reebok logo.",
        wide: true
      },
      {
        src: "images/sneaker/shoe2.jpg",
        title: "Top-Down Silhouette & Lacing",
        caption: "Overhead view showing the closed tongue loft, symmetric lacing geometry, and sculpted collar profile.",
        wide: true
      },
      {
        src: "images/sneaker/shoe1.jpg",
        title: "Outsole Orthographic View",
        caption: "Full bottom profile highlighting the reworked diamond tread pattern and recessed logo geometry."
      },
      {
        src: "images/sneaker/shoe3.jpg",
        title: "3/4 Perspective Assembly",
        caption: "Complete hybrid solid-and-surface sneaker model with wrapped side panels and contoured toe box."
      }
    ],
    reflection: "Taking on this complex sneaker model for my first major surface modeling project was a steep learning curve, and I am most proud of the recessed sole detailing and overall silhouette. My main troubles arose when I started making the body of the shoe and the surface would not thicken, forcing me to pivot from my original open-surface workflow to closing the shape with a tongue loft. While that workaround sacrificed some of the finer fidelity I was initially aiming for, it taught me how sensitive surfacing in SOLIDWORKS is to curvature and continuity.\n\nLooking back at both my workflow and the model, I found that repeatedly offsetting and projecting curves from the sole’s initial style spline likely caused tiny edge mismatches and disconnected gaps along the seams. If I were to rebuild this model, I would use an overbuild-and-trim approach: starting the shoe body lofts on a flat plane inside the sole and trimming the intersecting geometry afterward. This would directly address the main errors, which were concentrated where the sole joined the toe box and side lofts."
  },
  {
    id: "bluecue",
    title: "BlueCue: Milk Freshness Indicator",
    date: "Spring 2026",
    category: "Product Strategy, DOE & UX Testing",
    summary: "Time and oxygen activated color-changing sticker that maps milk spoilage over 7 days, combining factorial DOE, UX validation, FMEA, and a sub-$1.00 commercial go-to-market model.",
    tags: ["Product Strategy", "User Research", "Factorial DOE", "UX Testing", "FMEA"],
    role: "Product Strategy, Problem Framing & Business Model (Team of 6, DSGN 308)",
    tools: "SOLIDWORKS, Hydrogel Prototyping, Factorial DOE, UX Testing, FMEA",
    timeline: "Spring 2026",
    motif: "bluecue",
    accent: "#1d4ed8",
    subtitle: "Time-Temperature Freshness Sticker",
    heroImage: "images/bluecue/sticker-roll.jpg",
    heroFit: "contain",
    metrics: [
      { value: "16.3% → 3.8%", label: "Color interpretation error cut with 4-quadrant reference ring" },
      { value: "24h → 5h", label: "User spoilage uncertainty window reduced (7-day horizon)" },
      { value: "< $1.00", label: "Target unit cost on perforated, vacuum-sealed roll" }
    ],
    overview: "Static expiration dates stop reflecting reality once a milk carton is opened. User interviews surfaced 3 main points: The Food Safety Gamble (relying on unreliable sniff tests), The Invisible Spoilage Window (no proactive warning before food spoils), and Shared Fridge Friction (housemates losing track of when cartons were opened). BlueCue addresses all three with a passive, vacuum-sealed sticker that activates on air exposure and shifts from clear to deep blue over seven days, driven by methylene blue, sodium sulfite, and a PVA hydrogel matrix.",
    highlights: [
      "Evaluated three product architectures: a mechanical bottle-cap tracker (CAD + mockup), an electronic fridge magnet timer, and a passive chemical sticker. Selected BlueCue for zero-effort adoption, visibility, and a sub-$1.00 target unit cost.",
      "Validated reaction timing through an 8-trial 2³ full factorial experiment across dye concentration, reducer concentration, and hydrogel thickness, establishing thickness as the primary control variable for the 7-day timeline.",
      "Ran two-phase color-matching UX trials showing that an integrated 4-quadrant reference ring decreased interpretation error from 16.3% to 3.8% (narrowing spoilage uncertainty from 24 to 5 hours), and replaced directive labels ('Throw away', 'Use now') with descriptive states plus day counts.",
      "Led commercial strategy to align engineering decisions with real-world adoption: set a sub-$1.00 target unit cost, chose a perforated, vacuum-sealed roll format, and mapped the future product roadmap."
    ],
    extraSections: [
      {
        title: "Business Model & Go-to-Market",
        items: [
          "<strong>Packaging &amp; Unit Economics:</strong> Individually vacuum-sealed stickers on a perforated dispenser roll ('Fruit by the Foot' model) prevent premature oxygen activation while targeting &lt;$1.00 per unit for habitual repeat use.",
          "<strong>Market Entry &amp; Trial:</strong> Impulse placement beside grocery dairy aisles and checkout lanes, paired with 1–2 free sample stickers in grocery delivery orders to build first-time user trust.",
          "<strong>Recurring Revenue:</strong> Direct e-commerce refill packs and subscription partnerships with meal-kit delivery services (e.g., HelloFresh, Blue Apron)."
        ]
      },
      {
        title: "Future Roadmap & Product Expansion",
        items: [
          "<strong>Temperature-Synchronized Chemistry:</strong> Tune the PVA hydrogel matrix's Arrhenius activation energy so oxygen diffusion matches bacterial spoilage rates across varying refrigerator temperatures.",
          "<strong>Category Expansion:</strong> Calibrate reaction timelines for other high-waste perishables including seafood, poultry, and berries, alongside expanded visual sticker aesthetics.",
          "<strong>B2B Packaging &amp; Logistics:</strong> Supply food pantries and cold-chain delivery services, and license BlueCue directly into commercial dairy and grocery packaging lines."
        ]
      }
    ],
    gallery: [
      {
        src: "images/bluecue/hero-progression.jpg",
        title: "5-Stage Live Chemistry Prototype Progression",
        caption: "Physical works-like hydrogel prototypes transitioning from clear to deep blue as atmospheric oxygen diffuses into the reduced Methylene Blue matrix.",
        wide: true
      },
      {
        src: "images/bluecue/sticker-closeup.jpg",
        title: "Works-Like Prototype Close-Up",
        caption: "1.5-inch diameter sticker pairing the active hydrogel center with a 4-quadrant color reference ring and day-count ticks."
      },
      {
        src: "images/bluecue/concept-cap-cad.jpg",
        title: "Alternative Concept, Bottle-Cap Tracker CAD",
        caption: "Early SOLIDWORKS cap-ring concept eliminated due to tight form-factor precision limits and poor at-a-glance fridge visibility."
      },
      {
        src: "images/bluecue/concept-magnet.jpg",
        title: "Alternative Concept, Fridge Magnet Timer",
        caption: "Interactive dial concept ruled out because electronics raised unit cost above college-student budgets and added manual button presses."
      },
      {
        src: "images/bluecue/sticker-iterations.jpg",
        title: "Graphic & Copy Iterations",
        caption: "User testing revealed users disliked directive commands ('Throw away', 'Use now'), driving the pivot to neutral states ('Fresh', 'Stable', 'Spoiling', 'Spoiled') with day counts."
      },
      {
        src: "images/bluecue/ux-color-test.jpg",
        title: "Quantitative Color-Matching UX Test",
        caption: "Adding the reference guide cut mean interpretation error from 16.3% to 3.8%, narrowing uncertainty from ~24 hours to 5 hours on a 7-day spoil horizon.",
        wide: true
      },
      {
        src: "images/bluecue/journey-bluecue.jpg",
        title: "End-to-End BlueCue User Journey",
        caption: "Mapped every touchpoint from peeling the vacuum seal to discard to identify failure modes and adoption friction.",
        wide: true
      },
      {
        src: "images/bluecue/fmea-simple.jpg",
        title: "Failure Modes & Effects Analysis (FMEA)",
        caption: "Prioritized top safety and trust risks — temperature mismatch (RPN 486), color misread (RPN 240), and compromised seals (RPN 72) — with concrete design mitigations.",
        wide: true
      },
      {
        src: "images/bluecue/more-foods.jpg",
        title: "Future Expansion: Multi-Category Perishables",
        caption: "Platform roadmap extending the same passive color-ring system to seafood, poultry, and berries with calibrated timelines.",
        wide: true
      },
      {
        src: "images/bluecue/milk-crate.jpg",
        title: "Long-Term B2B Retail Packaging Integration",
        caption: "Concept for licensing BlueCue directly onto commercial milk cartons for zero-effort consumer adoption at scale.",
        wide: true
      }
    ],
    reflection: "BlueCue showed how tightly product strategy, physical chemistry, and visual UX depend on each other: even a well-calibrated indicator fails if users misread the gradient, resent directive wording, or won't buy it repeatedly. Grounding our business model, packaging, and roadmap in UX testing and FMEA turned a lab chemistry concept into a cohesive, scalable product."
  },
  {
    id: "artrest",
    title: "The ArtRest: Adaptive Painting Armrest",
    date: "Winter 2025",
    category: "Human-Centered & Assistive Design",
    summary: "Designed assistive tech for an artist with cerebral palsy who experienced fatigue when painting, engineering a height-adjustable, 360° extendable armrest prototype alongside occupational and physical therapists.",
    tags: ["Human-Centered Design", "Assistive Tech", "Ergonomics", "User Testing", "Shop Fabrication"],
    role: "Product Engineer & User Researcher (Team of 4, DTC)",
    tools: "Client & Therapist Interviews, Physical Mockups, Woodworking & Machining, On-Site User Testing",
    timeline: "Winter 2025",
    motif: "armrest",
    accent: "#7c3aed",
    subtitle: "Adaptive Painting Armrest",
    heroImage: "images/artrest/hero.jpg",
    heroFit: "cover",
    metrics: [
      { value: "7.25\"–11.25\"", label: "Push-button height range adapting to school and home desks" },
      { value: "360° + Slide", label: "Swivel and linear track with pull loops for solo repositioning" },
      { value: "$52.51 BOM", label: "Portable, 1-minute tool-free setup vs. $300–$30k commercial aids" }
    ],
    overview: "Partnering with occupational and physical therapists at an adult transition program, our team designed an assistive painting support for a 21-year-old watercolor artist with <a href=\"https://www.medicalnewstoday.com/articles/spastic-quadriplegic-cerebral-palsy\" target=\"_blank\" rel=\"noopener noreferrer\">spastic quadriplegia cerebral palsy</a>. Existing commercial aids (like Guided Hands, JAECO WREX, or Armon Edero) were either cost-prohibitive ($300–$2,000+) or separated the artist's hand from the brush, which the artist explicitly did not want. The ArtRest clamps to any desk in under a minute, letting the artist rest their arm between strokes and reposition the pad independently using end-mounted finger loops.",
    highlights: [
      "Conducted client observations, therapist interviews, and competitive benchmarking (Guided Hands, JAECO WREX, KINOVA, Armon Edero, Enayball) to establish ergonomic, safety, and portability requirements.",
      "Facilitated two on-site user testing sessions with physical mockups. Uncovered that the artist preferred a mobile resting surface (~5\" above desk height) rather than constant restraint, and that loop handles allowed pulling the armrest by hooking fingers through, eliminating the need to grip.",
      "Pivoted after design review from a rear-mounted telescoping platform (failed on desks against walls) to a front-mounted heavy-duty 3\" cast-iron clamp on an adjustable aluminum push-button cane pole, colored purple to match the artist's favorite color.",
      "Engineered a low-friction 360° linear sliding frame using a 3.25\" steel disc, slick plastic liner strips, diagonal wood stabilizers, contoured foam, and faux-leather end loops — achieving a $52.51 total BOM."
    ],
    extraSections: [
      {
        title: "Future Developments",
        items: [
          "<strong>Ratchet-and-Pawl Locking:</strong> Add a low-force locking mechanism so the user can fix the armrest in place rather than relying solely on arm weight and track friction.",
          "<strong>Modular Maintenance:</strong> Replace nailed faux-leather wrapping and permanent joints with Velcro covers and flat-pack fasteners for easy cleaning and slider servicing.",
          "<strong>Instrumented Load Testing:</strong> Pair FEA with load-cell testing and lighter sheet-metal framing to quantify safety factors for broader office and studio artist use."
        ]
      }
    ],
    gallery: [
      {
        src: "images/artrest/in-use-ergonomics.jpg",
        title: "Ergonomic Support in Use",
        caption: "Contoured 2\" foam pad wrapped in faux leather supports the forearm between watercolor strokes without interfering with direct brush grip."
      },
      {
        src: "images/artrest/full-assembly.jpg",
        title: "Standalone Portable Assembly",
        caption: "Complete $52.51 unit designed to travel easily between school and home desks with a 1-minute, tool-free clamp setup."
      },
      {
        src: "images/artrest/early-mockups.jpg",
        title: "On-Site Testing Mockups (Rounds 1 & 2)",
        caption: "Progressed from a taped foamcore/wood height rig to a leather-wrapped PVC slider to measure preferred height (~5\" above desk) and solo maneuverability.",
        wide: true
      },
      {
        src: "images/artrest/cad-concept.jpg",
        title: "Design Review CAD Concept (Pre-Pivot)",
        caption: "Early rear-clamping telescoping platform concept — later redesigned to clamp at the front edge so it works on desks pushed against walls.",
        wide: true
      },
      {
        src: "images/artrest/sliding-mechanism.jpg",
        title: "Internal 360° Swivel & Linear Track",
        caption: "3.25\" steel disc epoxied to a lathed dowel glides inside a wood frame lined with slick plastic strips and reinforced by diagonal stabilizers.",
        wide: true
      },
      {
        src: "images/artrest/clamp-and-height.jpg",
        title: "Cast-Iron C-Clamp & Push-Button Height Adjuster",
        caption: "Repurposed purple aluminum cane pole (380 lb rated) secured to a 3\" cast-iron C-clamp via dual hose clamps for 7.25\"–11.25\" adjustment.",
        wide: true
      },
      {
        src: "images/artrest/finger-loop.jpg",
        title: "Loop Handle Detail",
        caption: "End-mounted faux-leather pull loops required no pinching to reposition the armrest."
      }
    ],
    reflection: "Designing for a problem this nuanced taught me the value of simplicity and focus: solving one problem well instead of many problems partially. Our early concepts — tilting canvases, brush holders, and a rear-mounted telescoping platform — tried to do everything at once. On-site testing showed what the user actually needed was direct brush control and a movable resting pad. Narrowing our focus to one problem made the final ArtRest sturdier, faster to set up, and far more useful."
  },
  {
    id: "architectural-revit",
    hidden: true, // Set to false (or delete this line) to show on the site again
    title: "Architectural Revit Studio Final",
    date: "Coming Soon",
    category: "Architecture & Spatial Design",
    badge: "In Progress",
    summary: "Architectural Engineering & Design final project featuring a complete Autodesk Revit model, presentation boards, floor plans, sections, and early hand sketches.",
    tags: ["Autodesk Revit", "Floor Plans", "Hand Sketching", "Spatial Design"],
    role: "Architectural Design Student (AED Minor)",
    tools: "Autodesk Revit, Hand Sketching, Architectural Graphics",
    timeline: "December 2026",
    motif: "revit",
    accent: "#475569",
    subtitle: "Revit Model & Concept Sketches",
    overview: "Final studio project for my Architectural Engineering & Design minor, exploring spatial layout, proportion, and structural expression from initial hand sketches through a full Revit model and presentation boards.",
    highlights: [
      "Concept exploration through hand sketches and spatial diagrams.",
      "Full 3D building model, floor plans, and section drawings developed in Autodesk Revit.",
      "Final presentation boards and exterior/interior views (launching at the end of the month)."
    ],
    reflection: "Full case study, Revit renders, and process sketches will be added following final studio presentation."
  }
];

const studies = [
  {
    id: "keyshot-headset",
    title: "Over-Ear Headphones Rendering (KeyShot)",
    date: "Winter 2026",
    category: "KeyShot Rendering",
    summary: "Three CMF variations — matte black, brushed aluminum with tan leather, and white with brushed gold — lit on a dark studio backdrop.",
    tags: ["KeyShot", "CMF Design", "Studio Lighting"],
    caption: "Three CMF variations — matte black, brushed aluminum with tan leather, and white with brushed gold — lit on a dark studio backdrop.",
    image: "images/studies/keyshot-headset.jpg",
    fit: "cover",
    darkBg: true,
    images: [
      {
        src: "images/studies/keyshot-headset.jpg",
        title: "CMF & Studio Lighting Study",
        caption: "KeyShot material exploration comparing perforated mesh, brushed metals, leather, and anodized finishes under controlled studio rim lighting."
      }
    ]
  },
  {
    id: "keyshot-chair",
    title: "Molded Rocking Chair Interior Scene (KeyShot)",
    date: "Winter 2026",
    category: "KeyShot Rendering",
    summary: "Photorealistic interior render focusing on natural window lighting, a textured olive fiberglass shell, and room composition.",
    tags: ["KeyShot", "Interior Scene", "Material & Lighting"],
    caption: "Photorealistic interior render focusing on natural window lighting, a textured olive fiberglass shell, and room composition.",
    image: "images/studies/keyshot-chair.jpg",
    fit: "cover",
    objectPosition: "bottom",
    darkBg: false,
    images: [
      {
        src: "images/studies/keyshot-chair.jpg",
        title: "Interior Lighting & Composition",
        caption: "KeyShot scene balancing directional daylight from a side window with soft interior bounce light, wood grain, and fiberglass surface texture."
      }
    ]
  }
];

const otherWorkBars = [
  {
    id: "spinsaver",
    title: "SpinSaver: Centrifugal Product Extractor",
    date: "Spring 2025",
    category: "Consumer Product & Prototyping",
    summary: "Handheld centrifugal extraction device featuring a 360° bearing jump-rope handle and adjustable water-resistant pouch to recover trapped personal care product.",
    tags: ["Whitespace Research", "Patent Research", "Prototyping", "User Testing", "Ergonomics"],
    role: "Product Designer & Prototyper (Team of 4, DTC)",
    tools: "Market Benchmarking, Patent Search, Shop Prototyping, User Testing",
    timeline: "Spring 2025",
    motif: "spinsaver",
    accent: "#0f766e",
    subtitle: "Centrifugal Bottle Extractor",
    heroImage: "images/spinsaver/hero.jpg",
    heroFit: "contain",
    metrics: [
      { value: "360° Pivot", label: "Ball-and-socket bearing handle for ergonomic vertical spin" },
      { value: "Up to 7\"", label: "Max bottle diameter via adjustable Velcro & bottom safety strap" },
      { value: "3 Rounds", label: "Iterative physical mockup & user testing cycles" }
    ],
    overview: "Near the end of a lotion, shampoo, or cleanser bottle, pumps stop working while usable product stays stubbornly trapped along the walls and base, creating frustration, waste, and guilt. Our 4-person team saw an unaddressed whitespace opportunity in centrifugal extraction and engineered a handheld, bathroom-ready device that recovers leftover product without banging bottles on the counter.",
    highlights: [
      "Benchmarked existing solutions, including \"Last Drop\" connectors and viral bottle-spinning hacks, and researched patents, showing existing ideas focused on straws and container modifications rather than centrifugal extraction.",
      "Engineered the spinning mechanism around a 360° ball-and-socket bearing jump-rope handle with a non-slip grip, chosen over a hand-crank after testing showed the crank's forced 90° angle caused wrist strain.",
      "Designed a water-resistant, wipe-clean faux leather pouch with internal metal shape-retaining inserts, tightenable Velcro straps (chosen over clips for faster adjustment), and a bottom retention strap that keeps bottles up to 7\" in diameter from slipping out during spin.",
      "Built and tested physical mockups over 3 iterative rounds: three initial concepts, then a salad-spinner rig, then head-to-head crank vs. jump-rope testing. Users responded positively: \"Way better than banging the bottle on the counter\" and \"makes it easy and kind of fun.\""
    ],
    extraSections: [
      {
        title: "Next Steps & Future Iterations",
        items: [
          "<strong>Weight Reduction:</strong> Replace the internal metal inserts with lighter polymer stiffeners to lower rotational effort.",
          "<strong>Strap Usability:</strong> Refine Velcro strap routing and tabs so straps don't stick to each other between uses.",
          "<strong>Higher-Viscosity Extraction:</strong> Explore a gentle heated-pouch option (gel heat pad or conductive lining) and faster spin gearing to loosen thicker lotions."
        ]
      }
    ],
    gallery: [
      {
        src: "images/spinsaver/final-open.jpg",
        title: "Final Prototype — Open Layout",
        caption: "Water-resistant faux leather pouch laid flat, showing the 3 adjustable Velcro straps, bottom retention strap, and 360° bearing jump-rope handle."
      },
      {
        src: "images/spinsaver/final-closed.jpg",
        title: "Final Prototype — Loaded with Bottle",
        caption: "Adjustable wrap securely holds bottles up to 7\" in diameter while the bottom strap prevents slippage during high-speed rotation."
      },
      {
        src: "images/spinsaver/round1-mockups.jpg",
        title: "Round 1 — Initial Concept Mockups",
        caption: "Early foamcore and foam-block prototypes built to test bottle retention, orientation, and quick-load ergonomics.",
        wide: true
      },
      {
        src: "images/spinsaver/round2-salad-spinner.jpg",
        title: "Round 2 — Salad Spinner Mechanism Test",
        caption: "Evaluated rotational extraction inside a repurposed salad-spinner rig to validate centrifugal force on thick lotions."
      },
      {
        src: "images/spinsaver/round3-crank-jumprope.jpg",
        title: "Round 3 — Hand Crank vs. 360° Jump-Rope Handle",
        caption: "Head-to-head user testing showed the crank's fixed 90° angle caused wrist strain, leading to the 360° ball-and-socket bearing jump-rope handle.",
        wide: true
      }
    ]
  },
  {
    id: "method-bottle",
    title: "Method Soap Bottle (SOLIDWORKS)",
    date: "Spring 2026",
    category: "SOLIDWORKS Surface Modeling",
    summary: "Organic bottle model combining smooth asymmetric surfacing, a translucent cap, and recessed floral motifs.",
    tags: ["SOLIDWORKS", "Surface Modeling", "Consumer Packaging"],
    heroImage: "images/studies/method-bottle.jpg",
    heroFit: "contain",
    images: [
      {
        src: "images/studies/method-bottle.jpg",
        title: "Organic Bottle Form & Detailing",
        caption: "Asymmetric curved body modeled in SOLIDWORKS with a translucent cap assembly and recessed surface graphics."
      }
    ]
  },
  {
    id: "moshi-handset",
    title: "Moshi Retro Telephone Handset (SOLIDWORKS)",
    date: "Spring 2026",
    category: "SOLIDWORKS Surfacing & Sweeps",
    summary: "Sculpted retro handset model featuring blended handle-to-cup transitions, concentric speaker/mic grille cutouts, and a swept curved cord.",
    tags: ["SOLIDWORKS", "Surface Blends", "3D Sweeps"],
    heroImage: "images/studies/phone-front.jpg",
    heroFit: "contain",
    images: [
      {
        src: "images/studies/phone-front.jpg",
        title: "Front View — Acoustic Grilles & Swept Cord",
        caption: "Concentric earpiece and microphone grille cutouts paired with a 3D-swept cord."
      },
      {
        src: "images/studies/phone-back.jpg",
        title: "Rear View — Ergonomic Handle Profile",
        caption: "Smooth blended fillets transitioning from the arched spine into the rounded acoustic cups."
      }
    ]
  }
];

const projectGrid = document.getElementById("project-grid");
const studiesGrid = document.getElementById("studies-grid");
const otherWorkBarsContainer = document.getElementById("other-work-bars");
const modal = document.getElementById("project-modal");
const modalContent = document.getElementById("modal-content");
const modalCategory = document.getElementById("modal-category");
const modalClose = document.getElementById("modal-close");

function renderProjects() {
  projectGrid.innerHTML = projects
    .filter((p) => !p.hidden)
    .map(
      (p) => `
      <button class="project-card" type="button" data-id="${p.id}">
        <div class="card-thumb ${p.heroImage ? "has-photo" : ""}">
          ${
            p.heroImage
              ? `<img src="${p.heroImage}" alt="${p.title}" class="${p.heroFit === "contain" ? "fit-contain" : ""}" loading="lazy" />`
              : makeBlueprintSVG(p.title, p.subtitle, p.accent, p.motif)
          }
          ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${p.category}</span>
            <span>${p.date}</span>
          </div>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-desc">${p.summary}</p>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      </button>
    `
    )
    .join("");

  projectGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProject(card.dataset.id));
  });
}

function renderStudies() {
  studiesGrid.innerHTML = studies
    .map(
      (s) => `
      <button class="project-card" type="button" data-study-id="${s.id}">
        <div class="card-thumb has-photo" style="${s.darkBg ? "background:#050505;" : ""}">
          <img src="${s.image}" alt="${s.title}" class="${[s.fit === "contain" ? "fit-contain" : "fill-full", s.objectPosition === "bottom" ? "object-bottom" : ""].filter(Boolean).join(" ")}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${s.category}</span>
            <span>${s.date || ""}</span>
          </div>
          <h3 class="card-title">${s.title}</h3>
          <p class="card-desc">${s.summary || s.caption}</p>
          ${
            s.tags && s.tags.length
              ? `<div class="tag-row">${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`
              : ""
          }
        </div>
      </button>
    `
    )
    .join("");

  studiesGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openStudy(card.dataset.studyId));
  });
}

function renderOtherWorkBars() {
  if (!otherWorkBarsContainer) return;
  otherWorkBarsContainer.innerHTML = otherWorkBars
    .map(
      (item) => `
      <button class="work-bar-card" type="button" data-bar-id="${item.id}">
        <div class="work-bar-thumb">
          <img src="${item.heroImage}" alt="${item.title}" class="${item.heroFit === "contain" ? "fit-contain" : ""}" loading="lazy" />
        </div>
        <div class="work-bar-body">
          <div class="work-bar-meta">
            <span>${item.category}</span>
            <span>${item.date}</span>
          </div>
          <h3 class="work-bar-title">${item.title}</h3>
          <p class="work-bar-caption">${item.summary}</p>
          <div class="tag-row">
            ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      </button>
    `
    )
    .join("");

  otherWorkBarsContainer.querySelectorAll(".work-bar-card").forEach((card) => {
    card.addEventListener("click", () => openOtherBar(card.dataset.barId));
  });
}

function openOtherBar(id) {
  const item = otherWorkBars.find((b) => b.id === id);
  if (!item) return;

  if (item.overview) {
    openProject(id);
    return;
  }

  const sheetOther = modal.querySelector(".modal-sheet");
  if (sheetOther) sheetOther.classList.remove("wide-case");
  modalCategory.textContent = item.category;
  modalContent.innerHTML = `
    <div class="case-header">
      <h2 class="case-title" id="modal-title">${item.title}</h2>
      <p class="case-subtitle">${item.summary}</p>
    </div>
    <div class="case-gallery">
      ${item.images
        .map(
          (img) => `
        <figure class="gallery-item wide">
          <div class="gallery-img-wrap">
            <img src="${img.src}" alt="${img.title}" style="max-height:560px;" />
          </div>
          <figcaption class="gallery-caption">
            <strong>${img.title}:</strong> ${img.caption}
          </figcaption>
        </figure>
      `
        )
        .join("")}
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.scrollTop = 0;
}

function openStudy(id) {
  const s = studies.find((item) => item.id === id);
  if (!s) return;

  const sheetStudy = modal.querySelector(".modal-sheet");
  if (sheetStudy) sheetStudy.classList.remove("wide-case");
  modalCategory.textContent = s.category;
  modalContent.innerHTML = `
    <div class="case-header">
      <h2 class="case-title" id="modal-title">${s.title}</h2>
      <p class="case-subtitle">${s.caption}</p>
    </div>
    <div class="case-gallery">
      ${s.images
        .map(
          (img) => `
        <figure class="gallery-item wide">
          <div class="gallery-img-wrap" style="${s.darkBg ? "background:#050505;" : ""}">
            <img src="${img.src}" alt="${img.title}" style="max-height:560px;" />
          </div>
          <figcaption class="gallery-caption">
            <strong>${img.title}:</strong> ${img.caption}
          </figcaption>
        </figure>
      `
        )
        .join("")}
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.scrollTop = 0;
}

function openProject(id) {
  const p = projects.find((item) => item.id === id && !item.hidden) || otherWorkBars.find((item) => item.id === id && item.overview);
  if (!p) return;

  const sheetProj = modal.querySelector(".modal-sheet");
  if (sheetProj) sheetProj.classList.toggle("wide-case", Boolean(p.wideModal));
  modalCategory.textContent = p.category;
  const reflectionHtml = p.reflection
    ? `
      <div class="case-section">
        <h3>Reflection &amp; Takeaways</h3>
        ${p.reflection
          .split("\n\n")
          .map((para) => `<p>${para}</p>`)
          .join("")}
      </div>
    `
    : "";

  const metricsHtml = p.metrics
    ? `
      <div class="metrics-row">
        ${p.metrics
          .map(
            (m) => `
          <div class="metric-box">
            <div class="metric-val">${m.value}</div>
            <div class="metric-lbl">${m.label}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `
    : "";

  const extraSectionsHtml = p.extraSections
    ? p.extraSections
        .map(
          (sec) => `
      <div class="case-section">
        <h3>${sec.title}</h3>
        <ul class="case-list">
          ${sec.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `
        )
        .join("")
    : "";

  modalContent.innerHTML = `
    <div class="case-header">
      <h2 class="case-title" id="modal-title">${p.title}</h2>
      <p class="case-subtitle">${p.summary}</p>
      <div class="case-meta-grid">
        <div class="meta-item"><span>Role</span><strong>${p.role}</strong></div>
        <div class="meta-item"><span>Tools</span><strong>${p.tools}</strong></div>
        <div class="meta-item"><span>Timeline</span><strong>${p.timeline}</strong></div>
      </div>
      ${
        p.docLink
          ? `<div class="case-actions"><a href="${p.docLink.url}" target="_blank" rel="noopener noreferrer" class="btn-doc">${p.docLink.label}</a></div>`
          : ""
      }
    </div>

    <div class="case-hero-visual ${p.heroImage ? "has-photo" : ""}">
      ${
        p.heroImage
          ? `<img src="${p.heroImage}" alt="${p.title}" class="${p.heroFit === "cover" ? "fit-cover" : ""}" />`
          : makeBlueprintSVG(p.title, p.subtitle, p.accent, p.motif)
      }
    </div>

    ${metricsHtml}

    <div class="case-section">
      <h3>Overview</h3>
      <p>${p.overview}</p>
    </div>

    <div class="case-section">
      <h3>Process</h3>
      <ul class="case-list">
        ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    </div>

    ${extraSectionsHtml}

    ${reflectionHtml}

    ${
      p.galleryRows && p.galleryRows.length
        ? `
      <div class="case-section">
        <h3>Process &amp; Engineering Visuals</h3>
        <div class="case-gallery-rows">
          ${p.galleryRows
            .map(
              (row) => `
            <div class="gallery-row" style="grid-template-columns: ${row.cols};">
              ${row.items
                .map(
                  (item) => `
                <figure class="gallery-item">
                  <div class="gallery-img-wrap">
                    <img src="${item.src}" alt="${item.title}" class="${item.bordered ? "img-bordered" : ""}" decoding="async" />
                  </div>
                  <figcaption class="gallery-caption">
                    <strong>${item.title}:</strong> ${item.caption}
                  </figcaption>
                </figure>
              `
                )
                .join("")}
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
        : p.gallery && p.gallery.length
        ? `
      <div class="case-section">
        <h3>Process &amp; Engineering Visuals</h3>
        <div class="case-gallery">
          ${p.gallery
            .map(
              (item) => `
            <figure class="gallery-item ${item.wide ? "wide" : ""}">
              <div class="gallery-img-wrap">
                <img src="${item.src}" alt="${item.title}" class="${item.bordered ? "img-bordered" : ""}" decoding="async" />
              </div>
              <figcaption class="gallery-caption">
                <strong>${item.title}:</strong> ${item.caption}
              </figcaption>
            </figure>
          `
            )
            .join("")}
        </div>
      </div>
    `
        : ""
    }

  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.scrollTop = 0;

  if (window.location.hash !== `#project/${p.id}`) {
    history.replaceState(null, "", `#project/${p.id}`);
  }
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (window.location.hash.startsWith("#project/")) {
    history.replaceState(null, "", "#work");
  }
}

modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProject();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeProject();
  }
});

renderProjects();
renderStudies();
renderOtherWorkBars();

if (window.location.hash.startsWith("#project/")) {
  const id = window.location.hash.replace("#project/", "");
  openProject(id);
}
