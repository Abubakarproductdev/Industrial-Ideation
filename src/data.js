// ─────────────────────────────────────────────────────────────────────
// Dfabrio — site content
// Every image and video referenced here lives in /public.
// ─────────────────────────────────────────────────────────────────────

// Fill these in to show the mail / Instagram / LinkedIn icons in the
// footer and menu. Empty values are hidden automatically.
export const contact = {
  email: "abubakar@dfabrio.com",
  instagram: "https://www.instagram.com/dfabrio_studio/",
  linkedin: "https://www.linkedin.com/in/muhammad-abubakar-070562454/",
};

export const categories = [
  { id: "manufacturing", label: "Manufacturing Design" },
  { id: "rendering", label: "Blender Studio" },
  { id: "prototype", label: "Prototyping" },
];

// Descriptive alt text, written for people using screen readers and for
// image search. Images not listed here fall back to the project title.
const imageAlt = {
  "/studio/autofade-hair-trimmer-hero.jpg": "Cordless hair trimmer with a faceted graphite body and exposed steel blade head on a pale grey background",
  "/studio/autofade-hair-trimmer-side-dark.jpg": "Side profile of the AutoFade hair trimmer lit by a narrow rim light on black",
  "/studio/autofade-hair-trimmer-in-hand-tall.jpg": "Hand holding the AutoFade hair trimmer, blade head pointing up",
  "/studio/autofade-hair-trimmer-in-hand-wide.jpg": "Hand holding the AutoFade hair trimmer, blade head pointing up",
  "/studio/autofade-hair-trimmer-blade-detail-tall.jpg": "Close-up of the trimmer's steel blade, pivot and linkage arm",
  "/studio/autofade-hair-trimmer-top-view-tall.jpg": "Hair trimmer seen from above, showing the inset display window",
  "/studio/trimmer-1.jpg": "Exploded view of the AutoFade trimmer: motor, blade carriage, housing halves, display and circuit board",
  "/Car Trash Can/in-car-cover.jpg": "Hand pressing the lid of a black and copper car trash can sitting in a cup holder",
  "/water flosser mold design/main-cover.jpg": "Hand holding a white water flosser handle with a hooked top and a metal ring at the base, on black",
  "/studio/biosensor-patch-wide.jpg": "Biosensor patch seen from above, a plain white disc with a fine textile surface",
  "/studio/biosensor-patch-main.jpg": "Thin round white biosensor patch tilted on a grey background, with the needle just visible underneath",
  "/studio/biosensor-patch-card-tall.jpg": "Biosensor patch seen from above, a plain white disc with a fine textile surface",
  "/studio/biosensor-patch-on-arm.jpg": "Small round white biosensor patch on the inside of a forearm, showing its real size",
  "/studio/biosensor-patch-top.jpg": "Biosensor patch seen from above, a plain white disc with a fine textile surface",
  "/studio/biosensor-patch-underside.jpg": "Underside of the biosensor patch, with a clear adhesive rim and a single small needle in the centre",
  "/studio/biosensor-patch-on-skin.jpg": "Close-up of the round white biosensor patch lying flat on skin",
  "/studio/biosensor-patch-side.jpg": "Side view of the biosensor patch, showing how thin it is and the short needle below it",
  "/studio/biosensor-patch-textile.jpg": "Close-up of the fine textile fibres and thin edge of the biosensor patch",
  "/studio/biosensor-patch-needle.jpg": "Close-up of the small needle standing in a round recess in the base of the biosensor patch",
  "/studio/joystick-mouse-cover.jpg": "Two joystick mice standing back to back on a light grey background, one dark grey and one pale grey with its thumb joystick in view",
  "/studio/joystick-mouse-still.jpg": "Two joystick mice standing back to back on a light grey background, one dark grey and one pale grey",
  "/studio/joystick-mouse-card-tall.jpg": "Two joystick mice standing back to back on a light grey background, one dark grey and one pale grey with its thumb joystick in view",
  "/studio/joystick-mouse-top.jpg": "Pale grey computer mouse with a metal scroll wheel and a side joystick, seen from above next to a laptop on black leather",
  "/studio/joystick-mouse-three-quarter-tall.jpg": "Pale grey mouse on black leather, with four top buttons, a ridged scroll wheel and a joystick on the left side",
  "/studio/joystick-mouse-in-hand-tall.jpg": "Hand using the mouse, with the thumb resting beside the joystick",
  "/studio/joystick-mouse-inside.jpg": "Inside of the mouse: circuit board, switches, large scroll wheel, USB-C port and joystick module on the base plate",
  "/studio/joystick-mouse-joystick-tall.jpg": "Close-up of the metal thumb joystick set into the side of the mouse",
  "/studio/joystick-mouse-exploded-tall.jpg": "Exploded view of the mouse: button panels, shell, scroll wheel, joystick module, circuit board, base plate and screws",
  "/studio/robotic-hand-main.jpg": "Black and metal robotic hand, palm up, with the index finger stretched out and the other fingers curled, on white",
  "/studio/robotic-hand-card-tall.jpg": "Black and metal robotic hand, palm up, with the index finger stretched out and the other fingers curled, on white",
  "/studio/robotic-hand-back-tall.jpg": "Back of the robotic hand hanging down, showing the black housing, metal finger links and jointed thumb",
  "/studio/robotic-hand-curled-dark-tall.jpg": "Robotic hand on black with the index finger raised and the other fingers half closed",
  "/studio/robotic-hand-pointing-tall.jpg": "Robotic hand pointing upwards, with the metal finger links and pinned joints in view",
  "/studio/bicycle-design-main.jpg": "Side profile of a matt black bicycle on black, with a round headlight, a storage compartment in the frame and rear saddlebags",
  "/studio/bicycle-design-hero.jpg": "Matt black bicycle with a round headlight, a storage compartment in the frame and leather saddlebags, seen from the front three-quarter",
  "/studio/bicycle-design-side-view.jpg": "Side view of the black bicycle showing the frame compartment, saddlebags and long, low frame",
  "/studio/bicycle-design-headlight-tall.jpg": "Close-up of the bicycle's round headlight with its ribbed lens, mounted on the front fork",
  "/studio/bicycle-design-front-wheel-tall.jpg": "Front wheel of the bicycle with a wide block-tread tyre, spokes and black mudguard",
  "/studio/bicycle-design-frame-storage.jpg": "Close-up of the closed storage compartment set into the bicycle frame below the tank",
  "/studio/bicycle-design-saddlebags.jpg": "Black leather saddlebags on the rear rack of the bicycle, behind the sprung saddle",
  "/studio/bicycle-design-front-tall.jpg": "Front view of the bicycle with the headlight centred between wide handlebars",
  "/studio/bicycle-design-rear-tall.jpg": "Rear view of the bicycle with a saddlebag on each side and a red tail light",
  "/studio/bicycle-design-handlebar-display.jpg": "Bicycle handlebars with a small digital display mounted in the centre",
  "/studio/bicycle-design-drivetrain.jpg": "Close-up of the bicycle's chainring, crank, pedal and chain guard",
  "/studio/retractable-marker-hero.jpg": "White retractable marker with a rounded barrel and charcoal felt tip on a pale lilac-grey background",
  "/studio/retractable-marker-in-hand.jpg": "Hand drawing a short line on paper with the retractable marker",
  "/studio/retractable-marker-tip-detail-tall.jpg": "Close-up of the marker's felt tip and tapered nose cone",
  "/studio/retractable-marker-upright-tall.jpg": "Retractable marker standing upright against a dark background",
  "/studio/retractable-marker-extended-retracted-tall.jpg": "Two markers side by side, one with the tip extended and one with the tip retracted",
  "/studio/wall-mounted-oil-sprayer-hero.jpg": "Wall-mounted massage oil sprayer in satin aluminium with eight brass nozzles and a steel roller",
  "/studio/wall-mounted-oil-sprayer-brass-nozzles.jpg": "Close-up of two recessed brass oil nozzles in a satin aluminium panel",
  "/studio/wall-mounted-oil-sprayer-dark-tall.jpg": "Corner of the oil sprayer panel lit from the side against a dark wall",
  "/studio/wall-mounted-oil-sprayer-in-use-tall.jpg": "Open hand held in front of the wall-mounted oil sprayer's nozzles",
  "/studio/wall-mounted-oil-sprayer-roller-detail.jpg": "Close-up of the steel massage roller at the base of the oil sprayer",
};
export const altFor = (src, project, view) =>
  imageAlt[src] ?? `${project.title}, ${project.discipline.replace(" · ", " and ").toLowerCase()}${view ? ` (view ${view})` : ""}`;

