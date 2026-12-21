// Demo data for the campus prototype.
// Restaurants are real places that appear on Swiggy around IMT Ghaziabad / Raj Nagar.
// Menus, prices, ratings and offers are ILLUSTRATIVE (typical for each place), not live.
// In the live build these come from Swiggy MCP:
//   restaurants  -> food.search_restaurants
//   menus/dishes -> food.get_restaurant_menu, food.search_menu
//   coupons      -> food.fetch_food_coupons / apply_food_coupon
//   order history-> food.get_food_orders / get_food_order_details
//   Instamart    -> instamart.search_products / your_go_to_items
//
// Dish tag `t` is the craving group: biryani, north, chinese, momo, roll, burger,
// pizza, south, snack, dessert, cafe. The chat uses it to vary recommendations.

const IMG = n => `img/${n}.jpg`;

// D(id, name, price, veg, img, tag, rating, votes, desc, best?)
const D = (id, name, price, veg, img, t, rating, votes, desc, best) => ({ id, name, price, veg, img, t, rating, votes, desc, best: !!best });

const CATALOG = [
  { src:'swiggy', id:'r1', name:'Biryani By Kilo', img:'biryani', rating:4.4, eta:'30-35 mins', cuisines:'Biryani, Hyderabadi, Mughlai', area:'Raj Nagar', km:2.1, offer:'₹60 OFF', offerSub:'ABOVE ₹249', cft:600,
    menu:[
      { cat:'Biryani', items:[
        D('d1','Chicken Dum Biryani Mini',179,false,'biryani','biryani',4.3,640,'Single-serve handi biryani with saffron rice, one piece chicken and raita.',true),
        D('d2','Chicken Dum Biryani (Serves 1)',299,false,'biryani','biryani',4.5,2210,'Slow-cooked basmati layered with marinated chicken, sealed dum style.'),
        D('d3','Mutton Dum Biryani (Serves 1)',399,false,'biryani','biryani',4.4,870,'Tender mutton on the bone, whole spices and fried onions.'),
        D('d4','Paneer Dum Biryani',249,true,'biryani','biryani',4.2,520,'Marinated paneer cubes with long-grain rice and mint.'),
        D('d5','Veg Dum Biryani',219,true,'friedrice','biryani',4.1,430,'Seasonal vegetables cooked dum style with whole spices.')
      ]},
      { cat:'Rolls and sides', items:[
        D('d6','Chicken Seekh Kebab Roll',149,false,'roll','roll',4.2,390,'Minced chicken seekh, onions and green chutney in a rumali roti.'),
        D('d7','Boondi Raita',49,true,'curry','side',4.0,260,'Cool curd with crisp boondi.'),
        D('d8','Phirni',89,true,'icecream','dessert',4.3,310,'Slow-cooked rice pudding set in a clay bowl.')
      ]}
    ]},
  { src:'swiggy', id:'r2', name:'Charcoal Eats - Biryani & Beyond', img:'butterchicken', rating:4.2, eta:'25-30 mins', cuisines:'Biryani, North Indian, Chinese', area:'Raj Nagar', km:1.7, offer:'₹50 OFF', offerSub:'ABOVE ₹199', cft:500,
    menu:[
      { cat:'Mains', items:[
        D('d9','Butter Chicken with Naan',269,false,'butterchicken','north',4.3,980,'Creamy tomato gravy with two butter naan.'),
        D('d10','Chicken Tikka Biryani Bowl',189,false,'biryani','biryani',4.2,610,'Smoky tikka pieces over spiced rice in a single bowl.',true),
        D('d11','Paneer Butter Masala with 2 Rotis',199,true,'curry','north',4.2,540,'Soft paneer in rich makhani gravy.'),
        D('d12','Dal Makhani with Jeera Rice',159,true,'curry','north',4.3,470,'Overnight-simmered black dal with cumin rice.')
      ]},
      { cat:'Chinese', items:[
        D('d13','Chicken Fried Rice',149,false,'friedrice','chinese',4.1,720,'Egg, chicken and spring onion wok-tossed rice.'),
        D('d14','Egg Fried Rice',99,false,'friedrice','chinese',4.0,380,'Wok-tossed rice with scrambled egg.'),
        D('d15','Veg Hakka Noodles',119,true,'noodles','chinese',4.1,450,'Classic hakka noodles with crunchy vegetables.'),
        D('d16','Chicken Tikka (6 pcs)',229,false,'roll','north',4.3,330,'Charcoal-grilled tikka with mint chutney.')
      ]}
    ]},
  { src:'swiggy', id:'r3', name:'Bikkgane Biryani', img:'biryani', rating:4.1, eta:'30-35 mins', cuisines:'Biryani, Hyderabadi', area:'Raj Nagar', km:2.4, offer:'₹40 OFF', offerSub:'ABOVE ₹179', cft:450,
    menu:[
      { cat:'Biryani', items:[
        D('d17','Hyderabadi Chicken Dum Biryani',249,false,'biryani','biryani',4.3,1190,'Spicy Hyderabadi-style chicken biryani with mirchi ka salan.',true),
        D('d18','Chicken 65 Biryani (Single)',199,false,'biryani','biryani',4.1,350,'Biryani rice topped with crisp Chicken 65.'),
        D('d19','Egg Biryani',149,false,'biryani','biryani',4.0,420,'Two boiled eggs and masala in fragrant rice.'),
        D('d20','Veg Biryani',169,true,'friedrice','biryani',4.0,310,'Vegetable biryani with raita.'),
        D('d21','Mutton Biryani',349,false,'biryani','biryani',4.2,540,'Bone-in mutton and saffron rice.')
      ]},
      { cat:'Starters and sweets', items:[
        D('d22','Chicken 65 (Starter)',179,false,'samosa','snack',4.2,480,'Crisp fried chicken with curry leaf and chilli.'),
        D('d23','Double Ka Meetha',79,true,'cake','dessert',4.1,190,'Hyderabadi bread pudding in saffron milk.')
      ]}
    ]},
  { src:'swiggy', id:'r4', name:'Bikanervala', img:'thali', rating:4.3, eta:'25-30 mins', cuisines:'North Indian, Chaat, Sweets, South Indian', area:'Raj Nagar Extension', km:1.9, offer:'20% OFF', offerSub:'UPTO ₹50', cft:400,
    menu:[
      { cat:'Chaat and snacks', items:[
        D('d24','Raj Kachori',99,true,'samosa','snack',4.2,830,'Crisp kachori with dahi, chutneys and sprouts.'),
        D('d25','Samosa (2 pcs)',40,true,'samosa','snack',4.3,1410,'With tamarind and mint chutney.'),
        D('d26','Aloo Tikki Chaat',79,true,'samosa','snack',4.1,520,'Crisp tikki with curd, chole and chutneys.')
      ]},
      { cat:'Meals', items:[
        D('d27','Chole Bhature',105,true,'chole','north',4.4,2360,'Two fluffy bhature with spicy chole and pickled onion.',true),
        D('d28','Pav Bhaji',139,true,'pavbhaji','snack',4.2,670,'Butter-loaded bhaji with 2 pavs.'),
        D('d29','Masala Dosa',119,true,'dosa','south',4.1,890,'Crisp dosa with potato masala, sambar and chutneys.'),
        D('d30','Mini Thali',189,true,'thali','north',4.3,740,'Dal, sabzi, 3 rotis, rice, salad and pickle.'),
        D('d31','Special Paneer Thali',269,true,'curry','north',4.4,610,'Paneer butter masala, dal makhani, jeera rice, 2 butter rotis, sweet.')
      ]},
      { cat:'Sweets', items:[
        D('d32','Gulab Jamun (2 pcs)',59,true,'cake','dessert',4.4,980,'Warm khoya jamuns in sugar syrup.')
      ]}
    ]},
  { src:'swiggy', id:'r5', name:"McDonald's", img:'burger', rating:4.3, eta:'20-25 mins', cuisines:'Burgers, Fast Food, Beverages', area:'Raj Nagar Extension', km:1.9, offer:'₹50 OFF', offerSub:'ABOVE ₹249', cft:400, late:true,
    menu:[
      { cat:'Burgers', items:[
        D('d33','McAloo Tikki Burger',69,true,'burger','burger',4.3,3120,'Spiced potato patty with tomato mayo and onions.',true),
        D('d34','McVeg Burger',105,true,'burger','burger',4.2,1450,'Veg patty with lettuce and creamy sauce.'),
        D('d35','McChicken Burger',149,false,'burger','burger',4.3,1870,'Crisp chicken patty with lettuce and mayo.'),
        D('d36','Chicken Maharaja Mac',229,false,'burger','burger',4.4,1310,'Double chicken patties, jalapeno, cheese and onions.'),
        D('d37','McSpicy Paneer Burger',189,true,'burger','burger',4.3,990,'Crunchy paneer patty with spicy tandoori sauce.')
      ]},
      { cat:'Sides and desserts', items:[
        D('d38','French Fries (Medium)',99,true,'chips','snack',4.2,1620,'Hot salted fries.'),
        D('d39','McFlurry Oreo',99,true,'icecream','dessert',4.3,1080,'Soft serve with Oreo crumbs.'),
        D('d40','Cold Coffee',129,true,'coffee','cafe',4.0,540,'Iced coffee with a swirl of cream.')
      ]}
    ]},
  { src:'chain', id:'r6', name:'Wow! Momo', img:'momos', rating:4.2, eta:'20-25 mins', cuisines:'Momos, Tibetan, Chinese', area:'Raj Nagar', km:1.4, offer:'ITEMS', offerSub:'AT ₹99', cft:300,
    menu:[
      { cat:'Momos', items:[
        D('d41','Veg Steamed Momos (8 pcs)',99,true,'momos','momo',4.2,1240,'Cabbage, carrot and onion filling with spicy red chutney.',true),
        D('d42','Chicken Steamed Momos (8 pcs)',129,false,'momos','momo',4.4,1980,'Juicy minced chicken momos with schezwan dip.'),
        D('d43','Chicken Fried Momos (8 pcs)',149,false,'momos','momo',4.3,760,'Crisp fried chicken momos with mayo.'),
        D('d44','Paneer Momos (8 pcs)',129,true,'momos','momo',4.2,610,'Spiced paneer and onion filling.')
      ]},
      { cat:'Noodles', items:[
        D('d45','Veg Chowmein',99,true,'noodles','chinese',4.0,520,'Street-style chowmein with cabbage and carrot.'),
        D('d46','Chicken Schezwan Noodles',159,false,'noodles','chinese',4.1,430,'Fiery schezwan noodles with shredded chicken.')
      ]}
    ]},
  { src:'chain', id:'r7', name:'Faasos - Wraps & Rolls', img:'roll', rating:4.1, eta:'25-30 mins', cuisines:'Rolls and Wraps, Biryani, Fast Food', area:'Raj Nagar', km:1.5, offer:'₹40 OFF', offerSub:'ABOVE ₹149', cft:250, late:true,
    menu:[
      { cat:'Wraps', items:[
        D('d47','Paneer Tikka Wrap',149,true,'roll','roll',4.2,980,'Smoky paneer tikka, onions and mint mayo in a flaky paratha.',true),
        D('d48','Chicken Tikka Wrap',169,false,'roll','roll',4.3,1340,'Char-grilled chicken tikka with pickled onions.'),
        D('d49','Egg Wrap',99,false,'roll','roll',4.0,610,'Double egg, onions and green chutney.'),
        D('d50','Mini Egg Roll',79,false,'roll','roll',3.9,280,'Quick egg roll for a small hunger.')
      ]},
      { cat:'Bowls and sides', items:[
        D('d51','Chicken Biryani Bowl',199,false,'biryani','biryani',4.1,720,'Spiced rice bowl with chicken and raita.'),
        D('d52','Peri Peri Fries',99,true,'chips','snack',4.0,430,'Fries tossed in peri peri masala.')
      ]}
    ]},
  { src:'swiggy', id:'r8', name:'Olio - The Wood Fired Pizzeria', img:'pizza', rating:4.3, eta:'30-35 mins', cuisines:'Pizzas, Italian', area:'IMT Ghaziabad', km:0.8, offer:'50% OFF', offerSub:'UPTO ₹100', cft:700,
    menu:[
      { cat:'Pizzas', items:[
        D('d53','Margherita Pizza (Regular)',299,true,'pizza','pizza',4.3,1180,'Classic tomato, mozzarella and basil from the wood fire.',true),
        D('d54','Farmhouse Pizza (Regular)',399,true,'pizza','pizza',4.3,640,'Capsicum, onion, mushroom and olives.'),
        D('d55','Chicken Sausage Pizza (Regular)',429,false,'pizza','pizza',4.2,520,'Chicken sausage, onion and chilli flakes.')
      ]},
      { cat:'Sides', items:[
        D('d56','Garlic Bread with Cheese',169,true,'sandwich','snack',4.1,760,'Toasted bread with garlic butter and melted cheese.'),
        D('d57','Veg Grilled Sandwich',149,true,'sandwich','snack',4.0,310,'Triple-layer grilled sandwich with cheese.')
      ]}
    ]},
  { src:'swiggy', id:'r9', name:'Theobroma', img:'cake', rating:4.6, eta:'25-30 mins', cuisines:'Desserts, Bakery, Cafe', area:'Raj Nagar', km:1.8, offer:'₹100 OFF', offerSub:'ABOVE ₹499', cft:600,
    menu:[
      { cat:'Bakes and cakes', items:[
        D('d58','Classic Brownie',99,true,'cake','dessert',4.6,2740,'Dense fudgy brownie.',true),
        D('d59','Chocolate Truffle Pastry',129,true,'cake','dessert',4.6,1650,'Rich dark chocolate layers.'),
        D('d60','Dutch Truffle Cake (500g)',699,true,'cake','dessert',4.7,860,'Whole cake for a group.')
      ]},
      { cat:'Savoury', items:[
        D('d61','Veg Puff',79,true,'samosa','snack',4.2,590,'Flaky puff with spiced vegetables.'),
        D('d62','Veg Sandwich',169,true,'sandwich','snack',4.1,470,'Grilled sandwich with cheese and vegetables.')
      ]}
    ]},
  { src:'swiggy', id:'r10', name:'Blue Tokai Coffee Roasters', img:'coffee', rating:4.5, eta:'25-30 mins', cuisines:'Cafe, Coffee, Bakery', area:'Raj Nagar', km:2.0, offer:'₹60 OFF', offerSub:'ABOVE ₹299', cft:700,
    menu:[
      { cat:'Coffee', items:[
        D('d63','Cold Brew',189,true,'coffee','cafe',4.5,1120,'Slow-steeped for 18 hours.',true),
        D('d64','Iced Latte',229,true,'coffee','cafe',4.4,640,'Espresso over milk and ice.'),
        D('d65','Cappuccino',179,true,'coffee','cafe',4.5,880,'Espresso with steamed milk foam.')
      ]},
      { cat:'Bakes', items:[
        D('d66','Chocolate Chip Muffin',119,true,'cake','dessert',4.3,420,'Soft muffin with dark chocolate chips.'),
        D('d67','Cheese Croissant',169,true,'sandwich','snack',4.3,390,'Buttery croissant with melted cheese.')
      ]}
    ]}
];


