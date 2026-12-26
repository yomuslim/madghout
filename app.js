/* ============ config ============ */
let WHATSAPP_NUMBER = "201010895586"; // orders destination (client sheet: رقم واتساب الأوردرات)
let CONTACT_WA = "201131589950";                 // restaurant WhatsApp
let CURRENCY = { ar: "ج.م", en: "EGP" };
let DELIVERY_FEE = 0;

/* ============ flavour choices ============ */
/* Trays where the customer picks a flavour for each half. The list is the restaurant's own five chicken flavours. */
const FLAVOURS = [
  { id: "original", ar: "أوريجنال", en: "Original" },
  { id: "tandoori", ar: "تندوري", en: "Tandoori" },
  { id: "bbq", ar: "باربكيو", en: "BBQ" },
  { id: "sweetchilli", ar: "سويت شيلي", en: "Sweet Chili" },
  { id: "biryani", ar: "برياني", en: "Biryani" }
];
const PICKS = { "offer-7": 3 }; /* ملوك الدجاج: 3 half madghout, a flavour for each */
const pickN = id => PICKS[id] || 0;

/* ============ menu (fallback until the sheet answers) ============ */
let CATS = [{"id":"chicken","ar":"مضغوط فراخ","en":"Chicken Madghout","order":0,"on":true},{"id":"meat","ar":"مضغوط لحم بلدي","en":"Beef Madghout","order":1,"on":true},{"id":"mab","ar":"المبكبكة الليبية","en":"Libyan Mbakbaka","order":2,"on":true},{"id":"offers","ar":"العروض والصواني","en":"Trays & Offers","order":3,"on":true},{"id":"extras","ar":"إضافات ومشروبات","en":"Extras & Drinks","order":4,"on":true}];
let MENU = [{"id":"original","cat":"مضغوط فراخ","price":"Quarter","ar":{"name":"مضغوط أوريجنال","desc":"طريقتنا في الضغط، رز بسمتي مدفون في عصارة البهارات، ومعاه دقوس وتومية.","unit":""},"en":{"name":"Original Madghout","desc":"Our house method: basmati rice pressure-cooked in the spice juices, served with daqqous and toumeya.","unit":""},"img":"original.jpg","best":true,"offer":false,"sold":false,"sizes":[{"k":"ربع","ar":"ربع","en":"Quarter","price":170,"order":0},{"k":"نص","ar":"نص","en":"Half","price":250,"order":1}]},{"id":"tandoori","cat":"مضغوط فراخ","price":"Quarter","ar":{"name":"مضغوط تندوري","desc":"فراخ غرقانة في تتبيلة التندوري الهندية ومدفونة مع الرز.","unit":""},"en":{"name":"Tandoori Madghout","desc":"Chicken soaked in Indian tandoori marinade and buried in the rice.","unit":""},"img":"tandoori.jpg","best":true,"offer":false,"sold":false,"sizes":[{"k":"ربع","ar":"ربع","en":"Quarter","price":180,"order":0},{"k":"نص","ar":"نص","en":"Half","price":260,"order":1}]},{"id":"bbq","cat":"مضغوط فراخ","price":"Quarter","ar":{"name":"مضغوط باربكيو","desc":"فراخ مضغوطة في صوص الباربكيو المدخّن.","unit":""},"en":{"name":"BBQ Madghout","desc":"Chicken pressure-cooked in smoked BBQ sauce.","unit":""},"img":"bbq.jpg","best":true,"offer":false,"sold":false,"sizes":[{"k":"ربع","ar":"ربع","en":"Quarter","price":175,"order":0},{"k":"نص","ar":"نص","en":"Half","price":255,"order":1}]},{"id":"sweetchilli","cat":"مضغوط فراخ","price":"Quarter","ar":{"name":"مضغوط سويت شيلي","desc":"فراخ مضغوطة ومغمورة بصلصة السويت شيلي.","unit":""},"en":{"name":"Sweet Chili Madghout","desc":"Chicken cooked and coated in sweet chili sauce.","unit":""},"img":"sweetchilli.jpg","best":true,"offer":false,"sold":false,"sizes":[{"k":"ربع","ar":"ربع","en":"Quarter","price":175,"order":0},{"k":"نص","ar":"نص","en":"Half","price":255,"order":1}]},{"id":"biryani","cat":"مضغوط فراخ","price":"Quarter","ar":{"name":"مضغوط برياني","desc":"فراخ مضغوطة بخلطة وتوابل البرياني الغنية.","unit":""},"en":{"name":"Biryani Madghout","desc":"Chicken cooked with a rich biryani spice mix.","unit":""},"img":"biryani.jpg","best":true,"offer":false,"sold":false,"sizes":[{"k":"ربع","ar":"ربع","en":"Quarter","price":175,"order":0},{"k":"نص","ar":"نص","en":"Half","price":255,"order":1}]},{"id":"beef","cat":"مضغوط لحم بلدي","price":295,"ar":{"name":"مضغوط لحم بلدي","desc":"لحم بلدي طازج مدبوح يوميًا، مع رز بسمتي مضغوط ودقوس وتومية.","unit":""},"en":{"name":"Local Beef Madghout","desc":"Fresh local beef butchered daily, with pressure-cooked basmati, daqqous and toumeya.","unit":""},"img":"meat.jpg","best":true,"offer":false,"sold":false},{"id":"maqalqal","cat":"مضغوط لحم بلدي","price":310,"ar":{"name":"مضغوط مقلقل لحم بلدي","desc":"لحم بلدي غرقان في تسبيكة المقلقل، مع رز بسمتي مضغوط.","unit":""},"en":{"name":"Beef Maqalqal Madghout","desc":"Local beef in a rich maqalqal sauce, with pressure-cooked basmati.","unit":""},"img":"maqalqal.jpg","best":false,"offer":false,"sold":false},{"id":"mab-meat","cat":"المبكبكة الليبية","price":265,"ar":{"name":"مبكبكة باللحم","desc":"مكرونة مبكبكة ليبية باللحم في صلصة الطماطم والتوابل.","unit":""},"en":{"name":"Mbakbaka with Beef","desc":"Libyan mbakbaka pasta with beef in tomato and spice sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"mab-sausage","cat":"المبكبكة الليبية","price":170,"ar":{"name":"مبكبكة بالسجق","desc":"مكرونة مبكبكة ليبية بالسجق في صلصة الطماطم والتوابل.","unit":""},"en":{"name":"Mbakbaka with Sausage","desc":"Libyan mbakbaka pasta with sausage in tomato and spice sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"mab-kofta","cat":"المبكبكة الليبية","price":180,"ar":{"name":"مبكبكة بكرات اللحم","desc":"مكرونة مبكبكة ليبية بكرات اللحم في صلصة الطماطم.","unit":""},"en":{"name":"Mbakbaka with Meatballs","desc":"Libyan mbakbaka pasta with beef meatballs in tomato sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"mab-chicken","cat":"المبكبكة الليبية","price":160,"ar":{"name":"مبكبكة بالفراخ","desc":"مكرونة مبكبكة ليبية بالفراخ في صلصة الطماطم والتوابل.","unit":""},"en":{"name":"Mbakbaka with Chicken","desc":"Libyan mbakbaka pasta with chicken in tomato and spice sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"offer-1","cat":"العروض والصواني","price":1069,"ar":{"name":"صينية العريس","desc":"2 نص مضغوط + 2 مضغوط لحم بلدي + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ1240 ج.م","unit":""},"en":{"name":"Groom's Tray","desc":"2 half chicken madghout + 2 beef madghout + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya, daqqous - was EGP 1240","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-2","cat":"العروض والصواني","price":660,"ar":{"name":"عرض الليبي","desc":"2 نص مضغوط + مبكبكة بالسجق — كان بـ690 ج.م","unit":""},"en":{"name":"El Liby Offer","desc":"2 half chicken madghout + mbakbaka with sausage - was EGP 690","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-3","cat":"العروض والصواني","price":765,"ar":{"name":"عرض الرايق","desc":"نص مضغوط + مضغوط لحم بلدي + مبكبكة بالسجق + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ860 ج.م","unit":""},"en":{"name":"El Rayeq Mix","desc":"Half chicken madghout + beef madghout + mbakbaka with sausage + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya and daqqous - was EGP 860","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-4","cat":"العروض والصواني","price":755,"ar":{"name":"عرض الأكيلة","desc":"مضغوط لحم بلدي + نص مضغوط + مبكبكة بالسجق + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ840 ج.م","unit":""},"en":{"name":"El Akela Mix","desc":"Beef madghout + half chicken madghout + mbakbaka with sausage + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya and daqqous - was EGP 840","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-5","cat":"العروض والصواني","price":872,"ar":{"name":"عرض التويز","desc":"2 مضغوط لحم بلدي + نص مضغوط + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ965 ج.م","unit":""},"en":{"name":"El Twins Mix","desc":"2 beef madghout + half chicken madghout + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya and daqqous - was EGP 965","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-6","cat":"العروض والصواني","price":820,"ar":{"name":"كبار المحلة VIP","desc":"مقلقل لحم بلدي + مضغوط لحم بلدي + مبكبكة بكرات اللحم + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ905 ج.م","unit":""},"en":{"name":"Mahalla VIP","desc":"Beef maqalqal + beef madghout + mbakbaka with meatballs + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya and daqqous - was EGP 905","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-7","cat":"العروض والصواني","price":815,"ar":{"name":"ملوك الدجاج","desc":"3 نص مضغوط بالنكهة اللي تختارها + بطاطس + 3 بيج كولا + سلطة زبادي وطحينة وكاتشب وتومية ودقوس — كان بـ900 ج.م","unit":""},"en":{"name":"Chicken Kings","desc":"3 half chicken madghout in the flavours you pick + chips, 3 big colas, yogurt salad, tahini, ketchup, toumeya, daqqous - was EGP 900","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-8","cat":"العروض والصواني","price":1340,"ar":{"name":"صينية العيلة (4-5 أفراد)","desc":"2 نص مضغوط + 2 مضغوط لحم بلدي + 2 مبكبكة بالسجق + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ1530 ج.م","unit":""},"en":{"name":"Family Tray (4-5)","desc":"2 half chicken madghout + 2 beef madghout + 2 mbakbaka with sausage + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya and daqqous - was EGP 1530","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"offer-9","cat":"العروض والصواني","price":2640,"ar":{"name":"صينية العزومة (6-8 أفراد)","desc":"4 نص مضغوط + 4 مضغوط لحم بلدي + 4 مبكبكة بالسجق + بطاطس + 2 بيج كولا + سلطة + سلطة زبادي + طحينة + كاتشب + تومية + دقوس — كان بـ2970 ج.م","unit":""},"en":{"name":"Feast Tray (6-8)","desc":"4 half chicken madghout + 4 beef madghout + 4 mbakbaka with sausage + chips, 2 big colas, salad, yogurt salad, tahini, ketchup, toumeya and daqqous - was EGP 2970","unit":""},"img":"","best":false,"offer":true,"sold":false},{"id":"x-1","cat":"إضافات ومشروبات","price":45,"ar":{"name":"رز بلبن الليبي","desc":"حلو الحليب والرز على الطريقة الليبية.","unit":""},"en":{"name":"Libyan Rice Pudding","desc":"Libyan-style rice pudding.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-2","cat":"إضافات ومشروبات","price":38,"ar":{"name":"فرايز","desc":"بطاطس مقرمشة.","unit":""},"en":{"name":"Fries","desc":"Crispy fries.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-3","cat":"إضافات ومشروبات","price":65,"ar":{"name":"تشيز فرايز","desc":"بطاطس بصوص الجبنة.","unit":""},"en":{"name":"Cheese Fries","desc":"Fries with cheese sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-4","cat":"إضافات ومشروبات","price":55,"ar":{"name":"فرايز باربكيو","desc":"بطاطس بصوص الباربكيو.","unit":""},"en":{"name":"BBQ Fries","desc":"Fries with BBQ sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-5","cat":"إضافات ومشروبات","price":55,"ar":{"name":"فرايز سويت شيلي","desc":"بطاطس بصوص السويت شيلي.","unit":""},"en":{"name":"Sweet Chili Fries","desc":"Fries with sweet chili sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-6","cat":"إضافات ومشروبات","price":50,"ar":{"name":"فرايز كاتشب","desc":"بطاطس بالكاتشب.","unit":""},"en":{"name":"Ketchup Fries","desc":"Fries with ketchup.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-7","cat":"إضافات ومشروبات","price":70,"ar":{"name":"أرز إضافي","desc":"طبق رز بسمتي مضغوط.","unit":""},"en":{"name":"Extra Rice","desc":"An extra plate of pressure-cooked basmati.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-8","cat":"إضافات ومشروبات","price":15,"ar":{"name":"بيج كولا","desc":"بيج كولا.","unit":""},"en":{"name":"Big Cola","desc":"Big Cola.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-9","cat":"إضافات ومشروبات","price":20,"ar":{"name":"دقوس","desc":"صوص الطماطم الحار على طريقتنا.","unit":""},"en":{"name":"Daqqous","desc":"Our house spicy tomato sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-10","cat":"إضافات ومشروبات","price":25,"ar":{"name":"تومية","desc":"تومية بالطريقة الخليجية.","unit":""},"en":{"name":"Toumeya","desc":"Gulf-style garlic sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-11","cat":"إضافات ومشروبات","price":30,"ar":{"name":"سلطة زبادي","desc":"زبادي بالخيار والنعناع.","unit":""},"en":{"name":"Yogurt Salad","desc":"Yogurt with cucumber and mint.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-12","cat":"إضافات ومشروبات","price":20,"ar":{"name":"سلطة","desc":"سلطة خضرا.","unit":""},"en":{"name":"Salad","desc":"Green salad.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-13","cat":"إضافات ومشروبات","price":25,"ar":{"name":"طحينة","desc":"طحينة.","unit":""},"en":{"name":"Tahini","desc":"Tahini.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-14","cat":"إضافات ومشروبات","price":20,"ar":{"name":"كاتشب","desc":"كاتشب.","unit":""},"en":{"name":"Ketchup","desc":"Ketchup.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-15","cat":"إضافات ومشروبات","price":25,"ar":{"name":"صوص باربكيو","desc":"صوص باربكيو.","unit":""},"en":{"name":"BBQ Sauce","desc":"BBQ sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false},{"id":"x-16","cat":"إضافات ومشروبات","price":25,"ar":{"name":"صوص سويت شيلي","desc":"صوص سويت شيلي.","unit":""},"en":{"name":"Sweet Chili Sauce","desc":"Sweet chili sauce.","unit":""},"img":"","best":false,"offer":false,"sold":false}];
let BEST = ["original","tandoori","bbq","sweetchilli","biryani","beef"];
let OFFER = ["offer-1","offer-2","offer-3","offer-4","offer-5","offer-6","offer-7","offer-8","offer-9"];

/* opening hours bounds (declared before first render so nothing reads them in TDZ) */
let OPEN_MIN = 13 * 60;
let CLOSE_MIN = 3 * 60;

const T = {"ar":{"brand":"مضغوط الليبي","brandSub":"مضغوط وأكل عربي خليجي · المحلة الكبرى","navHome":"الرئيسية","navMenu":"المنيو","navAbout":"عننا","navContact":"تواصل معانا","cart":"السلة","heroTag":"الشعبية · المحلة الكبرى","heroTitle":"مضغوط <em>الليبي</em>","heroLead":"رز بسمتي بيتضغط في حلة الضغط مع عصارة البهارات، فراخ بخمس نكهات، ولحم بلدي طازج بيتدبح كل يوم. اختار من المنيو، اكتب بياناتك، وأوردرك يوصلنا واتساب.","heroCta1":"اطلب من المنيو","heroCta2":"المواعيد والعنوان","fact1":"يوميًا","fact1b":"من ١ م لـ ٣ ص","fact2":"توصيل","fact2b":"٣٠–٤٥ دقيقة","fact3":"الدفع","fact3b":"عند الاستلام","f1":"في حلة الضغط","f1p":"الرز بيشرب نفس الشوربة والتوابل، فالطعم بيوصل لآخر حباية.","f2":"لحم بلدي طازج","f2p":"من دبيحة اليوم، مفيش حاجة مجمّدة.","f3":"فاتحين لحد ٣ الفجر","f3p":"كل يوم من ١ الضهر لحد ٣ بعد منتصف الليل.","bestEyebrow":"الأكثر طلبًا","bestTitle":"اللي الكل بيطلبه","bestSub":"أصناف بتتكرر على كل ترابيزة.","bestCta":"شوف المنيو كله","offersEyebrow":"عروض","offersTitle":"صواني وعروض","offersSub":"صواني للعيلة والعزومات بسعر أوفر من الأصناف لوحدها.","menuEyebrow":"المنيو","menuTitle":"اختار اللي على مزاجك","menuSub":"مضغوط فراخ ولحم، مبكبكة ليبية، صواني وإضافات.","aboutEyebrow":"عننا","aboutTitle":"مضغوط الليبي في المحلة","aboutP1":"مضغوط الليبي في الشعبية، بجوار مستشفى الربيع في المحلة الكبرى. رز بسمتي مضغوط في حلة الضغط، فراخ بخمس نكهات، ولحم بلدي طازج، ومع كل وجبة دقوس وتومية.","aboutP2":"اختار من المنيو، اكتب بياناتك، وإحنا بنجهز الأوردر ونوصله في ٣٠–٤٥ دقيقة.","stat1":"٣٦","stat1b":"صنف على المنيو","stat2":"٥","stat2b":"أقسام من المضغوط للإضافات","stat3":"٣ ص","stat3b":"بيفتح كل يوم لحد","stepsEyebrow":"إزاي تطلب","stepsTitle":"تلات خطوات","s1":"اختار من المنيو","s1p":"ضيف الأصناف اللي تحبها للسلة، وحدد الحجم والكمية.","s2":"اكتب بياناتك","s2p":"الاسم والموبايل والعنوان، ورسوم التوصيل بنأكدها معاك على الواتساب حسب منطقتك.","s3":"استلم وادفع","s3p":"بنجهز الأوردر ونوصله، والدفع عند الاستلام.","contactEyebrow":"تواصل معانا","contactTitle":"مكاننا","contactH":"مضغوط الليبي","placeEyebrow":"العنوان","placeTitle":"مكاننا","talkEyebrow":"التواصل","talkTitle":"كلّمنا","talkSub":"أرقامنا وحساباتنا ومواعيد العمل.","addrL":"العنوان","phoneL":"الموبايل","waL":"واتساب","addrV":"الشعبية، بجوار مستشفى الربيع، المحلة الكبرى","fbL":"فيسبوك","mapBtn":"افتح الخريطة","openMap":"افتح الموقع على الخريطة","hoursL":"المواعيد","home":"الرئيسية","heroKicker":"الشعبية · المحلة الكبرى","heroLine":"مضغوط فراخ · لحم بلدي · مبكبكة","heroFoot1":"يوميًا من ١ م لـ ٣ ص","heroFoot2":"أوردر من الموقع","prodAdd":"ضيف للسلة","fvPick":"اختار النكهات","fvTitle":"اختار نكهة لكل نص","fvHalf":"نص","fvLabel":"النكهات","fvAdd":"ضيف للسلة","prodBack":"ارجع للمنيو","prodRelated":"من نفس القسم","sold":"خلص النهاردة","prodMeta1":"من منيو مضغوط الليبي","prodMeta2":"فاتحين لحد ٣ الفجر","prodMeta3":"الدفع عند الاستلام","prodNF":"الصنف مش موجود","prodNFP":"يمكن الاسم اتغير. اختار من المنيو.","footP":"مضغوط وأكل عربي خليجي في المحلة الكبرى. اطلب من الموقع.","footNav":"روابط","footContact":"تواصل","copyR":"مضغوط الليبي · جميع الحقوق محفوظة","floatT":"اطلب من المنيو","emptyCart":"السلة فاضية","emptyHint":"اختار من المنيو الأول.","goMenu":"روح للمنيو","repeatLast":"اطلب تاني زي آخر مرة","checkout":"إتمام الأوردر","keepShop":"رجوع للمنيو","ckEyebrow":"الأوردر","ckTitle":"كمّل بياناتك","ckSub":"راجع الأصناف، اكتب بياناتك، وأكد الأوردر.","ckSum":"تفاصيل الطلب","ckData":"بياناتك","back":"رجوع للسلة","subtotal":"الإجمالي","sub":"المجموع","ship":"التوصيل","orderType":"نوع الطلب","delivery":"توصيل","pickup":"استلام من الفرع","name":"الاسم","namePh":"اسمك","phone":"رقم الموبايل","phonePh":"01xxxxxxxxx","address":"العنوان","addressPh":"الشارع والعلامة المميزة","notes":"ملاحظات","notesPh":"أي حاجة تحب تقولها (اختياري)","send":"ابعت الأوردر","sendNote":"راجع الأصناف والبيانات قبل الإرسال.","errName":"اكتب اسمك","errPhone":"رقم موبايل مصري صحيح (11 رقم)","errAddr":"اكتب العنوان","added":"اتضاف للسلة","removed":"اتشال من السلة","waHi":"مساء الخير، عايز أطلب من مضغوط الليبي","item":"الصنف","qty":"الكمية","total":"الإجمالي","type":"نوع الطلب","nm":"الاسم","ph":"الموبايل","ad":"العنوان","nt":"ملاحظات","orderHead":"أوردر جديد من موقع مضغوط الليبي","closedToast":"مقفولين دلوقتي، الأوردرات هترجع قريب.","payL":"الدفع","payV":"عند الاستلام","timeL":"وقت التوصيل المتوقع","timeV":"","minL":"أقل قيمة أوردر","minV":""},"en":{"brand":"EL LIBY","brandSub":"Madghout & Gulf food · Mahalla","navHome":"Home","navMenu":"Menu","navAbout":"About","navContact":"Contact","cart":"Cart","heroTag":"El Shaabeya · Mahalla","heroTitle":"EL LIBY <em>MADGHOUT</em>","heroLead":"Basmati rice pressure-cooked in the spice juices, five chicken flavours and fresh local beef. Pick from the menu, add your details, and your order reaches us on WhatsApp.","heroCta1":"Order from the menu","heroCta2":"Hours and address","fact1":"Daily","fact1b":"1 PM to 3 AM","fact2":"Delivery","fact2b":"30–45 minutes","fact3":"Payment","fact3b":"On delivery","f1":"In the pressure cooker","f1p":"The rice drinks the same broth and spices, so the flavour reaches every grain.","f2":"Fresh local beef","f2p":"From the day's butchering. Nothing frozen.","f3":"Open until 3 AM","f3p":"Every day from 1 PM until 3 after midnight.","bestEyebrow":"Most ordered","bestTitle":"What everyone orders","bestSub":"The plates that keep coming back.","bestCta":"See the full menu","offersEyebrow":"Offers","offersTitle":"Trays and offers","offersSub":"Family and gathering trays for less than the items apart.","menuEyebrow":"Menu","menuTitle":"Pick what you like","menuSub":"Chicken and beef madghout, Libyan mbakbaka, trays and extras.","aboutEyebrow":"About","aboutTitle":"El Liby in Mahalla","aboutP1":"El Liby is in El Shaabeya, next to El Rabie Hospital in Mahalla El Kobra. Pressure-cooked basmati, chicken in five flavours, fresh local beef, and free daqqous and toumeya with every plate.","aboutP2":"Pick from the menu, add your details, and we prepare and deliver within 30 to 45 minutes.","stat1":"36","stat1b":"items on the menu","stat2":"5","stat2b":"sections from madghout to extras","stat3":"3 AM","stat3b":"open until","stepsEyebrow":"How to order","stepsTitle":"Three steps","s1":"Pick from the menu","s1p":"Add what you like to the cart and set the size and quantity.","s2":"Add your details","s2p":"Name, mobile and address. We confirm the delivery fee on WhatsApp for your area.","s3":"Receive and pay","s3p":"We cook and deliver, and you pay cash on delivery.","contactEyebrow":"Contact","contactTitle":"Find us","contactH":"EL LIBY","placeEyebrow":"Address","placeTitle":"Find us","talkEyebrow":"Contact","talkTitle":"Talk to us","talkSub":"Our number, our accounts and our opening hours.","addrL":"Address","phoneL":"Mobile","waL":"WhatsApp","addrV":"El Shaabeya, next to El Rabie Hospital, Mahalla El Kobra","fbL":"Facebook","mapBtn":"Open the map","openMap":"Open our location on the map","hoursL":"Opening hours","home":"Home","heroKicker":"El Shaabeya · Mahalla","heroLine":"Chicken madghout · beef · mbakbaka","heroFoot1":"Daily 1 PM to 3 AM","heroFoot2":"Order from the site","prodAdd":"Add to cart","fvPick":"Pick the flavours","fvTitle":"Pick a flavour for each half","fvHalf":"Half","fvLabel":"Flavours","fvAdd":"Add to cart","prodBack":"Back to the menu","prodRelated":"More from this section","sold":"Sold out today","prodMeta1":"From the El Liby menu","prodMeta2":"Open until 3 AM","prodMeta3":"Pay on delivery","prodNF":"Item not found","prodNFP":"The name may have changed. Pick something from the menu.","footP":"Madghout and Gulf food in Mahalla El Kobra. Order from the site.","footNav":"Links","footContact":"Contact","copyR":"El Liby · All rights reserved","floatT":"Order from the menu","emptyCart":"Your cart is empty","emptyHint":"Pick something from the menu first.","goMenu":"Go to the menu","repeatLast":"Order again","checkout":"Checkout","keepShop":"Back to the menu","ckEyebrow":"Order","ckTitle":"Your details","ckSub":"Check your items, add your details and confirm.","ckSum":"Order details","ckData":"Your details","back":"Back to cart","subtotal":"Total","sub":"Subtotal","ship":"Delivery fee","orderType":"Order type","delivery":"Delivery","pickup":"Pick up from the branch","name":"Name","namePh":"Your name","phone":"Mobile number","phonePh":"01xxxxxxxxx","address":"Address","addressPh":"Street and landmark","notes":"Notes","notesPh":"Anything you want to tell us (optional)","send":"Send the order","sendNote":"Check the items and your details before sending.","errName":"Enter your name","errPhone":"A valid Egyptian mobile (11 digits)","errAddr":"Enter the address","added":"Added to cart","removed":"Removed from cart","waHi":"Hello, I would like to order from EL LIBY","item":"Item","qty":"Qty","total":"Total","type":"Order type","nm":"Name","ph":"Phone","ad":"Address","nt":"Notes","orderHead":"New order from the EL LIBY website","closedToast":"We are closed right now, orders reopen soon.","payL":"Payment","payV":"Cash on delivery","timeL":"Expected delivery","timeV":"","minL":"Minimum order","minV":""}};
/* ============ state ============ */
const S = {
  lang: localStorage.getItem("liby_lang") || "ar",
  cart: JSON.parse(localStorage.getItem("liby_cart") || "{}"),
  sel: JSON.parse(localStorage.getItem("liby_sel") || "{}"),
  fv: JSON.parse(localStorage.getItem("liby_fv") || "{}") || {},
  cat: "tray", q: "",
  view: "cart",
  type: "delivery",
  form: { name:"", phone:"", address:"", notes:"" }
};
const t = k => (T[S.lang] && T[S.lang][k]) || T.ar[k] || k;
const money = n => `${n.toLocaleString("en-US")} <span class="cur">${CURRENCY[S.lang]}</span>`;
const moneyTxt = n => n.toLocaleString("en-US") + " " + CURRENCY[S.lang];
const itemById = id => MENU.find(m => m.id === id);
const sizeOf = (m, k) => (m && m.sizes ? m.sizes.find(s => s.k === k) : null);
function selKey(m) { if (!m || !m.sizes || !m.sizes.length) return ""; const k = S.sel[m.id]; return m.sizes.some(s => s.k === k) ? k : m.sizes[0].k; }
const keyBase = k => { const h = k.indexOf("#"); const b = h < 0 ? k : k.slice(0, h); const i = b.indexOf("|"); return i < 0 ? b : b.slice(0, i); };
const cartKey = (id, k, fv) => (k ? id + "|" + k : id) + (fv && fv.length ? "#" + fv.join("+") : "");
function parseKey(key) {
  const h = key.indexOf("#");
  const base = h < 0 ? key : key.slice(0, h);
  const i = base.indexOf("|");
  const id = i < 0 ? base : base.slice(0, i);
  const m = itemById(id);
  if (!m) return null;
  const s = i < 0 ? null : sizeOf(m, base.slice(i + 1));
  const fv = h < 0 ? [] : key.slice(h + 1).split("+").filter(f => FLAVOURS.some(x => x.id === f));
  return { m, s, fv, key, price: s ? s.price : m.price, unit: s ? (s[S.lang] || s.ar) : ((m[S.lang] || m.ar).unit || "") };
}
const itemQty = id => Object.entries(S.cart).reduce((n, [k, q]) => keyBase(k) === id ? n + q : n, 0);
const cartCount = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(S.cart).reduce((s, [k, q]) => { const p = parseKey(k); return s + (p ? p.price * q : 0); }, 0);
const feeNow = () => (S.type === "delivery" ? DELIVERY_FEE : 0);
const grandTotal = () => cartTotal() + feeNow();
const saveLast = () => { try { localStorage.setItem("liby_last", JSON.stringify({ cart: S.cart, type: S.type, at: Date.now() })); } catch (e) {} };
const getLast = () => { try { return JSON.parse(localStorage.getItem("liby_last") || "null"); } catch (e) { return null; } };
const save = () => { localStorage.setItem("liby_cart", JSON.stringify(S.cart)); localStorage.setItem("liby_sel", JSON.stringify(S.sel)); localStorage.setItem("liby_fv", JSON.stringify(S.fv || {})); localStorage.setItem("liby_lang", S.lang); };

/* ---- flavours picked for a tray (one per half) ---- */
function fvOf(id) {
  const n = pickN(id);
  if (!n) return [];
  const saved = (S.fv && Array.isArray(S.fv[id])) ? S.fv[id].filter(f => FLAVOURS.some(x => x.id === f)) : [];
  const out = saved.slice(0, n);
  while (out.length < n) out.push(FLAVOURS[0].id);
  return out;
}
function fvSet(id, i, f) { const a = fvOf(id); a[i] = f; S.fv = S.fv || {}; S.fv[id] = a; save(); }
const fvName = f => { const x = FLAVOURS.find(v => v.id === f); return x ? (x[S.lang] || x.ar) : f; };
const fvLabel = arr => arr.map(fvName).join(S.lang === "ar" ? "، " : ", ");
function fvRowsHTML(id) {
  const fv = fvOf(id);
  return fv.map((cur, i) => `<div class="fv-row"><span class="fv-lbl">${t("fvHalf")} ${i + 1}</span><div class="fv-chips">${FLAVOURS.map(f => `<button type="button" class="fv-chip${f.id === cur ? " on" : ""}" data-fv="${i}:${f.id}">${f[S.lang] || f.ar}</button>`).join("")}</div></div>`).join("");
}
function bindFv(box, id) {
  box.querySelectorAll("[data-fv]").forEach(b => b.onclick = () => {
    const parts = b.dataset.fv.split(":"), i = +parts[0], f = parts[1];
    fvSet(id, i, f);
    box.querySelectorAll(`[data-fv^="${i}:"]`).forEach(x => x.classList.toggle("on", x.dataset.fv === i + ":" + f));
  });
}

// Keep entered text intact each time checkout is drawn again.
const formText = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
})[char]);
const latinDigits = value => String(value).replace(/[٠-٩۰-۹]/g, char => String(char.charCodeAt(0) & 15));
function normalizedMobile(value) {
  return latinDigits(value)
    .replace(/[\s\-()]/g, "")
    .replace(/^(?:\+20|0020)(?=1\d{9}$)/, "0");
}

const noProductPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3C/svg%3E";

/* ============ render ============ */
function applyLang() {
  const ar = S.lang === "ar";
  document.documentElement.lang = S.lang;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  const search = document.getElementById("q");
  if (search) {
    search.placeholder = ar ? "دوّر على صنف" : "Search the menu";
    search.setAttribute("aria-label", ar ? "بحث في المنيو" : "Search the menu");
  }
  const languageSwitch = document.getElementById("lang");
  languageSwitch.setAttribute("aria-label", "English");
  languageSwitch.setAttribute("aria-checked", String(!ar));
  document.querySelectorAll("[data-t]").forEach(el => {
    const k = el.getAttribute("data-t");
    if (T[S.lang][k] !== undefined) el.innerHTML = T[S.lang][k];
  });
  renderHours();
  document.querySelectorAll("[data-lang]").forEach(el => el.classList.toggle("on", el.getAttribute("data-lang") === S.lang));
  const knob = document.querySelector(".lang .knob");
  knob.style.insetInlineEnd = ar ? "3px" : "auto";
  knob.style.insetInlineStart = ar ? "auto" : "3px";
  renderTabs(); renderGrid(); renderProduct(); renderCart(); renderCheckoutPage(); setLinks(); renderHours(); renderStats();
}
function arNum(n) { return String(n); }
function moneyNum(n) { return arNum(n) + " " + CURRENCY[S.lang]; }
function renderStats() {
  const box = document.querySelector(".about .stats");
  if (!box) return;
  const divs = box.querySelectorAll("div");
  const set = (i, num, label) => {
    const d = divs[i]; if (!d) return;
    const bb = d.querySelector("b"), sp = d.querySelector("span");
    if (bb) bb.innerHTML = num;
    if (sp) sp.textContent = label;
  };
  set(0, arNum(MENU.length), t("stat1b"));
  set(1, arNum(CATS.length), t("stat2b"));
  set(2, t("stat3"), t("stat3b"));
}
function shortDesc(s) {
  const txt = String(s || "").replace(/\s+/g, " ").trim();
  const MAX = 46;
  if (txt.length <= MAX) return txt;
  let cut = txt.slice(0, MAX);
  const sp = cut.lastIndexOf(" ");
  if (sp >= 26) cut = cut.slice(0, sp);
  cut = cut.replace(/[\s،,.;:·\-]+$/, "");
  return cut + "…";
}
T.ar.feeNote = "رسوم التوصيل بتتحدد حسب منطقتك، وبنأكدها معاك على الواتساب قبل ما الطلب يخرج.";
T.en.feeNote = "The delivery fee depends on your area. We confirm it on WhatsApp before the order goes out.";
T.ar.noFee = "(من غير رسوم التوصيل)";
T.en.noFee = "(excluding delivery)";
/* about page copy */
T.ar.abHeroLine = "رز بسمتي مضغوط · فراخ بخمس نكهات · لحم بلدي";
T.en.abHeroLine = "Pressure-cooked basmati · five chicken flavours · local beef";
T.ar.abStoryEyebrow = "حكايتنا";
T.en.abStoryEyebrow = "Our story";
T.ar.abStoryTitle = "المضغوط عندنا بيتعمل على أصوله";
T.en.abStoryTitle = "Madghout, cooked the proper way";
T.ar.abStory1 = "مضغوط الليبي في الشعبية، بجوار مستشفى الربيع في المحلة الكبرى. الرز البسمتي بيتضغط في حلة الضغط مع الشوربة والبهارات، فالطعم بيوصل لآخر حباية، والفراخ بتتعمل بخمس نكهات: أوريجنال، تندوري، باربكيو، سويت شيلي، وبرياني.";
T.en.abStory1 = "El Liby is in El Shaabeya, next to next to El Rabie Hospital in Mahalla El Kobra. We pressure-cook basmati with the broth and spices so the flavour reaches every grain, and the chicken comes in five flavours: original, tandoori, BBQ, sweet chili and biryani.";
T.ar.abStory2 = "واللحم بلدي طازج بيتدبح كل يوم، ومعاه مقلقل ومبكبكة ليبية، وصواني للعيلة والعزومات. وكل وجبة معاها دقوس وتومية. اختار من المنيو، اكتب بياناتك، وأوردرك يوصلنا على واتساب ونوصله في ٣٠–٤٥ دقيقة.";
T.en.abStory2 = "The beef is local and butchered daily, with maqalqal and Libyan mbakbaka, plus trays for families and gatherings. Every plate comes with daqqous and toumeya. Pick from the menu, add your details, and your order reaches us on WhatsApp; we deliver in 30 to 45 minutes.";
const CAT_IMG = {"مضغوط فراخ":"c-chicken.jpg","مضغوط لحم بلدي":"c-meat.jpg","المبكبكة الليبية":"c-mab.jpg","العروض والصواني":"c-offers.jpg","إضافات ومشروبات":"c-extras.jpg"};
function catBtnHTML(c, dup) {
  const rep = MENU.find(m => m.cat === c.id && m.img) || {};
  const cimg = CAT_IMG[c.id] || rep.img || "logo.jpg";
  const on = c.id === S.cat ? " on" : "";
  const dupAttr = dup ? ' aria-hidden="true" tabindex="-1" data-dup="1"' : "";
  const alt = dup ? "" : (c[S.lang] || c.ar);
  return `<button class="cat${on}" data-cat="${c.id}"${dupAttr}>
      <span class="cimg"><img src="${cimg}" alt="${alt}" loading="lazy"></span>
      <span class="clab">${c[S.lang] || c.ar}</span>
    </button>`;
}
function renderTabs() {
  const box = document.getElementById("tabs");
  if (!box) return;
  let html = "";
  for (let k = 0; k < 3; k++) html += CATS.map(c => catBtnHTML(c, k > 0)).join("");
  box.innerHTML = `<div class="cat-track">${html}</div>`;
  box.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => selectCat(b.dataset.cat));
  layoutCats();
}
function selectCat(id) {
  S.cat = id; S.q = "";
  const qi = document.getElementById("q"); if (qi) qi.value = "";
  const box = document.getElementById("tabs");
  if (box) box.querySelectorAll("[data-cat]").forEach(x => x.classList.toggle("on", x.dataset.cat === S.cat));
  renderGrid();
  if (box && !box.classList.contains("loop") && !box.classList.contains("category-drift")) {
    const on = box.querySelector(".cat.on");
    if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) {} }
  }
}
let catsBound = false, catsRT = 0;
function bindCats(box) {
  if (catsBound) return;
  catsBound = true;
  ["pointerenter", "pointerdown", "touchstart", "focusin"].forEach(ev =>
    box.addEventListener(ev, () => box.classList.add("paused"), { passive: true }));
  ["pointerleave", "pointerup", "pointercancel", "touchend", "touchcancel", "focusout"].forEach(ev =>
    box.addEventListener(ev, () => box.classList.remove("paused"), { passive: true }));
  window.addEventListener("resize", () => { clearTimeout(catsRT); catsRT = setTimeout(layoutCats, 250); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layoutCats());
}
function layoutCats() {
  /* the infinite category loop runs from the engine inline in menu.html */
  const box = document.getElementById("tabs");
  if (!box) return;
  box.classList.remove("loop");
  const track = box.querySelector(".cat-track");
  if (track) {
    track.style.animation = "";
    track.style.removeProperty("--shift");
    track.style.removeProperty("--dur");
    track.style.removeProperty("--delay");
  }
}
function cardHTML(m) {
  const d = m[S.lang] || m.ar;
  const hasSz = !!(m.sizes && m.sizes.length);
  const sel = hasSz ? sizeOf(m, selKey(m)) : null;
  const price = sel ? sel.price : m.price;
  const q = itemQty(m.id);
  const sold = !!m.sold;
  const unit = hasSz ? "" : (d.unit || "");
  const chips = hasSz ? `<div class="sizes">${m.sizes.map(s =>
    `<button class="sz${sel && s.k === sel.k ? " on" : ""}" data-sz="${m.id}|${s.k}">${s[S.lang] || s.ar} <b>${money(s.price)}</b></button>`).join("")}</div>` : "";
  const addHTML = pickN(m.id)
    ? `<button class="add wide" data-add="${m.id}">${t("fvPick")}</button>`
    : `<button class="add" data-add="${m.id}" aria-label="${d.name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>`;
  return `<article class="card${sold ? " sold" : ""}${m.img && !m.img.startsWith("data:") ? "" : " noimg"}" data-card="${m.id}">
      <div class="ph"><a href="product.html?id=${m.id}"><img src="${m.img || noProductPhoto}" alt="${d.name}" loading="lazy"></a>${sold ? `<span class="sold-tag">${t("sold")}</span>` : (unit ? `<span class="unit">${unit}</span>` : "")}</div>
      <div class="body">
        <h3><a href="product.html?id=${m.id}">${d.name}</a></h3>
        ${d.desc ? `<p class="d" data-full="${String(d.desc).replace(/"/g,"&quot;")}">${d.desc}</p>` : ""}
        ${chips}
        <div class="foot">
          <span class="price">${money(price)}</span>
          ${sold ? "" : `${addHTML}
          <div class="stepper" data-step="${m.id}">
            <button data-dec="${m.id}" aria-label="-">−</button><span>${q}</span><button data-inc="${m.id}" aria-label="+">+</button>
          </div>`}
        </div>
      </div>
    </article>`;
}
function bindCards(root) {
  root.querySelectorAll("[data-add]").forEach(b => b.onclick = () => {
    const m = itemById(b.dataset.add); if (!m) return;
    if (pickN(m.id)) { openFv(m.id); return; }
    bump(cartKey(m.id, m.sizes ? selKey(m) : ""), 1); toast(t("added"));
  });
  root.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => {
    const m = itemById(b.dataset.inc); if (!m) return;
    if (pickN(m.id)) { openFv(m.id); return; }
    bump(cartKey(m.id, m.sizes ? selKey(m) : ""), 1);
  });
  root.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => {
    const m = itemById(b.dataset.dec); if (!m) return;
    if (pickN(m.id)) { bumpLast(m.id, -1); return; }
    bump(cartKey(m.id, m.sizes ? selKey(m) : ""), -1);
  });
  root.querySelectorAll("[data-sz]").forEach(b => b.onclick = () => {
    const i = b.dataset.sz.indexOf("|");
    const id = b.dataset.sz.slice(0, i), k = b.dataset.sz.slice(i + 1);
    S.sel[id] = k; save(); refreshCards(id);
  });
}
function refreshCards(id) {
  document.querySelectorAll(`[data-card="${id}"]`).forEach(el => { const m = itemById(id); if (m) el.outerHTML = cardHTML(m); });
  ["grid", "bestGrid", "offerGrid"].forEach(g => { const el = document.getElementById(g); if (el) bindCards(el); });
  syncCards();
}
function fitDescs(root) {
  const box = root || document;
  box.querySelectorAll(".card p.d").forEach(el => {
    const full = (el.getAttribute("data-full") || el.textContent || "").replace(/\s+/g, " ").trim();
    if (!full) return;
    el.textContent = full;
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 20;
    const max = lh * 3 + 1;
    if (el.scrollHeight <= max) return;
    const words = full.split(" ");
    let lo = 0, hi = words.length - 1;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      el.textContent = words.slice(0, mid).join(" ") + "…";
      if (el.scrollHeight <= max) lo = mid; else hi = mid - 1;
    }
    const cut = words.slice(0, Math.max(1, lo)).join(" ").replace(/[\s،,.;:·\-]+$/, "");
    el.textContent = cut + "…";
  });
}
function fillGrid(grid, items) {
  grid.innerHTML = items.map(cardHTML).join("");
  grid.dataset.count = items.length;
  bindCards(grid);
  syncCards();
  fitDescs(grid);
}
function renderGrid() {
  const menuGrid = document.getElementById("grid");
  if (menuGrid) {
    const q = (S.q || "").trim().toLowerCase();
    const list = q
      ? MENU.filter(m => ((m.ar.name + " " + m.en.name + " " + (m.ar.desc || "") + " " + (m.en.desc || "")).toLowerCase().includes(q)))
      : MENU.filter(m => m.cat === S.cat);
    if (!list.length && q) {
      menuGrid.innerHTML = `<p class="nores">${S.lang === "ar" ? "مفيش صنف بالاسم ده" : "No dish matches that"}</p>`;
      menuGrid.dataset.count = 0;
    } else {
      fillGrid(menuGrid, list);
    }
  }
  const bestGrid = document.getElementById("bestGrid");
  if (bestGrid) fillGrid(bestGrid, (BEST.length ? BEST : MENU.slice(0, 6).map(m => m.id)).map(id => MENU.find(m => m.id === id)).filter(Boolean));
  const offerGrid = document.getElementById("offerGrid");
  if (offerGrid) {
    const t = OFFER.map(id => MENU.find(m => m.id === id)).filter(Boolean);
    fillGrid(offerGrid, t.length ? t : MENU.filter(m => m.cat === "tray").slice(0, 3));
  }
}

/* ============ product page ============ */
const PRODUCT_ID = new URLSearchParams(location.search).get("id");

function productHTML(m) {
  const d = m[S.lang] || m.ar;
  const hasSz = !!(m.sizes && m.sizes.length);
  const sel = hasSz ? sizeOf(m, selKey(m)) : null;
  const price = sel ? sel.price : m.price;
  const q = itemQty(m.id);
  const cat = CATS.find(c => c.id === m.cat);
  const unit = hasSz ? "" : (d.unit || "");
  const chips = hasSz ? `<div class="sizes prod-sizes">${m.sizes.map(s =>
    `<button class="sz${sel && s.k === sel.k ? " on" : ""}" data-psz="${s.k}">${s[S.lang] || s.ar} <b>${money(s.price)}</b></button>`).join("")}</div>` : "";
  return `<div class="prod">
    <div class="prod-media"><img src="${m.img || noProductPhoto}" alt="${d.name}">${m.sold ? `<span class="sold-tag">${t("sold")}</span>` : (unit ? `<span class="unit">${unit}</span>` : "")}</div>
    <div class="prod-info">
      ${cat ? `<span class="eyebrow">${cat[S.lang] || cat.ar}</span>` : ""}
      <h1>${d.name}</h1>
      ${d.desc ? `<p class="prod-desc">${d.desc}</p>` : ""}
      ${chips}
      ${pickN(m.id) ? `<div class="fv-pick"><p class="fv-sub">${t("fvTitle")}</p>${fvRowsHTML(m.id)}</div>` : ""}
      <div class="prod-buy">
        <span class="prod-price">${money(price)}</span>
        ${m.sold ? `<span class="sold-pill">${t("sold")}</span>` : `<div class="qty">
          <button data-pdec aria-label="-">−</button><span>${q}</span><button data-pinc aria-label="+">+</button>
        </div>
        <button class="btn btn-red" data-padd>${t("prodAdd")}</button>`}
      </div>
      <ul class="prod-meta">
        <li>${t("prodMeta1")}</li><li>${t("prodMeta2")}</li><li>${t("prodMeta3")}</li>
      </ul>
      <a class="btn btn-ghost prod-back" href="menu.html">${t("prodBack")}</a>
    </div>
  </div>`;
}

function bindProduct(m) {
  const box = document.getElementById("prod");
  if (!box) return;
  const key = () => cartKey(m.id, m.sizes ? selKey(m) : "", fvOf(m.id));
  const qty = () => { const el = box.querySelector(".qty span"); if (el) el.textContent = itemQty(m.id); };
  box.querySelectorAll("[data-psz]").forEach(b => b.onclick = () => { S.sel[m.id] = b.dataset.psz; save(); renderProduct(); });
  bindFv(box, m.id);
  const add = box.querySelector("[data-padd]");
  if (add) add.onclick = () => { bump(key(), 1); qty(); toast(t("added")); openDrawer(); };
  const inc = box.querySelector("[data-pinc]");
  if (inc) inc.onclick = () => { bump(key(), 1); qty(); };
  const dec = box.querySelector("[data-pdec]");
  if (dec) dec.onclick = () => { bump(key(), -1); qty(); };
}

function renderProduct() {
  const box = document.getElementById("prod");
  if (!box) return;
  const m = itemById(PRODUCT_ID) || MENU.find(x => x.id === PRODUCT_ID);
  if (!m) {
    box.innerHTML = `<div class="prod-empty"><h1>${t("prodNF")}</h1><p>${t("prodNFP")}</p><a class="btn btn-red" href="menu.html">${t("prodBack")}</a></div>`;
    return;
  }
  const d = m[S.lang] || m.ar;
  document.title = d.name + " | " + t("brand");
  const crumb = document.getElementById("crumbName");
  if (crumb) crumb.textContent = d.name;
  box.innerHTML = productHTML(m);
  bindProduct(m);
  const rel = document.getElementById("prodRel"), relWrap = document.getElementById("prodRelWrap");
  if (rel && relWrap) {
    const others = MENU.filter(x => x.cat === m.cat && x.id !== m.id).slice(0, 4);
    relWrap.hidden = !others.length;
    if (others.length) fillGrid(rel, others);
  }
}

function bump(id, d) {
  const q = (S.cart[id] || 0) + d;
  if (q <= 0) delete S.cart[id]; else S.cart[id] = q;
  save(); syncCards(); renderCart(); renderCheckoutPage(); updateBadge();
  const dw = document.getElementById("drawer");
  if (d > 0 && dw && !dw.classList.contains("on")) openDrawer();
}
function syncCards() {
  document.querySelectorAll("[data-step]").forEach(el => {
    const id = el.dataset.step, q = itemQty(id);
    el.classList.toggle("on", q > 0);
    el.querySelector("span").textContent = q;
    const add = el.parentElement.querySelector("[data-add]");
    if (add) add.style.display = q > 0 ? "none" : "grid";
  });
}
function updateBadge() {
  const n = cartCount();
  const b = document.getElementById("cartCount");
  b.textContent = n; b.style.display = n ? "grid" : "none";
}

function renderCart() {
  const body = document.getElementById("drawerBody"), foot = document.getElementById("drawerFoot");
  document.getElementById("drawerTitle").innerHTML = S.view === "cart" ? t("cart") : t("checkout");
  if (!cartCount()) {
    body.innerHTML = `<div class="empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
      <p style="font-weight:800;color:#2A2521">${t("emptyCart")}</p>
      <p style="font-size:14px;margin-top:4px">${t("emptyHint")}</p>
      <a class="btn btn-red" style="margin-top:18px" href="menu.html" id="goMenu">${t("goMenu")}</a>
      ${getLast() && Object.keys((getLast() || {}).cart || {}).length ? `<button class="btn btn-ghost repeat" id="repeatLast" style="margin-top:10px">${t("repeatLast")}</button>` : ""}</div>`;
    foot.innerHTML = "";
    const g = document.getElementById("goMenu"); if (g) g.onclick = closeDrawer;
    const r = document.getElementById("repeatLast");
    if (r) r.onclick = () => { repeatLast(); };
    return;
  }
  if (S.view === "cart") {
    body.innerHTML = Object.entries(S.cart).map(([key, q]) => {
      const p = parseKey(key); if (!p) return "";
      const d = p.m[S.lang] || p.m.ar;
      const nm = p.s ? `${d.name} — ${p.s[S.lang] || p.s.ar}` : d.name;
      return `<div class="line">
        <img src="${p.m.img || noProductPhoto}" alt="">
        <div style="flex:1">
          <div class="nm">${nm}</div>
          ${p.fv && p.fv.length ? `<div class="fvl">${t("fvLabel")}: ${fvLabel(p.fv)}</div>` : ""}
          <div class="pr">${money(p.price)}${!p.s && p.unit ? " · " + p.unit : ""}</div>
          <div class="r">
            <div class="qbox"><button data-dec="${key}">−</button><span>${q}</span><button data-inc="${key}">+</button></div>
            <button class="rm" data-rm="${key}">${S.lang === "ar" ? "مسح" : "Remove"}</button>
          </div>
        </div>
        <div style="font-weight:900;font-family:Cairo,sans-serif">${money(p.price * q)}</div>
      </div>`;
    }).join("") + `<div class="tot"><span>${t("sub")}</span><b>${money(cartTotal())}</b></div>` +
      (feeNow() ? `<div class="tot"><span>${t("ship")}</span><b>${money(feeNow())}</b></div>` : "") +
      `<div class="tot big"><span>${t("subtotal")}</span><b>${money(grandTotal())}</b></div>`;
    foot.innerHTML = `<a class="btn btn-red" id="toCheckout" href="checkout.html">${t("checkout")}</a>
      <button class="btn btn-line" id="keepShop" style="margin-top:8px">${t("keepShop")}</button>
      <div class="hint">${t("sendNote")}</div>`;
    const ks = document.getElementById("keepShop"); if (ks) ks.onclick = closeDrawer;
    body.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => bump(b.dataset.inc, 1));
    body.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => bump(b.dataset.dec, -1));
    body.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { delete S.cart[b.dataset.rm]; save(); syncCards(); renderCart(); updateBadge(); });
  } else {
    body.innerHTML = `<a class="backlink" id="backCart">‹ ${t("back")}</a>
      <div class="seg">
        <button data-type="delivery" class="${S.type === "delivery" ? "on" : ""}">${t("delivery")}</button>
        <button data-type="pickup" class="${S.type === "pickup" ? "on" : ""}">${t("pickup")}</button>
      </div>
      <div class="field" id="f-name"><label for="in-name">${t("name")}</label><input id="in-name" value="${formText(S.form.name)}" placeholder="${t("namePh")}"><div class="err">${t("errName")}</div></div>
      <div class="field" id="f-phone"><label for="in-phone">${t("phone")}</label><input id="in-phone" type="tel" inputmode="tel" dir="ltr" value="${formText(S.form.phone)}" placeholder="${t("phonePh")}"><div class="err">${t("errPhone")}</div></div>
      <div class="field" id="f-addr" style="${S.type === "pickup" ? "display:none" : ""}"><label for="in-address">${t("address")}</label><textarea id="in-address" placeholder="${t("addressPh")}">${formText(S.form.address)}</textarea><div class="err">${t("errAddr")}</div></div>
      <div class="field"><label for="in-notes">${t("notes")}</label><textarea id="in-notes" placeholder="${t("notesPh")}">${formText(S.form.notes)}</textarea></div>
      <div class="tot"><span>${t("sub")}</span><b>${money(cartTotal())}</b></div>
      ${feeNow() ? `<div class="tot"><span>${t("ship")}</span><b>${money(feeNow())}</b></div>` : ""}
      <div class="tot big"><span>${t("subtotal")}</span><b>${money(grandTotal())}</b></div>`;
    foot.innerHTML = `<button class="btn btn-red" id="sendWa">${t("send")}</button><div class="hint">${t("sendNote")}</div>`;
    body.querySelectorAll("[data-type]").forEach(b => b.onclick = () => { S.type = b.dataset.type; renderCart(); });
    document.getElementById("backCart").onclick = () => { S.view = "cart"; renderCart(); };
    ["name", "phone", "address", "notes"].forEach(k => {
      const el = document.getElementById("in-" + k);
      if (el) el.oninput = () => { S.form[k] = el.value; const w = el.closest(".field"); if (w) w.classList.remove("bad"); };
    });
    document.getElementById("sendWa").onclick = sendOrder;
  }
}

/* ============ order ============ */
function repeatLast() {
  const last = getLast();
  if (!last || !last.cart) return;
  const kept = {};
  Object.entries(last.cart).forEach(([k, q]) => { const p = parseKey(k); if (p && !(p.m && p.m.sold) && q > 0) kept[k] = q; });
  if (!Object.keys(kept).length) { toast(S.lang === "ar" ? "الأصناف اللي في أوردرك مش متاحة دلوقتي" : "Those items aren't available right now"); return; }
  S.cart = kept;
  if (last.type) S.type = last.type;
  save(); updateBadge(); syncCards(); renderCart();
  toast(S.lang === "ar" ? "رجّعنا أوردرك للسلة" : "Your last order is back in the cart");
}

function buildMessage() {
  const L = [];
  L.push(t("orderHead"));
  L.push("");
  Object.entries(S.cart).forEach(([key, q]) => {
    const p = parseKey(key); if (!p) return;
    const d = p.m[S.lang] || p.m.ar;
    const nm = p.s ? `${d.name} (${p.s[S.lang] || p.s.ar})` : d.name;
    L.push(`• ${q} × ${nm} = ${moneyTxt(p.price * q)}`);
    if (p.fv && p.fv.length) L.push(`   ${t("fvLabel")}: ${fvLabel(p.fv)}`);
  });
  L.push("");
  L.push(`${t("sub")}: ${moneyTxt(cartTotal())}`);
  if (feeNow()) L.push(`${t("ship")}: ${moneyTxt(feeNow())}`);
  L.push(`${t("total")}: ${moneyTxt(grandTotal())}` + (S.type === "delivery" && !feeNow() ? ` ${t("noFee")}` : ""));
  L.push("");
  L.push(`${t("type")}: ${S.type === "delivery" ? t("delivery") : t("pickup")}`);
  if (S.form.name.trim()) L.push(`${t("nm")}: ${S.form.name.trim()}`);
  L.push(`${t("ph")}: ${normalizedMobile(S.form.phone)}`);
  if (S.type === "delivery" && S.form.address.trim()) L.push(`${t("ad")}: ${S.form.address.trim()}`);
  if (S.form.notes.trim()) L.push(`${t("nt")}: ${S.form.notes.trim()}`);
  return L.join("\n");
}
function waUrl(text) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
function contactWaUrl(text) {
  const base = CONTACT_WA ? `https://wa.me/${CONTACT_WA}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
/* ============ checkout page ============ */
function checkoutPageHTML() {
  const rows = Object.entries(S.cart).map(([key, q]) => {
    const p = parseKey(key); if (!p) return "";
    const d = p.m[S.lang] || p.m.ar;
    const nm = p.s ? `${d.name} — ${p.s[S.lang] || p.s.ar}` : d.name;
    return `<li class="ck-item" style="grid-template-columns:${p.m.img && !p.m.img.startsWith('data:') ? 'clamp(36px, 6vw, 52px) ' : ''}minmax(0,1fr) auto auto">
      ${p.m.img && !p.m.img.startsWith('data:') ? `<img src="${p.m.img}" alt="" style="width:100%;height:auto;aspect-ratio:1">` : ''}
      <div class="ck-nm">${nm}${p.fv && p.fv.length ? `<span class="ck-fv">${t("fvLabel")}: ${fvLabel(p.fv)}</span>` : ""}${!p.s && p.unit ? `<span class="ck-u">${p.unit}</span>` : ""}</div>
      <div class="ck-q" style="display:block">×${q}</div>
      <div class="ck-p">${money(p.price * q)}</div>
    </li>`;
  }).join("");
  const closedNote = document.body.classList.contains("closed") ? `<div class="ck-note">${t("closedToast")}</div>` : "";
  const timeNote = (T[S.lang] && T[S.lang].timeV) || T.ar.timeV || "";
  const minNote = (T[S.lang] && T[S.lang].minV) || T.ar.minV || "";
  return `<div class="ck-grid">
    <div class="ck-card">
      <h3 class="ck-h">${t("ckSum")}</h3>
      <ul class="ck-list">${rows}</ul>
      <div class="tot"><span>${t("sub")}</span><b>${money(cartTotal())}</b></div>
      ${feeNow() ? `<div class="tot"><span>${t("ship")}</span><b>${money(feeNow())}</b></div>` : ""}
      <div class="tot big"><span>${t("subtotal")}</span><b>${money(grandTotal())}</b></div>
      ${S.type === "delivery" ? `<div class="ck-fee">${t("feeNote")}</div>` : ""}
      <div class="ck-pay">
        <div><span>${t("payL")}</span><b>${t("payV")}</b></div>
        ${S.type === "delivery" && timeNote ? `<div><span>${t("timeL")}</span><b>${timeNote}</b></div>` : ""}
        ${minNote ? `<div><span>${t("minL")}</span><b>${minNote}</b></div>` : ""}
      </div>
      <a class="backlink" href="menu.html" style="margin-top:14px">‹ ${t("keepShop")}</a>
    </div>
    <div class="ck-card">
      <h3 class="ck-h">${t("ckData")}</h3>
      ${closedNote}
      <div class="seg">
        <button data-type="delivery" class="${S.type === "delivery" ? "on" : ""}">${t("delivery")}</button>
        <button data-type="pickup" class="${S.type === "pickup" ? "on" : ""}">${t("pickup")}</button>
      </div>
      <div class="field" id="f-name"><label for="in-name">${t("name")}</label><input id="in-name" value="${formText(S.form.name)}" placeholder="${t("namePh")}"><div class="err">${t("errName")}</div></div>
      <div class="field" id="f-phone"><label for="in-phone">${t("phone")}</label><input id="in-phone" type="tel" inputmode="tel" dir="ltr" value="${formText(S.form.phone)}" placeholder="${t("phonePh")}"><div class="err">${t("errPhone")}</div></div>
      <div class="field" id="f-addr" style="${S.type === "pickup" ? "display:none" : ""}"><label for="in-address">${t("address")}</label><textarea id="in-address" placeholder="${t("addressPh")}">${formText(S.form.address)}</textarea><div class="err">${t("errAddr")}</div></div>
      <div class="field"><label for="in-notes">${t("notes")}</label><textarea id="in-notes" placeholder="${t("notesPh")}">${formText(S.form.notes)}</textarea></div>
      <button class="btn btn-red" id="sendWa">${t("send")}</button>
      <div class="hint">${t("sendNote")}</div>
    </div>
  </div>`;
}
function renderCheckoutPage() {
  const box = document.getElementById("checkoutPage");
  if (!box) return;
  if (!cartCount()) {
    box.innerHTML = `<div class="ck-empty">
      <p style="font-weight:800;color:#2A2521;font-size:17px">${t("emptyCart")}</p>
      <p style="font-size:14px;margin-top:4px">${t("emptyHint")}</p>
      <a class="btn btn-red" href="menu.html">${t("goMenu")}</a></div>`;
    return;
  }
  box.innerHTML = checkoutPageHTML();
  box.querySelectorAll("[data-type]").forEach(b => b.onclick = () => { S.type = b.dataset.type; renderCheckoutPage(); });
  ["name", "phone", "address", "notes"].forEach(k => {
    const el = document.getElementById("in-" + k);
    if (el) el.oninput = () => { S.form[k] = el.value; const w = el.closest(".field"); if (w) w.classList.remove("bad"); };
  });
  const sw = document.getElementById("sendWa");
  if (sw) sw.onclick = sendOrder;
}

function sendOrder() {
  if (CLOSED) { toast(t("closedToast")); return; }
  const phone = normalizedMobile(S.form.phone);
  let ok = true;
  const mark = (id, bad) => { const f = document.getElementById(id); if (f) f.classList.toggle("bad", bad); if (bad) ok = false; };
  mark("f-name", S.form.name.trim().length < 2);
  mark("f-phone", !/^01\d{9}$/.test(phone));
  if (S.type === "delivery") mark("f-addr", S.form.address.trim().length < 5);
  if (!ok) return;
  saveLast();
  window.open(waUrl(buildMessage()), "_blank");
}
function setLinks() {
  const greet = contactWaUrl(t("waHi"));
  ["waLink", "waFoot"].forEach(id => { const el = document.getElementById(id); if (el) el.href = greet; });
}

/* ============ ui ============ */
const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
function openDrawer() { S.view = cartCount() ? S.view : "cart"; renderCart(); drawer.classList.add("on"); scrim.classList.add("on"); drawer.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function closeDrawer() { drawer.classList.remove("on"); scrim.classList.remove("on"); drawer.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }

/* ---- flavour modal (for trays whose flavour is picked per half) ---- */
let fvBox = null;
function closeFv() {
  if (!fvBox) return;
  fvBox.classList.remove("on");
  document.body.style.overflow = "";
}
function openFv(id) {
  const m = itemById(id);
  if (!m || !pickN(id)) return;
  if (!fvBox) {
    fvBox = document.createElement("div");
    fvBox.className = "fvm";
    fvBox.innerHTML = `<div class="fvm-scrim"></div><div class="fvm-card" role="dialog" aria-modal="true"><div class="fvm-hd"><h3 id="fvmTitle"></h3><button class="xbtn" data-fvclose aria-label="Close">✕</button></div><div class="fvm-bd"></div><div class="fvm-ft"><span class="fvm-price"></span><button class="btn btn-red" data-fvadd></button></div></div>`;
    document.body.appendChild(fvBox);
    fvBox.querySelector(".fvm-scrim").onclick = closeFv;
    fvBox.querySelector("[data-fvclose]").onclick = closeFv;
  }
  const d = m[S.lang] || m.ar;
  fvBox.querySelector("#fvmTitle").textContent = d.name;
  const bd = fvBox.querySelector(".fvm-bd");
  bd.innerHTML = `<p class="fvm-sub">${t("fvTitle")}</p>${fvRowsHTML(id)}`;
  bindFv(bd, id);
  fvBox.querySelector(".fvm-price").innerHTML = money(m.price);
  const add = fvBox.querySelector("[data-fvadd]");
  add.textContent = t("fvAdd");
  add.onclick = () => { closeFv(); bump(cartKey(id, "", fvOf(id)), 1); toast(t("added")); };
  fvBox.classList.add("on");
  document.body.style.overflow = "hidden";
}
function bumpLast(id, d) {
  const keys = Object.keys(S.cart).filter(k => keyBase(k) === id);
  if (!keys.length) return;
  bump(keys[keys.length - 1], d);
}
let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 1600);
}

document.getElementById("cartBtn").onclick = openDrawer;
document.getElementById("closeDrawer").onclick = closeDrawer;
scrim.onclick = closeDrawer;
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeFv(); } });
const languageControl = document.getElementById("lang");
languageControl.tabIndex = 0;
languageControl.onclick = () => { S.lang = S.lang === "ar" ? "en" : "ar"; save(); applyLang(); refreshStatus(); };
languageControl.onkeydown = e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); languageControl.click(); }
};
document.getElementById("burger").onclick = () => document.querySelector(".top").classList.toggle("nav-open");
document.querySelectorAll("nav.main a").forEach(a => a.onclick = () => document.querySelector(".top").classList.remove("nav-open"));
const floatWa = document.getElementById("floatWa");
if (floatWa) floatWa.onclick = e => { if (cartCount()) { e.preventDefault(); openDrawer(); } };

