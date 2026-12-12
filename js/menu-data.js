/**
 * ============================================================================
 * SAI EKVIRA CHINESE — MENU & PHOTO DATA (js/menu-data.js)
 * ============================================================================
 * Extracted directly from menu.txt for Sai Ekvira Chinese, Pen.
 *
 * HOW TO EDIT WITHOUT TOUCHING HTML:
 * 1. Dishes & Prices: Edit MENU_ITEMS below. Set half: null if a dish only
 *    comes in a single portion. Set topPick: true on up to 4 signature dishes
 *    to feature them in the Menu "Top Picks" photo showcase.
 * 2. Dish / Category Photos: Change any `img` path here (or set img: null for
 *    a clean text-first menu card).
 * 3. Gallery Photos: Edit GALLERY_ITEMS at the bottom of this file to swap,
 *    add, or reorder photos on the Gallery tab.
 *
 * NOTE FROM ORIGINAL MENU TRANSCRIPTION:
 * Verify names marked as "Thousand Rice / Noodles" against the printed shop
 * board before final print if needed.
 * ============================================================================
 */

/* --------------------------------------------------------------------------
 * 1. CATEGORY ORDER & OPTIONAL SIDE / BACKDROP PHOTOS
 * --------------------------------------------------------------------------
 * Each category section in the Menu tab can show an atmospheric photo banner
 * on the side. Set img: null on any category to omit its side accent image.
 */
window.MENU_CATEGORIES = [
  {
    id: "Specials",
    title: "Sai Ekvira Specials",
    subtitle: "House-favourite rice, chopper noodles, and crispy veg sides.",
    img: "assets/img/dishes/chicken-chopper-rice.webp"
  },
  {
    id: "Soups",
    title: "Soups",
    subtitle: "Steaming wok broths prepared separately for Pure Veg and Chicken.",
    img: "assets/img/dishes/chicken-soup.webp"
  },
  {
    id: "Veg Starters",
    title: "Veg Starters",
    subtitle: "Prepared in our dedicated Pure Veg kitchen with zero cross-contact.",
    img: "assets/img/dishes/paneer-chilli.webp"
  },
  {
    id: "Non-Veg Starters",
    title: "Non-Veg Starters",
    subtitle: "Crispy lollipops, fiery chillies, and high-flame wok tosses.",
    img: "assets/img/dishes/chicken-lollipop-masala.webp"
  },
  {
    id: "Fried Rice",
    title: "Fried Rice",
    subtitle: "Long-grain wok-tossed rice from classic fried to Triple & Malaysian.",
    img: "assets/img/dishes/veg-triple-rice.webp"
  },
  {
    id: "Noodles",
    title: "Noodles",
    subtitle: "Smoky Hakka, fiery Schezwan, Manchurian & paneer-loaded noodles.",
    img: "assets/img/dishes/schezwan-noodles.webp"
  }
];

/* --------------------------------------------------------------------------
 * 2. FULL MENU ITEMS (76 dishes from menu.txt)
 * --------------------------------------------------------------------------
 * Fields:
 * - id: unique slug string
 * - name: dish name shown to guests
 * - category: must match MENU_CATEGORIES.id (or any new category name)
 * - type: "veg" | "nonveg"
 * - prices: { half: number|null, full: number }
 * - description: concise appetizing note
 * - spice: 0 (mild) to 3 (extra fiery)
 * - popular: true shows in Home "Popular dishes" strip
 * - topPick: true highlights in Menu "Top Picks" photo showcase (keep 3-4)
 * - img: relative image path or null
 */
