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

const RESTAURANTS = [
  { id:'r1', name:'Biryani By Kilo', img:'biryani', rating:4.4, eta:'30-35 mins', cuisines:'Biryani, Hyderabadi, Mughlai', area:'Raj Nagar District Centre', km:2.1, offer:'₹60 OFF', offerSub:'ABOVE ₹249', cft:600,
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
  { id:'r2', name:'Charcoal Eats - Biryani & Beyond', img:'butterchicken', rating:4.2, eta:'25-30 mins', cuisines:'Biryani, North Indian, Chinese', area:'Raj Nagar', km:1.7, offer:'₹50 OFF', offerSub:'ABOVE ₹199', cft:500,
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
  { id:'r3', name:'Bikkgane Biryani', img:'biryani', rating:4.1, eta:'30-35 mins', cuisines:'Biryani, Hyderabadi', area:'Raj Nagar', km:2.4, offer:'₹40 OFF', offerSub:'ABOVE ₹179', cft:450,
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
  { id:'r4', name:'Bikanervala', img:'thali', rating:4.3, eta:'25-30 mins', cuisines:'North Indian, Chaat, Sweets, South Indian', area:'Raj Nagar Extension', km:1.9, offer:'20% OFF', offerSub:'UPTO ₹50', cft:400,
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
  { id:'r5', name:"McDonald's", img:'burger', rating:4.3, eta:'20-25 mins', cuisines:'Burgers, Fast Food, Beverages', area:'Raj Nagar Extension', km:1.9, offer:'₹50 OFF', offerSub:'ABOVE ₹249', cft:400, late:true,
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
  { id:'r6', name:'Wow! Momo', img:'momos', rating:4.2, eta:'20-25 mins', cuisines:'Momos, Tibetan, Chinese', area:'Raj Nagar', km:1.4, offer:'ITEMS', offerSub:'AT ₹99', cft:300,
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
  { id:'r7', name:'Faasos - Wraps & Rolls', img:'roll', rating:4.1, eta:'25-30 mins', cuisines:'Rolls and Wraps, Biryani, Fast Food', area:'Raj Nagar', km:1.5, offer:'₹40 OFF', offerSub:'ABOVE ₹149', cft:250, late:true,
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
  { id:'r8', name:'Olio - The Wood Fired Pizzeria', img:'pizza', rating:4.3, eta:'30-35 mins', cuisines:'Pizzas, Italian', area:'IMT Ghaziabad', km:0.8, offer:'50% OFF', offerSub:'UPTO ₹100', cft:700,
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
  { id:'r9', name:'Theobroma', img:'cake', rating:4.6, eta:'25-30 mins', cuisines:'Desserts, Bakery, Cafe', area:'Raj Nagar', km:1.8, offer:'₹100 OFF', offerSub:'ABOVE ₹499', cft:600,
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
  { id:'r10', name:'Blue Tokai Coffee Roasters', img:'coffee', rating:4.5, eta:'25-30 mins', cuisines:'Cafe, Coffee, Bakery', area:'Raj Nagar', km:2.0, offer:'₹60 OFF', offerSub:'ABOVE ₹299', cft:700,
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
  { id:'i3', name:'Frozen Punjabi Samosa', qty:'8 pcs', price:99, img:'samosa' },
  { id:'i4', name:'Fresh Lime Soda Mix', qty:'750 ml', price:45, img:'lemonade' },
  { id:'i5', name:'Instant Cold Coffee', qty:'200 ml', price:40, img:'coffee' },
  { id:'i6', name:'Vanilla Ice Cream Cup', qty:'125 ml', price:35, img:'icecream' }
];