const qInput = document.getElementById("q");
if (qInput) {
  let qt;
  qInput.value = S.q || "";
  qInput.oninput = () => { clearTimeout(qt); qt = setTimeout(() => { S.q = qInput.value; renderGrid(); }, 140); };
  qInput.onkeydown = e => { if (e.key === "Escape") { qInput.value = ""; S.q = ""; renderGrid(); } };
}

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach(el => el.classList.add("in")), 1400);

/* init */
try { applyLang(); } catch (e) { console.warn("applyLang", e); }
updateBadge();


/* ============ sheet (the client edits this, the site reads it) ============ */
const SHEET_ID = "1-2eJFdoAYpCzqxuXV4htgN4Jc_D1HfwkzyIc05mMz8c";
const GID = { menu: "1940709632", settings: "795684916" };
const IDMAP = {"مضغوط فراخ|مضغوط أوريجنال":"original","مضغوط فراخ|مضغوط تندوري":"tandoori","مضغوط فراخ|مضغوط باربكيو":"bbq","مضغوط فراخ|مضغوط سويت شيلي":"sweetchilli","مضغوط فراخ|مضغوط برياني":"biryani","مضغوط لحم بلدي|مضغوط لحم بلدي":"beef","مضغوط لحم بلدي|مضغوط مقلقل لحم بلدي":"maqalqal","المبكبكة الليبية|مبكبكة باللحم":"mab-meat","المبكبكة الليبية|مبكبكة بالسجق":"mab-sausage","المبكبكة الليبية|مبكبكة بكرات اللحم":"mab-kofta","المبكبكة الليبية|مبكبكة بالفراخ":"mab-chicken","العروض والصواني|صينية العريس":"offer-1","العروض والصواني|عرض الليبي":"offer-2","العروض والصواني|عرض الرايق":"offer-3","العروض والصواني|عرض الأكيلة":"offer-4","العروض والصواني|عرض التويز":"offer-5","العروض والصواني|كبار المحلة VIP":"offer-6","العروض والصواني|ملوك الدجاج":"offer-7","العروض والصواني|صينية العيلة (4-5 أفراد)":"offer-8","العروض والصواني|صينية العزومة (6-8 أفراد)":"offer-9","إضافات ومشروبات|رز بلبن الليبي":"x-1","إضافات ومشروبات|فرايز":"x-2","إضافات ومشروبات|تشيز فرايز":"x-3","إضافات ومشروبات|فرايز باربكيو":"x-4","إضافات ومشروبات|فرايز سويت شيلي":"x-5","إضافات ومشروبات|فرايز كاتشب":"x-6","إضافات ومشروبات|أرز إضافي":"x-7","إضافات ومشروبات|بيج كولا":"x-8","إضافات ومشروبات|دقوس":"x-9","إضافات ومشروبات|تومية":"x-10","إضافات ومشروبات|سلطة زبادي":"x-11","إضافات ومشروبات|سلطة":"x-12","إضافات ومشروبات|طحينة":"x-13","إضافات ومشروبات|كاتشب":"x-14","إضافات ومشروبات|صوص باربكيو":"x-15","إضافات ومشروبات|صوص سويت شيلي":"x-16"};
const IMGMAP = {"مضغوط فراخ|مضغوط أوريجنال":"original","مضغوط فراخ|مضغوط تندوري":"tandoori","مضغوط فراخ|مضغوط باربكيو":"bbq","مضغوط فراخ|مضغوط سويت شيلي":"sweetchilli","مضغوط فراخ|مضغوط برياني":"biryani","مضغوط لحم بلدي|مضغوط لحم بلدي":"meat","مضغوط لحم بلدي|مضغوط مقلقل لحم بلدي":"maqalqal"};
const CATIMG = {"مضغوط فراخ":"c-chicken.jpg","مضغوط لحم بلدي":"c-meat.jpg","المبكبكة الليبية":"c-mab.jpg","العروض والصواني":"c-offers.jpg","إضافات ومشروبات":"c-extras.jpg"};
const CAT_EN = {"مضغوط فراخ":"Chicken Madghout","مضغوط لحم بلدي":"Beef Madghout","المبكبكة الليبية":"Libyan Mbakbaka","العروض والصواني":"Trays & Offers","إضافات ومشروبات":"Extras & Drinks"};
const SIZE_EN = {"ربع":"Quarter","نص":"Half","طبق":"Plate"};
let CLOSED = false;
let MANUAL_CLOSED = false;