window.MENU_ITEMS = [
  /* ===================== SAI EKVIRA SPECIALS ===================== */
  {
    id: "chicken-malaysian-rice",
    name: "Chicken Malaysian Rice",
    category: "Specials",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Signature layered fried rice topped with rich red Malaysian chicken gravy and crunchy noodles.",
    spice: 2,
    popular: true,
    topPick: true,
    img: "assets/img/dishes/chicken-malaysian-rice.webp"
  },
  {
    id: "chicken-chopper-rice",
    name: "Chicken Chopper Rice",
    category: "Specials",
    type: "nonveg",
    prices: { half: 140, full: 280 },
    description: "Wok-tossed Schezwan rice crowned with hearty garlic-chilli chicken chopper gravy.",
    spice: 2,
    popular: true,
    topPick: true,
    img: "assets/img/dishes/chicken-chopper-rice.webp"
  },
  {
    id: "chicken-malaysian-noodles",
    name: "Chicken Malaysian Noodles",
    category: "Specials",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Hakka noodles smothered in rich house Malaysian chicken sauce with crisp toppers.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-chopper-noodles",
    name: "Chicken Chopper Noodles",
    category: "Specials",
    type: "nonveg",
    prices: { half: 140, full: 280 },
    description: "Smoky tossed noodles paired with bold roasted-garlic chicken chopper gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-finger-chips",
    name: "Finger Chips",
    category: "Specials",
    type: "veg",
    prices: { half: null, full: 150 },
    description: "Golden crispy potato fries dusted with tangy house masala. Pure Veg kitchen.",
    spice: 0,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-aloo-tikki",
    name: "Aloo Tikki",
    category: "Specials",
    type: "veg",
    prices: { half: null, full: 150 },
    description: "Crisp spiced potato patties served hot with Schezwan dip. Pure Veg kitchen.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-smileys",
    name: "Smileys",
    category: "Specials",
    type: "veg",
    prices: { half: null, full: 150 },
    description: "Crunchy potato smileys fried crisp to order — a kids' and family favourite.",
    spice: 0,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-veggie-fingers",
    name: "Veggie Fingers",
    category: "Specials",
    type: "veg",
    prices: { half: null, full: 150 },
    description: "Herb-crusted mixed vegetable sticks fried golden in Pure Veg oil.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },

  /* ===================== SOUPS ===================== */
  {
    id: "veg-soup",
    name: "Veg Soup",
    category: "Soups",
    type: "veg",
    prices: { half: 40, full: 80 },
    description: "Classic street-style hot vegetable broth with garlic, ginger, and spring onions.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-noodles-soup",
    name: "Veg Noodles Soup",
    category: "Soups",
    type: "veg",
    prices: { half: 50, full: 100 },
    description: "Comforting spiced veg broth loaded with soft Hakka noodles and veggies.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-special-soup",
    name: "Veg Special Soup",
    category: "Soups",
    type: "veg",
    prices: { half: 80, full: 160 },
    description: "Chef's rich thick veg soup topped generously with crunchy fried noodles.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-clear-soup",
    name: "Veg Clear Soup",
    category: "Soups",
    type: "veg",
    prices: { half: 50, full: 100 },
    description: "Light, fragrant clear vegetable broth delicately seasoned with black pepper.",
    spice: 0,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-sweet-corn-soup",
    name: "Veg Sweet Corn Soup",
    category: "Soups",
    type: "veg",
    prices: { half: 50, full: 100 },
    description: "Velvety golden sweet corn soup with finely diced garden vegetables.",
    spice: 0,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-hot-sour-soup",
    name: "Veg Hot & Sour Soup",
    category: "Soups",
    type: "veg",
    prices: { half: 60, full: 120 },
    description: "Tangy, peppery Indo-Chinese classic finished with chilli oil and soy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-soup",
    name: "Chicken Soup",
    category: "Soups",
    type: "nonveg",
    prices: { half: 50, full: 100 },
    description: "Savory slow-simmered chicken broth packed with tender shreds and garlic.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-noodles-soup",
    name: "Chicken Noodles Soup",
    category: "Soups",
    type: "nonveg",
    prices: { half: 60, full: 120 },
    description: "Hearty chicken soup layered with silky noodles, scallions, and white pepper.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-special-soup",
    name: "Chicken Special Soup",
    category: "Soups",
    type: "nonveg",
    prices: { half: 80, full: 160 },
    description: "Rich thick house chicken broth topped with egg drop and crispy noodles.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-clear-soup",
    name: "Chicken Clear Soup",
    category: "Soups",
    type: "nonveg",
    prices: { half: 50, full: 100 },
    description: "Light, clean chicken broth infused with ginger, garlic, and crushed pepper.",
    spice: 0,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-sweet-corn-soup",
    name: "Chicken Sweet Corn Soup",
    category: "Soups",
    type: "nonveg",
    prices: { half: 50, full: 100 },
    description: "Creamy sweet corn broth enriched with shredded chicken and gentle warmth.",
    spice: 0,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-hot-sour-soup",
    name: "Chicken Hot & Sour Soup",
    category: "Soups",
    type: "nonveg",
    prices: { half: 60, full: 120 },
    description: "Fiery, tangy chicken broth balanced with dark soy, vinegar, and crispy noodles.",
    spice: 2,
    popular: true,
    topPick: false,
    img: "assets/img/dishes/chicken-soup.webp"
  },

  /* ===================== VEG STARTERS ===================== */
  {
    id: "paneer-chilli",
    name: "Paneer Chilli",
    category: "Veg Starters",
    type: "veg",
    prices: { half: 130, full: 260 },
    description: "Golden-seared paneer cubes tossed with crisp capsicum, onions, and glossy chilli-soy glaze.",
    spice: 2,
    popular: true,
    topPick: true,
    img: "assets/img/dishes/paneer-chilli.webp"
  },
  {
    id: "mushroom-chilli",
    name: "Mushroom Chilli",
    category: "Veg Starters",
    type: "veg",
    prices: { half: 110, full: 220 },
    description: "Crisp button mushrooms wok-tossed in fiery garlic-soy sauce with bell peppers.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "manchurian-chilli",
    name: "Manchurian Chilli",
    category: "Veg Starters",
    type: "veg",
    prices: { half: 80, full: 160 },
    description: "Classic crisp vegetable Manchurian dumplings glazed in spicy ginger-garlic chilli sauce.",
    spice: 2,
    popular: true,
    topPick: false,
    img: null
  },
  {
    id: "paneer-mushroom-chilli",
    name: "Paneer Mushroom Chilli",
    category: "Veg Starters",
    type: "veg",
    prices: { half: 130, full: 260 },
    description: "Best of both worlds — tender paneer and juicy mushrooms tossed in wok chilli glaze.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mixed-veg-chilli",
    name: "Mixed Chilli",
    category: "Veg Starters",
    type: "veg",
    prices: { half: 130, full: 260 },
    description: "Medley of paneer, mushrooms, and Manchurian balls tossed together in bold chilli masala.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },

  /* ===================== NON-VEG STARTERS ===================== */
  {
    id: "chicken-lollipop-fry",
    name: "Chicken Lollipop Fry (4/8 pcs)",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 140, full: 280 },
    description: "Crisp batter-fried chicken drumettes served piping hot with fiery Schezwan chutney.",
    spice: 2,
    popular: true,
    topPick: false,
    img: null
  },
  {
    id: "chicken-lollipop-masala",
    name: "Chicken Lollipop Masala (4/8 pcs)",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Juicy fried chicken lollipops coated in sticky, smoky Schezwan-garlic masala.",
    spice: 3,
    popular: true,
    topPick: true,
    img: "assets/img/dishes/chicken-lollipop-masala.webp"
  },
  {
    id: "chicken-chilli",
    name: "Chicken Chilli",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 130, full: 260 },
    description: "Boneless chicken bites wok-tossed with green chillies, onion petals, and dark soy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-bone-chilli",
    name: "Chicken Bone Chilli",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 90, full: 180 },
    description: "Bone-in chicken cuts seared high and tossed in classic street-style chilli gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-bone-fry",
    name: "Chicken Bone Fry",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 80, full: 160 },
    description: "Crisp spiced bone-in chicken bites fried golden and dusted with pepper-garlic.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-liver-fry",
    name: "Chicken Liver Fry",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Rich pan-tossed chicken liver finished with crushed black pepper and scallions.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-liver-peda-fry",
    name: "Chicken Liver Peda Fry",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 200, full: 400 },
    description: "Savory liver and gizzard (peda) tossed crisp in aromatic ginger-garlic spices.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-liver-peda-chilli",
    name: "Chicken Liver Peda Chilli",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 200, full: 400 },
    description: "Bold liver & peda stir-fry tossed in hot Schezwan chilli sauce and capsicum.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-crispy",
    name: "Chicken Crispy",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 150, full: 300 },
    description: "Crunchy shredded chicken ribbons glazed in spicy red garlic-chilli sauce.",
    spice: 2,
    popular: true,
    topPick: false,
    img: "assets/img/dishes/chicken-crispy.webp"
  },
  {
    id: "chicken-65",
    name: "Chicken 65",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Fiery spiced fried chicken tossed with crackled curry leaves and green chillies.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-65-chilli",
    name: "Chicken 65 Chilli",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 200, full: 400 },
    description: "Extra-bold Chicken 65 elevated in a scorching red wok-chilli reduction.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "omelette",
    name: "Omelette",
    category: "Non-Veg Starters",
    type: "nonveg",
    prices: { half: 20, full: 40 },
    description: "Freshly whisked masala omelette — ideal add-on with fried rice or noodles.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },

  /* ===================== FRIED RICE ===================== */
  {
    id: "chicken-fried-rice",
    name: "Chicken Fried Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 100, full: 200 },
    description: "Fluffy wok-tossed rice with scrambled egg, tender chicken, soy, and spring onions.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-schezwan-rice",
    name: "Chicken Schezwan Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 100, full: 200 },
    description: "Smoky high-flame chicken rice fired up with house-ground red Schezwan chutney.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-triple-rice",
    name: "Chicken Triple Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 130, full: 260 },
    description: "Complete combo of Schezwan rice, fried noodles, omelette strip, and red chicken gravy.",
    spice: 2,
    popular: true,
    topPick: false,
    img: null
  },
  {
    id: "chicken-combination-rice",
    name: "Chicken Combination Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 100, full: 200 },
    description: "Half-and-half fusion of rice and noodles wok-tossed together with chicken.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-manchurian-rice",
    name: "Chicken Manchurian Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 130, full: 260 },
    description: "Aromatic chicken fried rice served alongside rich savory Manchurian gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-thousand-rice",
    name: "Chicken Thousand Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 150, full: 300 },
    description: "Signature loaded chicken rice platter topped with creamy spiced house gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mixed-rice",
    name: "Mixed Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Hearty feast combining chicken, egg, and crunchy vegetables in seasoned fried rice.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chilli-rice",
    name: "Chilli Rice",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Fried rice paired with spicy Chicken Chilli gravy and crisp capsicum peppers.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-bhel",
    name: "Chicken Bhel",
    category: "Fried Rice",
    type: "nonveg",
    prices: { half: 120, full: 240 },
    description: "Crunchy Chinese bhel tossed with shredded chicken, crispy noodles, and Schezwan tang.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-fried-rice",
    name: "Veg Fried Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 90, full: 180 },
    description: "Pure Veg wok-tossed rice with crunchy cabbage, carrots, beans, and spring onions.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-schezwan-rice",
    name: "Veg Schezwan Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 90, full: 180 },
    description: "Pure Veg rice tossed hot in bold red garlic-Schezwan paste.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-triple-rice",
    name: "Veg Triple Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 120, full: 240 },
    description: "Mumbai's iconic trio: Veg Schezwan rice, Manchurian gravy, and golden crispy noodles.",
    spice: 2,
    popular: true,
    topPick: false,
    img: "assets/img/dishes/veg-triple-rice.webp"
  },
  {
    id: "veg-combination-rice",
    name: "Veg Combination Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 90, full: 180 },
    description: "Balanced Pure Veg mix of Hakka noodles and fragrant vegetable fried rice.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-manchurian-rice",
    name: "Veg Manchurian Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 120, full: 240 },
    description: "Veg fried rice paired with generous crispy veg Manchurian balls in dark gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-thousand-rice",
    name: "Veg Thousand Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 150, full: 300 },
    description: "Special Pure Veg fried rice finished with chef's signature rich house sauce.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "paneer-rice",
    name: "Paneer Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 110, full: 220 },
    description: "Golden-seared soft paneer cubes folded into smoky vegetable fried rice.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "paneer-chilli-rice",
    name: "Paneer Chilli Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 140, full: 280 },
    description: "Veg fried rice crowned with rich Paneer Chilli gravy and crisp bell peppers.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mushroom-veg-rice",
    name: "Mushroom Veg Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 100, full: 200 },
    description: "Fresh sliced mushrooms wok-tossed with garlic, soy, and fluffy Basmati rice.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mushroom-chilli-rice",
    name: "Mushroom Chilli Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 140, full: 280 },
    description: "Veg fried rice paired with spicy Mushroom Chilli gravy from our Veg kitchen.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mushroom-paneer-rice",
    name: "Mushroom Paneer Rice",
    category: "Fried Rice",
    type: "veg",
    prices: { half: 120, full: 240 },
    description: "Double-protein Pure Veg fried rice loaded with both tender paneer and mushrooms.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },

  /* ===================== NOODLES ===================== */
  {
    id: "chicken-fried-noodles",
    name: "Chicken Fried Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 100, full: 200 },
    description: "Classic wok-tossed Hakka noodles with shredded chicken, egg, and crisp greens.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-schezwan-noodles",
    name: "Chicken Schezwan Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 100, full: 200 },
    description: "Fiery red Schezwan chicken noodles with high-flame wok char and spring onions.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-triple-noodles",
    name: "Chicken Triple Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 130, full: 260 },
    description: "Schezwan Hakka noodles served with rich red chicken gravy and crispy toppers.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-combination-noodles",
    name: "Chicken Combination Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 100, full: 200 },
    description: "Stir-fried chicken noodles blended with fragrant rice for extra texture.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-manchurian-noodles",
    name: "Chicken Manchurian Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 130, full: 260 },
    description: "Chicken Hakka noodles paired with savory garlic-soy Manchurian gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chicken-thousand-noodles",
    name: "Chicken Thousand Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 150, full: 300 },
    description: "House-special loaded chicken noodles finished with rich spiced topping gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mixed-noodles",
    name: "Mixed Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Generous non-veg noodle platter tossed with chicken, egg, and crunchy veggies.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "chilli-noodles",
    name: "Chilli Noodles",
    category: "Noodles",
    type: "nonveg",
    prices: { half: 160, full: 320 },
    description: "Smoky wok noodles paired with fiery Chicken Chilli gravy and peppers.",
    spice: 3,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-fried-noodles",
    name: "Veg Fried Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 90, full: 180 },
    description: "Pure Veg Hakka noodles tossed briskly with shredded cabbage, carrots, and soy.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-schezwan-noodles",
    name: "Veg Schezwan Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 90, full: 180 },
    description: "Pure Veg noodles coated in smoky red garlic-Schezwan sauce and scallions.",
    spice: 3,
    popular: true,
    topPick: false,
    img: "assets/img/dishes/schezwan-noodles.webp"
  },
  {
    id: "veg-triple-noodles",
    name: "Veg Triple Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 120, full: 240 },
    description: "Pure Veg Schezwan noodles topped with rich Manchurian gravy and crisp noodles.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-combination-noodles",
    name: "Veg Combination Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 90, full: 180 },
    description: "Classic street pairing of tossed Veg Hakka noodles and seasoned rice.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-manchurian-noodles",
    name: "Veg Manchurian Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 120, full: 240 },
    description: "Pure Veg noodles accompanied by hot Manchurian dumplings in soy-garlic gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "veg-thousand-noodles",
    name: "Veg Thousand Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 150, full: 300 },
    description: "Signature Pure Veg noodles finished with house-special creamy-spicy sauce.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "paneer-noodles",
    name: "Paneer Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 110, full: 220 },
    description: "Wok-tossed Hakka noodles enriched with golden-seared paneer cubes.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "paneer-chilli-noodles",
    name: "Paneer Chilli Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 140, full: 280 },
    description: "Veg Hakka noodles served with spicy Paneer Chilli sauce and crunchy peppers.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mushroom-veg-noodles",
    name: "Mushroom Veg Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 100, full: 200 },
    description: "Silky Pure Veg noodles tossed with tender sliced mushrooms and spring onions.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mushroom-chilli-noodles",
    name: "Mushroom Chilli Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 140, full: 280 },
    description: "Smoky veg noodles topped with spicy Mushroom Chilli gravy.",
    spice: 2,
    popular: false,
    topPick: false,
    img: null
  },
  {
    id: "mushroom-paneer-noodles",
    name: "Mushroom Paneer Noodles",
    category: "Noodles",
    type: "veg",
    prices: { half: 120, full: 240 },
    description: "Rich Pure Veg noodle toss packed with both soft paneer and button mushrooms.",
    spice: 1,
    popular: false,
    topPick: false,
    img: null
  }
];