// ============================================================
// PLACES, RADIUS AND THE EXTRA RESTAURANTS
// Area centres: IMT Ghaziabad from Wikipedia, the rest from OpenStreetMap (approximate).
// Distance on screen = straight line between the delivery address and the area
// centre, times 1.3 for roads. A restaurant shows only if that is within the radius.
// `src` says how sure we are the place exists on Swiggy near campus:
//   swiggy  = seen on a Swiggy listing page for IMT Ghaziabad or Raj Nagar
//   listing = seen on Zomato / magicpin / Tripadvisor for the area, Swiggy not confirmed
//   chain   = a large chain assumed to deliver here
// Menus, prices and ratings are illustrative.
// ============================================================
const PLACES = {
  'IMT Ghaziabad':[28.6743,77.4488], 'Raj Nagar':[28.6819,77.4461], 'Kavi Nagar':[28.6630,77.4537],
  'Nehru Nagar':[28.6544,77.4485], 'Raj Nagar Extension':[28.6856,77.4003], 'Shastri Nagar':[28.6717,77.4819],
  'Sanjay Nagar':[28.6314,77.4709], 'Crossings Republik':[28.6285,77.4342], 'Mohan Nagar':[28.6785,77.3840],
  'Vasundhara':[28.6620,77.3733], 'Adhyatmik Nagar':[28.6815,77.5044]
};

