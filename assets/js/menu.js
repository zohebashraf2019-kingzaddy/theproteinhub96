/* =========================================================
   THE PROTEIN HUB — MENU DATA
   price: number in dollars, or null = "Ask" (confirmed by DM/text)
   options: [{label, price}] for pack sizes
   ========================================================= */
window.PH_MENU = {
  categories: [
    { id: "december", label: "🎄 December", short: "December Specials" },
    { id: "shakes", label: "Protein Shakes", short: "Shakes" },
    { id: "teas", label: "Mega Energy Teas", short: "Teas" },
    { id: "coffee", label: "Protein Coffee", short: "Coffee" },
    { id: "treats", label: "Protein Treats", short: "Treats" },
    { id: "bowls", label: "Bowls", short: "Bowls" },
    { id: "wellness", label: "Wellness", short: "Wellness" }
  ],

  items: [
    /* ---------- DECEMBER SPECIALS ---------- */
    { id: "eggnog", cat: "december", name: "Eggnog Shake", price: 10, img: "assets/img/x-eggnog.webp",
      desc: "Creamy holiday eggnog protein shake topped with whipped cream & a dusting of spice.", tags: ["Seasonal", "Shake"] },
    { id: "santas-cc", cat: "december", name: "Santa's Cookies & Cream", price: 10, img: "assets/img/x-cookies.webp",
      desc: "Our cookies & cream protein shake dressed up for the holidays — cookie crumbles & whipped cream.", tags: ["Seasonal", "Shake"] },
    { id: "hot-choc-dec", cat: "december", name: "Hot Chocolate", price: 10, img: "assets/img/x-hotchoc.webp",
      desc: "Rich, warm protein hot chocolate for those cold Reno mornings.", tags: ["Seasonal", "Hot"] },
    { id: "grinch", cat: "december", name: "The Grinch", price: 12, img: "assets/img/x-grinch.webp",
      desc: "Mega energy tea — lemonade flavor with raspberry. Green, mean & delicious.", tags: ["Seasonal", "Energy"] },
    { id: "winter-wonderland", cat: "december", name: "Winter Wonderland", price: 12, img: "assets/img/x-winter.webp",
      desc: "Mega energy tea — coconut, pomegranate & cherry layered blue to midnight.", tags: ["Seasonal", "Energy"] },

    /* ---------- SHAKES ---------- */
    { id: "strawberry-cheesecake", cat: "shakes", name: "Strawberry Cheesecake", price: 10, img: "assets/img/strawberry-cheesecake.webp", pos: "center 75%",
      desc: "Café-style cheesecake shake with strawberry drizzle & whipped cream. Low sugar.", protein: "25g protein", tags: ["Fan fave"] },
    { id: "cookies-cream", cat: "shakes", name: "Cookies & Cream", price: 10, img: "assets/img/x-cookies.webp",
      desc: "Cookie-loaded protein shake, whipped cream & cookie pieces on top. Low sugar.", protein: "24g protein" },
    { id: "coffee-dream", cat: "shakes", name: "Coffee Dream", price: 10, img: "assets/img/m-shakes.webp", pos: "center 0%",
      desc: "Smooth coffee protein shake with caramel drizzle — dessert & a pick-me-up in one." },
    { id: "chocolate-banana", cat: "shakes", name: "Chocolate Banana", price: 10, img: "assets/img/fall-lineup.webp", pos: "center 70%",
      desc: "Real banana blended with chocolate protein & finished with a chocolate drizzle." },
    { id: "arroz-con-leche", cat: "shakes", name: "Arroz con Leche", price: 10, img: "assets/video/arroz-con-leche.jpg",
      desc: "Our newest flavor! Cinnamon-sweet rice pudding vibes in a protein shake.", tags: ["New"] },
    { id: "mango-shake", cat: "shakes", name: "Mango Strawberry Swirl", price: null, img: "assets/img/mango-shake.webp", pos: "center 85%",
      desc: "Tropical mango protein smoothie swirled with strawberry. Ask for today's price.", tags: ["Ask"] },

    /* ---------- TEAS ---------- */
    { id: "mango-tango", cat: "teas", name: "Mango Tango", price: 12, img: "assets/img/m-tea.webp",
      desc: "Loaded mega energy tea bursting with mango. ~200mg caffeine.", tags: ["Energy"] },
    { id: "michelada", cat: "teas", name: "Michelada", price: 12, img: "assets/img/m-tea.webp",
      desc: "Tangy, chili-rimmed loaded tea with lime — a Protein Hub signature. ~200mg caffeine.", tags: ["Energy", "Spicy"] },
    { id: "strawberry-blue-blast", cat: "teas", name: "Strawberry Blue Blast", price: 12, img: "assets/img/x-winter.webp",
      desc: "Strawberry & blue raspberry loaded tea. ~200mg caffeine.", tags: ["Energy"] },
    { id: "watermelon", cat: "teas", name: "Watermelon Mega Tea", price: 12, img: "assets/img/watermelon-tea.webp", pos: "center 50%",
      desc: "Refreshing watermelon + green tea energy with lime. Hydrating & delicious.", tags: ["Energy"] },
    { id: "dragon-fruit", cat: "teas", name: "Coconut & Dragon Fruit", price: 12, img: "assets/img/dragonfruit-tea.webp", pos: "center 72%",
      desc: "Creamy coconut & dragon fruit mega energy tea with B12 & collagen. ~120mg caffeine.", tags: ["Energy", "B12 + Collagen"] },
    { id: "energy-hot-tea", cat: "teas", name: "Energy Hot Tea", price: null, img: "assets/img/m-hottea.webp",
      desc: "A hot energy tea with lemon — perfect for cold-weather mornings.", tags: ["Hot", "Ask"] },

    /* ---------- COFFEE ---------- */
    { id: "pc-house", cat: "coffee", name: "Protein Coffee — House Blend", price: 10, img: "assets/img/m-coffee.webp",
      desc: "Our smooth house protein coffee. Iced or hot." },
    { id: "pc-mocha", cat: "coffee", name: "Protein Coffee — Mocha", price: 10, img: "assets/img/m-coffee.webp",
      desc: "Chocolatey mocha protein coffee with a chocolate swirl." },
    { id: "pc-caramel", cat: "coffee", name: "Protein Coffee — Caramel Macchiato", price: 10, img: "assets/img/m-coffee.webp",
      desc: "Caramel macchiato goodness, powered by protein." },
    { id: "pc-mocha-banana", cat: "coffee", name: "Protein Coffee — Mocha Banana", price: 10, img: "assets/img/m-coffee.webp",
      desc: "Mocha meets banana — a creamy, energizing combo." },
    { id: "protein-hot-choc", cat: "coffee", name: "Protein Hot Chocolate", price: 10, img: "assets/img/m-hotchoc.webp",
      desc: "Warm chocolate with whipped cream & chocolate drizzle.", tags: ["Hot"] },

    /* ---------- TREATS ---------- */
    { id: "protein-donut", cat: "treats", name: "Protein Donuts", img: "assets/img/m-donuts.webp",
      options: [{ label: "1 donut", price: 3 }, { label: "2 donuts", price: 5 }],
      desc: "Baked protein donuts with chocolate drizzle.", protein: "11g protein each" },
    { id: "mini-donuts", cat: "treats", name: "Mini Protein Donuts", img: "assets/img/mini-donuts.webp", pos: "center 45%",
      options: [{ label: "5 minis", price: 5 }, { label: "10 minis", price: 10 }],
      desc: "Bite-size protein donuts — perfect with a hot tea or protein coffee." },
    { id: "keto-cake-pops", cat: "treats", name: "Keto Protein Cake Pops", price: null, img: "assets/video/keto-cake-pops.jpg",
      desc: "New! Keto-friendly protein cake pops. Ask for price & flavors.", tags: ["New", "Keto", "Ask"] },
    { id: "mini-churros", cat: "treats", name: "Mini Protein Churros", price: null, img: "assets/video/mini-churros.jpg",
      desc: "New! No-guilt mini protein churros, cinnamon-sugar style. Ask for price.", tags: ["New", "Ask"] },

    /* ---------- BOWLS ---------- */
    { id: "berry-bowl", cat: "bowls", name: "Mixed Berry Protein Bowl", price: null, img: "assets/img/berry-bowl.webp", pos: "center 82%",
      desc: "Thick mixed-berry smoothie base topped with strawberries, blueberries, blackberries & granola. Made fresh every day.", protein: "18g protein", tags: ["Ask"] },

    /* ---------- WELLNESS ---------- */
    { id: "immunity-shot", cat: "wellness", name: "Immunity Shot", img: "assets/img/immunity-shot.webp", pos: "center 45%",
      options: [{ label: "1 shot", price: 5.5 }, { label: "3-pack", price: 16.5 }, { label: "7-day pack", price: 38.5 }],
      desc: "Vitamin C, Vitamin D, Echinacea & Zinc. Small shot, big start to your day.", tags: ["New"] },
    { id: "detox-water", cat: "wellness", name: "Detox Water", price: null, img: "assets/img/fall-lineup.webp", pos: "center 70%",
      options: [{ label: "52 oz", price: null }, { label: "1 gallon", price: null }],
      desc: "Detoxify, reduce bloating & boost your metabolism. Reserve yours — price by DM.", tags: ["Ask"] }
  ]
};