/* --------------------------------------------------------------------------
 * 3. GALLERY PHOTOS (100% data-driven — edit photos here, not in HTML)
 * --------------------------------------------------------------------------
 * aspect: "wide" (4:3), "tall" (3:4), or "square" (1:1) controls masonry rhythm.
 */
window.GALLERY_ITEMS = [
  {
    id: "storefront-dusk",
    src: "assets/img/hero.webp",
    fallbackSrc: "assets/hero.jpg",
    alt: "Sai Ekvira Chinese storefront lit up with warm LED strips at dusk in Pen",
    caption: "Storefront at dusk — Chinchpada Rd, Pen",
    tag: "Our Shop",
    aspect: "wide",
    width: 1050,
    height: 763
  },
  {
    id: "wok-flames",
    src: "assets/img/gallery/wok-flames.webp",
    alt: "High-flame iron wok tossing fresh noodles and vegetables at Sai Ekvira Chinese",
    caption: "High-flame wok hei — every plate tossed fresh to order",
    tag: "Live Wok",
    aspect: "tall",
    width: 768,
    height: 1024
  },
  {
    id: "veg-kitchen",
    src: "assets/img/gallery/veg-kitchen-prep.webp",
    alt: "Dedicated Pure Vegetarian stainless steel wok prep station with fresh paneer and vegetables",
    caption: "Dedicated Pure Veg kitchen counter & utensils",
    tag: "Pure Veg Kitchen",
    aspect: "wide",
    width: 1024,
    height: 768
  },
  {
    id: "chicken-crispy-plate",
    src: "assets/img/gallery/chicken-crispy.webp",
    alt: "Crispy shredded Chicken Crispy tossed in glossy garlic-chilli glaze with scallions",
    caption: "Chicken Crispy — fiery garlic-chilli crunch",
    tag: "Non-Veg",
    aspect: "square",
    width: 900,
    height: 900
  },
  {
    id: "schezwan-noodles-lift",
    src: "assets/img/gallery/schezwan-noodles.webp",
    alt: "Steaming Veg Schezwan Hakka Noodles lifted with steel kitchen tongs",
    caption: "Veg Schezwan Hakka Noodles straight from the veg wok",
    tag: "Pure Veg",
    aspect: "tall",
    width: 768,
    height: 1024
  },
  {
    id: "evening-dining-hall",
    src: "assets/img/gallery/evening-dining.webp",
    alt: "Warm evening dine-in and takeaway interior with warm LED strip cove lighting",
    caption: "Dine-in tables & hot takeaway counter from 12 PM – 11 PM",
    tag: "Dine-In & Takeaway",
    aspect: "wide",
    width: 1024,
    height: 768
  }
];
