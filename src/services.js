// ─────────────────────────────────────────────────────────────────────
// Service pages: /services and /services/:slug
// Each page answers one kind of search ("prototype design service",
// "injection moulding design", …), so keep one topic per page.
// Only describe work the studio really offers.
//   main: true  the six services on the home page and /services, shown by `word`
//   tagline     big line at the top of the page: [plain, coloured]
//   includes    [title, text, image]
//   projects    work that used this service (also linked from those projects)
//   showcase    portfolio pieces shown when no project used the service yet
//   related     more detailed service pages to link to
// Plain JS only: tools/prerender.mjs imports this in Node.
// ─────────────────────────────────────────────────────────────────────

export const services = [
  {
    slug: "product-design",
    main: true,
    word: "Design",
    tagline: ["From loose sketch to ", "finished form"],
    title: "Product Design",
    text: "From a rough idea or brief to a resolved product: research, sketching, form development and ergonomics for consumer products.",
    h1: "Industrial and product design for consumer products",
    seoTitle: "Consumer Product Design Services | Dfabrio",
    seoDescription:
      "Industrial and product design for startups and consumer brands. Research, sketching, form and ergonomics, resolved into a product that can be manufactured.",
    intro:
      "We take a rough idea, a sketch or a written brief and turn it into a resolved product: one that looks right, feels right in the hand and can be made at the price it needs to hit.",
    includes: [
      ["Research and brief", "Who uses the product, where it lives, what it must cost and how it will be made, agreed before anything is drawn.", "/web/process-powerbank-cad-2.jpg"],
      ["Sketching and concepts", "Quick hand sketches to explore many directions, then two or three developed properly for you to choose from.", "/web/quantum.jpg"],
      ["Form and ergonomics", "Proportion, grip, balance and controls, checked at full size with printed models.", "/studio/autofade-hair-trimmer-in-hand-tall.jpg"],
      ["Colour, material and finish", "Materials and surface finishes chosen for how they look, wear and mould.", "/studio/brush-1.jpg"],
      ["Patent drawings", "Clear line drawings and technical descriptions prepared for your patent attorney or filing agent. We support the filing; legal advice stays with them.", "/web/brush-drawings.jpg"],
    ],
    deliverables: ["Concept sketches", "3D CAD model", "Colour, material and finish specification", "Presentation renders"],
    projects: ["autofade-trimmer", "heated-hair-brush", "miswak-holder"],
    related: ["engineering-dfm", "electronics-design", "3d-product-rendering"],
    caseStudy: "heated-boar-bristle-brush",
    faqs: [
      ["Can you start from just an idea?", "Yes. A short description of the product and the problem it solves is enough. Sketches, photos or reference products help, but none of them are required."],
      ["Do you design products for a specific manufacturer?", "Yes. We design for the process your factory uses, and can support the hand-over to your toolmaker or manufacturer."],
    ],
  },
  {
    slug: "prototyping",
    main: true,
    word: "Prototype",
    tagline: ["Hold it. Test it. ", "Then tool it"],
    title: "Prototyping",
    text: "3D printed prototypes to test fit, mechanism, comfort and assembly, iterated until the product works in hand.",
    h1: "Product prototyping, from first print to working model",
    seoTitle: "Product Prototype Design & 3D Printing | Dfabrio",
    seoDescription:
      "Product prototype design for startups and inventors. 3D printed models and working prototypes that test fit, mechanism, comfort and assembly before tooling.",
    intro:
      "A prototype answers questions a screen cannot. We print, assemble and test early, then change the design until the mechanism, fit and feel are right, all before you spend money on tooling.",
    includes: [
      ["Form models", "Quick full-size prints to check scale, grip and proportion.", "/web/nexus.jpg"],
      ["Mechanism prototypes", "Moving parts printed and tested for force, clearance and wear.", "/web/process-powerbank-lasercut.jpg"],
      ["Working prototypes", "Printed housings combined with real motors, springs, sensors or electronics.", "/web/process-powerbank-internals.jpg"],
      ["Test and iterate", "Each round is tested, the CAD is updated and the change is printed again.", "/web/process-car-bin-compact-road-test.jpg"],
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
    slug: "manufacturing-support",
    main: true,
    word: "Manufacture",
    tagline: ["From approved sample to ", "steady production"],
    title: "Manufacturing Support",
    text: "Supplier search, component sourcing, sample reviews and quality checks, so the product that ships matches the one you approved.",
    h1: "Manufacturing support for new consumer products",
    seoTitle: "Product Manufacturing Support & Sourcing | Dfabrio",
    seoDescription:
      "Product manufacturing support for startups: supplier search, component sourcing, sample reviews, quality checks and cost reduction, led by design engineers.",
    intro:
      "Finished files still have to become finished products. We help you choose a manufacturer, compare quotes, review samples and set the quality checks, with the engineers who know the design on your side of the table.",
    includes: [
      ["Supplier search and comparison", "Manufacturers shortlisted against your process, material, quantity and budget, with their quotes laid out side by side.", "/web/water-flosser-mold-design-1.jpg"],
      ["Material and component sourcing", "Motors, fasteners, batteries and raw materials specified with alternatives, so one missing part does not stop the run.", "/web/process-powerbank-internals.jpg"],
      ["Sample and first article review", "Early samples measured against the drawings, with a clear list of what passes and what must change.", "/web/process-car-bin-seat-unit-1.jpg"],
      ["Assembly and quality plan", "Assembly steps, inspection points and accept or reject limits written down before the first batch.", "/studio/trimmer-1.jpg"],
      ["Unit cost reduction", "Fewer parts, simpler tooling and lighter walls where the product can take it.", "/studio/wall-mounted-oil-sprayer-brass-nozzles.jpg"],
    ],
    deliverables: ["Supplier shortlist and quote comparison", "Sourced bill of materials", "Sample review report", "Quality checklist"],
    showcase: ["seat-back-car-bin", "water-flosser-mold", "laser-cutting-sheet-metal"],
    related: ["engineering-dfm", "injection-moulding-design"],
    caseStudy: "capless-marker",
    faqs: [
      ["Do you manufacture the product yourselves?", "No. We are a design and engineering studio. We prepare the files, help you choose a manufacturer and support you through samples and the first production run."],
      ["Can you help if I already have a factory?", "Yes. We can review samples, answer technical questions and update the CAD and drawings so your factory has what it needs."],
      ["How can I lower the cost of making my product?", "Most of the cost is set by the design: the number of parts, the tooling, the material and the assembly time. We review each of those and suggest changes with their effect on the product."],
    ],
  },
  {
    slug: "branding",
    main: true,
    word: "Branding",
    tagline: ["A name and a look ", "people remember"],
    title: "Product Branding",
    text: "Naming, logo, guidelines, packaging and store design that make a new product look like an established brand.",
    h1: "Branding for physical products",
    seoTitle: "Product Branding & Logo Design for Startups | Dfabrio",
    seoDescription:
      "Product branding for startups and consumer brands: naming, logo design, brand guidelines, packaging and online store design, matched to the product itself.",
    intro:
      "Your product, its box and its shop page should clearly belong together. We design the brand next to the product, so the colours, materials and message agree everywhere a customer meets them.",
    includes: [
      ["Product naming", "Short, sayable names checked for obvious conflicts and domain availability before you commit. A trademark attorney should confirm the final choice.", "/studio/brush-1.jpg"],
      ["Logo and identity", "A mark that still works when it is moulded into plastic, laser engraved or shown as a tiny icon.", "/web/process-powerbank-brand.jpg"],
      ["Brand guidelines", "Colours, type, spacing and tone of voice in one document any printer or marketer can follow.", "/web/spampackgingdesign-close-up.jpg"],
      ["Packaging", "Structure and graphics that carry the identity from the shelf to the unboxing.", "/web/spampackgingdesign-logo-of-the-cap-facing-forward.jpg"],
      ["Online store design", "Product pages planned around the questions buyers ask, with images and copy to answer them.", "/studio/perfume-3.jpg"],
    ],
    deliverables: ["Logo files for print and screen", "Brand guidelines", "Packaging artwork", "Store page designs"],
    showcase: ["spam-packaging", "wooden-powerbank", "perfume-bottle"],
    related: ["packaging-design", "3d-product-rendering"],
    caseStudy: null,
    faqs: [
      ["When should branding start?", "Ideally while the product is still being designed. The logo position, colours and finish all affect tooling, so deciding them early avoids changes later."],
      ["Can you brand a product that is already made?", "Yes. We can build the identity, packaging and store pages around the existing product, and suggest finish changes for the next batch."],
    ],
  },
  {
    slug: "product-marketing",
    main: true,
    word: "Marketing",
    tagline: ["Put it in front of the ", "right people"],
    title: "Product Marketing",
    text: "Audience research, launch planning, product content, social media and paid ads for new consumer products.",
    h1: "Product marketing and launch support",
    seoTitle: "Product Launch Marketing for Consumer Brands | Dfabrio",
    seoDescription:
      "Product launch marketing for consumer products: audience research, positioning, launch planning, product images and video, social media and paid ads.",
    intro:
      "A good product still needs to be found and understood. We work out who it is for, what to say to them and where to say it, then make the images, video and ads that carry the message.",
    includes: [
      ["Market and audience research", "Who already buys in this category, what they pay, what they complain about and where your product is different.", "/web/car-trash-can-2.jpg"],
      ["Positioning and message", "One clear reason to buy, and the proof behind it, used the same way on every page and post.", "/studio/retractable-marker-in-hand.jpg"],
      ["Launch plan", "What happens before, during and after launch day, with dates, channels and an owner for each task.", "/web/golf-pudding-practice-tool-3.jpg"],
      ["Product images and video", "Renders, animation and short clips sized for your store, Amazon listing, ads and social channels.", "/studio/wall-mounted-oil-sprayer-in-use-tall.jpg"],
      ["Social media content", "A content plan with ready-made posts that show the product being used, not only the packshot.", "/web/spampackgingdesign-screenshot-2025-09-15-054011.jpg"],
      ["Paid ads", "Meta and Google campaigns set up around one goal, tested in small steps and reported in plain numbers.", "/studio/autofade-hair-trimmer-hero.jpg"],
    ],
    deliverables: ["Audience and competitor summary", "Launch plan", "Image and video set", "Ad campaigns and reports"],
    showcase: ["autofade-trimmer", "spam-packaging", "perfume-bottle"],
    related: ["3d-product-rendering"],
    caseStudy: null,
    faqs: [
      ["Can marketing start before the product is manufactured?", "Yes. Photoreal renders and a working prototype are enough to build a page, collect interest and test which message works."],
      ["Do you guarantee sales?", "No, and be careful with anyone who does. We plan, launch and measure the campaign, then change what is not working based on the results."],
    ],
  },
  {
    slug: "crowdfunding",
    main: true,
    word: "Crowdfunding",
    tagline: ["Give backers a reason to ", "believe in it"],
    title: "Crowdfunding Campaigns",
    text: "Kickstarter and Indiegogo campaigns prepared end to end: prototype, page, visuals, reward tiers and pre-launch audience.",
    h1: "Kickstarter and Indiegogo campaign support",
    seoTitle: "Kickstarter & Indiegogo Campaign Support | Dfabrio",
    seoDescription:
      "Crowdfunding campaign support for physical products: prototype, Kickstarter or Indiegogo page design, renders, demo video, reward tiers and pre-launch plan.",
    intro:
      "Backers support products they understand and teams they trust. We prepare the prototype, the page, the visuals and the numbers together, so the promise you make is one you can manufacture.",
    includes: [
      ["Campaign plan", "Funding goal, timeline and pre-launch milestones worked out from real unit and tooling costs.", "/web/process-powerbank-cad-2.jpg"],
      ["Campaign page and copy", "A page that explains the product in the first screen and answers doubts further down.", "/web/child-infant-chair-1.jpg"],
      ["Renders and animation", "Hero images, exploded views and colour options that match the product you will make.", "/studio/trimmer-1.jpg"],
      ["Demo video", "A short film that shows the working prototype doing the thing it promises.", "/web/process-car-bin-compact-road-test.jpg"],
      ["Reward tiers", "Early bird, single and multi-pack tiers priced with tooling, fees and shipping included.", "/web/spampackgingdesign-logo-of-the-cap-facing-forward.jpg"],
      ["Pre-launch audience", "A sign-up page, email sequence and ads that gather interested people before day one.", "/studio/retractable-marker-extended-retracted-tall.jpg"],
    ],
    deliverables: ["Campaign plan and budget", "Page design and copy", "Render and video set", "Reward tier pricing"],
    showcase: ["smart-infant-chair", "autofade-trimmer", "golf-putting-tool"],
    related: ["3d-product-rendering", "prototyping"],
    caseStudy: null,
    faqs: [
      ["Do I need a prototype to launch on Kickstarter?", "For a physical product, yes. Kickstarter asks creators to show a working prototype and does not allow renders that misrepresent it. We can build the prototype and the visuals together."],
      ["Can you promise my campaign will be funded?", "No one can. We can make sure the product is feasible, the page is clear and an audience is waiting, which are the parts you control."],
    ],
  },
  {
    slug: "engineering-dfm",
    word: "Engineering",
    tagline: ["Engineered to be ", "built, not redrawn"],
    title: "Engineering & DFM",
    text: "Production-minded CAD with wall thickness, draft, parting lines, snap-fits and tolerances engineered in from the start.",
    h1: "Mechanical engineering and design for manufacturing",
    seoTitle: "Design for Manufacturing (DFM) & CAD Services | Dfabrio",
    seoDescription:
      "Mechanical CAD and design for manufacturing (DFM) for plastic, sheet metal and assembled products: tolerances, draft, wall thickness, drawings and BOM.",
    intro:
      "Good-looking CAD is not the same as a part a factory can make. We engineer wall thickness, draft, parting lines, fits and assembly from day one, so tooling is a review and not a redesign.",
    includes: [
      ["Mechanical CAD", "Full assemblies with mechanisms, fasteners and off-the-shelf components modelled at their real dimensions.", "/studio/trimmer-1.jpg"],
      ["DFM review", "Existing CAD checked for undercuts, sink, thin walls, tight corners and expensive tooling actions.", "/web/water-flosser-mold-design-2.jpg"],
      ["Tolerances and fits", "Clearance for moving parts and tight fits only where they matter, written on the drawing.", "/studio/autofade-hair-trimmer-blade-detail-tall.jpg"],
      ["Drawing pack and BOM", "Dimensioned drawings and a bill of materials your supplier can quote from.", "/web/process-powerbank-drawing.jpg"],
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
    slug: "electronics-design",
    word: "Electronics",
    tagline: ["The board and the body, ", "designed together"],
    title: "Electronics & PCB Design",
    text: "Schematics, PCB layout, component selection and firmware, developed alongside the enclosure they have to fit.",
    h1: "Electronics and PCB design for consumer products",
    seoTitle: "PCB & Electronic Product Design Services | Dfabrio",
    seoDescription:
      "Electronic product design for consumer devices: schematics, PCB layout, component selection, firmware and enclosure design developed together by one team.",
    intro:
      "Boards and housings fail when they are designed apart. We plan the circuit, battery, connectors and controls with the enclosure, so everything fits, stays cool and can be assembled.",
    includes: [
      ["Architecture and components", "The sensors, motors, battery and controller chosen for the job, the price and long-term supply.", "/web/process-powerbank-internals.jpg"],
      ["Schematic and PCB layout", "Boards shaped around the enclosure, with connectors and buttons where the user expects them.", "/web/process-powerbank-cad-4.jpg"],
      ["Firmware", "The logic behind buttons, displays, sensors and charging, tested on real hardware.", "/studio/autofade-hair-trimmer-top-view-tall.jpg"],
      ["Enclosure integration", "Mounting, cable routes, sealing and heat worked out in the same CAD assembly.", "/web/wooden-power-bank-2.jpg"],
    ],
    deliverables: ["Schematics", "PCB layout and Gerber files", "Component list", "Firmware and test notes"],
    showcase: ["wooden-powerbank", "autofade-trimmer", "smart-infant-chair"],
    caseStudy: "autofade-trimmer",
    faqs: [
      ["Do I need a custom PCB for my first prototype?", "Usually not. Off-the-shelf boards prove the idea faster and cheaper. A custom board makes sense once the function and size are settled."],
      ["Do you handle certification?", "We design with common requirements in mind and prepare the technical files. The testing itself is done by an accredited laboratory."],
    ],
  },
  {
    slug: "injection-moulding-design",
    word: "Moulding",
    tagline: ["Parts your toolmaker will ", "thank you for"],
    title: "Injection Moulding Support",
    text: "Mould-ready part design and a clear hand-over pack for your toolmaker: drawings, bill of materials and specifications.",
    h1: "Injection moulding part and mould design",
    seoTitle: "Injection Moulding Design & Mould-Ready CAD | Dfabrio",
    seoDescription:
      "Plastic part design for injection moulding (injection molding): draft, wall thickness, parting lines, snap-fits and a clear hand-over pack for your toolmaker.",
    intro:
      "Injection moulding (or injection molding) rewards parts that were designed for it. We prepare plastic parts for simple, reliable tools and give your toolmaker a hand-over pack that leaves little to guess.",
    includes: [
      ["Mould-ready parts", "Uniform walls, ribs, bosses and draft on every face, with undercuts designed out where possible.", "/web/water-flosser-mold-design-4.jpg"],
      ["Parting line and gate planning", "Split lines and gate marks placed where the user will not see them.", "/studio/retractable-marker-extended-retracted-tall.jpg"],
      ["Snap-fits and assembly", "Fewer screws and fewer parts, for faster and cheaper assembly.", "/web/process-powerbank-cad-3.jpg"],
      ["Toolmaker hand-over", "CAD, drawings and specifications, with support while the toolmaker reviews them.", "/web/golf-pudding-practice-tool-drawing.jpg"],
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
    word: "Rendering",
    tagline: ["See it ", "before it exists"],
    title: "3D Rendering & Animation",
    text: "Photoreal Blender renders and product animation for launches, crowdfunding pages, investor decks and e-commerce listings.",
    h1: "Photorealistic 3D product rendering and animation",
    seoTitle: "3D Product Rendering & Animation Services | Dfabrio",
    seoDescription:
      "Photorealistic 3D product rendering and animation in Blender for launches, crowdfunding campaigns, investor decks, Amazon and e-commerce listings.",
    intro:
      "Show the product before it exists. We build studio-quality images and animation from your CAD, so you can launch, pitch or list a product without waiting for the first production run.",
    includes: [
      ["Studio product renders", "Clean hero shots with controlled lighting and realistic materials.", "/studio/perfume-1.jpg"],
      ["Detail and exploded views", "Close-ups and exploded assemblies that explain how the product works.", "/studio/trimmer-1.jpg"],
      ["Lifestyle scenes", "The product placed in the room, car or setting where it will be used.", "/web/greenhouse-design-2.jpg"],
      ["Product animation", "Short films that show the mechanism, assembly or key feature.", "/web/boatdesign-image-4.jpg"],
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
    word: "Packaging",
    tagline: ["The first thing they ", "get to open"],
    title: "Packaging Design",
    text: "Structural and visual packaging concepts, rendered and ready for print and production.",
    h1: "Structural and visual packaging design",
    seoTitle: "Product Packaging Design Services | Dfabrio",
    seoDescription:
      "Product packaging design for consumer brands: structure, graphics and flat patterns prepared for die-cutting and print, with photoreal renders to approve.",
    intro:
      "Packaging has to protect the product, sell it on a shelf and fold up quickly on a line. We design the structure and the graphics together, then render the result so you can approve it before printing.",
    includes: [
      ["Structure", "Folding cartons, pouches and caps shaped around the product.", "/web/spampackgingdesign-close-up.jpg"],
      ["Graphics", "Artwork that keeps the brand clear at shelf distance and in a thumbnail.", "/web/spampackgingdesign-logo-of-the-cap-facing-forward.jpg"],
      ["Production flat patterns", "Layouts planned for die-cutting, low waste and easy folding.", "/web/process-powerbank-cad-1.jpg"],
      ["Packaging renders", "Photoreal images for approval, retailers and online listings.", "/web/spampackgingdesign-showing-off-the-jerky.jpg"],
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
export const mainServices = services.filter((s) => s.main);
export const detailServices = services.filter((s) => !s.main);
// Portfolio pieces to show on a service page
export const workFor = (s) => s.projects ?? s.showcase ?? [];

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
    ...services.filter((s) => s.projects?.includes(project.slug)).map((s) => s.slug),
    ...(byCategory[project.category] ?? []),
  ];
  return [...new Set(slugs)].slice(0, 3).map(getService);
}