// Menu templates: [name, price, veg, img, tag, description, cheaper-swap index]
const ARCH = {
  biryani:{ prep:25, cat:'Biryani and sides', items:[
    ['Chicken Dum Biryani',249,false,'biryani','biryani','Slow-cooked basmati layered with marinated chicken.',1],
    ['Chicken Biryani Mini',169,false,'biryani','biryani','Single-serve biryani with raita.'],
    ['Mutton Dum Biryani',349,false,'biryani','biryani','Bone-in mutton and saffron rice.',1],
    ['Veg Dum Biryani',199,true,'friedrice','biryani','Vegetables cooked dum style with whole spices.'],
    ['Paneer Biryani',229,true,'biryani','biryani','Marinated paneer with long-grain rice.',3],
    ['Egg Biryani',149,false,'biryani','biryani','Boiled eggs and masala in fragrant rice.'],
    ['Raita',49,true,'curry','side','Cool curd with boondi.'],
    ['Gulab Jamun (2 pcs)',69,true,'cake','dessert','Warm jamuns in sugar syrup.'] ]},
  dessert:{ prep:15, cat:'Cakes and bakes', items:[
    ['Chocolate Truffle Pastry',129,true,'cake','dessert','Rich dark chocolate layers.'],
    ['Classic Brownie',99,true,'cake','dessert','Dense fudgy brownie.'],
    ['Chocolate Truffle Cake (500g)',599,true,'cake','dessert','Whole cake for a group.',0],
    ['Red Velvet Pastry',139,true,'cake','dessert','Cream cheese frosting on red velvet sponge.'],
    ['Cheesecake Slice',179,true,'cake','dessert','Baked New York style slice.',1],
    ['Choco Lava Cake',109,true,'cake','dessert','Warm cake with a molten centre.'],
    ['Veg Puff',59,true,'samosa','snack','Flaky puff with spiced vegetables.'] ]},
  pizza:{ prep:22, cat:'Pizzas and sides', items:[
    ['Margherita Pizza (Regular)',199,true,'pizza','pizza','Classic cheese and tomato.'],
    ['Farmhouse Pizza (Regular)',329,true,'pizza','pizza','Capsicum, onion, mushroom and olives.',0],
    ['Cheese Burst Margherita',249,true,'pizza','pizza','Molten cheese in the crust.',0],
    ['Paneer Tikka Pizza (Regular)',349,true,'pizza','pizza','Tandoori paneer and onion.',0],
    ['Garlic Bread',99,true,'sandwich','snack','Toasted with garlic butter.'],
    ['White Sauce Pasta',189,true,'noodles','chinese','Creamy penne with herbs.'],
    ['Chicken Pepperoni Pizza (Regular)',379,false,'pizza','pizza','Pepperoni and mozzarella.',0] ]},
  burger:{ prep:12, cat:'Burgers and sides', items:[
    ['Aloo Tikki Burger',79,true,'burger','burger','Spiced potato patty with tangy sauce.'],
    ['Veg Burger',119,true,'burger','burger','Crispy veg patty with lettuce and mayo.'],
    ['Chicken Burger',159,false,'burger','burger','Crumb-fried chicken patty with mayo.',1],
    ['Zinger Chicken Burger',219,false,'burger','burger','Spicy fillet with jalapeno and cheese.',2],
    ['French Fries',99,true,'chips','snack','Hot salted fries.'],
    ['Cold Coffee',119,true,'coffee','cafe','Iced coffee with cream.'],
    ['Chocolate Shake',149,true,'icecream','dessert','Thick shake with chocolate sauce.'] ]},
  momo:{ prep:15, cat:'Momos and noodles', items:[
    ['Veg Steamed Momos (8 pcs)',89,true,'momos','momo','Cabbage and carrot filling with red chutney.'],
    ['Chicken Steamed Momos (8 pcs)',119,false,'momos','momo','Juicy minced chicken with schezwan dip.'],
    ['Chicken Fried Momos (8 pcs)',139,false,'momos','momo','Crisp fried momos with mayo.',1],
    ['Paneer Momos (8 pcs)',119,true,'momos','momo','Spiced paneer filling.'],
    ['Veg Chowmein',99,true,'noodles','chinese','Street-style chowmein.'],
    ['Chilli Garlic Noodles',119,true,'noodles','chinese','Wok-tossed with garlic and chilli.'] ]},
  north:{ prep:22, cat:'Meals and curries', items:[
    ['Dal Makhani with 2 Rotis',169,true,'curry','north','Slow-simmered black dal with butter.'],
    ['Butter Chicken with 2 Naan',289,false,'butterchicken','north','Creamy tomato gravy.',3],
    ['Paneer Butter Masala with 2 Rotis',219,true,'curry','north','Soft paneer in makhani gravy.',0],
    ['Chicken Curry with Rice',219,false,'butterchicken','north','Home-style curry with steamed rice.',5],
    ['Veg Thali',179,true,'thali','north','Dal, sabzi, 3 rotis, rice, salad and pickle.'],
    ['Egg Curry with Rice',149,false,'curry','north','Boiled eggs in onion gravy.'],
    ['Chole with Rice',99,true,'chole','north','Spicy chole over steamed rice.'],
    ['Jeera Rice',99,true,'friedrice','side','Cumin-tempered basmati.'] ]},
  chaat:{ prep:12, cat:'Chaat and street food', items:[
    ['Chole Bhature',99,true,'chole','north','Two bhature with spicy chole.'],
    ['Aloo Tikki Chaat',69,true,'samosa','snack','Crisp tikki with curd and chutneys.'],
    ['Pav Bhaji',129,true,'pavbhaji','snack','Butter-loaded bhaji with 2 pavs.'],
    ['Samosa (2 pcs)',40,true,'samosa','snack','With tamarind and mint chutney.'],
    ['Kachori Sabzi',79,true,'samosa','snack','Two kachoris with aloo sabzi.'],
    ['Paneer Roll',99,true,'roll','roll','Paneer tikka in a flaky paratha.'],
    ['Egg Roll',79,false,'roll','roll','Double egg with onions.'] ]},
  cafe:{ prep:14, cat:'Coffee and bites', items:[
    ['Cappuccino',149,true,'coffee','cafe','Espresso with steamed milk foam.'],
    ['Cold Coffee',159,true,'coffee','cafe','Thick cold coffee.',0],
    ['Masala Chai',49,true,'coffee','cafe','Kadak ginger chai.'],
    ['Veg Sandwich',129,true,'sandwich','snack','Grilled with cheese and vegetables.'],
    ['Masala Maggi',89,true,'maggi','snack','Classic masala noodles.'],
    ['Chocolate Brownie',119,true,'cake','dessert','Warm fudge brownie.'],
    ['French Fries',99,true,'chips','snack','Hot salted fries.'] ]},
  south:{ prep:16, cat:'South Indian', items:[
    ['Masala Dosa',99,true,'dosa','south','Crisp dosa with potato masala and sambar.'],
    ['Mysore Masala Dosa',129,true,'dosa','south','Red chutney spread, potato masala.',0],
    ['Idli Sambar (3 pcs)',79,true,'dosa','south','Steamed idlis with sambar and chutney.'],
    ['Onion Uttapam',109,true,'dosa','south','Thick pancake topped with onion.'],
    ['Medu Vada (2 pcs)',69,true,'samosa','snack','Crisp lentil doughnuts.'],
    ['Filter Coffee',49,true,'coffee','cafe','South Indian decoction coffee.'] ]}
};