export const categoryLabel = (id) =>
  categories.find((c) => c.id === id)?.label ?? id;

const boat = (n) =>
  `/BoatDesign/Leisure Boat ZD 12.8 Closed Deck - V2-Upgrade 1 - Image ${n}.jpg`;

export const projects = [
  // ── Blender Studio ────────────────────────────────────────────────
  {
    slug: "boat-design",
    title: "Leisure Boat ZD 12.8",
    category: "rendering",
    tag: "rendering",
    description:
      "An exceptional leisure boat featuring a closed deck design, prioritising both aerodynamics and passenger comfort. Model V2-Upgrade 1 showcases refined hull lines and a modern aesthetic suited for luxury cruising.",
    cover: boat(1),
    media: [
      boat(1), boat("2-B"), boat(3), boat(4), boat(5), boat(7), boat(8),
      boat(9), boat(10), boat(11), boat(12), boat(13), boat(14),
    ],
    caseStudy: [
      { title: "Focus", content: "High-end visualisation for presentation and product storytelling." },
      { title: "Work", list: ["Surface modelling review", "Realistic materials", "Lighting and reflection setup", "Presentation-ready camera angles"] },
      { title: "Outcome", content: "A luxury leisure boat concept shown through a complete visual gallery." },
    ],
  },
  {
    slug: "spam-packaging",
    title: "Spam Packaging Design",
    category: "rendering",
    tag: "packaging",
    description:
      "A bold, modern take on traditional packaging — revitalising the brand identity with vibrant graphics and practical, consumer-friendly structure.",
    cover: "/spamPackgingDesign/showing off the jerky.png",
    media: [
      "/spamPackgingDesign/CLOSE UP.png",
      "/spamPackgingDesign/ANIMATION_03.mp4",
      "/spamPackgingDesign/Screenshot 2025-09-15 054011.png",
      "/spamPackgingDesign/logo of the cap facing forward.png",
      "/spamPackgingDesign/showing off the jerky.png",
    ],
    caseStudy: [
      { title: "Goal", content: "Create packaging that is both visually appealing and structurally practical." },
      { title: "Engineering Thinking", list: ["Foldable structure design", "Optimised for mass production (die-cutting process)"] },
      { title: "DFM", list: ["Flat pattern designed for sheet cutting", "Minimised material waste", "Easy fold lines for assembly"] },
      { title: "Outcome", content: "Packaging ready for manufacturing and branding." },
    ],
  },
  {
    slug: "greenhouse",
    title: "GreenHouse Rendering",
    category: "rendering",
    tag: "architecture",
    description:
      "A futuristic, sustainable greenhouse concept — integrating smart environmental controls and optimised natural light, and visually explaining the greenhouse effect through realistic rendering.",
    cover: "/GreenHouse Design/1.jpg",
    media: [
      "/GreenHouse Design/1.jpg",
      "/GreenHouse Design/2.jpg",
      "/GreenHouse Design/3.jpg",
      "/GreenHouse Design/4.jpg",
    ],
    caseStudy: [
      { title: "Goal", content: "Visually explain the greenhouse effect." },
      { title: "Approach", list: ["Scene showing heat trapping", "Light simulation for clarity", "Realistic landscaping and material balance"] },
      { title: "Outcome", content: "A clear educational and presentation render set." },
    ],
  },

  {
    slug: "biosensor-patch",
    title: "Biosensor Patch",
    category: "rendering",
    tag: "product",
    description:
      "A small, thin biosensor patch with a soft textile top, an adhesive base and a single fine needle, shown in photoreal renders.",
    cover: "/studio/biosensor-patch-top.jpg",
    media: [
      "/studio/biosensor-patch-top.jpg",
      "/studio/biosensor-patch-on-arm.jpg",
      "/studio/biosensor-patch-main.jpg",
      "/studio/biosensor-patch-underside.jpg",
      "/studio/biosensor-patch-on-skin.jpg",
      "/studio/biosensor-patch-side.jpg",
      "/studio/biosensor-patch-textile.jpg",
      "/studio/biosensor-patch-needle.jpg",
    ],
    caseStudy: [
      { title: "Goal", content: "Design a biosensor small and thin enough to sit quietly on the skin." },
      { title: "Top surface", content: "A plain white disc with a fine textile texture and no visible parts." },
      { title: "Underside", list: ["An adhesive base that holds the patch on the skin", "A single small needle in the centre", "A round recess where the needle meets the base"] },
      { title: "Outcome", content: "A set of renders showing the patch from every side, up close and at real size on an arm." },
    ],
  },
  {
    slug: "joystick-mouse",
    title: "Mechanical Mouse with Joystick",
    category: "rendering",
    tag: "product",
    description:
      "A computer mouse with a thumb joystick on the side, four top buttons and a ridged metal-look scroll wheel, designed inside and out.",
    cover: "/studio/joystick-mouse-cover.jpg",
    // plays over the cover on the site; the still shows until it starts
    film: { src: "/studio/joystick-mouse-film.mp4", still: "/studio/joystick-mouse-still.jpg" },
    media: [
      "/studio/joystick-mouse-cover.jpg",
      "/studio/joystick-mouse-top.jpg",
      "/studio/joystick-mouse-three-quarter-tall.jpg",
      "/studio/joystick-mouse-in-hand-tall.jpg",
      "/studio/joystick-mouse-inside.jpg",
      "/studio/joystick-mouse-joystick-tall.jpg",
      "/studio/joystick-mouse-exploded-tall.jpg",
    ],
    caseStudy: [
      { title: "Goal", content: "Add a joystick to an everyday mouse, placed where the thumb already rests, and keep the outside simple." },
      { title: "Controls", list: ["A thumb joystick set into the left side", "Four button panels on top, split around the scroll wheel", "A large scroll wheel with a ridged rim for grip"] },
      { title: "Inside", list: ["A circuit board with a switch for each button and a USB-C port", "The joystick as a separate module, held by its own screw", "A flat base plate with screw posts that closes the shell from below"] },
      { title: "Outcome", content: "A complete design shown from the outside, in the hand, with the shell removed and as an exploded view." },
    ],
  },
  {
    slug: "robotic-hand",
    title: "Robotic Hand",
    category: "rendering",
    tag: "product",
    description:
      "A five-finger robotic hand with metal finger links and a matt black housing, shown in photoreal renders.",
    cover: "/studio/robotic-hand-main.jpg",
    pdfCover: "/studio/robotic-hand-card-tall.jpg", // the cover with more backdrop above and below
    focus: "50% 0%", // keeps the raised fingertip in the portfolio card
    media: [
      "/studio/robotic-hand-main.jpg",
      "/studio/robotic-hand-back-tall.jpg",
      "/studio/robotic-hand-curled-dark-tall.jpg",
      "/studio/robotic-hand-pointing-tall.jpg",
    ],
    caseStudy: [
      { title: "Goal", content: "Present a robotic hand that follows the proportions of a human one, with its mechanical parts left in view." },
      { title: "Fingers and thumb", content: "Four fingers and a jointed thumb, each built from metal links joined by pins, with dark, softly rounded tips." },
      { title: "Details", list: ["Fine raised lines on the palm and fingertips", "A matt black housing around the palm and wrist", "Bare metal links that contrast with the dark parts"] },
      { title: "Outcome", content: "A set of renders showing the hand in different poses, on light and dark backgrounds." },
    ],
  },
  {
    slug: "bicycle-design",
    title: "Bicycle Design",
    category: "rendering",
    tag: "product",
    description:
      "A classic-style bicycle with redesigned headlights and storage compartments, shown in a full set of photoreal renders.",
    cover: "/studio/bicycle-design-main.jpg",
    media: [
      "/studio/bicycle-design-main.jpg",
      "/studio/bicycle-design-hero.jpg",
      "/studio/bicycle-design-headlight-tall.jpg",
      "/studio/bicycle-design-front-wheel-tall.jpg",
      "/studio/bicycle-design-frame-storage.jpg",
      "/studio/bicycle-design-saddlebags.jpg",
      "/studio/bicycle-design-front-tall.jpg",
      "/studio/bicycle-design-rear-tall.jpg",
      "/studio/bicycle-design-handlebar-display.jpg",
      "/studio/bicycle-design-drivetrain.jpg",
      "/studio/bicycle-design-side-view.jpg",
    ],
    caseStudy: [
      { title: "Goal", content: "Redesign the headlights and the storage compartments of the bicycle." },
      { title: "Headlights", content: "A round, classic-style headlight with a ribbed lens, mounted between the fork legs." },
      { title: "Storage", list: ["A closed compartment set into the frame, below the tank", "A saddlebag on each side of the rear rack"] },
      { title: "Outcome", content: "The redesigned bicycle shown in a set of renders: full views from the front, side and rear, and close-ups of the details." },
    ],
  },

  // ── Prototyping ───────────────────────────────────────────────────
  {
    slug: "autofade-trimmer",
    title: "AutoFade Trimmer",
    category: "prototype",
    tag: "product",
    description:
      "A handheld trimmer that automatically adjusts cutting length using a distance-based system for consistent hair fading.",
    cover: "/studio/autofade-hair-trimmer-in-hand-tall.jpg",
    media: [
      "/studio/autofade-hair-trimmer-in-hand-tall.jpg",
      "/studio/autofade-hair-trimmer-hero.jpg",
      "/studio/autofade-hair-trimmer-side-dark.jpg",
      "/studio/autofade-hair-trimmer-blade-detail-tall.jpg",
      "/studio/autofade-hair-trimmer-top-view-tall.jpg",
      "/studio/trimmer-1.jpg", // exploded view
    ],
    caseStudy: [
      { title: "Project Goal", content: "Design a handheld trimmer that automatically adjusts cutting length using a distance-based system to assist in consistent hair fading." },
      { title: "Core Engineering Concept", list: ["Dual motor system", "Motor 1 → blade cutting", "Motor 2 → vertical blade adjustment", "Distance sensor feeds input to adjust blade height"] },
      { title: "Mechanical Design", list: ["Linear motion mechanism (lead screw / guided rail) for blade height control", "Parallel alignment between blade and guide rails to avoid uneven cutting", "Compact motor packaging within a handheld form factor"] },
      { title: "DFM", list: ["Housing split into injection-mouldable halves", "No undercuts → simplified mould design", "Standardised screw bosses for assembly", "Reduced part count to improve assembly time"] },
      { title: "Tolerances & Fits", list: ["Sliding parts → clearance fit (0.1–0.2 mm)", "Motor mounts → tight fit for vibration control", "Blade alignment → high-precision tolerance (~±0.05 mm)"] },
      { title: "Prototyping Plan", list: ["Initial prototype 3D printed in PLA/ABS", "Testing blade movement smoothness, sensor accuracy and grip comfort"] },
      { title: "Key Challenges", list: ["Stability during blade movement", "Vibration from dual motors", "Keeping the internal layout compact"] },
      { title: "Outcome", content: "A working mechanical concept ready for functional prototyping, with a clear upgrade path to electronics integration." },
    ],
  },
  {
    slug: "heated-hair-brush",
    title: "Premium Heated Boar Bristle Hair Brush",
    category: "prototype",
    tag: "product",
    description:
      "A premium heated hair brush integrating boar bristles for professional-grade styling at home.",
    cover: "/studio/brush-1.jpg",
    media: ["/studio/brush-1.jpg", "/Brush/2.png"],
    drawings: ["/Brush/drawings.png"],
    caseStudy: [
      { title: "Project Goal", content: "Design a premium heated hair brush with boar bristle styling cues and a manufacturable handheld body." },
      { title: "Engineering Approach", list: ["Handle geometry shaped for grip comfort", "Brush head planned around bristle placement and heat distribution", "Assembly layout supported by drawing documentation"] },
      { title: "Drawings", content: "A public drawing sheet shows the design intent without exposing every private production detail." },
      { title: "Outcome", content: "A polished grooming product with visual styling, CAD direction and supporting drawings." },
    ],
  },
  {
    slug: "waterproof-trash-can",
    title: "Cup-Holder Car Trash Can",
    category: "prototype",
    tag: "automotive",
    story: "waterproof-trash-can",
    description:
      "A compact, waterproof lidded bin that sits in a car's cup holder — taken from concept render to in-car mock-ups and a physical prototype tested in the car.",
    cover: "/Car Trash Can/in-car-cover.jpg",
    media: [
      "/Car Trash Can/in-car-cover.jpg",
      "/Car Trash Can/small.png",
      "/process/car-bin-compact/print-test.mp4",
      "/process/car-bin-compact/road-test.mp4",
    ],
    caseStudy: [
      { title: "Project Goal", content: "Design a compact waterproof bin that fits a car's cup holder and is easy to empty." },
      { title: "Design Approach", list: ["Slim cylindrical body sized for the cup holder", "Lidded top to keep waste contained", "Lifts straight out for emptying and cleaning"] },
      { title: "Process", list: ["Concept render", "In-car mock-ups to check proportions", "Physical prototype tested in the car"] },
      { title: "Confidential Scope", content: "Detailed drawings, sealing specs and production dimensions are private." },
    ],
  },
  {
    slug: "seat-back-car-bin",
    title: "Hanging Car Trash Bin",
    category: "prototype",
    tag: "automotive",
    story: "seat-back-car-bin",
    description:
      "A larger car bin that hangs on an adjustable strap — a fabric-covered body over a rigid liner, taken from concept render to a finished unit.",
    cover: "/Car Trash Can/image.png",
    media: [
      "/Car Trash Can/image.png",
      "/process/car-bin-seat/unit-1.jpg",
      "/Car Trash Can/WhatsApp Image 2025-05-28 at 11.21.27 PM (1).jpeg",
      "/process/car-bin-seat/production.mp4",
      "/process/car-bin-seat/unit-2.jpg",
      "/Car Trash Can/WhatsApp Image 2025-05-28 at 11.21.29 PM.jpeg",
      "/process/car-bin-seat/unit-3.jpg",
      "/Car Trash Can/WhatsApp Image 2025-05-28 at 11.21.29 PM (1).jpeg",
    ],
    caseStudy: [
      { title: "Project Goal", content: "A larger car bin that hangs on a strap instead of sitting on the floor." },
      { title: "Construction", list: ["Rigid inner liner that holds its shape", "Soft black fabric cover", "Adjustable strap with clip hooks"] },
      { title: "Process", list: ["Concept render", "Finished, fabric-covered unit"] },
      { title: "Confidential Scope", content: "Pattern pieces, dimensions and supplier details are private." },
    ],
  },
  {
    slug: "oil-massager",
    title: "Wall-Mounted Massage Oil Sprayer",
    category: "prototype",
    tag: "product",
    description:
      "A wall-mounted oil sprayer combining oil dispensing and massage in one ergonomic device, with a precision dispenser for controlled application.",
    cover: "/studio/wall-mounted-oil-sprayer-hero.jpg",
    media: [
      "/studio/wall-mounted-oil-sprayer-hero.jpg",
      "/studio/wall-mounted-oil-sprayer-brass-nozzles.jpg",
      "/studio/wall-mounted-oil-sprayer-dark-tall.jpg",
      "/studio/wall-mounted-oil-sprayer-in-use-tall.jpg",
      "/studio/wall-mounted-oil-sprayer-roller-detail.jpg",
    ],
    caseStudy: [
      { title: "Goal", content: "Combine oil dispensing and massage in one device." },
      { title: "Mechanical Design", list: ["Internal oil chamber", "Roller mechanism for even spreading", "Controlled flow outlet"] },
      { title: "DFM", list: ["Leak-proof sealing design", "Threaded or snap-fit assembly", "Designed for plastic moulding"] },
      { title: "Challenges", list: ["Preventing leakage", "Smooth roller motion"] },
      { title: "Outcome", content: "A concept ready for prototyping with a clear internal layout." },
    ],
  },
  {
    slug: "smart-infant-chair",
    title: "Smart Infant Care Chair",
    category: "prototype",
    tag: "product",
    description:
      "A smart infant care chair concept with integrated sensors and ergonomic support for child safety.",
    cover: "/child infant chair/1.png",
    media: [
      "/child infant chair/3.png",
      "/child infant chair/new (1).mp4",
      "/child infant chair/1.png",
      "/child infant chair/2.png",
      "/studio/chair-1.jpg",
    ],
    caseStudy: [
      { title: "Project Goal", content: "Prototype a smart infant care chair with a supportive form and product-grade presentation." },
      { title: "Design Approach", list: ["Stable structure for infant support", "Soft visual language suited to care environments", "Video added to show the mechanism clearly"] },
      { title: "Confidential Scope", content: "Sensor layout, safety validation, electronics and exact dimensions are confidential." },
      { title: "Outcome", content: "A smart care product represented through renders and a video preview." },
    ],
  },
  {
    slug: "golf-putting-tool",
    title: "Golf Putting Improvement Tool",
    category: "prototype",
    tag: "sport",
    description:
      "Engineering drawings and a physical prototype for a tool that improves golf putting accuracy.",
    cover: "/golf Pudding pRACTICE TOOL/1.png",
    media: [
      "/golf Pudding pRACTICE TOOL/1.png",
      "/golf Pudding pRACTICE TOOL/2.png",
      "/golf Pudding pRACTICE TOOL/3.png",
    ],
    drawings: ["/golf Pudding pRACTICE TOOL/DRAWING.png"],
    caseStudy: [
      { title: "Project Goal", content: "Build a practice aid that helps golfers develop consistent putting alignment and stroke control." },
      { title: "Prototype Approach", list: ["Ground contact for reliable positioning", "Simple training geometry", "Drawing sheet communicating the core mechanical idea"] },
      { title: "Drawings", content: "A public drawing is included for clarity; detailed tolerances and manufacturing notes remain private." },
      { title: "Outcome", content: "A prototype-ready putting tool with visuals and drawing support." },
    ],
  },
  {
    slug: "window-clamp-arcaswiss",
    title: "3D Printed Window Clamp on ArcaSwiss Plate",
    category: "prototype",
    tag: "accessory",
    description:
      "A precision 3D printed window clamp designed to interface with ArcaSwiss plate mounting systems.",
    cover: "/5.jpg",
    media: ["/5.jpg"],
    caseStudy: [
      { title: "Project Goal", content: "A compact 3D printed clamp that mounts securely to a window using an ArcaSwiss-style plate." },
      { title: "Design Focus", list: ["Strong clamping geometry", "Compact printed form", "Mounting interface alignment for camera or accessory use"] },
      { title: "Confidential Scope", content: "Exact dimensions, clamp force targets and print settings are private." },
      { title: "Outcome", content: "A functional prototype intended for quick iteration and real-world mounting tests." },
    ],
  },
  {
    slug: "miswak-holder",
    title: "Miswak Holder",
    category: "prototype",
    tag: "everyday carry",
    description:
      "A hygienic, portable miswak holder designed for everyday carry and storage.",
    cover: "/miswak holder/2.jpeg",
    media: [
      "/miswak holder/2.jpeg",
      "/miswak holder/1.jpeg",
      "/miswak holder/3.jpeg",
      "/miswak holder/4.jpeg",
      "/miswak holder/5.jpeg",
    ],
    caseStudy: [
      { title: "Project Goal", content: "A hygienic holder for carrying and storing miswak, simple and portable." },
      { title: "Design Approach", list: ["Slim protective body", "Ventilation and cleanliness for daily use", "Minimal exterior for pocket or bag carry"] },
      { title: "Confidential Scope", content: "Internal dimensions and closure details are private." },
      { title: "Outcome", content: "A compact holder focused on hygiene, portability and clean everyday use." },
    ],
  },

  // ── Manufacturing Design ──────────────────────────────────────────
  {
    slug: "water-bottle-sleeves",
    title: "Water Bottle Sleeve",
    category: "manufacturing",
    tag: "manufacturing",
    description:
      "Durable, stylish protective sleeves for water bottles — improving insulation and grip, designed for real production.",
    cover: "/studio/sleeve-1.jpg",
    media: [
      "/studio/sleeve-1.jpg",
      "/studio/sleeve-2.jpg",
      "/studio/sleeve-3.jpg",
      "/studio/sleeve-4.jpg",
    ],
    caseStudy: [
      { title: "Project Goal", content: "Design a sleeve ready for real production — not just a concept." },
      { title: "Engineering Approach", list: ["Designed from exact bottle dimensions", "Material flexibility considered (silicone / rubber)"] },
      { title: "DFM", list: ["Uniform wall thickness → avoids shrinkage", "Draft angles for mould release", "No sharp internal corners → reduced stress points"] },
      { title: "Tolerances", list: ["Inner diameter slightly undersized for a tight grip fit (~0.5–1 mm interference depending on material)"] },
      { title: "Prototyping", list: ["Flexible material simulation", "Fit testing with the actual bottle"] },
      { title: "Outcome", content: "Delivered production-ready CAD and drawings." },
    ],
  },
  {
    slug: "retractable-marker",
    title: "Retractable Marker",
    category: "manufacturing",
    tag: "manufacturing",
    description:
      "A pressure-control learning tool — the tip retracts under excessive force, helping kids learn controlled writing pressure.",
    cover: "/studio/retractable-marker-hero.jpg",
    media: [
      "/studio/retractable-marker-hero.jpg",
      "/studio/retractable-marker-in-hand.jpg",
      "/studio/retractable-marker-tip-detail-tall.jpg",
      "/studio/retractable-marker-upright-tall.jpg",
      "/studio/retractable-marker-extended-retracted-tall.jpg",
    ],
    caseStudy: [
      { title: "Project Goal", content: "A marker that helps kids learn controlled writing pressure using a retractable tip mechanism." },
      { title: "Core Innovation", list: ["Tip retracts slightly when excessive force is applied", "Encourages consistent, light pressure"] },
      { title: "Mechanical System", list: ["Spring-loaded nib mechanism", "Internal guide tube for controlled linear motion", "Stopper system to prevent over-retraction"] },
      { title: "DFM", list: ["Designed for plastic injection moulding", "Snap-fit assembly to reduce screws", "Minimal internal parts → lower cost", "Standard off-the-shelf spring"] },
      { title: "Tolerances & Fits", list: ["Nib → smooth sliding fit (~0.05–0.1 mm clearance)", "Spring compression range carefully calculated", "Seal area → tight tolerance to reduce ink drying"] },
      { title: "Prototyping", list: ["3D printed housing", "Off-the-shelf spring testing", "Iterations on retraction force and writing comfort"] },
      { title: "Key Challenges", list: ["Balancing retraction force", "Preventing ink leakage", "Durability under repeated use"] },
      { title: "Outcome", content: "A functional educational tool combining usability with behavioural learning." },
    ],
  },
  {
    slug: "water-flosser-mold",
    title: "Water Flosser Mould Design",
    category: "manufacturing",
    tag: "tooling",
    description:
      "Injection mould design for a precision water flosser, engineered for mass production.",
    cover: "/water flosser mold design/main-cover.jpg",
    media: [
      "/water flosser mold design/main-cover.jpg",
      "/water flosser mold design/2.jpeg",
      "/water flosser mold design/3.jpeg",
      "/water flosser mold design/4.jpeg",
    ],
    caseStudy: [
      { title: "Project Goal", content: "A production-minded mould concept for a compact water flosser body with clean external surfacing." },
      { title: "Engineering Focus", list: ["Parting strategy for the moulded housing", "Consistent wall thickness for predictable flow", "Clear service and assembly logic for internal parts"] },
      { title: "Confidential Scope", content: "Detailed mould drawings, internal fit data and tooling decisions are confidential." },
      { title: "Outcome", content: "A portfolio snapshot of a manufacturing-oriented concept prepared for tooling review." },
    ],
  },
  {
    slug: "injection-molding-paintbrush",
    title: "Wand-Style Paintbrush for Injection Moulding",
    category: "manufacturing",
    tag: "tooling",
    description:
      "A wand-style paintbrush designed for injection moulding — an ergonomic grip with efficient manufacturing.",
    cover: "/2.jpg",
    media: ["/2.jpg"],
    caseStudy: [
      { title: "Project Goal", content: "An ergonomic wand-style paintbrush that can move from concept styling to moulded production." },
      { title: "Design Approach", list: ["Grip form shaped for controlled strokes", "Simple body split suited to plastic manufacturing", "Rounded surfaces to reduce stress areas"] },
      { title: "Confidential Scope", content: "Tooling drawings and exact dimensions are private, so only the presentation image is included." },
      { title: "Outcome", content: "A clean concept balancing hand comfort, visual simplicity and manufacturable geometry." },
    ],
  },
  {
    slug: "laser-cutting-sheet-metal",
    title: "Laser-Cut Complex Sheet Metal",
    category: "manufacturing",
    tag: "fabrication",
    description:
      "Complex sheet metal components engineered for precision laser cutting with optimised DFM.",
    cover: "/3.jpg",
    media: ["/3.jpg"],
    caseStudy: [
      { title: "Project Goal", content: "Prepare complex sheet metal geometry for laser cutting while keeping fabrication practical." },
      { title: "DFM Focus", list: ["Cut paths arranged for clean profiles", "Bends and edges considered for downstream forming", "Complexity balanced against fabrication cost"] },
      { title: "Confidential Scope", content: "Flat patterns, tolerances and client manufacturing files are confidential." },
      { title: "Outcome", content: "A fabrication-ready design direction, represented publicly through selected imagery." },
    ],
  },
  {
    slug: "wooden-powerbank",
    title: "Wooden Cost-Saving Powerbank",
    category: "manufacturing",
    tag: "electronics",
    story: "wooden-powerbank",
    description:
      "An eco-friendly powerbank with a wooden housing that reduces manufacturing cost while keeping a premium feel.",
    cover: "/Wooden Power Bank/1.jpg",
    media: [
      "/Wooden Power Bank/1.jpg",
      "/Wooden Power Bank/2.jpg",
      "/Wooden Power Bank/3.jpg",
      "/Wooden Power Bank/Video 2.mp4",
    ],
    caseStudy: [
      { title: "Project Goal", content: "A cost-conscious powerbank enclosure with a warm wooden exterior and simplified construction." },
      { title: "Design Approach", list: ["Minimal external form for a premium feel", "Material choice to reduce production cost", "Compact shell planned around internal electronics"] },
      { title: "Confidential Scope", content: "Internal layout, supplier assumptions and electrical packaging are private." },
      { title: "Outcome", content: "A refined enclosure focused on simplicity, tactility and efficient production." },
    ],
  },
  {
    slug: "perfume-bottle",
    title: "Perfume Bottle",
    category: "prototype",
    tag: "product",
    description:
      "An elegant perfume bottle that emphasises minimalist luxury — clear amber glass and restrained metallic accents for a timeless presentation.",
    cover: "/studio/perfume-1.jpg",
    media: ["/studio/perfume-1.jpg", "/studio/perfume-2.jpg", "/studio/perfume-3.jpg"],
    caseStudy: [
      { title: "Goal", content: "Create a perfume bottle presentation that feels minimal, premium and shelf-ready." },
      { title: "Design Direction", list: ["Clear glass massing for luxury cues", "Simple cap and shoulder proportions", "Visuals focused on material and silhouette"] },
      { title: "Confidential Scope", content: "Brand strategy, packaging dimensions and supplier details are private." },
      { title: "Outcome", content: "A refined fragrance bottle concept with restrained styling and premium material emphasis." },
    ],
  },
];

