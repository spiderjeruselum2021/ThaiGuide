// Thailand pocket guide: all content. Developed by Sharad.
const S=(bg,body)=>`<svg viewBox="0 0 160 100" role="img" aria-hidden="true"><rect width="160" height="100" fill="${bg}"/>${body}</svg>`;
const ILL={
 tea:S('#f6e3c8','<rect x="52" y="18" width="56" height="70" rx="4" fill="#c8102e"/><rect x="52" y="18" width="56" height="16" fill="#e8a317"/><circle cx="80" cy="58" r="14" fill="#e8a317"/><path d="M73 64c0-10 8-14 15-14-1 8-6 14-15 14zM73 64l8-8" fill="#2e7d32" stroke="#2e7d32" stroke-width="1.5"/><rect x="112" y="46" width="22" height="34" rx="3" fill="#d9762b"/><rect x="112" y="40" width="22" height="8" rx="2" fill="#fff"/>'),
 seaweed:S('#e9f0e2','<path d="M40 22h80l-6 62H46z" fill="#1f3a26"/><path d="M40 22h80v12H40z" fill="#e8a317"/><rect x="58" y="44" width="44" height="28" rx="3" fill="#2e5a2c"/><path d="M62 50h36M62 58h36M62 66h36" stroke="#4d7c3d" stroke-width="2"/>'),
 curry:S('#fbeee2','<ellipse cx="58" cy="80" rx="28" ry="6" fill="#d8c3a8"/><rect x="30" y="38" width="56" height="42" rx="6" fill="#2f7a3a"/><rect x="28" y="32" width="60" height="10" rx="3" fill="#1f5a28"/><rect x="38" y="52" width="40" height="16" rx="3" fill="#fff"/><ellipse cx="114" cy="80" rx="22" ry="5" fill="#d8c3a8"/><rect x="92" y="46" width="44" height="34" rx="6" fill="#c0392b"/><rect x="90" y="40" width="48" height="9" rx="3" fill="#8e1b24"/><rect x="100" y="56" width="28" height="12" rx="3" fill="#fff"/>'),
 peanuts:S('#fff4dc','<path d="M44 18h72l-8 70H52z" fill="#e8a317"/><path d="M44 18h72v10H44z" fill="#8e1b24"/><g fill="#a0612a">'+[[64,50],[80,44],[96,52],[70,64],[88,66],[78,78]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5"/>`).join('')+'</g>'),
 rolls:S('#fdf3e1','<rect x="34" y="30" width="92" height="52" rx="8" fill="#fff" stroke="#e0c9a6" stroke-width="2"/><g fill="#e6b96a" stroke="#b57d2c" stroke-width="2">'+[46,62,78,94,110].map(x=>`<rect x="${x-6}" y="38" width="12" height="38" rx="6"/>`).join('')+'</g>'),
 noodles:S('#fde9d9','<path d="M38 30h84l-6 54H44z" fill="#f4c20d"/><path d="M38 30h84v12H38z" fill="#d32f2f"/><path d="M52 56c8-8 16 8 24 0s16 8 24 0 8 4 10 2" stroke="#fff3c4" stroke-width="4" fill="none"/><circle cx="104" cy="70" r="6" fill="#d32f2f"/>'),
 powder:S('#fbe9ee','<circle cx="60" cy="58" r="26" fill="#f4d6c8"/><circle cx="60" cy="58" r="26" fill="none" stroke="#c9a27a" stroke-width="4"/><circle cx="60" cy="58" r="14" fill="#fff" opacity=".7"/><rect x="98" y="24" width="24" height="62" rx="8" fill="#5bb0e0"/><rect x="102" y="16" width="16" height="10" rx="3" fill="#1f6fa8"/><rect x="102" y="46" width="16" height="16" rx="3" fill="#fff"/>'),
 soap:S('#eef6ea','<rect x="30" y="40" width="58" height="36" rx="12" fill="#7cb46b"/><rect x="38" y="48" width="42" height="20" rx="8" fill="#a6d391"/><rect x="92" y="46" width="44" height="30" rx="10" fill="#f6efe1" stroke="#d8cbb2" stroke-width="2"/><circle cx="60" cy="30" r="5" fill="#fff" stroke="#bcd9b0"/><circle cx="72" cy="22" r="3" fill="#fff" stroke="#bcd9b0"/>'),
 pants:S('#e8e1f5','<path d="M50 14h60l6 74H90l-10-48-10 48H44z" fill="#3a3f8f"/><rect x="50" y="14" width="60" height="8" fill="#2a2f6f"/><g fill="#e8a317">'+[[62,36],[96,36],[60,60],[98,62],[66,80],[94,80]].map(([x,y])=>`<path d="M${x-5} ${y}a5 4 0 1110 0v5h-2v-3h-6v3h-2z"/>`).join('')+'</g>'),
 rattan:S('#f5ecdc','<path d="M56 36c0-22 48-22 48 0" stroke="#6b4423" stroke-width="5" fill="none"/><ellipse cx="80" cy="64" rx="40" ry="26" fill="#d4a764"/><g stroke="#a87b3a" stroke-width="2" fill="none"><ellipse cx="80" cy="64" rx="30" ry="18"/><ellipse cx="80" cy="64" rx="18" ry="10"/><path d="M40 64h80M80 38v52"/></g>'),
 suit:S('#e7ecf2','<path d="M48 22l32 14 32-14 12 70H36z" fill="#2b3442"/><path d="M68 28l12 30 12-30-12 8z" fill="#fff"/><path d="M78 40h4l2 20h-8z" fill="#8e1b24"/><path d="M64 26l16 32M96 26l-16 32" stroke="#1a212c" stroke-width="3"/><circle cx="80" cy="70" r="2" fill="#bbb"/><circle cx="80" cy="80" r="2" fill="#bbb"/>'),
 handbag:S('#f3e6ef','<path d="M62 38c0-18 36-18 36 0" stroke="#5a2d4a" stroke-width="5" fill="none"/><rect x="40" y="36" width="80" height="50" rx="10" fill="#9b4a7d"/><rect x="40" y="36" width="80" height="16" rx="8" fill="#7d3864"/><rect x="74" y="48" width="12" height="8" rx="2" fill="#e8a317"/>'),
 pouch:S('#fde8ef','<path d="M34 40q46-12 92 0v40q-46 8-92 0z" fill="#e7a6bf"/><g stroke="#d4839f" stroke-width="2" fill="none"><path d="M44 46v34M58 44v38M72 43v40M86 43v40M100 44v38M114 46v34"/></g><path d="M72 30l8 10 8-10-8 4z" fill="#8e1b24"/><circle cx="80" cy="40" r="4" fill="#8e1b24"/>'),
 bowl:S('#f1eadf','<ellipse cx="80" cy="46" rx="52" ry="12" fill="#6b3f1f"/><path d="M28 46q52 60 104 0" fill="#9a5e2e"/><g stroke="#7d4a22" stroke-width="2" fill="none"><path d="M40 56q40 18 80 0"/><path d="M52 68q28 10 56 0"/></g><ellipse cx="80" cy="46" rx="44" ry="8" fill="#c58a4f"/>'),
 cushion:S('#eef1e4','<rect x="36" y="20" width="88" height="64" rx="12" fill="#1f2c5c"/><g fill="none" stroke-width="4"><path d="M50 34l14 14-14 14M110 34l-14 14 14 14" stroke="#e8a317"/><path d="M70 34h20M70 62h20" stroke="#c0392b"/><path d="M80 40l8 8-8 8-8-8z" stroke="#fff"/></g>'),
 phone:S('#e6eef3','<rect x="56" y="12" width="48" height="80" rx="10" fill="#1d6fa3"/><rect x="62" y="18" width="36" height="68" rx="6" fill="#2b2b2b"/><circle cx="72" cy="28" r="5" fill="#555"/><path d="M110 40h22a6 6 0 016 6v6a6 6 0 01-6 6h-22" stroke="#555" stroke-width="4" fill="none"/><rect x="104" y="44" width="8" height="10" rx="2" fill="#333"/>'),
 audio:S('#ece6f2','<path d="M48 62v-6a32 32 0 0164 0v6" stroke="#2b2b2b" stroke-width="6" fill="none"/><rect x="38" y="56" width="20" height="30" rx="8" fill="#5b3f8f"/><rect x="102" y="56" width="20" height="30" rx="8" fill="#5b3f8f"/>')
};

const BUY=[
 {id:'b1',cat:'Food & snacks',name:'Thai iced tea mix',br:'ChaTraMue (Number One Brand)',where:'Big C, Tops, Gourmet Market, 7-Eleven',lo:100,hi:180,u:'per 400 g pack',tip:'Red & gold packs of Thai tea leaves; green tea latte mix too.',city:'Both',img:'u_tea'},
 {id:'b2',cat:'Food & snacks',name:'Crispy seaweed snacks',br:'Tao Kae Noi',where:'7-Eleven, Big C, MBK food floor',lo:30,hi:70,u:'per pack',tip:'Original, Hot & Spicy, Tom Yum, Grilled Squid flavours.',city:'Both',img:'u_seaweed'},
 {id:'b3',cat:'Food & snacks',name:'Curry pastes & kits',br:'Mae Ploy, Lobo, Blue Elephant',where:'Big C, Tops; Blue Elephant at Gourmet Market',lo:40,hi:200,u:'per tub / kit',tip:'Green, Red, Panang, Massaman pastes; Tom Yum soup packs. Pack in checked bag.',city:'Both',img:'u_curry'},
 {id:'b4',cat:'Food & snacks',name:'Coated peanuts & squid',br:'Koh-Kae, Bento',where:'7-Eleven, Big C',lo:20,hi:50,u:'per pack',tip:'Coconut / wasabi / tom yum peanuts; sweet & spicy squid strips.',city:'Both',img:'u_peanuts'},
 {id:'b5',cat:'Food & snacks',name:'Dried mango & durian chips',br:'Doi Kham, Kunna',where:'Big C, Gourmet Market, King Power, Chatuchak',lo:100,hi:450,u:'per pack',tip:'Low-sugar soft-dried mango; freeze-dried durian costs more.',city:'Both',img:'snacks',hot:1},
 {id:'b6',cat:'Food & snacks',name:'Coconut rolls & sweets',br:'Local brands',where:'Big C, Chatuchak, MBK',lo:50,hi:150,u:'per box',tip:'Coconut rolls, tamarind sweets, local confectionery.',city:'Both',img:'u_rolls'},
 {id:'b7',cat:'Food & snacks',name:'Instant noodles & sauces',br:'Mama, Maepranom, Pantai',where:'Big C, 7-Eleven',lo:6,hi:60,u:'noodles from ฿6',tip:'Mama Tom Yum Kung noodles, sweet chilli paste, fish sauce.',city:'Both',img:'u_noodles'},
 {id:'b8',cat:'Beauty & spa',name:'Herbal inhalers (Ya Dom)',br:'Hong Thai, Poy-Sian, Peppermint Field',where:'7-Eleven, Boots, Watsons, pharmacies, MBK',lo:15,hi:60,u:'each',tip:'Cheap, very Thai and the easiest small gift. Cheaper by the dozen.',city:'Both',img:'inhaler',hot:1},
 {id:'b9',cat:'Beauty & spa',name:'Balms, oils & compresses',br:'Tiger Balm, Siang Pure, Counterpain, Wat Pho',where:'Pharmacies, 7-Eleven, Wat Pho shop, Chatuchak',lo:40,hi:200,u:'per item',tip:'Menthol oil, muscle rub, herbal compress balls, massage oils.',city:'Both',img:'spa'},
 {id:'b10',cat:'Beauty & spa',name:'Face powder & sunscreen',br:'Srichand, Mistine, 4U2',where:'Watsons, Boots, Eveandboy, Big C',lo:80,hi:350,u:'per item',tip:'Srichand oil-control powder, Mistine Aqua Base UV sunscreen.',city:'Both',img:'u_powder'},
 {id:'b11',cat:'Beauty & spa',name:'Herbal soaps & creams',br:'Madame Heng, K.Brothers, SnailWhite',where:'Watsons, Boots, Big C',lo:25,hi:1000,u:'soap ฿25–60; creams more',tip:'Madame Heng herbal soap, rice milk bars, SnailWhite creams.',city:'Both',img:'u_soap'},
 {id:'b12',cat:'Beauty & spa',name:'Panpuri fragrance & skincare',br:'Panpuri',where:'Own stores: ICONSIAM, Siam Paragon, CentralWorld',lo:800,hi:3500,u:'per item / set',tip:'Luxury Thai brand; Siamese Water range is the classic gift.',city:'Bangkok',img:'panpuri',hot:1},
 {id:'b13',cat:'Beauty & spa',name:'HARNN spa products',br:'HARNN, Thann, Erb',where:'ICONSIAM, Siam Paragon, Emporium',lo:500,hi:3000,u:'per item / set',tip:'Natural soaps, aromatherapy oils, spa gift sets.',city:'Bangkok',img:'harnn'},
 {id:'b14',cat:'Fashion',name:'Thai silk scarf',br:'Jim Thompson, Queen Thai Silk',where:'Jim Thompson stores (Surawong, Siam Paragon, ICONSIAM); Chatuchak for market silk',lo:800,hi:5000,u:'market ฿800–1,500; Jim Thompson ฿1,900+',tip:'Genuine silk feels textured, not slick like polyester.',city:'Bangkok',img:'silk',hot:1},
 {id:'b15',cat:'Fashion',name:'Jim Thompson bags & accessories',br:'Jim Thompson',where:'Jim Thompson stores, ICONSIAM, airport',lo:1500,hi:6000,u:'per item',tip:'Printed silk/cotton bags, pouches, ties.',city:'Bangkok',img:'jimthompson'},
 {id:'b16',cat:'Fashion',name:'Muay Thai shorts & gear',br:'YOKKAO, Fairtex, Boon',where:'Brand stores, malls; generic at MBK, Chatuchak',lo:300,hi:2500,u:'generic ฿300–600; branded ฿1,500+',tip:'Shorts, hand wraps, gloves, training wear.',city:'Both',img:'yokkao',hot:1},
 {id:'b17',cat:'Fashion',name:'Elephant pants & resort wear',br:'Unbranded',where:'Chatuchak, Pratunam, night markets (Krabi too)',lo:100,hi:300,u:'after bargaining',tip:'Handy for temples too (legs must be covered).',city:'Both',img:'u_pants'},
 {id:'b18',cat:'Fashion',name:'Rattan & straw bags',br:'Artisan stalls',where:'Chatuchak, ICONSIAM (SOOKSIAM)',lo:300,hi:1500,u:'per bag',tip:'Rattan, water hyacinth, bamboo totes with leather straps.',city:'Bangkok',img:'u_rattan'},
 {id:'b19',cat:'Fashion',name:'Tailored suit or shirt',br:'Sukhumvit / Silom tailors',where:'Tailors on Sukhumvit and Silom roads',lo:8000,hi:20000,u:'suit; shirt ฿1,000–2,500',tip:'Needs 48–72 hours and 2–3 fittings: order on Day 1.',city:'Bangkok',img:'u_suit'},
 {id:'b20',cat:'Fashion',name:'Thai designer bags & shoes',br:'Greyhound Original, Jaspal, Lyn',where:'Siam Paragon, CentralWorld, Siam Center',lo:1000,hi:5000,u:'per item',tip:'Contemporary Bangkok labels.',city:'Bangkok',img:'u_handbag'},
 {id:'b21',cat:'Home & crafts',name:'Benjarong porcelain',br:'Craft workshops',where:'ICONSIAM (SOOKSIAM), Chatuchak, River City',lo:300,hi:5000,u:'small cup to lidded jar',tip:'Hand-painted five-colour porcelain. Carry in hand luggage, well wrapped.',city:'Bangkok',img:'benjarong',hot:1},
 {id:'b22',cat:'Home & crafts',name:'Celadon ceramics',br:'Siam Celadon',where:'Chatuchak, ICONSIAM, Siam Celadon stores',lo:150,hi:2000,u:'per piece',tip:'Jade-green glazed tableware.',city:'Bangkok',img:'celadon'},
 {id:'b23',cat:'Home & crafts',name:'Silver & nielloware',br:'Craft shops',where:'ICONSIAM, River City, Chatuchak',lo:500,hi:5000,u:'jewellery to decor',tip:'Silver with black niello designs; check for a 925 stamp.',city:'Bangkok',img:'silver'},
 {id:'b24',cat:'Home & crafts',name:'NaRaYa quilted bags',br:'NaRaYa',where:'NaRaYa stores (CentralWorld, Siam Paragon), MBK',lo:100,hi:800,u:'per item',tip:'Bow pouches and travel totes; great value gifts.',city:'Bangkok',img:'u_pouch'},
 {id:'b25',cat:'Home & crafts',name:'Teak & acacia kitchenware',br:'Chabatree, craft stalls',where:'Chatuchak, ICONSIAM',lo:150,hi:800,u:'per item',tip:'Salad bowls, trays, carved elephants.',city:'Bangkok',img:'u_bowl'},
 {id:'b26',cat:'Home & crafts',name:'Hill-tribe embroidery',br:'Artisan stalls',where:'Chatuchak, ICONSIAM (SOOKSIAM)',lo:100,hi:1000,u:'per item',tip:'Hmong and Karen cushion covers, purses.',city:'Bangkok',img:'u_cushion'},
 {id:'b27',cat:'Tech',name:'Phone cases & cables',br:'Mixed brands',where:'MBK Center 4th floor, Fortune Town',lo:100,hi:500,u:'per item',tip:'Cases, tempered glass, GaN chargers.',city:'Bangkok',img:'u_phone'},
 {id:'b28',cat:'Tech',name:'Audio & gadgets',br:'Mixed brands',where:'Munkong Gadget, Power Buy, Apple Central World',lo:1000,hi:10000,u:'compare with India first',tip:'IEMs, DACs, speakers. Often not cheaper than India.',city:'Bangkok',img:'u_audio'}
];

const EAT=[
 {id:'e1',mq:'Thipsamai Pad Thai, Bangkok',name:'Pad Thai',th:'ผัดไทย',what:'Stir-fried rice noodles with egg, tamarind, peanuts and lime; prawns or tofu.',where:'Street stalls everywhere; Thipsamai (Maha Chai Rd, Bangkok) is the famous one',lo:60,hi:150,spice:'Mild',veg:1,kid:1,city:'Both',col:'#c0661a'},
 {id:'e2',name:'Tom Yum Goong',th:'ต้มยำกุ้ง',what:'Hot and sour prawn soup with lemongrass, galangal and lime leaf.',where:'Any Thai restaurant; seafood places in Krabi',lo:100,hi:300,spice:'Hot',city:'Both',col:'#b8321f'},
 {id:'e3',name:'Green curry',th:'แกงเขียวหวาน',what:'Coconut curry with Thai basil and aubergine; chicken, beef or tofu. Eat with rice.',where:'Restaurants and food courts (MBK, ICONSIAM, Terminal 21)',lo:60,hi:200,spice:'Medium–hot',veg:1,city:'Both',col:'#3f7a2e'},
 {id:'e4',name:'Massaman curry',th:'แกงมัสมั่น',what:'Mild, rich curry with potato, peanuts and warm spices. Closest to Indian taste.',where:'Most restaurants',lo:80,hi:250,spice:'Mild',veg:1,kid:1,city:'Both',col:'#8a4a1d'},
 {id:'e5',name:'Som Tam',th:'ส้มตำ',what:'Pounded green papaya salad with lime, chilli, peanuts. Ask for less chilli.',where:'Street carts, Isaan restaurants',lo:50,hi:100,spice:'Hot',veg:1,city:'Both',col:'#5e8a25'},
 {id:'e6',mq:'Go-Ang Kaomunkai Pratunam, Bangkok',name:'Khao Man Gai',th:'ข้าวมันไก่',what:'Poached chicken on garlic rice with ginger-soy sauce and broth.',where:'Go-Ang Pratunam (pink-uniform stall), food courts',lo:50,hi:100,spice:'Mild',kid:1,city:'Bangkok',col:'#a87a1a'},
 {id:'e7',name:'Pad Kra Pao',th:'ผัดกะเพรา',what:'Holy basil stir-fry with minced chicken or pork, rice and fried egg.',where:'Street stalls, 7-Eleven ready meals',lo:60,hi:100,spice:'Medium–hot',city:'Both',col:'#5a6b1f'},
 {id:'e8',name:'Fried rice',th:'ข้าวผัด',what:'Thai fried rice; try pineapple fried rice. Safe choice for kids.',where:'Everywhere',lo:50,hi:150,spice:'Mild',veg:1,kid:1,city:'Both',col:'#a5761a'},
 {id:'e9',mq:'Boat Noodle Alley Victory Monument, Bangkok',name:'Boat noodles',th:'ก๋วยเตี๋ยวเรือ',what:'Small, rich bowls of beef or pork noodle soup; order several.',where:'Boat Noodle Alley, Victory Monument',lo:20,hi:40,u:'per small bowl',spice:'Medium',city:'Bangkok',col:'#6b2a1a'},
 {id:'e10',cat:'Ice cream & desserts',mq:'Mae Varee Fruit Shop Thong Lo, Bangkok',name:'Mango sticky rice',th:'ข้าวเหนียวมะม่วง',what:'Sweet ripe mango with coconut sticky rice. The must-try dessert.',where:'Mae Varee (Thong Lo), night markets, Krabi markets',lo:80,hi:150,spice:'None',veg:1,kid:1,city:'Both',col:'#a56c0c'},
 {id:'e11',cat:'Ice cream & desserts',mq:'Chatuchak Weekend Market, Bangkok',name:'Coconut ice cream',th:'ไอศกรีมกะทิ',what:'Coconut ice cream served in a coconut shell with toppings.',where:'ICONSIAM food hall, Krabi Walking Street, Chatuchak',lo:40,hi:80,spice:'None',veg:1,kid:1,city:'Both',col:'#6e5f40'},
 {id:'e12',cat:'Drinks',name:'Thai iced tea',th:'ชาเย็น',what:'Sweet orange milk tea over ice. Ask "wan noi" for less sugar.',where:'Street carts, cafés, 7-Eleven',lo:25,hi:60,spice:'None',veg:1,kid:1,city:'Both',col:'#b05a14'},
 {id:'e13',cat:'Ice cream & desserts',mq:'Ao Nang Landmark Night Market, Krabi',name:'Banana roti',th:'โรตีกล้วย',what:'Crispy pan-fried roti with banana, egg and condensed milk.',where:'Night markets, Ao Nang beach road carts',lo:40,hi:80,spice:'None',veg:1,kid:1,city:'Both',col:'#8f6220'},
 {id:'e14',name:'Moo Ping',th:'หมูปิ้ง',what:'Sweet grilled pork skewers with sticky rice; a breakfast favourite. (Pork.)',where:'Morning street carts',lo:10,hi:20,u:'per stick',spice:'Mild',kid:1,city:'Both',col:'#8e3b1b'},
 {id:'e15',mq:'Krabi Walking Street, Krabi Town',name:'Grilled seafood',th:'อาหารทะเลย่าง',what:'Pick fresh fish, prawns, squid or crab and have it grilled. Agree the price by weight first.',where:'Ao Nang (Day 4 dinner), Krabi Walking Street (Day 6), Bang Saen (Day 7)',lo:300,hi:1500,u:'per plate / kg',spice:'Mild + dips',city:'Krabi',col:'#1f5a7a'},
 {id:'e16',mq:'Krabi Town restaurants',name:'Southern yellow curry',th:'แกงเหลือง',what:'Very spicy, sour turmeric fish curry from southern Thailand.',where:'Local restaurants in Krabi Town',lo:80,hi:180,spice:'Very hot',city:'Krabi',col:'#856806'},
 {id:'e17',mq:'Krabi Town morning market',name:'Khanom Jeen',th:'ขนมจีน',what:'Fresh rice noodles with curry and a pile of herbs; southern breakfast.',where:'Morning markets, Krabi Town',lo:40,hi:70,spice:'Medium–hot',city:'Krabi',col:'#7a5a2a'},
 {id:'e18',cat:'Drinks',name:'Fruit shakes',th:'น้ำปั่น',what:'Blended mango, watermelon, passion fruit or mixed fruit with ice. Ask for no sugar syrup ("mai sai nam chuem").',where:'Everywhere, especially beaches',lo:30,hi:80,spice:'None',veg:1,kid:1,city:'Both',col:'#b8323c'},
 {id:'e19',mq:'Pahurat Little India, Bangkok',name:'Indian & veg food',th:'อาหารอินเดีย',what:'Look for yellow "เจ" (jay) flags = vegan; plenty of Indian restaurants.',where:'Pahurat (Little India) and Sukhumvit in Bangkok; Ao Nang in Krabi',lo:100,hi:400,spice:'Varies',veg:1,kid:1,city:'Both',col:'#a8521c'},
 {id:'e20',mq:'Raan Jay Fai, Bangkok',name:'Crab omelette (splurge)',th:'ไข่เจียวปู',what:'Michelin-starred street food at Jay Fai; expect a very long queue.',where:'Raan Jay Fai, Old Town Bangkok',lo:1000,hi:1500,spice:'Mild',city:'Bangkok',col:'#a6421f'},
 // Fruits (Jan = cool season)
 {id:'f1',cat:'Fruits',name:'Mango',th:'มะม่วง',what:'Sweet yellow Nam Dok Mai mangoes, or crunchy green mango with chilli-sugar dip. Main season is Mar–May, but you will still find them in January.',where:'Fruit carts, supermarkets, markets',lo:40,hi:100,u:'per bag / fruit',season:'Some',veg:1,kid:1,city:'Both',col:'#c98a0a'},
 {id:'f2',cat:'Fruits',name:'Pomelo',th:'ส้มโอ',what:'Giant mild citrus, sold peeled in bags. Juicy and not sour.',where:'Markets, fruit carts, Big C',lo:50,hi:120,u:'per bag',season:'Yes',veg:1,kid:1,city:'Both',col:'#6f8f2a'},
 {id:'f3',cat:'Fruits',name:'Pineapple',th:'สับปะรด',what:'Small, very sweet Thai pineapples, cut and bagged with a stick.',where:'Fruit carts everywhere',lo:20,hi:50,u:'per bag',season:'Yes',veg:1,kid:1,city:'Both',col:'#b88a05'},
 {id:'f4',cat:'Fruits',name:'Guava',th:'ฝรั่ง',what:'Crunchy green guava, often with a sugar-salt-chilli dip (ask without chilli for kids).',where:'Fruit carts, 7-Eleven fruit cups',lo:20,hi:40,u:'per bag',season:'Yes',veg:1,kid:1,city:'Both',col:'#4c7a2a'},
 {id:'f5',cat:'Fruits',name:'Watermelon & papaya',th:'แตงโม มะละกอ',what:'Year-round, cheap and cooling; perfect after a hot temple visit.',where:'Fruit carts, hotel breakfasts',lo:20,hi:40,u:'per bag',season:'Yes',veg:1,kid:1,city:'Both',col:'#b33a3a'},
 {id:'f6',cat:'Fruits',name:'Young coconut',th:'มะพร้าวอ่อน',what:'Drink the cold coconut water with a straw, then scoop the soft flesh.',where:'Beaches, markets, Ao Nang',lo:40,hi:80,u:'each',season:'Yes',veg:1,kid:1,city:'Both',col:'#5d7a3a'},
 {id:'f7',cat:'Fruits',name:'Sweet tamarind',th:'มะขามหวาน',what:'Brown pods with sweet, sticky fruit inside; fresh crop around Dec–Feb. Also sold as candy.',where:'Markets, Big C',lo:60,hi:150,u:'per box',season:'Yes',veg:1,kid:1,city:'Both',col:'#7a4a1f'},
 {id:'f8',cat:'Fruits',name:'Rose apple (chomphu)',th:'ชมพู่',what:'Bell-shaped, crisp and watery, pink or green. Very refreshing.',where:'Fruit carts, markets',lo:30,hi:60,u:'per bag',season:'Yes',veg:1,kid:1,city:'Both',col:'#b5476a'},
 {id:'f9',cat:'Fruits',name:'Dragon fruit',th:'แก้วมังกร',what:'Pink skin, white or red flesh with tiny seeds; mild and sweet.',where:'Markets, supermarkets',lo:30,hi:80,u:'per fruit',season:'Yes',veg:1,kid:1,city:'Both',col:'#a8336b'},
 {id:'f10',cat:'Fruits',name:'Mangosteen & rambutan',th:'มังคุด เงาะ',what:'Thailand\'s famous sweet-sour fruits, but they are summer fruits (about May–Sep). In January they are rare or pricey; buy if you see them fresh.',where:'Gourmet Market, Or Tor Kor-style markets',lo:80,hi:250,u:'per kg',season:'Rare',veg:1,kid:1,city:'Both',col:'#5a2346'},
 {id:'f11',cat:'Fruits',name:'Durian',th:'ทุเรียน',what:'The "king of fruits": creamy, very strong smell. Peak season is summer; off-season ones cost more. Not allowed in most hotels.',where:'Markets, Gourmet Market (packed)',lo:150,hi:500,u:'per pack',season:'Rare',veg:1,city:'Both',col:'#7a7a1a'},
 // Drinks
 {id:'d1',cat:'Drinks',name:'Coconut water',th:'น้ำมะพร้าว',what:'Fresh from the shell or bottled; the best thing on a hot day.',where:'Beaches, markets, 7-Eleven (bottled)',lo:25,hi:80,spice:'None',veg:1,kid:1,city:'Both',col:'#5d7a3a'},
 {id:'d2',cat:'Drinks',name:'Pink milk',th:'นมเย็น',what:'Iced sweet milk with red sala syrup. Bright pink; kids love it.',where:'Drink stalls, cafés',lo:25,hi:50,spice:'None',veg:1,kid:1,city:'Both',col:'#c2557a'},
 {id:'d3',cat:'Drinks',name:'Iced lime tea',th:'ชามะนาว',what:'Thai tea with lime and sugar over ice; sweet-sour and refreshing.',where:'Street carts, cafés',lo:25,hi:60,spice:'None',veg:1,city:'Both',col:'#a35a14'},
 {id:'d4',cat:'Drinks',name:'Thai iced coffee (oliang)',th:'โอเลี้ยง',what:'Strong black iced coffee with sugar; add milk for "kafae yen".',where:'Coffee carts, old-style cafés',lo:25,hi:60,spice:'None',veg:1,city:'Both',col:'#4a2e1a'},
 {id:'d5',cat:'Drinks',name:'Butterfly pea lemonade',th:'น้ำอัญชันมะนาว',what:'Blue flower drink that turns purple when lime is added. Fun for kids.',where:'Cafés, markets, ICONSIAM food hall',lo:30,hi:80,spice:'None',veg:1,kid:1,city:'Both',col:'#3a3a9a'},
 {id:'d6',cat:'Drinks',name:'Sugarcane juice',th:'น้ำอ้อย',what:'Freshly pressed, served icy cold in a bottle or bag.',where:'Markets, street carts',lo:20,hi:40,spice:'None',veg:1,kid:1,city:'Both',col:'#6b8a2a'},
 {id:'d7',cat:'Drinks',name:'Roselle, longan & lemongrass',th:'กระเจี๊ยบ ลำไย ตะไคร้',what:'Traditional herbal coolers: red roselle (tangy), longan (sweet), lemongrass (light).',where:'Markets, Thai restaurants',lo:20,hi:40,spice:'None',veg:1,kid:1,city:'Both',col:'#8e1b3a'},
 {id:'d8',cat:'Drinks',name:'Fresh orange juice',th:'น้ำส้มคั้น',what:'Freshly squeezed Thai tangerine juice in bottles; winter is the season.',where:'Markets, 7-Eleven, carts',lo:30,hi:60,spice:'None',veg:1,kid:1,city:'Both',col:'#c46a0a'},
 // Ice cream & desserts
 {id:'s1',cat:'Ice cream & desserts',name:'Rolled ice cream',th:'ไอศกรีมผัด',what:'Ice cream mixed with fruit or Oreo on a cold plate and rolled up while you watch.',where:'Night markets (Asiatique, Ao Nang, Krabi Walking Street)',lo:60,hi:120,spice:'None',veg:1,kid:1,city:'Both',col:'#9a5a8a'},
 {id:'s2',cat:'Ice cream & desserts',name:'Shaved-ice dessert (kakigori)',th:'บิงซู',what:'Huge fluffy shaved-ice bowls (Thai tea, mango, honey toast). After You is the famous dessert café chain.',where:'After You and dessert cafés in Siam Paragon, ICONSIAM',lo:150,hi:350,spice:'None',veg:1,kid:1,city:'Bangkok',col:'#7a5a3a',mq:'After You Dessert Cafe Siam Paragon'},
 {id:'s3',cat:'Ice cream & desserts',name:'Swensen\'s sundaes',th:'สเวนเซ่นส์',what:'Thailand\'s favourite ice-cream chain; good air-conditioned break with kids.',where:'Most malls and big 7-Eleven-area shopping centres',lo:80,hi:300,spice:'None',veg:1,kid:1,city:'Both',col:'#a32a3a'},
 {id:'s4',cat:'Ice cream & desserts',name:'Thai toast & custard',th:'ขนมปังสังขยา',what:'Steamed or toasted bread with green pandan custard dip.',where:'Night markets, dessert stalls',lo:30,hi:80,spice:'None',veg:1,kid:1,city:'Both',col:'#4a7a3a'},
 {id:'s5',cat:'Ice cream & desserts',name:'Red rubies',th:'ทับทิมกรอบ',what:'Crunchy red water-chestnut pieces in sweet coconut milk with ice.',where:'Dessert stalls, Thai restaurants',lo:30,hi:70,spice:'None',veg:1,kid:1,city:'Both',col:'#a3223a'},
 {id:'s6',cat:'Ice cream & desserts',name:'Coconut pancakes',th:'ขนมครก',what:'Little crispy-soft coconut cups cooked in a dimpled pan; eat hot.',where:'Morning and night markets',lo:20,hi:50,spice:'None',veg:1,kid:1,city:'Both',col:'#8a6a2a'}
];
const PLACES=[
 {id:'p19',day:1,img:'erawan',th:'ศาลพระพรหมเอราวัณ',mq:'Erawan Shrine, Bangkok',type:'Temples',name:'Erawan Shrine (Brahma shrine)',city:'Bangkok',info:'Open into the evening; 15–30 min.',tip:'Busy roadside shrine at Ratchaprasong; Thai dancers perform for offerings.'},
 {id:'p20',day:1,img:'paragon',th:'สยามพารากอน',mq:'SEA LIFE Bangkok Ocean World',type:'Kids & fun',name:'SEA LIFE aquarium, Siam Paragon',city:'Bangkok',info:'10 am–8 pm, last entry 7 pm; allow about 2 hours.',tip:'In Siam Paragon, next to the Erawan Shrine.',kid:1},
 {id:'p21',day:1,img:'asiatique',th:'เอเชียทีค',mq:'Asiatique The Riverfront, Bangkok',type:'Markets',name:'Asiatique The Riverfront',city:'Bangkok',info:'Riverside night market, open late.',tip:'Ferris wheel, souvenirs and dinner by the river.',kid:1},
 {id:'p5',day:1,img:'iconsiam',st:'iconsiam',th:'ไอคอนสยาม',mq:'ICONSIAM, Bangkok',type:'Malls',name:'ICONSIAM (SOOKSIAM floor)',city:'Bangkok',info:'Riverside luxury mall; indoor floating-market food hall.',tip:'Jim Thompson, Panpuri, HARNN, Benjarong, packaged gifts. Ask about tourist VAT refund.',kid:1},
 {id:'p1',day:2,img:'grandpalace',th:'พระบรมมหาราชวัง',mq:'Grand Palace, Bangkok',type:'Temples',name:'Grand Palace & Wat Phra Kaew',city:'Bangkok',fee:500,info:'Daily 8:30 am–3:30 pm (last entry). Ticket includes the Emerald Buddha temple and textile museum.',tip:'Go at opening. Legs and shoulders must be covered. Ignore anyone outside saying "it\'s closed today".',kid:1},
 {id:'p2',day:2,img:'watpho',th:'วัดโพธิ์',mq:'Wat Pho, Bangkok',type:'Temples',name:'Wat Pho (Reclining Buddha)',city:'Bangkok',fee:300,info:'8 am–6:30 pm. Children under 120 cm free.',tip:'5-minute walk from the Grand Palace. Famous Thai massage school inside.',kid:1},
 {id:'p3',day:2,img:'watarun',th:'วัดอรุณ',mq:'Wat Arun, Bangkok',type:'Temples',name:'Wat Arun (Temple of Dawn)',city:'Bangkok',fee:200,info:'8 am–6 pm.',tip:'Short ferry ride across the river from Wat Pho.',kid:1},
 {id:'p22',day:2,img:'ancientcity',th:'เมืองโบราณ',mq:'Ancient City Muang Boran, Samut Prakan',type:'Kids & fun',name:'Ancient City (Muang Boran)',city:'Bangkok',info:'9 am–7 pm; allow about 4 hours. Tram rides included (last departure 5 pm).',tip:'Huge park of replica temples and palaces. Golf carts need a licence valid in Thailand (carry an International Driving Permit). Book online.',kid:1},
 {id:'p9',day:3,img:'safari',th:'ซาฟารีเวิลด์',mq:'Safari World, Bangkok',type:'Kids & fun',name:'Safari World',city:'Bangkok',info:'Opens 9 am, closes about 5 pm.',tip:'Safari Park drive-through first, then Marine Park shows; collect the show sheet at the gate.',kid:1},
 {id:'p10',day:3,img:'chocville',th:'ช็อกโกแลตวิลล์',mq:'Chocolate Ville, Bangkok',type:'Kids & fun',name:'Chocolate Ville',city:'Bangkok',info:'Opens about 3–4 pm. Allow 2–3 hours.',tip:'Themed village; sunset and dinner with the group.',kid:1},
 {id:'p11',day:3,img:'mahanakhon',th:'มหานคร',mq:'King Power Mahanakhon SkyWalk, Bangkok',type:'Kids & fun',name:'Mahanakhon SkyWalk',city:'Bangkok',info:'Glass-floor rooftop; evening slots run late.',tip:'Optional after Safari World; skip if the kids are tired.',kid:1},
 {id:'p18',day:4,img:'aonang',th:'อ่าวนาง',mq:'Ao Nang Beach, Krabi',type:'Beaches & islands',name:'Ao Nang Beach',city:'Krabi',info:'Main beach town; sunset a little after 6 pm in January.',tip:'Swim, sunset walk, longtail boats, plenty of Indian restaurants.',kid:1},
 {id:'p14',day:5,img:'tigercave',th:'วัดถ้ำเสือ',mq:'Tiger Cave Temple Wat Tham Suea, Krabi',type:'Temples',name:'Tiger Cave Temple (Wat Tham Suea)',city:'Krabi',info:'Opens early. About 1,260 steps: 30–60 min up.',tip:'Climb before the heat with water. Non-climbers see the cave shrines at the base.'},
 {id:'p23',day:5,img:'whitetemple',th:'วัดแก้วโกรวาราม',mq:'Wat Kaew Korawaram, Krabi',type:'Temples',name:'White Temple (Wat Kaew Korawaram)',city:'Krabi',info:'Krabi Town; allow 30–45 min.',tip:'20 min from Tiger Cave. Dress modestly.'},
 {id:'p24',day:5,img:'khanabnam',th:'เขาขนาบน้ำ',mq:'Khao Khanab Nam, Krabi',type:'Nature',name:'Khao Khanab Nam cave',city:'Krabi',info:'Longtail from Chao Fah pier, about 15 min each way.',tip:'Twin limestone peaks; monkeys and mangroves.',kid:1},
 {id:'p13',day:5,img:'nightmkt',th:'ตลาดกลางคืนอ่าวนาง',mq:'Ao Nang Landmark Night Market, Krabi',type:'Markets',name:'Ao Nang Landmark Night Market',city:'Krabi',info:'Every night, opposite Nopparat Thara Beach.',tip:'Seafood, roti, shakes, elephant pants and souvenirs.',kid:1},
 {id:'p16',day:6,img:'islands',mq:'Ao Nang Beach longtail boat, Krabi',type:'Beaches & islands',name:'Four Islands tour',city:'Krabi',info:'About 8:30 am–3:30 pm with hotel pick-up.',tip:'Chicken Island, Tup sandbar, Poda, Phra Nang Cave Beach. Hong Island is the calmer alternative. Park fee extra.',kid:1},
 {id:'p12',day:6,img:'nightmkt',th:'ถนนคนเดินกระบี่',mq:'Krabi Walking Street, Krabi Town',type:'Markets',name:'Krabi Town Walking Street',city:'Krabi',info:'Friday–Sunday, about 5–10 pm.',tip:'Biggest local night market: street food, live stage, cheap souvenirs. Arrive by 7 pm.',kid:1},
 {id:'p25',day:7,img:'bangsaen',th:'หาดบางแสน',mq:'Bang Saen Beach, Chonburi',type:'Beaches & islands',name:'Bang Saen beach',city:'Bangkok',info:'About 110 km from Don Mueang: 1½–2 hours.',tip:'Local beach for seafood and sea air, not clear water. Leave by 4 pm on Sunday.',kid:1},
 {id:'p6',img:'mbk',st:'mbk',th:'เอ็มบีเค',mq:'MBK Center, Bangkok',type:'Malls',name:'MBK Center',city:'Bangkok',info:'Budget mall at National Stadium BTS, near Siam.',tip:'Souvenirs, inhalers, snacks, phone accessories (4th floor), luggage. Close to your Day 1 stops.',kid:1},
 {id:'p8',img:'bigc',st:'bigc',th:'บิ๊กซี ราชดำริ',mq:'Big C Supercenter Ratchadamri, Bangkok',type:'Malls',name:'Big C Supercenter Ratchadamri',city:'Bangkok',info:'Large supermarket opposite CentralWorld.',tip:'Snacks, tea, curry pastes, noodles, mini skincare at supermarket prices. Walkable from the Erawan Shrine.',kid:1},
 {id:'p7',img:'platinum',st:'pratunam',th:'แพลทินัม',mq:'Platinum Fashion Mall, Bangkok',type:'Malls',name:'Platinum Fashion Mall & Pratunam',city:'Bangkok',info:'Wholesale-style fashion mall.',tip:'Cheap clothes, bags, shoes; prices drop when you buy several pieces.'},
 {id:'p4',img:'chatuchak',st:'chatuchak',th:'ตลาดนัดจตุจักร',mq:'Chatuchak Weekend Market, Bangkok',type:'Markets',name:'Chatuchak Weekend Market',city:'Bangkok',info:'Weekends only; over 15,000 stalls.',tip:'Not open on your Bangkok days (Mon–Wed). Buy the same crafts at ICONSIAM or Asiatique instead.'},
 {id:'p15',th:'ไร่เลย์',mq:'Railay Beach, Krabi',type:'Beaches & islands',name:'Railay Beach',city:'Krabi',info:'Only by longtail boat from Ao Nang.',tip:'Phra Nang Cave Beach is covered on the islands tour.',kid:1},
 {id:'p17',th:'สระมรกต',mq:'Emerald Pool Krabi',type:'Nature',name:'Emerald Pool & Hot Springs',city:'Krabi',info:'About 1 hour inland.',tip:'Not in your plan; an alternative if a day frees up.',kid:1}
];

const STORES=[
 {k:'chatuchak',n:'Chatuchak Market',re:/Chatuchak/i,q:'Chatuchak Weekend Market, Bangkok'},
 {k:'iconsiam',n:'ICONSIAM',re:/ICONSIAM/i,q:'ICONSIAM, Bangkok'},
 {k:'bigc',n:'Big C',re:/Big C/i,q:'Big C Supercenter Ratchadamri, Bangkok'},
 {k:'mbk',n:'MBK Center',re:/MBK/i,q:'MBK Center, Bangkok'},
 {k:'seven',n:'7-Eleven',re:/7-Eleven/i,q:'7-Eleven near me'},
 {k:'paragon',n:'Siam Paragon',re:/Paragon/i,q:'Siam Paragon, Bangkok'},
 {k:'cw',n:'CentralWorld',re:/Central ?World/i,q:'CentralWorld, Bangkok'},
 {k:'watsons',n:'Watsons / Boots',re:/Watsons|Boots/i,q:'Watsons near me'},
 {k:'gourmet',n:'Gourmet Market',re:/Gourmet Market/i,q:'Gourmet Market Siam Paragon, Bangkok'},
 {k:'pharm',n:'Pharmacies',re:/pharmac/i,q:'pharmacy near me'},
 {k:'tops',n:'Tops',re:/\bTops\b/,q:'Tops supermarket near me'},
 {k:'river',n:'River City',re:/River City/i,q:'River City Bangkok'},
 {k:'pratunam',n:'Pratunam / Platinum',re:/Pratunam|Platinum/i,q:'Platinum Fashion Mall, Bangkok'},
 {k:'night',n:'Night markets',re:/night market/i,q:'night market near me'},
 {k:'jt',n:'Jim Thompson',re:/Jim Thompson stores/i,q:'Jim Thompson Surawong flagship store, Bangkok'},
 {k:'kp',n:'King Power',re:/King Power/i,q:'King Power Rangnam, Bangkok'},
 {k:'fortune',n:'Fortune Town',re:/Fortune Town/i,q:'Fortune Town, Bangkok'},
 {k:'tailors',n:'Sukhumvit tailors',re:/Sukhumvit and Silom/i,q:'tailor Sukhumvit Road, Bangkok'}
];

// Trip plan, from the group's itinerary (Dec 2026)
const DAYS=[
 {d:'2027-01-04',lab:'Mon 4',t:'Day 1 · Arrival, Siam & the river',s:'Light day after the flight',city:'Bangkok',stops:[
  ['3:50 am','Land at Bangkok Don Mueang (FD 125)','Immigration with the TDAC QR code; about 40 min by road to the city.',{mq:'Don Mueang International Airport',th:'ท่าอากาศยานดอนเมือง'}],
  ['5:30 am','Hotel – early check-in and sleep (till noon)','Book early check-in (or the room from the night before) so the group can rest after the overnight flight.'],
  ['1:00 pm','Lunch near the hotel',''],
  ['2:00 pm','Erawan Shrine (Brahma shrine)','Open into the evening; 15–30 min.',{img:'erawan',mq:'Erawan Shrine, Bangkok',th:'ศาลพระพรหมเอราวัณ'}],
  ['2:45 pm','SEA LIFE aquarium, Siam Paragon','Open 10 am–8 pm, last entry 7 pm; allow about 2 hours. Next to the Erawan Shrine.',{kid:1,img:'paragon',mq:'SEA LIFE Bangkok Ocean World',th:'สยามพารากอน'}],
  ['5:30 pm','Taxi to ICONSIAM or Asiatique','About 30 min from Siam.'],
  ['6:00 pm','ICONSIAM or Asiatique – dinner by the river','Both open late. Asiatique has the Ferris wheel. Good first shopping stop (see Buy → ICONSIAM).',{kid:1,img:'asiatique',mq:'Asiatique The Riverfront, Bangkok',th:'เอเชียทีค'}]]},
 {d:'2027-01-05',lab:'Tue 5',t:'Day 2 · Royal temples + the Ancient City',s:'Temples in the morning, the Ancient City in the afternoon',city:'Bangkok',stops:[
  ['7:45 am','Breakfast done; leave hotel','About 30–45 min to the Grand Palace. Wear clothes covering shoulders and knees.'],
  ['8:30 am','Grand Palace & Emerald Buddha','Opens 8:30; last entry 3:30 pm. Allow about 2 hours. Go at opening to beat the queues. Entry ฿500.',{img:'grandpalace',mq:'Grand Palace, Bangkok',th:'พระบรมมหาราชวัง'}],
  ['10:40 am','Wat Pho – Reclining Buddha','5-min walk. Open 8 am–6:30 pm. Allow 1 hour. Entry ฿300.',{img:'watpho',mq:'Wat Pho, Bangkok',th:'วัดโพธิ์'}],
  ['11:50 am','Ferry across to Wat Arun','Ferry takes a few minutes. Open 8 am–6 pm. Allow 45 min. Entry ฿200.',{kid:1,img:'watarun',mq:'Wat Arun, Bangkok',th:'วัดอรุณ'}],
  ['12:45 pm','Lunch near the river',''],
  ['1:30 pm','Van to the Ancient City (Muang Boran), Samut Prakan','About 35–40 km from the Old Town: 45–60 min by expressway, up to 1¼ hours in traffic. Book the van for the whole day.'],
  ['2:30 pm','Ancient City – replicas of Thailand\'s great temples and palaces','Open 9 am–7 pm; allow about 4 hours. Tram rides included (last departure 5 pm); golf carts need a licence valid in Thailand (carry an International Driving Permit). Book tickets online.',{kid:1,img:'ancientcity',mq:'Ancient City Muang Boran, Samut Prakan',th:'เมืองโบราณ'}],
  ['6:30 pm','Leave for the city','About 1 hour.'],
  ['7:30 pm','Dinner near the hotel','']]},
 {d:'2027-01-06',lab:'Wed 6',t:'Day 3 · Kids\' day: Safari World',s:'Full day in north-east Bangkok',city:'Bangkok',stops:[
  ['8:15 am','Leave hotel by van','45 min – 1 hour in morning traffic.'],
  ['9:00 am','Safari Park drive-through','Park opens 9 am.',{kid:1,img:'safari',mq:'Safari World, Bangkok',th:'ซาฟารีเวิลด์'}],
  ['10:15 am','Marine Park shows','Weekday shows run from about 10:15 am (orangutans) through the afternoon – collect the day\'s show sheet at the gate.',{kid:1,img:'marine',mq:'Safari World Marine Park, Bangkok'}],
  ['3:30 pm','Leave Safari World','Park closes about 5 pm. Chocolate Ville is about 30–40 min away in the same area.'],
  ['4:15 pm','Chocolate Ville – sunset and dinner','Opens about 3–4 pm. Allow 2–3 hours.',{kid:1,img:'chocville',mq:'Chocolate Ville, Bangkok',th:'ช็อกโกแลตวิลล์'}],
  ['8:30 pm','Back to hotel; optional Mahanakhon SkyWalk','Evening rooftop slots run late. Skip if the kids are tired.',{img:'mahanakhon',mq:'King Power Mahanakhon SkyWalk, Bangkok',th:'มหานคร'}]]},
 {d:'2027-01-07',lab:'Thu 7',t:'Day 4 · Bangkok → Krabi',s:'Travel day',city:'Krabi',stops:[
  ['7:00 am','Check out; leave for Don Mueang','About 1 hour; arrive by 8:00 am, 1½ hours before the flight.',{mq:'Don Mueang International Airport',th:'ท่าอากาศยานดอนเมือง'}],
  ['9:30 am','Non-stop flight Don Mueang → Krabi','Thai AirAsia, Thai Lion Air and Nok Air fly this route; about 1 hr 25 min.'],
  ['11:30 am','Transfer to Ao Nang, check in','About 26 km: 35–45 min by road from Krabi airport.',{mq:'Ao Nang, Krabi',th:'อ่าวนาง'}],
  ['1:00 pm','Lunch at Ao Nang',''],
  ['2:30 pm','Ao Nang beach – swim and relax (till 5:30)','Easy afternoon after the flight. Railay and Phra Nang Cave Beach come with the islands tour.',{kid:1,img:'aonang',mq:'Ao Nang Beach, Krabi',th:'หาดอ่าวนาง'}],
  ['6:00 pm','Ao Nang sunset and seafood dinner','Sunset is a little after 6 pm in early January.',{img:'aonangsunset',mq:'Ao Nang Beach, Krabi'}]]},
 {d:'2027-01-08',lab:'Fri 8',t:'Day 5 · Temples & limestone caves',s:'Krabi Town side',city:'Krabi',stops:[
  ['6:30 am','Leave Ao Nang','About 30 min to Tiger Cave Temple.'],
  ['7:00 am','Tiger Cave Temple (Wat Tham Suea)','Opens early. Climb (about 1,260 steps) before the heat: 30–60 min up. Non-climbers see the cave shrines at the base.',{img:'tigercave',mq:'Tiger Cave Temple Wat Tham Suea, Krabi',th:'วัดถ้ำเสือ'}],
  ['10:00 am','White Temple (Wat Kaew Korawaram), Krabi Town','20 min from Tiger Cave. Allow 30–45 min.',{img:'whitetemple',mq:'Wat Kaew Korawaram, Krabi',th:'วัดแก้วโกรวาราม'}],
  ['11:00 am','Longtail to Khao Khanab Nam cave','From Chao Fah pier, about 15 min each way. Monkeys and mangroves.',{kid:1,img:'khanabnam',mq:'Chao Fah Pier, Krabi Town',th:'ท่าเรือเจ้าฟ้า'}],
  ['12:30 pm','Lunch by the river in Krabi Town',''],
  ['1:30 pm','Back to Ao Nang; pool and rest','About 30 min.'],
  ['6:30 pm','Ao Nang night market','Close to most Ao Nang hotels. Krabi Town\'s Walking Street is planned for Day 6.',{kid:1,img:'nightmkt',mq:'Ao Nang Landmark Night Market, Krabi',th:'ตลาดกลางคืนอ่าวนาง'}]]},
 {d:'2027-01-09',lab:'Sat 9',t:'Day 6 · Islands',s:'Kids\' favourite',city:'Krabi',stops:[
  ['8:00 am','Tour pick-up from the hotel',''],
  ['8:30 am','Four Islands tour (till about 3:30 pm)','Chicken Island, Tup sandbar, Poda, Phra Nang Cave Beach. Tours usually return mid-afternoon. Hong Island is the calmer alternative.',{kid:1,img:'islands',mq:'Ao Nang Beach longtail boat, Krabi'}],
  ['5:00 pm','Leave for Krabi Town','About 30 min.'],
  ['5:30 pm','Krabi Town Walking Street night market (till 8:30)','Fri–Sun, roughly 5–10 pm; about 30 min from Ao Nang.',{kid:1,img:'nightmkt',mq:'Krabi Walking Street, Krabi Town',th:'ถนนคนเดินกระบี่'}]]},
 {d:'2027-01-10',lab:'Sun 10',t:'Day 7 · Krabi → Bang Saen → home',s:'Travel day',city:'Bangkok',stops:[
  ['8:00 am','Check out; leave for Krabi airport','35–45 min from Ao Nang; arrive about 1¾ hours before the flight.',{mq:'Krabi International Airport',th:'ท่าอากาศยานกระบี่'}],
  ['10:30 am','Non-stop flight Krabi → Don Mueang','Lands about 11:55 am.'],
  ['12:30 pm','Van with luggage to Bang Saen','About 110 km from Don Mueang: 1½–2 hours.',{th:'หาดบางแสน'}],
  ['2:15 pm','Bang Saen beach and seafood lunch','About 1¾ hours on the beach. Local beach – good for food and the sea air, not clear water.',{kid:1,img:'bangsaen',mq:'Bang Saen Beach, Chonburi',th:'หาดบางแสน'}],
  ['4:00 pm','Leave for Don Mueang – do not leave later','Sunday evening is the busiest time for traffic back into Bangkok from the coast; allow 2½–3 hours. Arrive by 7 pm, 3 hours before the flight.',{warn:1,mq:'Don Mueang International Airport',th:'ท่าอากาศยานดอนเมือง'}],
  ['10:00 pm','FD 124 non-stop to Guwahati','Lands 11:10 pm Indian time.']]}
];
const FLIGHTS=[['Sun 3 Jan','Guwahati → Bangkok (DMK)','FD 125 · 11:40 pm → 3:50 am (Mon)','Thai AirAsia; runs Mon/Wed/Fri/Sun'],['Thu 7 Jan','Bangkok (DMK) → Krabi','Morning, e.g. ~9:30 am · 1 hr 25 min','Thai AirAsia, Thai Lion, Nok Air'],['Sun 10 Jan','Krabi → Bangkok (DMK)','Morning, e.g. ~10:30 am · 1 hr 25 min','Land by about noon'],['Sun 10 Jan','Bangkok (DMK) → Guwahati','FD 124 · 10:00 pm → 11:10 pm IST','Thai AirAsia; runs Mon/Wed/Fri/Sun']];
const TT=[['Don Mueang → Siam hotel (Day 1, 4 am)','40 min','Easy – no traffic at that hour'],['Siam → Grand Palace (Day 2)','45 min','OK – leave by 7:45 am'],['Grand Palace → Wat Pho → Wat Arun','Walk + ferry','Easy – all within 1 km'],['Wat Arun → Ancient City (Day 2)','1 hr','OK, but can stretch to 1¼ hours'],['Ancient City → hotel (Day 2 evening)','1 hr','OK – evening traffic, dinner at 7:30 pm'],['Hotel → Safari World (Day 3)','45 min','Easy'],['Safari World → Chocolate Ville','30–40 min','Easy – same side of Bangkok'],['Hotel → Don Mueang (Day 4)','1 hr','OK – leave 7 am for a 9:30 flight'],['Krabi airport ↔ Ao Nang','35–45 min','Easy'],['Ao Nang → Tiger Cave → Krabi Town → Ao Nang (Day 5)','30 + 15 + 30 min','Easy'],['Ao Nang ↔ Krabi Town Walking Street (Day 6)','30 min','Easy'],['Don Mueang → Bang Saen → Don Mueang (Day 7)','1½–2 hrs each way','Tightest leg – only works if you leave Bang Saen by 4 pm']];
const DEST=[['Don Mueang Airport','ท่าอากาศยานดอนเมือง'],['Grand Palace','พระบรมมหาราชวัง'],['Wat Pho','วัดโพธิ์'],['Ancient City','เมืองโบราณ'],['Safari World','ซาฟารีเวิลด์'],['ICONSIAM','ไอคอนสยาม'],['Siam Paragon','สยามพารากอน'],['MBK Center','เอ็มบีเค'],['Krabi Airport','ท่าอากาศยานกระบี่'],['Ao Nang','อ่าวนาง'],['Tiger Cave Temple','วัดถ้ำเสือ'],['Krabi Walking Street','ถนนคนเดินกระบี่'],['Bang Saen Beach','หาดบางแสน']];
const PHRASES=[['Hello','สวัสดีครับ / ค่ะ','sa-wat-dee khrap (men) / kha (women)'],['Thank you','ขอบคุณครับ / ค่ะ','khop khun khrap / kha'],['How much?','เท่าไหร่','tao rai?'],['Can you reduce the price?','ลดได้ไหม','lot dai mai?'],['Too expensive','แพงไป','paeng pai'],['Not spicy','ไม่เผ็ด','mai phet'],['A little spicy','เผ็ดนิดหน่อย','phet nit noi'],['Vegetarian, no meat','ไม่ใส่เนื้อสัตว์','mai sai nuea sat'],['No fish sauce','ไม่ใส่น้ำปลา','mai sai nam pla'],['Less sugar','หวานน้อย','wan noi'],['Bill, please','เช็คบิล','chek bin'],['Where is the toilet?','ห้องน้ำอยู่ที่ไหน','hong nam yu tee nai?'],['Please use the meter','กรุณาเปิดมิเตอร์','ga-ru-na poet mi-toe'],['Stop here','จอดตรงนี้','jot trong nee'],['Help!','ช่วยด้วย','chuay duay!'],['No problem','ไม่เป็นไร','mai pen rai']];
const EMER=[['1155','Tourist Police','English-speaking, 24 hours. Call this first.'],['191','Police','General emergency'],['1669','Ambulance','Medical emergency'],['199','Fire',''],['+66 2 258 0300','Embassy of India, Bangkok','Consular queries, office hours'],['+66 61 881 9218','Embassy of India emergency','For Indian nationals in distress']];
const TIPS=['Fill the Thailand Digital Arrival Card (TDAC) online before flying and keep its QR code ready for immigration.','Chatuchak is weekends only, so it is not on your Bangkok days; ICONSIAM, Asiatique and MBK cover the same shopping.','Markets: carry cash, smile and bargain; start around 30–40% lower at tourist stalls. Malls and brand stores have fixed prices.','Temples: cover shoulders and knees; remove shoes inside halls.','Taxis: ask for the meter; tuk-tuks: agree the fare first. The Grab app works for cars and vans.','Ignore strangers who say the Grand Palace or a temple is "closed today" and offer a tour; it is a well-known scam.','Never buy gemstones without independent certification. Buddha images and antiques need Thai export permission.','Liquids (oils, balms, sauces) go in checked bags; Benjarong and ceramics in hand luggage, well wrapped.','Malls: ask about the VAT Refund for Tourists (passport + receipts). Airport shops are the costliest.','Kids: carry sunscreen, hats and water; January afternoons are hot.'];

// Kids & Travel tab
const KIDFOOD=[
 {name:'Thai omelette on rice',th:'ไข่เจียว',what:'Fluffy fried egg on rice; not spicy at all. The safest order anywhere.',where:'Any street stall or restaurant',lo:40,hi:80,veg:1},
 {name:'Fried rice',th:'ข้าวผัด',what:'Plain egg, chicken or pineapple fried rice. Ask "mai phet".',where:'Everywhere',lo:50,hi:150,veg:1},
 {name:'Chicken satay',th:'ไก่สะเต๊ะ',what:'Grilled chicken sticks with sweet peanut sauce.',where:'Night markets, food courts',lo:50,hi:100},
 {name:'Fried chicken',th:'ไก่ทอด',what:'Crispy Thai fried chicken, often with sticky rice.',where:'Street carts, markets',lo:40,hi:100},
 {name:'Khao Man Gai',th:'ข้าวมันไก่',what:'Soft poached chicken on garlic rice with clear soup.',where:'Food courts, Go-Ang Pratunam',lo:50,hi:100},
 {name:'Pad See Ew',th:'ผัดซีอิ๊ว',what:'Wide rice noodles fried with soy sauce, egg and greens; mild and sweet.',where:'Restaurants, food courts',lo:60,hi:120,veg:1},
 {name:'Banana roti',th:'โรตีกล้วย',what:'Crispy pancake with banana and condensed milk; a treat.',where:'Night markets, Ao Nang carts',lo:40,hi:80,veg:1},
 {name:'Mango sticky rice',th:'ข้าวเหนียวมะม่วง',what:'Sweet mango with coconut sticky rice.',where:'Markets, restaurants',lo:80,hi:150,veg:1},
 {name:'Coconut ice cream',th:'ไอศกรีมกะทิ',what:'Served in a coconut shell; kids love it.',where:'ICONSIAM food hall, night markets',lo:40,hi:80,veg:1},
 {name:'7-Eleven toastie',th:'แซนวิชอบ',what:'Ham-and-cheese or cheese toasted sandwich, heated in store. Good breakfast backup.',where:'Every 7-Eleven',lo:30,hi:50},
 {name:'Fruit & shakes',th:'ผลไม้',what:'Cut mango, watermelon, pineapple; fresh fruit shakes.',where:'Everywhere',lo:30,hi:80,veg:1},
 {name:'Familiar food',th:'',what:'McDonald\'s, KFC, Swensen\'s ice cream, pizza and Indian restaurants are easy to find in malls and Ao Nang.',where:'Malls (ICONSIAM, Siam Paragon, MBK), Ao Nang beach road',lo:100,hi:400}
];
const KIDTIPS=['Say "mai phet" (not spicy) every time you order for the kids; Thai "mild" can still be hot.','Carry water, wet wipes, hats and sunscreen; January afternoons are hot.','Ice in restaurants and 7-Eleven is factory-made and generally safe; avoid street ice for small children if unsure.','Milk, yoghurt drinks, bread, bananas and snacks are always at 7-Eleven.','Pack a small snack bag for long van rides (Day 2, 3 and 7).','Kids under 120 cm get in free at Wat Pho; many attractions have child prices, so carry proof of age.'];
const TRAVEL=[
 {grp:'Bangkok',items:[
  {t:'Private van with driver',p:'About ฿2,500–4,000 a day',d:'Best for your group of 8 with kids: luggage, air-con, one vehicle. Your plan books one for Day 2 (Ancient City) and Day 3 (Safari World). Agree hours and tolls first.',how:'Hotel desk, Grab (Van), Klook or 12Go'},
  {t:'Metered taxi',p:'Starts ฿35 (SUV ฿40)',d:'Up to 4 people per car, so 2 taxis for 8. Ask for the meter ("poet mi-toe"). From the airport add ฿50 surcharge plus tolls; Don Mueang to central Bangkok is usually ฿300–500 in total.',how:'Airport taxi counter; hail on the street'},
  {t:'Grab / Bolt app',p:'Fixed price shown before you book',d:'No bargaining and the driver sees the destination. Choose GrabCar XL or a van for 6–7 people. Grab Taxi adds ฿20 to the meter.',how:'Install Grab before the trip'},
  {t:'BTS Skytrain & MRT',p:'About ฿17–45 a ride; BTS day pass ฿150',d:'Fast and cool for Siam, Siam Paragon, MBK and Erawan Shrine; avoids traffic. Not ideal with lots of bags.',how:'Ticket machines; contactless card works on MRT'},
  {t:'River boats',p:'Orange-flag boat about ฿16; tourist boat ฿60 a ride or ฿200 a day',d:'Scenic way to the Grand Palace, Wat Pho and ICONSIAM. The small cross-river ferry from Tha Tien pier to Wat Arun costs only a few baht.',how:'Pay cash at the pier'},
  {t:'Tuk-tuk',p:'Roughly ฿100–200 for a short ride',d:'Fun once for the kids, but no seatbelts and fares are bargained. Agree the price before getting in.',how:'Street'}]},
 {grp:'Krabi',items:[
  {t:'Airport → Ao Nang',p:'Shuttle ฿150 a person; taxi or van about ฿600–900',d:'About 35–45 min. For 8 people with luggage a pre-booked 9–10 seat van is simplest.',how:'Counters in arrivals, or pre-book (12Go, Klook)'},
  {t:'Songthaew (red pickup bus)',p:'About ฿50–60 a person',d:'Shared open-back trucks between Ao Nang and Krabi Town. Cheap but no seatbelts; a hired van is better with small kids at night (Day 6 Walking Street).',how:'Wave one down on Ao Nang beach road'},
  {t:'Longtail boat to Railay',p:'About ฿100–200 a person each way',d:'Leaves when the boat fills from Ao Nang beach. Wet landing: carry sandals and a dry bag.',how:'Ticket booth at Ao Nang beach'},
  {t:'Four Islands tour',p:'About ฿1,000–1,300 an adult + park fee',d:'Includes pick-up, lunch and snorkel gear. National park fee is extra, in cash: ฿200–400 an adult and ฿100–200 a child depending on the park. Life jackets for kids are a must.',how:'Hotel or any tour desk in Ao Nang'},
  {t:'Longtail at Chao Fah pier',p:'Agree per boat (about ฿300–500)',d:'For Khao Khanab Nam cave on Day 5; about 15 min each way.',how:'Chao Fah pier, Krabi Town'}]},
 {grp:'Flights & airports',items:[
  {t:'Thai AirAsia baggage',p:'Check your booking',d:'Budget fares may not include checked bags; add them online before the trip, it costs more at the airport. Shopping goes in checked bags.',how:'AirAsia app'},
  {t:'Don Mueang on Day 7',p:'Leave Bang Saen by 4 pm',d:'Sunday evening traffic into Bangkok is heavy; allow 2½–3 hours and arrive 3 hours before FD 124.',how:''}]}
];

// Brand guide: what to buy from each brand (prices tentative, Dec 2026)
const BRANDS=[
 {cat:'Food & snacks',b:'ChaTraMue',th:'ชาตรามือ',buy:'Thai tea mix (red-and-gold pack), green tea mix, ready-made Thai iced tea',lo:100,hi:180,where:'Big C, Tops, Gourmet Market, its own tea kiosks',top:1},
 {cat:'Food & snacks',b:'Tao Kae Noi',th:'เถ้าแก่น้อย',buy:'Crispy seaweed sheets: Original, Hot & Spicy, Tom Yum',lo:30,hi:70,where:'7-Eleven, Big C, airport shops',top:1},
 {cat:'Food & snacks',b:'Koh-Kae',th:'โก๋แก่',buy:'Coated peanuts: coconut cream, wasabi, tom yum flavours',lo:20,hi:50,where:'7-Eleven, Big C'},
 {cat:'Food & snacks',b:'Bento',th:'เบนโตะ',buy:'Sweet & spicy squid snack strips',lo:20,hi:40,where:'7-Eleven, Big C'},
 {cat:'Food & snacks',b:'Mae Ploy',th:'แม่พลอย',buy:'Green, red, Panang and Massaman curry paste tubs; sweet chilli sauce',lo:40,hi:90,where:'Big C, Tops',top:1},
 {cat:'Food & snacks',b:'Lobo',th:'โลโบ',buy:'Seasoning packs: Tom Yum, Pad Thai, green curry (easy to pack)',lo:20,hi:40,where:'Big C, Tops, 7-Eleven'},
 {cat:'Food & snacks',b:'Blue Elephant',th:'บลูเอเลแฟนท์',buy:'Premium Thai cooking kits and pastes; nice gift boxes',lo:120,hi:250,where:'Gourmet Market, ICONSIAM, airport'},
 {cat:'Food & snacks',b:'Mama',th:'มาม่า',buy:'Instant noodles: Tom Yum Kung (shrimp), pork, and jok (rice porridge cups)',lo:6,hi:25,where:'7-Eleven, Big C (cheaper in multipacks)'},
 {cat:'Food & snacks',b:'Doi Kham',th:'ดอยคำ',buy:'Dried mango and fruit, fruit juices, honey (Royal Project brand)',lo:40,hi:200,where:'Doi Kham shops, Big C, Tops, airport'},
 {cat:'Food & snacks',b:'Kunna',th:'คุณนา',buy:'Freeze-dried durian, soft-dried mango, jackfruit chips',lo:100,hi:450,where:'King Power, Gourmet Market, Big C',top:1},
 {cat:'Food & snacks',b:'Maepranom',th:'แม่ประนอม',buy:'Thai chilli paste in oil (nam prik pao), sweet chilli sauce',lo:30,hi:80,where:'Big C, Tops'},
 {cat:'Beauty & spa',b:'Srichand',th:'ศรีจันทร์',buy:'Translucent oil-control setting powder (the classic green-tin brand)',lo:100,hi:350,where:'Watsons, Boots, Eveandboy, 7-Eleven (mini sizes)',top:1},
 {cat:'Beauty & spa',b:'Mistine',th:'มิสทิน',buy:'Aqua Base UV sunscreen, eyeliner, mascara; very cheap',lo:80,hi:300,where:'Watsons, Boots, Big C, 7-Eleven',top:1},
 {cat:'Beauty & spa',b:'Cathy Doll / Baby Bright',th:'เคที่ดอลล์',buy:'Lip tints, cushion foundation, sheet masks (Thai Karmart brands)',lo:60,hi:400,where:'Watsons, Eveandboy, 7-Eleven sachets'},
 {cat:'Beauty & spa',b:'4U2',th:'โฟร์ยูทู',buy:'Lip tints and matte lipsticks',lo:150,hi:300,where:'Watsons, Eveandboy, malls'},
 {cat:'Beauty & spa',b:'Smooth E',th:'สมูทอี',buy:'Gentle face cleanser and scar/skin creams',lo:150,hi:600,where:'Pharmacies, Boots, Watsons'},
 {cat:'Beauty & spa',b:'Snail White',th:'สเนลไวท์',buy:'Brightening face creams and gels',lo:400,hi:1000,where:'Watsons, Boots, King Power'},
 {cat:'Beauty & spa',b:'Madame Heng',th:'มาดามเฮง',buy:'Original herbal soap and Merry Bell soap bars; cheap gift packs',lo:25,hi:150,where:'Big C, Watsons, markets',top:1},
 {cat:'Beauty & spa',b:'K.Brothers',th:'เค.บราเธอร์ส',buy:'Rice milk soap bars',lo:30,hi:100,where:'Big C, Watsons'},
 {cat:'Beauty & spa',b:'Oriental Princess',th:'โอเรียนทอล พริ้นเซส',buy:'Bath and body gift sets, hand creams',lo:200,hi:900,where:'Own shops in malls (Siam Paragon, CentralWorld, MBK)'},
 {cat:'Beauty & spa',b:'Beauty Buffet',th:'บิวตี้ บุฟเฟ่ต์',buy:'Milk body lotions and face masks, low prices',lo:100,hi:400,where:'Own shops in malls'},
 {cat:'Beauty & spa',b:'Poy-Sian / Hong Thai / Peppermint Field',th:'โป๊ยเซียน หงส์ไทย',buy:'Herbal nasal inhalers (Ya Dom) and balms; buy a dozen for gifts',lo:15,hi:60,where:'7-Eleven, pharmacies, Boots, Watsons',top:1},
 {cat:'Beauty & spa',b:'Tiger Balm / Siang Pure / Counterpain',th:'ยาหม่องตราเสือ',buy:'White & red balm, menthol oil, muscle rub cream',lo:40,hi:200,where:'Pharmacies, 7-Eleven, Boots'},
 {cat:'Beauty & spa',b:'Panpuri',th:'ปัณณ์พุริ',buy:'Siamese Water body oil, hand cream and candles (luxury gift)',lo:800,hi:3500,where:'Own stores: ICONSIAM, Siam Paragon, CentralWorld',top:1},
 {cat:'Beauty & spa',b:'HARNN / Thann / Erb',th:'หาญ ธัญ เอิบ',buy:'Natural soaps, essential oils, spa gift sets',lo:500,hi:3000,where:'ICONSIAM, Siam Paragon, Emporium'}
];
