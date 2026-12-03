// ─────────────────────────────────────────────────────────────────────
// "From sketch to production" — products shown stage by stage, using the
// real working files: CAD wireframes, drawing sheets, prototype footage
// and photos of the finished units. Shown on /portfolio and at
// /portfolio/process/:slug. Media lives in /public/process.
//
// Keep captions to what the image or video actually shows.
// ─────────────────────────────────────────────────────────────────────

const PB = "/process/powerbank";
const CB = "/process/car-bin-compact";
const SB = "/process/car-bin-seat";

export const processStories = [
  {
    slug: "wooden-powerbank",
    project: "wooden-powerbank",
    title: "Wooden Power Bank",
    kicker: "Electronics · Enclosure",
    year: "2024",
    summary:
      "A power bank with a wooden body, taken from annotated CAD wireframes and drawing sheets, through the electronics and a first machined shell, to a laser-cut, finger-jointed final design.",
    cover: "/Wooden Power Bank/1.jpg",
    // Four thumbnails for the overview card, first stage → last
    strip: [
      { src: `${PB}/cad-2.jpg`, label: "Sketch" },
      { src: `${PB}/drawing.jpg`, label: "Drawing" },
      { src: `${PB}/prototype.jpg`, label: "Prototype" },
      { src: "/Wooden Power Bank/1.jpg", label: "Final" },
    ],
    stages: [
      {
        id: "sketch",
        label: "Sketch",
        title: "Thinking in wireframes",
        body: [
          "The form was worked out as a rounded, two-part shell — an upper and a lower half. Early wireframes were annotated by hand to place the button, the screws and the cell compartment before any detail went in.",
        ],
        media: [
          { src: `${PB}/cad-2.jpg`, caption: "Button and screw positions marked on the first wireframe" },
          { src: `${PB}/cad-5.jpg`, caption: "Cell compartment" },
          { src: `${PB}/cad-4.jpg`, caption: "Base" },
          { src: `${PB}/cad-3.jpg`, caption: "Upper and lower halves" },
        ],
      },
      {
        id: "drawings",
        label: "Drawings",
        title: "Views to build from",
        body: [
          "Both halves were laid out in side, front and top views on a drawing sheet, so the shell could be checked against the electronics and made.",
        ],
        media: [
          { src: `${PB}/drawing.jpg`, caption: "Drawing sheet — upper and lower part", wide: true },
          { src: `${PB}/cad-1.jpg`, caption: "Side, front and top views" },
        ],
      },
      {
        id: "internals",
        label: "Internals",
        title: "Designed around the electronics",
        body: [
          "The enclosure is sized around what goes inside: a pack of cylindrical lithium cells and the USB charging board with its LED indicators.",
        ],
        media: [
          { src: `${PB}/internals.mp4`, poster: `${PB}/internals.jpg`, caption: "Cell pack and charging board", portrait: true },
        ],
      },
      {
        id: "prototype",
        label: "Prototype",
        title: "V1.1 — the first wooden shell",
        body: [
          "The first enclosure was machined from solid wood, with cut-outs for the ports and a pocket inside for the electronics, to check the fit and how it feels in the hand.",
        ],
        media: [
          { src: `${PB}/prototype.mp4`, poster: `${PB}/prototype.jpg`, caption: "V1.1 wood enclosure", portrait: true },
        ],
      },
      {
        id: "iteration",
        label: "Iteration",
        title: "Flat panels, finger joints",
        body: [
          "The next version moved to flat sheet: wooden panels laser-cut with finger joints and assembled into a box — a simpler build than machining each shell from a solid block.",
        ],
        media: [{ src: `${PB}/lasercut.jpg`, caption: "Laser-cut, finger-jointed housing", portrait: true }],
      },
      {
        id: "final",
        label: "Final",
        title: "The final design",
        body: [
          "The finished design keeps the finger-jointed wooden body, with the USB ports set into one end.",
        ],
        media: [
          { src: "/Wooden Power Bank/1.jpg", caption: "Final design" },
          { src: "/Wooden Power Bank/2.jpg", caption: "Final design — second view" },
          { src: "/Wooden Power Bank/3.jpg", caption: "Final design — third view" },
          { src: "/Wooden Power Bank/Video 2.mp4", caption: "Final design in motion", portrait: true },
        ],
      },
    ],
    compare: {
      before: { src: `${PB}/cad-3.jpg`, label: "Wireframe" },
      after: { src: "/Wooden Power Bank/2.jpg", label: "Final" },
    },
  },
  {
    slug: "waterproof-trash-can",
    project: "waterproof-trash-can",
    title: "Cup-Holder Car Trash Can",
    kicker: "Automotive · Small bin",
    year: "2025",
    summary:
      "A small lidded bin that sits in a car's cup holder. It went from a concept render, to mock-ups in a real car interior, to a physical prototype tested in the car.",
    cover: "/Car Trash Can/small.png",
    strip: [
      { src: "/Car Trash Can/small.png", label: "Concept" },
      { src: `${CB}/in-car-1.jpg`, label: "Mock-up" },
      { src: `${CB}/print-test.jpg`, label: "Prototype" },
      { src: `${CB}/road-test.jpg`, label: "In the car" },
    ],
    stages: [
      {
        id: "concept",
        label: "Concept",
        title: "Concept render",
        body: [
          "The bin started as a 3D model: a slim cylinder with a lid, sized to drop into a cup holder.",
        ],
        media: [{ src: "/Car Trash Can/small.png", caption: "Concept render", wide: true }],
      },
      {
        id: "mock-up",
        label: "Mock-up",
        title: "Checking it in place",
        body: [
          "The model was placed into photos of a real car interior to judge its height and proportions next to the gear lever and console.",
        ],
        media: [
          { src: `${CB}/in-car-1.jpg`, caption: "In the cup holder" },
          { src: `${CB}/in-car-2.jpg`, caption: "Lid within reach" },
          { src: "/Car Trash Can/2.png", caption: "In-car view" },
        ],
      },
      {
        id: "prototype",
        label: "Prototype",
        title: "Tested in the car",
        body: [
          "A physical prototype was tried in the cup holder for fit, for how the lid opens, and for how easily it lifts out to be emptied.",
        ],
        media: [
          { src: `${CB}/print-test.mp4`, poster: `${CB}/print-test.jpg`, caption: "Fit test, May 2025", portrait: true },
          { src: `${CB}/road-test.mp4`, poster: `${CB}/road-test.jpg`, caption: "Lid and lift-out", portrait: true },
        ],
      },
    ],
    compare: {
      before: { src: "/Car Trash Can/small.png", label: "Concept" },
      after: { src: `${CB}/road-test.jpg`, label: "Prototype" },
    },
  },
  {
    slug: "seat-back-car-bin",
    project: "seat-back-car-bin",
    title: "Hanging Car Trash Bin",
    kicker: "Automotive · Large bin",
    year: "2025",
    summary:
      "The larger sibling of the cup-holder bin: it hangs on an adjustable strap. The concept render became a finished unit with a soft fabric cover over a rigid liner.",
    cover: "/Car Trash Can/image.png",
    strip: [
      { src: "/Car Trash Can/image.png", label: "Concept" },
      { src: `${SB}/unit-1.jpg`, label: "Unit" },
      { src: `${SB}/unit-2.jpg`, label: "Strap" },
      { src: `${SB}/production.jpg`, label: "Walkaround" },
    ],
    stages: [
      {
        id: "concept",
        label: "Concept",
        title: "Concept render",
        body: [
          "A rectangular bin with a textured finish and straps to hang it inside the car, instead of taking up floor space.",
        ],
        media: [{ src: "/Car Trash Can/image.png", caption: "Concept render" }],
      },
      {
        id: "made",
        label: "Made",
        title: "The finished unit",
        body: [
          "The made version has a soft black fabric cover over a rigid inner liner, and an adjustable strap with clip hooks for hanging it in the car.",
        ],
        media: [
          { src: `${SB}/unit-1.jpg`, caption: "Fabric-covered body", portrait: true },
          { src: `${SB}/unit-2.jpg`, caption: "Strap and clip hooks", portrait: true },
          { src: `${SB}/unit-3.jpg`, caption: "Open top and strap", portrait: true },
        ],
      },
      {
        id: "walkaround",
        label: "Walkaround",
        title: "A closer look",
        body: ["A short walkaround of the finished unit — the opening, the liner and the strap."],
        media: [
          { src: `${SB}/production.mp4`, poster: `${SB}/production.jpg`, caption: "Finished unit, May 2025", portrait: true },
        ],
      },
    ],
    compare: {
      before: { src: "/Car Trash Can/image.png", label: "Concept" },
      after: { src: `${SB}/unit-1.jpg`, label: "Made" },
    },
  },
];

export const getProcessStory = (slug) => processStories.find((s) => s.slug === slug);