/* =========================================================
   BUILD-YOUR-OWN OPTIONS
   ========================================================= */
window.PH_BUILDER = {
  shake: {
    label: "Protein Shake", price: 10, vessel: "dome",
    steps: [
      { key: "flavor", title: "Pick your flavor", type: "one", choices: [
        { n: "Strawberry Cheesecake", c: "#F6D9B5", d: "#E2344D" },
        { n: "Cookies & Cream", c: "#D9BE97", d: "#3A2A22" },
        { n: "Coffee Dream", c: "#E8C9A0", d: "#C77B2E" },
        { n: "Chocolate Banana", c: "#B98A62", d: "#4A2C1D" },
        { n: "Arroz con Leche", c: "#F3E6CF", d: "#B5784A" },
        { n: "Eggnog 🎄", c: "#F2E3BF", d: "#B5784A" }
      ]},
      { key: "toppings", title: "Toppings", type: "many", choices: [
        { n: "Whipped cream" }, { n: "Chocolate drizzle" }, { n: "Caramel drizzle" },
        { n: "Strawberry drizzle" }, { n: "Cookie crumbles" }, { n: "Fresh strawberries" }
      ]},
      { key: "sweet", title: "Sweetness", type: "one", choices: [{ n: "Less sweet" }, { n: "Regular" }, { n: "Extra sweet" }] }
    ]
  },
  tea: {
    label: "Mega Energy Tea", price: 12, vessel: "clear",
    steps: [
      { key: "flavor", title: "Pick your flavor", type: "one", choices: [
        { n: "Mango Tango", c: "#FFA51F" }, { n: "Michelada", c: "#E5352B" },
        { n: "Strawberry Blue Blast", c: "#3FA7E8" }, { n: "Watermelon", c: "#F0364F" },
        { n: "Coconut & Dragon Fruit", c: "#F2459A" }, { n: "The Grinch 🎄", c: "#34B53A" },
        { n: "Winter Wonderland 🎄", c: "#4FB8E6" }
      ]},
      { key: "toppings", title: "Extras", type: "many", choices: [
        { n: "Lime wheel" }, { n: "Chili rim" }, { n: "Fresh fruit" }
      ]},
      { key: "ice", title: "Ice", type: "one", choices: [{ n: "Light ice" }, { n: "Regular ice" }, { n: "Extra ice" }] }
    ]
  },
  coffee: {
    label: "Protein Coffee", price: 10, vessel: "coffee",
    steps: [
      { key: "flavor", title: "Pick your flavor", type: "one", choices: [
        { n: "House Blend", c: "#C79A6B" }, { n: "Mocha", c: "#8C5A3C" },
        { n: "Caramel Macchiato", c: "#D7A86E" }, { n: "Mocha Banana", c: "#A9774F" }
      ]},
      { key: "temp", title: "Hot or iced?", type: "one", choices: [{ n: "Iced" }, { n: "Hot" }] },
      { key: "toppings", title: "Toppings", type: "many", choices: [
        { n: "Whipped cream" }, { n: "Chocolate drizzle" }, { n: "Caramel drizzle" }
      ]}
    ]
  },
  bowl: {
    label: "Protein Bowl", price: null, vessel: "bowl",
    steps: [
      { key: "flavor", title: "Base", type: "one", choices: [{ n: "Mixed Berry", c: "#B8487A" }] },
      { key: "toppings", title: "Toppings (pick as many as you like)", type: "many", choices: [
        { n: "Strawberries", c: "#E8384F" }, { n: "Blueberries", c: "#3B3F8C" },
        { n: "Blackberries", c: "#2B1630" }, { n: "Banana", c: "#F6E3A1" },
        { n: "Granola", c: "#D4A65A" }
      ]}
    ]
  }
};
