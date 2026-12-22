// ─────────────────────────────────────────────────────────────────────
// Case studies — long-form project stories.
// Client identities are kept confidential; replace or extend any detail
// with real project information whenever you can share it.
// Every image referenced here lives in /public.
// ─────────────────────────────────────────────────────────────────────

export const caseStudies = [
  // ── 01 · Heated brush ────────────────────────────────────────────
  {
    slug: "heated-boar-bristle-brush",
    number: "01",
    title: "Premium Heated Boar Bristle Brush",
    summary:
      "Turning a salon blow-out tool into a safe, manufacturable at-home product — from the first client workshop to injection-mould-ready parts.",
    cover: "/studio/brush-1.jpg",
    coverAr: 1.5,
    project: "heated-hair-brush",
    facts: [
      ["Client", "Confidential — personal-care brand"],
      ["Category", "Heated hair tools"],
      ["Our role", "Industrial design, mechanical engineering, prototyping, DFM"],
      ["Deliverables", "Production CAD, drawing pack, BOM, working prototype"],
    ],
    chapters: [
      {
        id: "brief",
        title: "The brief",
        body: [
          "The client came to us with a clear frustration: heated round brushes on the market either looked like hair dryers or behaved like hair straighteners. They wanted a brush that felt like a premium grooming object — warm walnut, brushed copper, real boar bristle — but delivered the smoothing heat of a salon blow-out.",
          "We ran a half-day kickoff workshop with the founder and their product lead, followed by weekly design reviews. Before drawing anything we agreed the requirements and the gates the project would have to pass.",
        ],
        list: [
          "Heated ceramic barrel with selectable temperatures for different hair types",
          "Real boar bristle blend for tension and shine",
          "Handle that stays comfortable to hold for a full styling session",
          "Mains powered, with a swivel cord that doesn't tangle",
          "A premium, furniture-like look that photographs well",
          "Designed for injection moulding from day one",
        ],
      },
      {
        id: "sketches",
        title: "Research & sketching",
        body: [
          "We studied how stylists actually hold a round brush during a blow-out: mostly a pencil grip close to the barrel, with constant rolling between the fingers. That single observation drove the handle — slim near the barrel, swelling towards the end, round in section so it can be rolled.",
          "Rapid hand sketches explored handle silhouettes, vent patterns on the barrel and how the brass trim ring could hide the split between materials. Three directions went to the client; the slender walnut-and-copper concept was chosen at the first review.",
        ],
      },
      {
        id: "prototype",
        title: "CAD & 3D-printed prototypes",
        body: [
          "The chosen direction was built in CAD as a full assembly: barrel, bristle carrier, handle halves, trim ring, switch and cord exit. We printed the handle in several sizes and handed them to the client's stylists, who styled with unpowered prints for a week.",
          "Feedback moved the balance point closer to the barrel and shortened the handle by a few millimetres. Each change was re-printed overnight and re-tested the next day, so the form was settled in days rather than weeks.",
        ],
        image: {
          src: "/Brush/2.png",
          caption: "Overall proportions of the final concept, used to fix the handle and barrel dimensions.",
          ar: 1.68,
        },
      },
      {
        id: "components",
        title: "Sourcing the electronics",
        body: [
          "Rather than designing electronics from scratch, we specified proven off-the-shelf parts and designed the housing around them. That cut development risk and made certification simpler for the client.",
        ],
        list: [
          "Ceramic (PTC) heating element sized to the barrel",
          "Temperature sensor and a small controller board with preset heat levels",
          "Rocker power switch and indicator LED",
          "360° swivel cord connector",
        ],
        after: [
          "Each part was bench-tested on its own before going into a printed housing, so we knew exactly how much heat would reach the handle and where insulation was needed.",
        ],
      },
      {
        id: "testing",
        title: "Working prototype & testing",
        body: [
          "The first working prototype combined the printed handle with the real heating barrel, controller and cord. We used it to check warm-up behaviour, how hot the handle and trim ring became over a long session, and whether the bristles held up at the highest setting.",
          "Testing led to an air gap and an insulating sleeve between barrel and handle, and to moving the switch further from the heat. Those changes were made in CAD and proven in a second prototype before any tooling discussion began.",
        ],
      },
      {
        id: "dfm",
        title: "DFM for injection moulding",
        body: [
          "With the design proven, we reworked every plastic part for injection moulding. The goal: simple two-part tools, no hidden cosmetic defects, and an assembly that takes minutes, not hours.",
        ],
        table: {
          head: ["Prototype design", "Production (DFM) design"],
          rows: [
            ["Solid printed handle", "Two shelled handle halves with uniform wall thickness to prevent sink marks"],
            ["Glued halves", "Snap-fits plus two hidden screws — serviceable and quick to assemble"],
            ["Vertical walls", "Draft angles on all faces for clean release from the mould"],
            ["Barrel vents in every direction", "Vents aligned with the mould's opening direction — no side actions needed"],
            ["Visible split line", "Parting line and gate positions hidden under the brass trim ring"],
            ["Generic plastics", "Heat-resistant material for the bristle carrier, tough polymer for the handle"],
          ],
        },
        image: {
          src: "/Brush/drawings.png",
          caption: "Drawing sheet from the production design package.",
          ar: 1.63,
        },
      },
      {
        id: "outcome",
        title: "Outcome",
        body: [
          "The client received a complete, production-ready package: final CAD, a fully dimensioned drawing pack, a bill of materials with the specified off-the-shelf components, and a working prototype to brief their manufacturer with.",
          "Because DFM was considered from the first sketch, the hand-over to tooling was a review rather than a redesign.",
        ],
      },
    ],
  },

  // ── 02 · AutoFade trimmer ────────────────────────────────────────
  {
    slug: "autofade-trimmer",
    number: "02",
    title: "AutoFade Trimmer",
    summary:
      "A handheld trimmer that sets its own cutting length from a distance sensor — engineered from napkin sketch to a dual-motor prototype and mould-ready housing.",
    cover: "/studio/autofade-hair-trimmer-hero.jpg",
    coverAr: 1.78,
    project: "autofade-trimmer",
    facts: [
      ["Client", "Confidential — men's grooming start-up"],
      ["Category", "Powered grooming device"],
      ["Our role", "Concept, mechanical engineering, prototyping, DFM"],
      ["Deliverables", "Mechanism design, functional prototype, production CAD"],
    ],
    chapters: [
      {
        id: "brief",
        title: "The brief",
        body: [
          "Fades are the most requested cut in barbershops and the hardest to do at home: the blade length has to change smoothly as you move up the head. The client asked whether a trimmer could do that adjustment for you.",
          "In the opening meetings we turned that ambition into engineering requirements and agreed what the first prototype had to prove — and what could wait for later versions.",
        ],
        list: [
          "Automatically adjust cutting length based on distance from the head",
          "Smooth, continuous blade travel — no visible steps in the fade",
          "Comfortable one-handed grip, similar in size to a standard trimmer",
          "Rechargeable, cordless operation",
          "Housing designed for injection-moulded production",
        ],
      },
      {
        id: "sketches",
        title: "Concept & sketching",
        body: [
          "We sketched several ways of moving the blade: a cam, a rack and pinion, and a lead screw. The lead screw won — it is precise, self-locking when the motor stops, and compact enough to sit alongside the cutting motor.",
          "Parallel sketches explored the body: a wedge shape that points the blade at the head naturally and gives the thumb a resting place near the display.",
        ],
      },
      {
        id: "prototype",
        title: "CAD & 3D-printed prototypes",
        body: [
          "The full mechanism was modelled in CAD: cutting motor, adjustment motor, lead screw, guide rails, blade carriage and battery. Early housings were 3D printed so we could check packaging and grip long before anything moved.",
          "Several print iterations reduced the length of the body and moved the centre of mass towards the hand, which made the trimmer noticeably easier to control at awkward angles.",
        ],
      },
      {
        id: "components",
        title: "Sourcing motors & electronics",
        body: [
          "Motors and electronics were selected from proven off-the-shelf suppliers, then the mechanics were designed around their exact dimensions.",
        ],
        list: [
          "Rotary cutting motor matched to a standard trimmer blade set",
          "Small geared motor driving the lead screw for height adjustment",
          "Time-of-flight distance sensor facing the scalp",
          "Microcontroller board, compact display and rechargeable battery pack",
        ],
        after: [
          "Using catalogue parts meant every component had a known datasheet, known availability and a clear path to volume purchasing.",
        ],
      },
      {
        id: "testing",
        title: "Working prototype & testing",
        body: [
          "The first working prototype brought motors, sensor and printed housing together. Testing focused on three things: how smoothly the blade travelled, how accurately the sensor read distance through hair, and how much the two motors vibrated in the hand.",
          "Vibration was reduced with tighter motor mounts and a small isolating pad; blade wobble was solved by tightening the alignment between carriage and guide rails. Each fix was proven on the bench before moving on.",
        ],
        image: {
          src: "/studio/trimmer-1.jpg",
          caption: "Exploded view: motor, blade carriage, housing halves, display and board.",
          ar: 1.78,
        },
      },
      {
        id: "dfm",
        title: "DFM for injection moulding",
        body: [
          "With the mechanism working, the printed housing was redesigned for injection moulding and fast assembly.",
        ],
        table: {
          head: ["Prototype design", "Production (DFM) design"],
          rows: [
            ["Many printed parts glued together", "Two moulded housing halves with standard screw bosses"],
            ["Undercuts around the display window", "Re-shaped window — no undercuts, simpler and cheaper tool"],
            ["Uneven wall thickness", "Uniform walls with ribs for stiffness, avoiding sink and warping"],
            ["Loose sliding fits", "Defined clearance fits for sliding parts, tight fits for motor mounts"],
            ["High part count", "Combined brackets and clips to cut assembly steps"],
          ],
        },
      },
      {
        id: "outcome",
        title: "Outcome",
        body: [
          "The client now has a working proof of concept and production-minded CAD for the housing and mechanism, with a clear upgrade path for the electronics in the next version.",
          "Just as importantly, they have answers: which parts to buy, which to mould, and what the remaining engineering risks are.",
        ],
        image: {
          src: "/studio/autofade-hair-trimmer-side-dark.jpg",
          caption: "Product visual of the final housing form.",
          ar: 1.78,
        },
      },
    ],
  },

  // ── 03 · Capless marker ──────────────────────────────────────────
  {
    slug: "capless-marker",
    number: "03",
    title: "Capless Marker",
    summary:
      "A marker that seals itself — no cap to lose, no dried-out tip. From the first client meeting to a sealed shutter mechanism ready for high-volume moulding.",
    cover: "/studio/retractable-marker-hero.jpg",
    coverAr: 1.78,
    project: "retractable-marker",
    facts: [
      ["Client", "Confidential — stationery brand"],
      ["Category", "Writing instruments"],
      ["Our role", "Industrial design, mechanism design, prototyping, DFM"],
      ["Deliverables", "Mechanism, prototypes, mould-ready part designs"],
    ],
    chapters: [
      {
        id: "brief",
        title: "The brief",
        body: [
          "Lost caps are the main reason markers dry out, and in classrooms they are a choking-hazard conversation nobody wants. The client wanted a marker with no removable cap at all — one that seals itself whenever it isn't being used.",
          "Kickoff meetings with their product and sourcing teams set the requirements, and made one thing clear from the start: at stationery price points, every extra part has to justify itself.",
        ],
        list: [
          "No removable cap — the tip must seal automatically",
          "One-handed operation, as quick as a click pen",
          "Ink must not dry out between uses",
          "Very low part count for high-volume, low-cost production",
          "Clean, friendly form suitable for schools and offices",
        ],
      },
      {
        id: "sketches",
        title: "Research & sketching",
        body: [
          "We looked at how capless pens and highlighters solve sealing — trap doors, rotating shutters, retracting tips — and sketched each one at marker scale, where the tip is far wider than a pen's.",
          "The direction chosen was a click mechanism that retracts the tip behind a spring-loaded shutter. It is familiar to users and keeps the seal right at the nose, where the ink would otherwise dry.",
        ],
      },
      {
        id: "prototype",
        title: "CAD & 3D-printed prototypes",
        body: [
          "The mechanism was modelled in CAD and printed at full scale, then at enlarged scale so every moving part could be seen and tuned. Enlarged prints made it easy to explain the mechanism in client reviews.",
          "Several rounds of printing refined the shutter shape so it closes reliably and wipes the tip clean as it retracts.",
        ],
        image: {
          src: "/studio/marker-1.jpg",
          caption: "Tip retracted — the shutter closes the nose and seals the ink.",
          ar: 1.78,
        },
      },
      {
        id: "components",
        title: "Sourcing standard parts",
        body: [
          "To keep cost and risk low, the only non-moulded parts are standard, off-the-shelf items bought in volume:",
        ],
        list: [
          "Compression springs for the click mechanism and the shutter",
          "Silicone seal ring for an airtight closure around the nose",
          "Standard marker nib and ink reservoir from an established supplier",
        ],
        after: [
          "Designing around standard springs and nibs means the client can source them from multiple suppliers.",
        ],
      },
      {
        id: "testing",
        title: "Working prototype & testing",
        body: [
          "Functional prototypes combined printed bodies with real springs, seals and inked nibs. We clicked them thousands of times, left them uncapped on a desk for days, and checked whether they still wrote first time.",
          "Testing showed the first shutter could catch on the nib's edge, so its profile was changed to a ramp, and the spring force was tuned until clicking felt crisp without being stiff.",
        ],
      },
      {
        id: "dfm",
        title: "DFM for injection moulding",
        body: [
          "The final step reworked each part for high-volume moulding, where small decisions multiply across millions of units.",
        ],
        table: {
          head: ["Prototype design", "Production (DFM) design"],
          rows: [
            ["Screwed-together printed body", "Snap-fit assembly — no screws at all"],
            ["Overmoulded rubber seal", "Separate standard seal ring — cheaper, simpler tooling"],
            ["Shutter with sharp internal corners", "Radiused shutter in a low-friction plastic for long life"],
            ["Thick barrel sections", "Uniform walls with coring to save material and cycle time"],
            ["Tight fits everywhere", "Defined clearances for sliding parts, tight tolerance only at the seal"],
          ],
        },
      },
      {
        id: "outcome",
        title: "Outcome",
        body: [
          "The client received a fully resolved capless mechanism, working prototypes for user testing and mould-ready part designs with a minimal bill of materials.",
          "A cap that can't be lost, and a marker that doesn't dry out — achieved with standard parts and simple moulds.",
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