const GEN_SWAPS = {};
function hashStr(s) { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
function buildRestaurant(g, n) {
  const a = ARCH[g.arch], h = hashStr(g.id);
  const price = p => { const v = p * g.mult; return v >= 100 ? Math.round(v / 10) * 10 - 1 : Math.max(29, Math.round(v / 5) * 5); };
  const items = a.items.map((it, i) => D(`${g.id}_${i}`, it[0], price(it[1]), it[2], it[3], it[4], Math.min(4.8, Math.max(3.6, +(g.rating + ((i + h) % 3 - 1) * 0.1).toFixed(1))), 80 + (h % 700) + i * 37, it[5], i === 0));
  a.items.forEach((it, i) => { if (it[6] !== undefined) GEN_SWAPS[`${g.id}_${i}`] = `${g.id}_${it[6]}`; });
  const offers = [['₹50 OFF','ABOVE ₹199'],['20% OFF','UPTO ₹50'],['FREE','DELIVERY'],['₹60 OFF','ABOVE ₹249'],['ITEMS','AT ₹99'],['₹40 OFF','ABOVE ₹149']];
  const o = offers[h % offers.length];
  return { src:g.src, id:g.id, name:g.name, img:items[0].img, rating:g.rating, cuisines:g.cuis, area:g.area, offer:o[0], offerSub:o[1],
    cft:Math.round(items[0].price * 2.2 / 50) * 50 + 100, late:!!g.late, prep:a.prep, menu:[{ cat:a.cat, items }] };
}
// id, name, cuisines, area, template, price multiplier, rating, how sure we are
[
  ['g1',"Crusto's - Cheese Burst Pizza By Olio",'Pizzas, Fast Food','IMT Ghaziabad','pizza',0.85,4.1,'swiggy'],
  ['g2','Ovenfresh Cakes and Desserts','Bakery, Desserts, Ice Cream','IMT Ghaziabad','dessert',1.0,4.2,'swiggy'],
  ['g3','The Dessert Heaven - Pastry, Brownie and Cakes','Desserts, Bakery','IMT Ghaziabad','dessert',0.95,4.2,'swiggy'],
  ['g4','CakeZone Patisserie','Bakery, Desserts','IMT Ghaziabad','dessert',1.05,4.2,'swiggy'],
  ['g5','Cheesecakes By CakeZone','Desserts, Cheesecakes','IMT Ghaziabad','dessert',1.2,4.0,'swiggy'],
  ["g6","Donald's Pastry Shop",'Bakery, Snacks','IMT Ghaziabad','dessert',0.8,4.0,'listing'],
  ['g7','Cruffin Premium','Desserts, Bakery, Cafe','Raj Nagar','dessert',1.15,4.3,'swiggy'],
  ['g8','Dum Safar','Biryani, Mughlai','Raj Nagar','biryani',1.0,4.1,'listing'],
  ['g9','ZAZA Mughal Biryani','Biryani, Mughlai','Raj Nagar','biryani',0.95,4.0,'listing'],
  ['g10','Itminaan Matka Biryani','Biryani, Hyderabadi','Raj Nagar','biryani',0.9,4.2,'listing'],
  ['g11','Biryani Bowl','Biryani','Raj Nagar','biryani',0.8,3.9,'listing'],
  ['g12','Food Factory','North Indian, Chinese, Momos','Raj Nagar','north',0.9,4.0,'listing'],
  ['g13','Handi Highway Dining','North Indian, Mughlai','Raj Nagar','north',1.25,4.1,'listing'],
  ['g14','Dhaba 99 Cafe & Kitchen','North Indian, Cafe','Raj Nagar','north',0.95,4.0,'listing'],
  ['g15','Frost n Fun','South Indian, Snacks','Raj Nagar','south',0.8,4.0,'listing'],
  ['g16','Chaayos','Cafe, Chai, Snacks','Raj Nagar','cafe',1.0,4.2,'listing'],
  ["g17","Domino's Pizza",'Pizzas, Italian','Raj Nagar','pizza',1.0,4.1,'chain'],
  ['g18','Chanda Food - Momos','Momos, Chinese','Raj Nagar','momo',0.9,4.1,'listing'],
  ['g19','Chacha Food Street','Street Food, Rolls','Raj Nagar','chaat',0.8,4.0,'listing'],
  ['g20','Al-Maza Biryani','Biryani, Mughlai, North Indian','Raj Nagar Extension','biryani',0.95,4.3,'listing'],
  ["g21","It's Delicious",'North Indian, Chinese, Biryani','Raj Nagar Extension','north',0.8,3.6,'listing'],
  ['g22','KFC','Burgers, Fast Food, Chicken','Raj Nagar Extension','burger',1.35,4.1,'chain'],
  ['g23','Burger King','Burgers, Fast Food','Raj Nagar Extension','burger',1.0,4.1,'chain'],
  ['g24','Hot And Tasty Food Shop','Street Food, Snacks','Adhyatmik Nagar','chaat',0.7,3.9,'listing'],
  ['g25','Utsav Bhojnalya','North Indian, Thalis','Adhyatmik Nagar','north',0.7,4.0,'listing']
].forEach((r, n) => CATALOG.push(buildRestaurant({ id:r[0], name:r[1], cuis:r[2], area:r[3], arch:r[4], mult:r[5], rating:r[6], src:r[7], late:/KFC|Burger King|Chaayos/.test(r[1]) }, n)));

const WOM = [
  ['Biryani','biryani'],['Thali','thali'],['Momos','momos'],['Rolls','roll'],['Burger','burger'],
  ['Pizza','pizza'],['Noodles','noodles'],['Dosa','dosa'],['Chaat','samosa'],['Coffee','coffee'],['Cake','cake']
];

// Past orders this month (what Budget tracks). Day = date in December.
// Amounts are unchanged so the budget maths (Rs 95 a day) stays the same.
const PAST_ORDERS = [
  { day:1,  rest:'Olio - The Wood Fired Pizzeria', item:'Margherita Pizza + Garlic Bread', amt:312, img:'pizza' },
  { day:2,  rest:'Biryani By Kilo', item:'Chicken Dum Biryani (Serves 1)', amt:248, img:'biryani' },
  { day:4,  rest:'Bikanervala', item:'Chole Bhature + Raj Kachori', amt:296, img:'chole' },
  { day:6,  rest:'Charcoal Eats - Biryani & Beyond', item:'Butter Chicken with Naan', amt:274, img:'butterchicken' },
  { day:9,  rest:'Wow! Momo', item:'Chicken Steamed Momos', amt:138, img:'momos' },
  { day:12, rest:'Faasos - Wraps & Rolls', item:'Chicken Tikka Wrap', amt:136, img:'roll' },
  { day:15, rest:'Bikanervala', item:'Special Paneer Thali', amt:209, img:'thali' },
  { day:17, rest:'Bikanervala', item:'Masala Dosa', amt:103, img:'dosa' },
  { day:18, rest:"McDonald's", item:'McVeg Burger + Cold Coffee', amt:144, img:'burger' }
];
// Demo "today": 20 December. Budget month runs 1st to 31st.
const TODAY = 20, MONTH_DAYS = 31, MONTH_NAME = 'December';

const INSTAMART = [
  { id:'i1', name:'Maggi-style Masala Noodles', qty:'4 x 70 g', price:56, img:'maggi' },
  { id:'i2', name:'Classic Salted Potato Chips', qty:'90 g', price:30, img:'chips' },
  { id:'i3', name:'Chocolate Cake Slices', qty:'6 pcs, ready to eat', price:90, img:'cake' },
  { id:'i4', name:'Fresh Lime Soda Mix', qty:'750 ml', price:45, img:'lemonade' },
  { id:'i5', name:'Instant Cold Coffee', qty:'200 ml', price:40, img:'coffee' },
  { id:'i6', name:'Vanilla Ice Cream Cup', qty:'125 ml', price:35, img:'icecream' }
];