// ── Tile settings for the work grids ──────────────────────────────────
// tone:  "dark" or "light" picture (not shown anywhere at the moment)
// shape: tile proportion in the Portfolio grid — tall (4:5), square, wide (3:2)
// discipline: read out with the name in the link label (screen readers)
const tiles = {
  "boat-design": ["light", "wide", "3D Visualisation · Rendering"],
  "spam-packaging": ["light", "tall", "Packaging · Rendering"],
  greenhouse: ["dark", "wide", "Architecture · Rendering"],
  "biosensor-patch": ["light", "wide", "Product Design · Rendering"],
  "joystick-mouse": ["light", "wide", "Product Design · Mechanism"],
  "robotic-hand": ["light", "wide", "Product Design · Rendering"],
  "bicycle-design": ["dark", "wide", "Product Design · Rendering"],
  "autofade-trimmer": ["dark", "tall", "Product Design · Mechanism"],
  "perfume-bottle": ["light", "tall", "Product Design · Glass"],
  "heated-hair-brush": ["light", "wide", "Product Design · Drawings"],
  "waterproof-trash-can": ["dark", "square", "Product Design · Automotive"],
  "seat-back-car-bin": ["light", "square", "Product Design · Automotive"],
  "oil-massager": ["light", "square", "Product Design · Mechanism"],
  "smart-infant-chair": ["light", "wide", "Product Design · Prototype"],
  "golf-putting-tool": ["dark", "wide", "Prototype · Drawings"],
  "window-clamp-arcaswiss": ["dark", "tall", "Prototype · 3D Printing"],
  "miswak-holder": ["dark", "tall", "Product Design · Everyday Carry"],
  "water-bottle-sleeves": ["light", "tall", "Manufacturing · DFM"],
  "retractable-marker": ["light", "wide", "Manufacturing · Mechanism"],
  "water-flosser-mold": ["dark", "tall", "Manufacturing · Mould Design"],
  "injection-molding-paintbrush": ["light", "wide", "Manufacturing · Injection Moulding"],
  "laser-cutting-sheet-metal": ["dark", "tall", "Manufacturing · Laser Cutting"],
  "wooden-powerbank": ["light", "square", "Manufacturing · Enclosure"],
};
// Real proportions of each cover (width / height). Tiles use these so the
// whole image shows instead of a zoomed-in crop. "plate" = the image's own
// even studio background: those tiles may grow to close gaps in the grid,
// adding backdrop around the product (object-fit: contain) — never cropping.
const covers = {
  "boat-design": [2.12, "#acacac"],
  "spam-packaging": [0.75],
  greenhouse: [1.79],
  "biosensor-patch": [1.25],
  "joystick-mouse": [1.8],
  "robotic-hand": [1.38],
  "bicycle-design": [1.78, "#000"],
  "autofade-trimmer": [0.8],
  "perfume-bottle": [0.8, "#dad9d7"],
  "heated-hair-brush": [1.5, "#dad9d7"],
  "waterproof-trash-can": [1.31],
  "seat-back-car-bin": [1, "#fbf7f4"],
  "oil-massager": [1.33],
  "smart-infant-chair": [1.77],
  "golf-putting-tool": [2.25],
  "window-clamp-arcaswiss": [0.67],
  "miswak-holder": [0.81],
  "water-bottle-sleeves": [0.8, "#d9d9d7"],
  "retractable-marker": [1.78],
  "water-flosser-mold": [0.81],
  "injection-molding-paintbrush": [1.78],
  "laser-cutting-sheet-metal": [0.67],
  "wooden-powerbank": [1],
};

