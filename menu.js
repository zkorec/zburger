/* MENÜ VERİSİ: ürünler, fiyatlar ve metinler.
   Fiyat değiştirmek için yalnızca p: (tek fiyat) ve s: (boy ve fiyat) değerlerini düzenleyin.
   Fotoğraf: img/ÜRÜN-ID.webp (f: başka dosya adı, fb: boya göre fotoğraf, yok: fotoğrafı yok, tem ve tb: temsilî).
   hot: çok sevilen, k: burger içeriği.
   Metinlerde ilk değer Türkçe, ikincisi İngilizcedir. */
const BOY={c:['Çeyrek','Quarter'],y:['Yarım','Half'],u:['Üç çeyrek','¾ loaf'],t:['Tam','Full'],p:['Porsiyon','Plate'],k:['Küçük','Small'],o:['Orta','Medium'],b:['Büyük','Large'],m:['Mega','Mega'],4:["4'lü",'4 pcs'],6:["6'lı",'6 pcs'],8:["8'li",'8 pcs'],yr:['Yarım','Half'],bt:['Bütün','Whole']};
const FR=['Patates kızartması ile gelir.','Served with fries.'], YN=['Yanında karışık turşu ve ızgara patates.','Served with mixed pickles and grilled potatoes.'];
const V={
zburger:{ad:'Zburger',slogan:['Gerçek lezzet, gerçek smash!','Real taste, real smash!'],bilgi:['%100 dana eti, günlük hazırlanır','100% beef, prepared daily'],adres:'İstanbul Cd. No:137/B, Atatürk Mah., Lüleburgaz',yan:['ysh','sgm','dpe'],kat:[
 {ad:['Burgerler','Burgers'],u:[
  {id:'bha',n:['Hamburger'],p:360,hot:1,d:FR,k:'marul domates kofte cheddar tursu ketcap mayo burgersos'},
  {id:'bch',n:['Cheese Burger'],p:400,d:FR,k:'kofte cheddar cheddar tursu ketcap mayo burgersos'},
  {id:'bzb',n:['Z Burger'],p:460,d:FR,k:'marul domates kofte cheddar cheddar tursu tazesogan sarimsak ketcap'},
  {id:'btx',n:['Texas Burger'],p:460,hot:1,d:FR,k:'marul domates kofte cheddar kasar morsogan tursu truf'},
  {id:'b19',n:['1944 Burger'],p:460,k:'kofte cheddar cheddar citir parmesan tursu sarimsak'},
  {id:'bpr',n:['Prime Burger'],p:550,hot:1,d:FR,k:'kofte cheddar cheddar kuruet karamel mantar kibrit truf burgersos'},
  {id:'bbq',n:['BBQ Burger'],p:500,d:FR,k:'kofte cheddar cheddar karamel kuruet tursu bbq mayo'},
  {id:'bmx',n:['Mexican Burger'],p:500,d:FR,k:'marul kofte cheddar cheddar jalapeno citir tursu chipotle'},
  {id:'bpi',n:['Pickle Burger'],p:500,d:FR,k:'kofte cheddar cheddar relish beyazsogan sarimsak'}]},
 {ad:['Yan ürünler','Sides'],u:[
  {id:'ykl',tem:1,n:['Klasik patates','Classic fries'],d:['Patates kızartması.','French fries.'],s:{k:120,o:140,b:160}},
  {id:'ykj',n:['Kajun patates','Cajun fries'],d:['Cajun baharatlı patates kızartması.','Fries with cajun seasoning.'],s:{k:120,o:140,b:160}},
  {id:'ypr',yok:1,n:['Parmesan patates','Parmesan fries'],d:['Parmesan peynirli patates kızartması.','Fries with parmesan.'],s:{k:120,o:140,b:160}},
  {id:'ysh',n:['Soğan halkası','Onion rings'],d:['Çıtır soğan halkaları.','Crispy onion rings.'],s:{4:120,6:140,8:160}},
  {id:'ykr',n:['Patates kroket','Potato croquettes'],d:['Kızarmış patates kroket.','Fried potato croquettes.'],s:{4:120,6:140,8:160}},
  {id:'yaf',n:['Atıştırmalık Festivali','Snack Festival'],d:['Patates kızartması, soğan halkası, patates kroket, mozzarella çubuğu ve dana sosis. Küçükte her birinden 2, ortada 4, büyükte 6, megada 8 adet.','Fries, onion rings, potato croquettes, mozzarella sticks and beef sausages. 2 of each in small, 4 in medium, 6 in large, 8 in mega.'],s:{k:220,o:250,b:300,m:380}}]},
 {ad:['Soslar','Sauces'],mini:1,u:[['ran','Ranch'],['chi','Chipotle'],['sgm','Sarımsaklı mayonez','Garlic mayo'],['swe','Sweet chili'],['bar','Barbekü','Barbecue'],['per','Peri peri'],['ket','Ketçap','Ketchup'],['may','Mayonez','Mayonnaise'],['tru','Trüflü mayonez','Truffle mayo']].map(x=>({id:x[0],n:[x[1],x[2]],p:20}))},
 {ad:['Tatlı burgerler','Dessert burgers'],u:[
  {id:'tnu',n:['Nutellalı Tatlı Burger','Nutella Burger'],p:180,d:['Tereyağında kızarmış burger ekmeği, bol Nutella.','Butter-toasted bun with plenty of Nutella.'],k:'nutella'},
  {id:'taf',n:['Antep Fıstığı Kremalı Burger','Pistachio Cream Burger'],p:180,d:['Tereyağında kızarmış burger ekmeği, yoğun Antep fıstığı kreması.','Butter-toasted bun with rich pistachio cream.'],k:'fistik'},
  {id:'tbi',n:['Bisküvi Kremalı Burger','Biscuit Cream Burger'],p:180,d:['Kızarmış burger ekmeği, karamelimsi bisküvi kreması.','Toasted bun with caramel-like biscuit cream.'],k:'biskuvi'},
  {id:'tsr',n:['Süt Reçelli Burger','Milk Jam Burger'],p:180,d:['Tereyağında kızarmış burger ekmeği, süt reçeli.','Butter-toasted bun with milk jam.'],k:'sutreceli'}]},
 {ad:['İçecekler','Drinks'],mini:1,u:[
  {id:'dpe',n:['Pepsi 330 ml'],p:90},{id:'dpz',n:['Pepsi Zero 330 ml'],p:90},{id:'d7u',n:['7UP 330 ml'],p:90},{id:'dye',yok:1,n:['Yedigün 330 ml'],p:90},
  {id:'dba',f:'cup',n:['Büyük ayran 270 ml','Large ayran 270 ml'],p:60},{id:'dka',f:'cup',n:['Ayran 170 ml'],p:40},{id:'dky',n:['Kara Maya yayık ayran 275 ml','Kara Maya churned ayran 275 ml'],p:70},{id:'dke',n:['Kara Maya ekşi ayran 275 ml','Kara Maya sour ayran 275 ml'],p:70},{id:'dac',n:['Acılı ayran 275 ml','Spicy ayran 275 ml'],p:64}]}]},
zkorec:{ad:'Zkoreç',slogan:['Ateşi bol, lezzeti tam.','Plenty of fire, full of flavour.'],bilgi:['Süt kuzu kokoreç, kömür ateşinde','Milk-fed lamb kokoreç, cooked over charcoal'],adres:'İstanbul Cd. No:137/A, Atatürk Mah., Lüleburgaz',yan:['kba','ksa','kpe'],kat:[
 {ad:['Kokoreç','Kokoreç'],not:['“Bademli” adı kokoreçin şeklinden gelir, içinde badem yoktur.','“Bademli” refers to the shape of the kokoreç; it contains no almonds.'],u:[
  {id:'kin',fb:{c:'kin_c'},n:['İnce kıyım kuzu kokoreç','Finely chopped lamb kokoreç'],hot:1,d:['Özel sarım, uykuluklu bademli kokoreç, ince kıyılmış. '+YN[0],'Grilled lamb intestines with sweetbreads, finely chopped, in bread. '+YN[1]],s:{c:220,y:348,u:540,t:700}},
  {id:'kir',fb:{c:'kir_c'},n:['İri kıyım kuzu kokoreç','Coarsely chopped lamb kokoreç'],hot:1,d:['Özel sarım, uykuluklu bademli kokoreç, iri kıyılmış. '+YN[0],'Grilled lamb intestines with sweetbreads, coarsely chopped, in bread. '+YN[1]],s:{c:220,y:348,u:540,t:700}},
  {id:'kha',fb:{c:'kha_c'},n:['Halka kesim kuzu kokoreç','Ring-cut lamb kokoreç'],d:['Özel sarım, uykuluklu bademli kokoreç, halka halka kesilmiş. '+YN[0],'Grilled lamb intestines with sweetbreads, cut in rings, in bread. '+YN[1]],s:{c:240,y:360,u:560,t:748}},
  {id:'ksp',n:['Special kuzu kokoreç','Special lamb kokoreç'],d:['Kırmızı biber, yeşil biber ve domatesli kokoreç. '+YN[0],'Kokoreç with red pepper, green pepper and tomato. '+YN[1]],s:{c:220,y:320,u:480,t:620}},
  {id:'kat',yok:1,n:['Atom kokoreç','Atom kokoreç'],d:['Kuzu kokoreç ve kuzu uykuluk bir arada.','Lamb kokoreç and lamb sweetbreads together.'],s:{y:400,u:600,t:800}}]},
 {ad:['Izgara','Grill'],u:[
  {id:'guy',yok:1,n:['Uykuluk','Lamb sweetbreads'],hot:1,d:['İsteğe göre domates ve soğanla. '+YN[0]+' Porsiyon ızgara domates, soğan ve biberle gelir.','With tomato and onion if you like. '+YN[1]+' The plate comes with grilled tomato, onion and pepper.'],s:{y:340,u:540,t:620,p:460}},
  {id:'gsi',fb:{c:'gsi_c',p:'gsi_p'},tb:'p',n:['Kuzu şiş','Lamb shish'],d:['İsteğe göre domates ve soğanla. '+YN[0]+' Porsiyon ızgara domates, soğan ve biberle gelir.','With tomato and onion if you like. '+YN[1]+' The plate comes with grilled tomato, onion and pepper.'],s:{c:240,y:352,u:480,t:680,p:479.2}},
  {id:'gsu',fb:{c:'gsu_c',u:'gsu_u',t:'gsu_u'},n:['Sucuk','Sucuk (spiced beef sausage)'],d:['%100 dana sucuk, isteğe göre domates ve soğanla. '+YN[0]+' Porsiyon ızgara domates, soğan ve biberle gelir.','100% beef sausage, with tomato and onion if you like. '+YN[1]+' The plate comes with grilled tomato, onion and pepper.'],s:{c:180,y:320,u:520,t:640,p:360}},
  {id:'gta',tem:1,n:['Tavuk','Chicken'],d:['İsteğe göre domates ve soğanla. '+YN[0]+' Porsiyon ızgara domates, soğan ve biberle gelir.','With tomato and onion if you like. '+YN[1]+' The plate comes with grilled tomato, onion and pepper.'],s:{c:180,y:248,u:352,t:480,p:320}}]},
 {ad:['İçecekler','Drinks'],mini:1,not:['Çay ikramımızdır.','Tea is on the house.'],u:[
  {id:'kba',f:'cup',n:['Büyük ayran 270 ml','Large ayran 270 ml'],p:60},{id:'kka',f:'cup',n:['Küçük ayran 170 ml','Small ayran 170 ml'],p:36},{id:'kky',f:'dky',n:['Kara Maya yayık ayran 275 ml','Kara Maya churned ayran 275 ml'],p:70},{id:'kke',f:'dke',n:['Kara Maya ekşi ayran 275 ml','Kara Maya sour ayran 275 ml'],p:70},{id:'ka1',f:'ay1',n:['Ayran 1 L'],p:120},{id:'ksa',f:'sal',n:['Acılı şalgam 300 ml','Spicy turnip juice 300 ml'],p:70},
  {id:'kpe',f:'dpe',n:['Pepsi 330 ml'],p:90},{id:'kp1',f:'pe1',n:['Pepsi 1 L'],p:120},{id:'kye',yok:1,n:['Yedigün 330 ml'],p:90},{id:'k7u',f:'d7u',n:['7UP 330 ml'],p:90},
  {id:'kso',f:'sod',n:['Soda','Mineral water'],p:24},{id:'kls',f:'lim',n:['Limonlu soda','Lemon mineral water'],p:24},{id:'ksu',f:'su',n:['Su 500 ml','Water 500 ml'],p:24}]}]},
zeki:{ad:'Köfteci Zeki',slogan:['Izgara köfte','Grilled köfte'],bilgi:['Kasap köftesi, közlenmiş biber, ızgara domates','Butcher’s meatballs, charred pepper, grilled tomato'],adres:'İstanbul Cd. No:137, Atatürk Mah., Lüleburgaz',yan:['zay','zpe','zso'],kat:[
 {ad:['Porsiyon köfteler','Köfte plates'],u:[
  {id:'zka',tem:1,n:['Kasap köfte','Butcher’s köfte'],p:450,d:['200 gr kasap köfte. Izgara domates, közlenmiş biber ve soğanla.','200 g butcher’s meatballs with grilled tomato, charred pepper and onion.']},
  {id:'zpi',tem:1,n:['Pideli köfte','Köfte on pide'],p:450,d:['Tırnak pide üzerinde 200 gr kasap köfte, yoğurt, tereyağlı özel sos, domates, soğan ve közlenmiş biber.','200 g meatballs on pide bread with yoghurt, buttery house sauce, tomato, onion and charred pepper.']},
  {id:'zbe',tem:1,n:['Beğendili köfte','Köfte on aubergine purée'],p:450,d:['Köz patlıcan beğendi üzerinde 200 gr kasap köfte, isteğe bağlı baharatlı tereyağı, domates, soğan ve közlenmiş biber.','200 g meatballs on smoked aubergine purée, optional spiced butter, tomato, onion and charred pepper.']},
  {id:'zis',tem:1,n:['Islama köfte','Islama köfte'],p:450,d:['Özel sosla hazırlanmış ekşi mayalı ekmek üzerinde 200 gr kasap köfte. Izgara domates, közlenmiş biber ve soğanla.','200 g meatballs on sourdough soaked in house sauce, with grilled tomato, charred pepper and onion.']},
  {id:'zks',tem:1,n:['Kaşarlı köfte','Köfte with cheese'],p:450,d:['Cheddar ve kaşar peynirli 250 gr köfte. Izgara domates, közlenmiş biber ve soğanla.','250 g meatballs with cheddar and kashar cheese, grilled tomato, charred pepper and onion.']},
  {id:'zko',tem:1,n:['Köy usulü köfte','Village-style köfte'],p:450,d:['Patates kızartması üzerinde yoğurt, köy usulü domates sosu ve 200 gr kasap köfte.','200 g meatballs over fries with yoghurt and village-style tomato sauce.']}]},
 {ad:['Ekmek arası','In bread'],u:[{id:'zek',tem:1,n:['Ekmek arası köfte','Köfte in bread'],s:{yr:300,bt:600},d:['Domates, soğan ve közlenmiş biberle.','With tomato, onion and charred pepper.']}]},
 {ad:['İçecekler','Drinks'],mini:1,u:[{id:'zay',f:'cup',n:['Eker ayran 270 ml'],p:50},{id:'zto',f:'cup',n:['Eker Tombul ayran 293 ml'],p:30},{id:'zpe',f:'dpe',n:['Pepsi'],p:80},{id:'z7u',f:'d7u',n:['7UP'],p:80},{id:'zye',yok:1,n:['Yedigün'],p:80},{id:'zso',f:'sod',n:['Soda çeşitleri','Mineral waters'],p:25}]}]}
};
const L={kofte:['Smash köfte','Smashed beef patty'],cheddar:['Cheddar','Cheddar'],kasar:['Kaşar','Kashar cheese'],marul:['Marul','Lettuce'],domates:['Domates','Tomato'],morsogan:['Mor soğan','Red onion'],tazesogan:['Taze soğan','Fresh onion'],beyazsogan:['Beyaz soğan','White onion'],tursu:['Turşu','Pickles'],jalapeno:['Jalapeño','Jalapeño'],relish:['Salatalık relish','Pickle relish'],citir:['Çıtır soğan','Crispy onion'],karamel:['Karamelize soğan','Caramelised onion'],parmesan:['Parmesan','Parmesan'],kuruet:['Kuru et','Cured beef'],mantar:['Kremalı mantar','Creamy mushrooms'],kibrit:['Kibrit patates','Matchstick potatoes'],ketcap:['Ketçap','Ketchup'],mayo:['Mayonez','Mayonnaise'],burgersos:['Burger sos','Burger sauce'],sarimsak:['Sarımsaklı mayonez','Garlic mayo'],truf:['Trüflü mayonez','Truffle mayo'],bbq:['Barbekü sos','Barbecue sauce'],chipotle:['Chipotle sos','Chipotle sauce'],nutella:['Nutella','Nutella'],fistik:['Antep fıstığı kreması','Pistachio cream'],biskuvi:['Bisküvi kreması','Biscuit cream'],sutreceli:['Süt reçeli','Milk jam']};