function gvizUrl(gid) {
  return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${gid}`;
}
async function gvizRows(gid) {
  const res = await fetch(gvizUrl(gid), { cache: "no-store" });
  const txt = await res.text();
  const m = txt.match(/setResponse\(([\s\S]*)\);?\s*$/);
  if (!m) throw new Error("sheet: bad response");
  const data = JSON.parse(m[1]);
  if (data.status !== "ok") throw new Error("sheet: " + (data.errors && data.errors[0] && data.errors[0].detailed_message || "error"));
  const rows = (data.table.rows || []).map(r => (r.c || []).map(c => (c && c.v !== null && c.v !== undefined) ? c.v : ""));
  return rows;
}
const STATUS_ONLY = /^(نعم|لا|ظاهر|مخفي|خلص|متاح|غير متاح|متوفر|yes|no|true|false|1|0)$/i;
const descCell = v => { const s = String(v == null ? "" : v).trim(); return STATUS_ONLY.test(s) ? "" : s; };
const cell = (row, i) => (row && row[i] !== undefined && row[i] !== null) ? String(row[i]).trim() : "";
const numOf = (v, d) => { const n = parseFloat(String(v).replace(/[^\d.\-]/g, "")); return isNaN(n) ? d : n; };
const isYes = v => /^(نعم|yes|true|1|✓|y)$/i.test(String(v).trim());

function applySettings(rows) {
  const g = {};
  rows.forEach(r => { const k = cell(r, 0); if (k) g[k] = cell(r, 1); });
  const put = (lang, key, val) => { if (val) T[lang][key] = val; };
  put("ar", "brand", g["اسم المطعم عربي"]); put("en", "brand", g["اسم المطعم إنجليزي"]);
  put("ar", "brandSub", g["تحت الاسم عربي"]); put("en", "brandSub", g["تحت الاسم إنجليزي"]);
  put("ar", "addrV", g["العنوان عربي"]); put("en", "addrV", g["العنوان إنجليزي"]);
  
  const wa = (g["رقم واتساب الأوردرات"] || "").replace(/[^\d]/g, "");
  if (wa) WHATSAPP_NUMBER = wa;
  const cwa = (g["رقم واتساب التواصل"] || "").replace(/[^\d]/g, "");
  if (cwa) CONTACT_WA = cwa;
  if (CONTACT_WA) {
    const cwaLocal = CONTACT_WA.replace(/^20/, "0");
    document.querySelectorAll("a[data-wa]").forEach(el => {
      el.href = "https://wa.me/" + CONTACT_WA;
      if (el.dataset.wa === "1") el.textContent = cwaLocal;
    });
  }
  const setTel = (n, v) => {
    const num = String(v || "").replace(/[^\d]/g, "");
    if (!num) return;
    document.querySelectorAll('[data-tel="' + n + '"]').forEach(a => { a.textContent = num; a.href = "tel:+20" + num.replace(/^0/, ""); });
  };
  setTel(1, g["رقم الموبايل الأول"]); setTel(2, g["رقم الموبايل الثاني"]);
  if (g["سعر الشحن"] !== undefined && String(g["سعر الشحن"]).trim() !== "") DELIVERY_FEE = numOf(g["سعر الشحن"], DELIVERY_FEE);
  const deliveryTime = g["وقت التوصيل المتوقع"];
  put("ar", "timeV", deliveryTime);
  if (deliveryTime) {
    const minutes = latinDigits(deliveryTime).match(/^(?:من\s+)?(\d+)(?:\s*(?:[-–—]|إلى|الى|لـ?|to)\s*(\d+))?\s*(?:دقيق(?:ة|ه)|دقائق|minutes?|mins?\.?)$/i);
    if (minutes) put("en", "timeV", minutes[1] + (minutes[2] ? "–" + minutes[2] : "") + " min");
    else put("en", "timeV", deliveryTime);
  }
  put("ar", "minV", g["أقل قيمة أوردر"]); put("en", "minV", g["أقل قيمة أوردر"]);
  if (g["العملة عربي"]) CURRENCY.ar = g["العملة عربي"];
  if (g["العملة إنجليزي"]) CURRENCY.en = g["العملة إنجليزي"];
  if (g["لينك فيسبوك"]) document.querySelectorAll('a[href*="facebook.com"]').forEach(a => a.href = g["لينك فيسبوك"]);
  if (g["لينك الخريطة"]) document.querySelectorAll(".map .pin a, .mapbtn").forEach(el => el.href = g["لينك الخريطة"]);
  MANUAL_CLOSED = !!g["الموقع مفتوح"] && !isYes(g["الموقع مفتوح"]);
  const om = hhmm(g["يفتح الساعة"]), cm = hhmm(g["يقفل الساعة"]);
  if (om !== null) OPEN_MIN = om;
  if (cm !== null) CLOSE_MIN = cm;
  refreshStatus();
}

function buildFromSheet(menuRows) {
  const cats = [], catById = {}, items = [], byKey = {};
  const yes = v => /^(نعم|yes|true|1|✓|y)$/i.test(String(v || "").trim());
  (menuRows || []).forEach(r => {
    const catName = cell(r, 0), name = cell(r, 1);
    if (!catName || !name) return;
    if (!catById[catName]) {
      const c = { id: catName, ar: catName, en: CAT_EN[catName] || catName, order: cats.length, on: true };
      catById[catName] = c; cats.push(c);
    }
    const key = catName + "|" + name;
    let m = byKey[key];
    if (!m) {
      let id = IDMAP[key] || name;
      if (items.some(x => x.id === id)) id = id + "-" + catName;
      m = byKey[key] = {
        id, cat: catName, price: 0, order: items.length, best: false, offer: false, sold: false, sizes: [],
        img: (function(k){ return k ? k + ".jpg" : ""; })(IMGMAP[catName + "|" + name] || IMGMAP[name] || ""),
        ar: { name, unit: "", desc: "" },
        en: { name: cell(r, 2) || name, unit: "", desc: "" }
      };
      items.push(m);
    }
    if (!m.ar.desc && descCell(cell(r, 7))) m.ar.desc = descCell(cell(r, 7));
    if (!m.en.desc && descCell(cell(r, 8))) m.en.desc = descCell(cell(r, 8));
    if (cell(r, 2) && m.en.name === name) m.en.name = cell(r, 2);
    const avail = String(cell(r, 5) || "").trim();
    if (/مخفي/.test(avail) || /^لا$/.test(avail)) m.hidden = true;
    if (/خلص/.test(avail)) m.sold = true;
    const mark = String(cell(r, 6) || "");
    if (yes(mark)) m.best = true;
    if (/^عرض/.test(mark)) m.offer = true;
    const sz = cell(r, 3), price = numOf(cell(r, 4), 0);
    if (sz) { if (price) m.sizes.push({ k: sz, ar: sz, en: SIZE_EN[sz] || sz, price, order: m.sizes.length }); }
    else if (price) m.price = price;
  });
  items.forEach(m => {
    if (m.sizes.length) { m.sizes.sort((a, b) => a.order - b.order); m.price = m.sizes[0].price; }
    if (!m.en.desc) m.en.desc = m.ar.desc;
    if (!m.ar.desc) m.ar.desc = m.en.desc;
  });
  const live = items.filter(m => !m.hidden && (m.sizes.length || m.price));
  if (!cats.length || !live.length) throw new Error("sheet: empty");
  CATS = cats.filter(c => live.some(m => m.cat === c.id));
  MENU = live;
  BEST = live.filter(m => m.best).map(m => m.id);
  const offs = live.filter(m => m.offer).map(m => m.id);
  OFFER = offs.length ? offs : live.filter(m => m.cat === "حلو").slice(0, 3).map(m => m.id);
  Object.keys(S.cart).forEach(k => { const p = parseKey(k); if (!p || (p.m && p.m.sold)) delete S.cart[k]; });
  save();
  if (!CATS.some(c => c.id === S.cat)) S.cat = CATS[0].id;
}

async function loadSheet() {
  const [s, m] = await Promise.all([gvizRows(GID.settings), gvizRows(GID.menu)]);
  applySettings(s);
  buildFromSheet(m);
  renderTabs(); renderGrid(); applyLang(); renderProduct(); setLinks(); renderCart(); renderCheckoutPage(); updateBadge(); renderStats();
  refreshStatus();
  setInterval(refreshStatus, 60000);
}


/* ---- opening hours (Africa/Cairo, window may cross midnight) ---- */
const hhmm = v => { const m = String(v || "").match(/(\d{1,2})\s*[:.]\s*(\d{1,2})/); if (!m) return null; return (+m[1] % 24) * 60 + (+m[2]); };
function cairoMinutes() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  const [h, m] = p.split(":").map(Number);
  return (h % 24) * 60 + m;
}
function isOpenNow() {
  const now = cairoMinutes();
  if (OPEN_MIN === CLOSE_MIN) return true;
  return OPEN_MIN < CLOSE_MIN ? (now >= OPEN_MIN && now < CLOSE_MIN) : (now >= OPEN_MIN || now < CLOSE_MIN);
}
function fmtH(mins, en) {
  const h = Math.floor(mins / 60), mm = mins % 60;
  const h12 = ((h + 11) % 12) + 1;
  const ap = h < 12 ? (en ? "AM" : "ص") : (en ? "PM" : "م");
  return h12 + ":" + String(mm).padStart(2, "0") + " " + ap;
}
function hoursText() {
  const ar = S.lang === "ar";
  return ar
    ? "يومياً من " + fmtH(OPEN_MIN) + " لحد " + fmtH(CLOSE_MIN)
    : "Daily " + fmtH(OPEN_MIN, true) + " to " + fmtH(CLOSE_MIN, true);
}
function renderHours() {
  const txt = hoursText();
  document.querySelectorAll("[data-hours]").forEach(el => { el.textContent = txt; });
}
function refreshStatus() {
  const open = !MANUAL_CLOSED && isOpenNow();
  CLOSED = !open;
  document.body.classList.toggle("closed", CLOSED);
  const pill = document.getElementById("openPill");
  if (pill) {
    pill.className = "openpill " + (open ? "on" : "off");
    pill.textContent = open
      ? (S.lang === "ar" ? "مفتوح دلوقتي" : "Open now")
      : (S.lang === "ar" ? "مقفول دلوقتي" : "Closed now");
    pill.title = open
      ? (S.lang === "ar" ? "بنقفل " + fmtH(CLOSE_MIN) : "Closes " + fmtH(CLOSE_MIN, true))
      : (S.lang === "ar" ? "بنفتح " + fmtH(OPEN_MIN) : "Opens " + fmtH(OPEN_MIN, true));
  }
  const bar = document.querySelector(".closedbar");
  if (open) { if (bar) bar.remove(); }
  else {
    const msg = S.lang === "ar"
      ? "مقفول دلوقتي — بنفتح كل يوم " + fmtH(OPEN_MIN) + "، والأوردرات بتقفل " + fmtH(CLOSE_MIN)
      : "Closed now — we open daily at " + fmtH(OPEN_MIN, true) + " and close at " + fmtH(CLOSE_MIN, true);
    if (bar) bar.textContent = msg; else { const d = document.createElement("div"); d.className = "closedbar"; d.textContent = msg; document.querySelector(".top").after(d); }
  }
  renderHours();
}

function showClosed() {
  if (document.querySelector(".closedbar")) return;
  const d = document.createElement("div");
  d.className = "closedbar";
  d.textContent = S.lang === "ar" ? "الموقع مقفول دلوقتي — الأوردرات هترجع قريب" : "Closed right now — orders reopen soon";
  document.querySelector(".top").after(d);
}

loadSheet().catch(err => { console.warn(err); });
let fitT = 0;
window.addEventListener("resize", () => { clearTimeout(fitT); fitT = setTimeout(() => fitDescs(document), 180); });

/* opening hours: boot + tick */
try { refreshStatus(); } catch (e) { console.warn("refreshStatus", e); }
setInterval(refreshStatus, 60000);