// Portfolio cards are 3:4 portraits; projects whose cover is a wide photo can
// use one of their portrait images there instead.
const cards = {
  "biosensor-patch": "/studio/biosensor-patch-card-tall.jpg", // the cover with more backdrop above and below
  "joystick-mouse": "/studio/joystick-mouse-card-tall.jpg", // the cover with more backdrop above
  "robotic-hand": "/studio/robotic-hand-curled-dark-tall.jpg",
  "oil-massager": "/studio/wall-mounted-oil-sprayer-dark-tall.jpg",
  "retractable-marker": "/studio/retractable-marker-extended-retracted-tall.jpg",
};

for (const p of projects) {
  const [tone, shape, discipline] = tiles[p.slug] ?? ["light", "square", categoryLabel(p.category)];
  const [ar = 1, plate] = covers[p.slug] ?? [];
  Object.assign(p, { tone, shape, discipline, ar, plate: plate ?? p.plate, fit: plate ? "contain" : p.fit, card: cards[p.slug] });
}

// ── Product categories (home + portfolio) ─────────────────────────────
// What each product is, not how it was made. Order = order on the page;
// the first `home` items of each group show on the home page.
export const productGroups = [
  {
    id: "personal-care",
    lead: "autofade-trimmer", // full-width tile on the home page
    label: "Personal Care & Grooming",
    short: "Personal Care",
    blurb: "Hand-held grooming tools, massagers and bottles.",
    slugs: ["heated-hair-brush", "autofade-trimmer", "oil-massager", "perfume-bottle", "water-flosser-mold", "miswak-holder"],
  },
  {
    id: "automotive-electronics",
    label: "Automotive & Electronics",
    short: "Auto & Electronics",
    blurb: "A bicycle redesign, a robotic hand, a joystick mouse, a biosensor patch, car accessories and an electronics enclosure.",
    slugs: ["bicycle-design", "robotic-hand", "joystick-mouse", "biosensor-patch", "wooden-powerbank", "waterproof-trash-can", "seat-back-car-bin"],
  },
  {
    id: "home-kids-sport",
    lead: "retractable-marker", // full-width tile on the home page
    label: "Home, Kids & Sport",
    short: "Home & Sport",
    blurb: "Everyday products for families, learning and play.",
    slugs: ["smart-infant-chair", "retractable-marker", "golf-putting-tool", "water-bottle-sleeves"],
  },
  {
    id: "tools-fabrication",
    lead: "injection-molding-paintbrush", // full-width tile on the home page
    label: "Tools & Fabrication",
    short: "Tools",
    blurb: "Tooling, clamps and sheet-metal parts prepared for manufacture.",
    slugs: ["injection-molding-paintbrush", "window-clamp-arcaswiss", "laser-cutting-sheet-metal"],
  },
  {
    id: "visualisation-packaging",
    lead: "boat-design", // full-width tile on the home page
    label: "Visualisation & Packaging",
    short: "Visualisation",
    blurb: "Photoreal renders and packaging for presentation and launch.",
    slugs: ["boat-design", "spam-packaging", "greenhouse"],
  },
];
for (const g of productGroups) {
  g.items = g.slugs.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  for (const p of g.items) p.group = g.id;
}
// Anything not listed above still shows, in the last group
for (const p of projects) {
  if (!p.group) {
    const last = productGroups.at(-1);
    last.items.push(p);
    p.group = last.id;
  }
}
export const getGroup = (id) => productGroups.find((g) => g.id === id);

