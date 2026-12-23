// ─────────────────────────────────────────────────────────────────────
// Service pages: /services and /services/:slug
// Each page answers one kind of search ("prototype design service",
// "injection moulding design", …), so keep one topic per page.
// Only describe work the studio really offers.
// Plain JS only: tools/prerender.mjs imports this in Node.
// ─────────────────────────────────────────────────────────────────────

export const services = [
  {
    slug: "product-design",
    title: "Product Design",
    text: "From a rough idea or brief to a resolved product: research, sketching, form development and ergonomics for consumer products.",
    h1: "Industrial and product design for consumer products",
    seoTitle: "Consumer Product Design Services | Dfabrio",
    seoDescription:
      "Industrial and product design for startups and consumer brands. Research, sketching, form and ergonomics, resolved into a product that can be manufactured.",
    intro:
      "We take a rough idea, a sketch or a written brief and turn it into a resolved product: one that looks right, feels right in the hand and can be made at the price it needs to hit.",
    includes: [
      ["Research and brief", "Who uses the product, where it lives, what it must cost and how it will be made, agreed before anything is drawn."],
      ["Sketching and concepts", "Quick hand sketches to explore many directions, then two or three developed properly for you to choose from."],
      ["Form and ergonomics", "Proportion, grip, balance and controls, checked at full size with printed models."],
      ["Colour, material and finish", "Materials and surface finishes chosen for how they look, wear and mould."],
    ],
    deliverables: ["Concept sketches", "3D CAD model", "Colour, material and finish specification", "Presentation renders"],
    projects: ["autofade-trimmer", "heated-hair-brush", "miswak-holder"],
    caseStudy: "heated-boar-bristle-brush",
    faqs: [
      ["Can you start from just an idea?", "Yes. A short description of the product and the problem it solves is enough. Sketches, photos or reference products help, but none of them are required."],
      ["Do you design products for a specific manufacturer?", "Yes. We design for the process your factory uses, and can support the hand-over to your toolmaker or manufacturer."],
    ],
  },
  {
    slug: "engineering-dfm",
    title: "Engineering & DFM",
    text: "Production-minded CAD with wall thickness, draft, parting lines, snap-fits and tolerances engineered in from the start.",
    h1: "Mechanical engineering and design for manufacturing",
    seoTitle: "Design for Manufacturing (DFM) & CAD Services | Dfabrio",
    seoDescription:
      "Mechanical CAD and design for manufacturing (DFM) for plastic, sheet metal and assembled products: tolerances, draft, wall thickness, drawings and BOM.",
    intro:
      "Good-looking CAD is not the same as a part a factory can make. We engineer wall thickness, draft, parting lines, fits and assembly from day one, so tooling is a review and not a redesign.",
    includes: [
      ["Mechanical CAD", "Full assemblies with mechanisms, fasteners and off-the-shelf components modelled at their real dimensions."],
      ["DFM review", "Existing CAD checked for undercuts, sink, thin walls, tight corners and expensive tooling actions."],
      ["Tolerances and fits", "Clearance for moving parts and tight fits only where they matter, written on the drawing."],
      ["Drawing pack and BOM", "Dimensioned drawings and a bill of materials your supplier can quote from."],
    ],
    deliverables: ["STEP and native CAD files", "Dimensioned drawings", "Bill of materials", "DFM notes for your manufacturer"],
    projects: ["retractable-marker", "water-bottle-sleeves", "laser-cutting-sheet-metal"],
    caseStudy: "capless-marker",
    faqs: [
      ["What is design for manufacturing (DFM)?", "DFM means shaping each part around the process that will make it. For a moulded part that covers even walls, draft angles, sensible parting lines and as few tooling actions as possible, which lowers tool cost and avoids defects."],
      ["Can you review CAD that someone else made?", "Yes. Send a STEP file and tell us the intended process and quantity. We mark what will cause problems and suggest or make the changes."],
    ],
  },
  {
    slug: "prototyping",
    title: "Prototyping",
    text: "3D printed prototypes to test fit, mechanism, comfort and assembly, iterated until the product works in hand.",
    h1: "Product prototyping, from first print to working model",
    seoTitle: "Product Prototype Design & 3D Printing | Dfabrio",
    seoDescription:
      "Product prototype design for startups and inventors. 3D printed models and working prototypes that test fit, mechanism, comfort and assembly before tooling.",
    intro:
      "A prototype answers questions a screen cannot. We print, assemble and test early, then change the design until the mechanism, fit and feel are right, all before you spend money on tooling.",
    includes: [
      ["Form models", "Quick full-size prints to check scale, grip and proportion."],
      ["Mechanism prototypes", "Moving parts printed and tested for force, clearance and wear."],
      ["Working prototypes", "Printed housings combined with real motors, springs, sensors or electronics."],
      ["Test and iterate", "Each round is tested, the CAD is updated and the change is printed again."],
    ],
    deliverables: ["Print-ready files", "Prototype assembly", "Test findings and design changes", "Updated CAD for production"],
    projects: ["autofade-trimmer", "waterproof-trash-can", "golf-putting-tool"],
    caseStudy: "autofade-trimmer",
    faqs: [
      ["Do I need a prototype before manufacturing?", "For almost any product with moving parts, a grip or an assembly, yes. A printed prototype costs far less than changing a finished mould."],
      ["Can a prototype include electronics?", "Yes. We build housings around proven off-the-shelf components such as motors, sensors, batteries and controller boards."],
    ],
  },
  {
    slug: "injection-moulding-design",
    title: "Injection Moulding Support",
    text: "Mould-ready part design and a clear hand-over pack for your toolmaker: drawings, bill of materials and specifications.",
    h1: "Injection moulding part and mould design",
    seoTitle: "Injection Moulding Design & Mould-Ready CAD | Dfabrio",
    seoDescription:
      "Plastic part design for injection moulding (injection molding): draft, wall thickness, parting lines, snap-fits and a clear hand-over pack for your toolmaker.",
    intro:
      "Injection moulding (or injection molding) rewards parts that were designed for it. We prepare plastic parts for simple, reliable tools and give your toolmaker a hand-over pack that leaves little to guess.",
    includes: [
      ["Mould-ready parts", "Uniform walls, ribs, bosses and draft on every face, with undercuts designed out where possible."],
      ["Parting line and gate planning", "Split lines and gate marks placed where the user will not see them."],
      ["Snap-fits and assembly", "Fewer screws and fewer parts, for faster and cheaper assembly."],
      ["Toolmaker hand-over", "CAD, drawings and specifications, with support while the toolmaker reviews them."],
    ],
    deliverables: ["Mould-ready STEP files", "Part drawings with critical dimensions", "Material and finish specification", "Bill of materials"],
    projects: ["water-flosser-mold", "retractable-marker", "injection-molding-paintbrush"],
    caseStudy: "capless-marker",
    faqs: [
      ["What makes a part ready for injection moulding?", "Even wall thickness, draft on faces that leave the mould, radiused internal corners, planned parting lines and tolerances that suit the material. If a part has those, a toolmaker can quote it quickly."],
      ["Do you work with my toolmaker directly?", "Yes. We support the hand-over and answer the toolmaker's questions so the design intent survives into steel."],
    ],
  },
  {
    slug: "3d-product-rendering",
    title: "3D Rendering & Animation",
    text: "Photoreal Blender renders and product animation for launches, crowdfunding pages, investor decks and e-commerce listings.",
    h1: "Photorealistic 3D product rendering and animation",
    seoTitle: "3D Product Rendering & Animation Services | Dfabrio",
    seoDescription:
      "Photorealistic 3D product rendering and animation in Blender for launches, crowdfunding campaigns, investor decks, Amazon and e-commerce listings.",
    intro:
      "Show the product before it exists. We build studio-quality images and animation from your CAD, so you can launch, pitch or list a product without waiting for the first production run.",
    includes: [
      ["Studio product renders", "Clean hero shots with controlled lighting and realistic materials."],
      ["Detail and exploded views", "Close-ups and exploded assemblies that explain how the product works."],
      ["Lifestyle scenes", "The product placed in the room, car or setting where it will be used."],
      ["Product animation", "Short films that show the mechanism, assembly or key feature."],
    ],
    deliverables: ["High-resolution stills", "Web-ready image set", "Animation files", "Extra angles on request"],
    projects: ["boat-design", "spam-packaging", "greenhouse"],
    caseStudy: null,
    faqs: [
      ["What do you need to render my product?", "A CAD file such as STEP is ideal. If you do not have one, we can model the product from drawings, photos or a sample."],
      ["Can renders be used for a crowdfunding campaign?", "Yes, as long as the campaign follows the platform's rules. Many platforms ask you to show a working prototype as well, and we can help with that too."],
    ],
  },
  {
    slug: "packaging-design",
    title: "Packaging Design",
    text: "Structural and visual packaging concepts, rendered and ready for print and production.",
    h1: "Structural and visual packaging design",
    seoTitle: "Product Packaging Design Services | Dfabrio",
    seoDescription:
      "Product packaging design for consumer brands: structure, graphics and flat patterns prepared for die-cutting and print, with photoreal renders to approve.",
    intro:
      "Packaging has to protect the product, sell it on a shelf and fold up quickly on a line. We design the structure and the graphics together, then render the result so you can approve it before printing.",
    includes: [
      ["Structure", "Folding cartons, pouches and caps shaped around the product."],
      ["Graphics", "Artwork that keeps the brand clear at shelf distance and in a thumbnail."],
      ["Production flat patterns", "Layouts planned for die-cutting, low waste and easy folding."],
      ["Packaging renders", "Photoreal images for approval, retailers and online listings."],
    ],
    deliverables: ["Structural design", "Flat pattern for die-cutting", "Print-ready artwork", "Packaging renders"],
    projects: ["spam-packaging", "perfume-bottle"],
    caseStudy: null,
    faqs: [
      ["Can you design the product and its packaging together?", "Yes, and it usually works better. The pack can be sized, protected and opened around the product from the start."],
      ["Will the files be ready for my printer?", "Yes. We prepare flat patterns and artwork for the printing and cutting process your supplier uses."],
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// Services that apply to a project: pages that feature it first, then the
// ones that suit its discipline. Used for links on project pages.
const byCategory = {
  manufacturing: ["engineering-dfm", "injection-moulding-design"],
  rendering: ["3d-product-rendering"],
  prototype: ["product-design", "prototyping"],
};
export function servicesFor(project) {
  const slugs = [
    ...services.filter((s) => s.projects.includes(project.slug)).map((s) => s.slug),
    ...(byCategory[project.category] ?? []),
  ];
  return [...new Set(slugs)].slice(0, 3).map(getService);
}
