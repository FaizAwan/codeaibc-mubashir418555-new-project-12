// Demo product catalogue for Pith. Replace with a real API when a backend exists.
const PRODUCTS = [
  { id: "p1", name: "Aran Three-Seat Sofa", cat: "sofas", price: 68900, tag: "Bestseller",
    desc: "A deep, low sofa on a kiln-dried oak base, wrapped in stonewashed linen that softens with every year. Cushions are feather-wrapped foam — supportive but never stiff.",
    specs: { Material: "Oak frame, linen upholstery", Dimensions: "220 × 95 × 78 cm", "Seat depth": "62 cm", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p2", name: "Loam Lounge Chair", cat: "chairs", price: 24800, tag: "New",
    desc: "A sculpted lounge chair with a curved walnut back and woven cane detail. Reads beautifully from every angle, so it can float in the middle of a room.",
    specs: { Material: "Walnut, natural cane", Dimensions: "72 × 78 × 84 cm", Weight: "11 kg", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p3", name: "Mesa Dining Table", cat: "tables", price: 54500, tag: "",
    desc: "Seats six comfortably, eight in a pinch. Solid teak top with a hand-planed edge and tapered legs. The finish is food-safe hardwax oil.",
    specs: { Material: "Solid teak", Dimensions: "200 × 95 × 75 cm", "Top thickness": "4 cm", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1533090481720-856c8e3f1f8e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p4", name: "Hollow Bookshelf", cat: "storage", price: 32900, tag: "",
    desc: "Open shelving in powder-coated steel and oak veneer, designed to hold records, books and the things in between. Anchors to the wall with the included kit.",
    specs: { Material: "Steel, oak veneer", Dimensions: "180 × 34 × 190 cm", Shelves: "5, adjustable", Warranty: "5 years" },
    images: [
      "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p5", name: "Field Coffee Table", cat: "tables", price: 18900, tag: "",
    desc: "A low, generous table in solid mango wood with a live-edge natural top. Every piece has slightly different grain — that's the point.",
    specs: { Material: "Solid mango wood", Dimensions: "120 × 60 × 38 cm", Finish: "Natural hardwax oil", Warranty: "5 years" },
    images: [
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p6", name: "Vera Bed Frame", cat: "storage", price: 47600, tag: "Bestseller",
    desc: "Upholstered headboard in oatmeal bouclé over a solid pine frame. Optional under-bed drawers hide the mess without a second thought.",
    specs: { Material: "Pine frame, bouclé upholstery", Sizes: "Queen, King", Storage: "Optional 2 drawers", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p7", name: "Oda Side Chair (Pair)", cat: "chairs", price: 15600, tag: "",
    desc: "Stackable, light and quietly shapely. Steam-bent ash with a paper-cord woven seat that moulds to you over time. Sold as a pair.",
    specs: { Material: "Steam-bent ash, paper cord", Dimensions: "48 × 52 × 80 cm", Quantity: "2 chairs", Warranty: "5 years" },
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p8", name: "Tern Writing Desk", cat: "tables", price: 28900, tag: "New",
    desc: "A compact desk with two soft-close drawers and a cable pass-through at the back. Sized for real rooms, not showrooms.",
    specs: { Material: "Oak, brass fittings", Dimensions: "120 × 55 × 74 cm", Drawers: "2, soft-close", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1518455027359-f9f0478c9c05?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p9", name: "Bessel Sideboard", cat: "storage", price: 39800, tag: "",
    desc: "Reeded oak doors over a low, wide body. Push-to-open, no handles to catch a hip on. Scaled for dining rooms and long hallways.",
    specs: { Material: "Reeded oak", Dimensions: "180 × 45 × 75 cm", Interior: "2 adjustable shelves", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1554295405-abb8fd54f153?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p10", name: "Nook Accent Chair", cat: "chairs", price: 21500, tag: "Sale",
    desc: "A rounded reading chair in olive cotton twill with a solid beech swivel base. Small footprint, big comfort.",
    specs: { Material: "Beech base, cotton twill", Dimensions: "76 × 76 × 82 cm", Swivel: "360°", Warranty: "5 years" },
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p11", name: "Ridge Nightstand", cat: "storage", price: 12400, tag: "",
    desc: "One drawer, one shelf, oak all the way through. Sized to sit flush beside most bed frames at 52 cm tall.",
    specs: { Material: "Solid oak", Dimensions: "45 × 38 × 52 cm", Storage: "1 drawer, 1 shelf", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16c93c?auto=format&fit=crop&w=900&q=80"
    ] },
  { id: "p12", name: "Cove Daybed", cat: "sofas", price: 58900, tag: "",
    desc: "Part sofa, part guest bed. A pine frame with a removable washable cover and a foam-fibre mattress that actually sleeps well.",
    specs: { Material: "Pine, cotton cover", Dimensions: "200 × 90 × 74 cm", Cover: "Removable, washable", Warranty: "10 years" },
    images: [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ] }
];