// Home page "Featured Work": a hand-picked set of rows, top to bottom.
// Tiles in a row share one height; each one's width follows its proportion
// (ar = width / height), so a portrait sits narrow beside a wide image
// instead of two equal halves. ar here overrides the cover's own proportion
// (the photo is cropped to fit, or shown whole on its backdrop if it has one).
// { stack: [...] } puts tiles one above the other in a single column.
export const homeRows = [
  [{ slug: "bicycle-design" }],
  [{ slug: "water-flosser-mold" }, { slug: "robotic-hand" }],
  // the wide photo beside it keeps the mouse film small: it is 720 px, so a
  // bigger tile looks blurry
  [{ slug: "biosensor-patch", ar: 1.58, image: "/studio/biosensor-patch-wide.jpg" }, { slug: "joystick-mouse", ar: 1 }],
  // image = a wider version of the cover (more backdrop), used only here. It
  // keeps the row low, so the smaller miswak and trash can photos stay sharp
  [{ slug: "miswak-holder" }, { slug: "oil-massager", ar: 1.58 }],
  [{ slug: "waterproof-trash-can" }, { slug: "autofade-trimmer", ar: 1.4, image: "/studio/autofade-hair-trimmer-in-hand-wide.jpg" }],
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

// ── Client reviews ────────────────────────────────────────────────────
// Add REAL reviews only, e.g. copied from Fiverr / Upwork / client emails
// (with the client's permission). The section stays hidden while empty.
//   { quote: "…", name: "Jane Doe", role: "Founder, Brand", source: "Upwork" }
export const reviews = [];

// ── Contact page FAQ ──────────────────────────────────────────────────
export const faqs = [
  {
    q: "What do you need from me to get started?",
    a: "A short description of the product and the problem it solves. Sketches, photos, reference products, a target price or quantity all help, but none of them are required.",
  },
  {
    q: "Will my idea be kept confidential?",
    a: "Yes. Client work is treated as confidential and we are happy to sign an NDA before you share any details.",
  },
  {
    q: "What will I receive at the end?",
    a: "Depending on the project: production-ready CAD (STEP and native files), dimensioned drawings, a bill of materials, prototype files and photoreal renders.",
  },
  {
    q: "Can you work with my manufacturer?",
    a: "Yes. We design for the process your factory uses and can support the hand-over to your toolmaker or manufacturer.",
  },
  {
    q: "Do you work with clients outside your country?",
    a: "Yes. We work remotely with clients worldwide, with regular calls and design reviews throughout the project.",
  },
];

export const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

export const approachSteps = [
  {
    n: "01",
    title: "Research & Brief",
    text: "We start with the problem, not the product: who uses it, where it lives, what it must cost and how it will actually be made. Constraints are defined before a single line is drawn.",
    image: "/8.jpg",
  },
  {
    n: "02",
    title: "Sketch & Ideation",
    text: "Rapid hand sketches explore dozens of directions quickly. The strongest ideas are pushed further in proportion, ergonomics and mechanism.",
    image: "/quantum.webp",
  },
  {
    n: "03",
    title: "CAD & Design for Manufacturing",
    text: "Production-minded CAD from day one — wall thickness, draft angles, parting lines, snap-fits and tolerances are engineered in, not patched on later.",
    image: "/golf Pudding pRACTICE TOOL/DRAWING.png",
  },
  {
    n: "04",
    title: "Prototype & Test",
    text: "3D printed prototypes put the design in hand. We test fit, force, comfort and assembly, then iterate until the mechanism behaves exactly as intended.",
    image: "/nexus.jpg",
  },
  {
    n: "05",
    title: "Render & Deliver",
    text: "Photoreal Blender renders and animation tell the product's story, delivered alongside production-ready CAD and drawings for your manufacturer.",
    image: boat(4),
  },
];

// Interior photography used on the Approach page
export const contextImages = ["/12.jpg", "/7.jpg", "/9.jpg", "/6.jpg", "/10.jpg", "/11.jpg"];

// Old URLs from the previous site → new routes
const legacyCategory = {
  "industrial-manufacturing-designs": "manufacturing",
  "blender-studio": "rendering",
  "prototype-designs": "prototype",
};
const legacyService = {
  boat: "boat-design",
  greenhouse: "greenhouse",
  oilmessager: "oil-massager",
  perfumebottle: "perfume-bottle",
  marker: "retractable-marker",
  spampackaging: "spam-packaging",
  trimmer: "autofade-trimmer",
  waterbottlesleeves: "water-bottle-sleeves",
};
const legacyProject = {
  "water-bottle-sleeves": "water-bottle-sleeves",
  "boat-design": "boat-design",
};

export function legacyRedirect(path, search) {
  const work = path.match(/^\/work\/([^/]+)$/);
  if (work) {
    const project = new URLSearchParams(search).get("project");
    if (project) return `/portfolio/${legacyProject[project] ?? project}`;
    const cat = legacyCategory[decodeURIComponent(work[1])];
    return cat ? `/portfolio?category=${cat}` : "/portfolio";
  }
  const service = path.match(/^\/services\/([^/]+)$/);
  if (service) {
    // only the previous site's slugs; other /services/ URLs are real pages
    const slug = legacyService[decodeURIComponent(service[1])];
    if (slug) return `/portfolio/${slug}`;
  }
  return null;
}
