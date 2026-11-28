// Cookies images
import cookiesMain from '../assets/products/cookies/main.jpg';
import cookiesImage2 from '../assets/products/cookies/image-2.jpg';
import cookiesImage3 from '../assets/products/cookies/image-3.jpg';
import cookiesImage4 from '../assets/products/cookies/image-4.jpg';

// Brownies images
import browniesMain from '../assets/products/brownies/main.jpg';

// Churro Melt Cookies images
import churroMeltMain from '../assets/products/churro-melt-cookies/main.jpg';
import churroMeltImage2 from '../assets/products/churro-melt-cookies/image-2.jpg';

// Cookie Ball images
import cookieBallMain from '../assets/products/cookie-ball/main.jpg';

// Cup Cookie images
import cupCookieMain from '../assets/products/cup-cookie/main.jpg';

// Happiness Box images
import happinessBoxMain from '../assets/products/happiness-box/main.jpg';
import happinessBoxImage2 from '../assets/products/happiness-box/image-2.jpg';

// Mini Pizza images
import miniPizzaMain from '../assets/products/mini-pizza/main.jpg';
import miniPizzaImage2 from '../assets/products/mini-pizza/image-2.jpg';

// Pizza Bread images
import pizzaBreadMain from '../assets/products/pizza-bread/main.jpg';

export const products = [
  {
    id: 'cookies',
    nameAr: 'كوكيز كلاسيك بالشوكولاتة',
    nameEn: 'Classic Chocolate Cookies',
    shortDescriptionAr: 'كوكيز طازجة وطرية غنية بقطع الشوكولاتة الذائبة، طعم يخطف القلب.',
    shortDescriptionEn: 'Freshly baked soft cookies packed with melted chocolate chips.',
    descriptionAr: 'كوكيز برام سو المميزة المحضّرة يومياً بأعلى جودة من المكونات. قوام مقرمش خفيف من الأطراف وطري وغني من المنتصف مع شيكولاتة فاخرة تذوب في الفم مع كل قضمة.',
    descriptionEn: 'Signature Bram So cookies prepared fresh daily with the finest ingredients. Slightly crisp on the edges and soft, rich chocolate center that melts in your mouth.',
    price: 150,
    category: { ar: 'حلويات', en: 'Sweets', id: 'sweets' },
    pieces: 6,
    isBox: true,
    available: true,
    bestSeller: true,
    images: [cookiesMain, cookiesImage2, cookiesImage3, cookiesImage4],
    sizes: [
      { id: 'box-6', nameAr: 'بوكس 6 قطع', nameEn: 'Box of 6 pcs', pieces: 6, price: 150 },
      { id: 'box-12', nameAr: 'بوكس 12 قطعة', nameEn: 'Box of 12 pcs', pieces: 12, price: 280 },
    ],
    // Mandatory base sauce for preparation
    hasBaseSauce: true,
    baseSauces: [
      { id: 'base-milk-choco', nameAr: 'شوكولاتة حليبية كلاسيك', nameEn: 'Classic Milk Chocolate' },
      { id: 'base-dark-choco', nameAr: 'شوكولاتة دارك غنية', nameEn: 'Rich Dark Chocolate' },
      { id: 'base-mix-choco', nameAr: 'مكس شوكولاتة دارك وحليبية', nameEn: 'Dark & Milk Mix' },
    ],
    // Optional extra dipping sauces (with extra price)
    extraSauces: [
      { id: 'sauce-choco', nameAr: 'علبة صوص شوكولاتة بلجيكية إضافية', nameEn: 'Extra Belgian Chocolate Dip', price: 20 },
      { id: 'sauce-caramel', nameAr: 'علبة صوص كراميل مملح إضافية', nameEn: 'Extra Salted Caramel Dip', price: 20 },
      { id: 'sauce-lotus', nameAr: 'علبة صوص لوتس بسكوف إضافية', nameEn: 'Extra Lotus Biscoff Dip', price: 25 },
    ],
    addons: [
      { id: 'addon-extra-chips', nameAr: 'إضافة شوكليت شيبس إضافي', nameEn: 'Extra Chocolate Chips', price: 15 },
    ],
    relatedProducts: ['brownies', 'churro-melt-cookies', 'happiness-box'],
  },
  {
    id: 'brownies',
    nameAr: 'براونيز فادج غنية بالشوكولاتة',
    nameEn: 'Rich Chocolate Fudge Brownies',
    shortDescriptionAr: 'قطع براونيز فاخرة ذات قوام فادجي ناعم وطعم شوكولاتة مكثف.',
    shortDescriptionEn: 'Decadent fudge brownies with deep chocolate flavor and soft texture.',
    descriptionAr: 'براونيز فادج محضّرة بمزيج خاص من الشوكولاتة الداكنة والحليبية. سطح لامع متموج وقلب طري يذوب بحرارة اليدين. تجربة استثنائية لعشاق الشوكولاتة الحقيقية.',
    descriptionEn: 'Decadent fudge brownies crafted with a rich blend of premium chocolate. Glossy crinkled crust and a deeply moist, melt-in-your-mouth center.',
    price: 180,
    category: { ar: 'حلويات', en: 'Sweets', id: 'sweets' },
    pieces: 6,
    isBox: true,
    available: true,
    bestSeller: false,
    images: [browniesMain],
    sizes: [
      { id: 'box-6', nameAr: 'بوكس 6 قطع', nameEn: 'Box of 6 pcs', pieces: 6, price: 180 },
      { id: 'box-12', nameAr: 'بوكس 12 قطعة', nameEn: 'Box of 12 pcs', pieces: 12, price: 340 },
    ],
    hasBaseSauce: true,
    baseSauces: [
      { id: 'base-fudge-choco', nameAr: 'شوكولاتة فادج بلجيكية سائلة', nameEn: 'Warm Belgian Chocolate Drizzle' },
      { id: 'base-nutella', nameAr: 'نوتيلا أصلية وبندق', nameEn: 'Original Nutella & Hazelnut' },
      { id: 'base-caramel', nameAr: 'كراميل مملح غني', nameEn: 'Rich Salted Caramel' },
    ],
    extraSauces: [
      { id: 'sauce-choco', nameAr: 'علبة صوص شوكولاتة إضافية', nameEn: 'Extra Warm Chocolate Dip', price: 20 },
      { id: 'sauce-nutella', nameAr: 'علبة صوص نوتيلا إضافية', nameEn: 'Extra Nutella Dip', price: 25 },
    ],
    addons: [],
    relatedProducts: ['cookies', 'happiness-box', 'cup-cookie'],
  },
  {
    id: 'churro-melt-cookies',
    nameAr: 'تشورو ميلت كوكيز',
    nameEn: 'Churro Melt Cookies',
    shortDescriptionAr: 'كوكيز بنكهة التشورو والقرفة محشوة بشوكولاتة ذائبة.',
    shortDescriptionEn: 'Cinnamon-sugar churro cookie stuffed with flowing warm chocolate.',
    descriptionAr: 'ابتكار برام سو المفضل! كوكيز مغلّفة بطبقة مقرمشة من السكر والقرفة على طريقة التشورو الإسباني، وتنفجر من الداخل بحشوة شوكولاتة كريمية تسيل مع أول قطمة.',
    descriptionEn: 'A Bram So customer favorite! Coated with cinnamon-sugar crispiness and bursting from the inside with rich melted chocolate cream.',
    price: 160,
    category: { ar: 'حلويات', en: 'Sweets', id: 'sweets' },
    pieces: 4,
    isBox: true,
    available: true,
    bestSeller: true,
    images: [churroMeltMain, churroMeltImage2],
    sizes: [
      { id: 'box-4', nameAr: 'بوكس 4 قطع', nameEn: 'Box of 4 pcs', pieces: 4, price: 160 },
      { id: 'box-8', nameAr: 'بوكس 8 قطع', nameEn: 'Box of 8 pcs', pieces: 8, price: 300 },
    ],
    hasBaseSauce: true,
    baseSauces: [
      { id: 'base-churro-nutella', nameAr: 'حشوة نوتيلا ذائبة', nameEn: 'Melted Nutella Filling' },
      { id: 'base-churro-lotus', nameAr: 'حشوة لوتس كرانشي', nameEn: 'Crunchy Lotus Biscoff' },
      { id: 'base-churro-kinder', nameAr: 'حشوة كندر بوينو كريمية', nameEn: 'Creamy Kinder Bueno' },
      { id: 'base-churro-dulce', nameAr: 'حشوة دولسي دي ليتشي كراميل', nameEn: 'Dulce de Leche Caramel' },
    ],
    extraSauces: [
      { id: 'sauce-choco', nameAr: 'علبة صوص شوكولاتة إضافية للغمس', nameEn: 'Extra Chocolate Dipping Sauce', price: 20 },
      { id: 'sauce-dulce', nameAr: 'علبة صوص كراميل إضافية', nameEn: 'Extra Caramel Sauce', price: 25 },
    ],
    addons: [],
    relatedProducts: ['cookies', 'cookie-ball', 'cup-cookie'],
  },
  {
    id: 'cookie-ball',
    nameAr: 'كرات الكوكي الفاخرة – كوكي بولز',
    nameEn: 'Gourmet Cookie Balls',
    shortDescriptionAr: 'كرات كوكي شهية مغلفة بالشوكولاتة في كؤوس تقديم أنيقة.',
    shortDescriptionEn: 'Delicious bite-sized cookie balls in elegant individual cups.',
    descriptionAr: 'قضمات صغيرة من السعادة! كرات كوكي ناعمة وغنية مغطاة بطبقة شوكولاتة لذيذة ومقدمة في كؤوس صغيرة أنيقة. مثالية للمناسبات والجمعات العائلية.',
    descriptionEn: 'Bite-sized drops of joy! Tender, rich cookie spheres enrobed in fine chocolate and served in elegant individual wrappers. Ideal for gatherings and celebrations.',
    price: 140,
    category: { ar: 'حلويات', en: 'Sweets', id: 'sweets' },
    pieces: 15,
    isBox: true,
    available: true,
    bestSeller: false,
    images: [cookieBallMain],
    sizes: [
      { id: 'box-15', nameAr: 'بوكس 15 كرة', nameEn: 'Box of 15 balls', pieces: 15, price: 140 },
      { id: 'box-30', nameAr: 'بوكس مناسبات 30 كرة', nameEn: 'Party Box of 30 balls', pieces: 30, price: 260 },
    ],
    hasBaseSauce: true,
    baseSauces: [
      { id: 'base-ball-milk', nameAr: 'تغطية شوكولاتة بالحليب', nameEn: 'Milk Chocolate Glaze' },
      { id: 'base-ball-white', nameAr: 'تغطية شوكولاتة بيضاء', nameEn: 'White Chocolate Glaze' },
      { id: 'base-ball-mix', nameAr: 'ميكس شوكولاتة بيضاء وبالحليب', nameEn: 'White & Milk Mix' },
    ],
    extraSauces: [
      { id: 'sauce-caramel', nameAr: 'علبة صوص كراميل كرانشي إضافية', nameEn: 'Extra Crunchy Caramel Dip', price: 20 },
    ],
    addons: [],
    relatedProducts: ['cookies', 'cup-cookie', 'churro-melt-cookies'],
  },
  {
    id: 'cup-cookie',
    nameAr: 'كب كوكيز نكهات مشكلة',
    nameEn: 'Assorted Gourmet Cup Cookies',
    shortDescriptionAr: 'كوكيز بحشوات وتوبينج فاخر (لوتس، ريد فيلفيت، أوريو، كندر).',
    shortDescriptionEn: 'Stuffed cup cookies in gourmet flavors (Lotus, Red Velvet, Oreo, Kinder).',
    descriptionAr: 'تشكيلة راقية من الكب كوكيز المبتكرة بحشوات وتوبينج متنوع يشمل بسكويت اللوتس الكريمي، وريد فيلفيت بالجبنة الكريمة، وأوريو غني، وشوكولاتة كندر ناعمة.',
    descriptionEn: 'A high-end selection of inventive stuffed cup cookies featuring Lotus Biscoff cream, Red Velvet cream cheese, Oreo crunch, and smooth Kinder chocolate.',
    price: 210,
    category: { ar: 'حلويات', en: 'Sweets', id: 'sweets' },
    pieces: 6,
    isBox: true,
    available: true,
    bestSeller: true,
    images: [cupCookieMain],
    sizes: [
      { id: 'box-6', nameAr: 'بوكس 6 قطع مشكلة', nameEn: 'Box of 6 mixed pcs', pieces: 6, price: 210 },
      { id: 'box-12', nameAr: 'بوكس 12 قطعة مشكلة', nameEn: 'Box of 12 mixed pcs', pieces: 12, price: 390 },
    ],
    hasBaseSauce: true,
    baseSauces: [
      { id: 'base-cup-assorted', nameAr: 'تشكيلة مشكلة (لوتس، كندر، ريد فيلفيت، أوريو)', nameEn: 'Assorted (Lotus, Kinder, Red Velvet, Oreo)' },
      { id: 'base-cup-lotus', nameAr: 'كل البوكس بنكهة اللوتس فقط', nameEn: 'All Lotus Biscoff' },
      { id: 'base-cup-kinder', nameAr: 'كل البوكس بنكهة الكندر فقط', nameEn: 'All Kinder Chocolate' },
      { id: 'base-cup-redvelvet', nameAr: 'كل البوكس ريد فيلفيت فقط', nameEn: 'All Red Velvet Cream Cheese' },
    ],
    extraSauces: [
      { id: 'sauce-extra-dip', nameAr: 'علبة صوص لوتس إضافية', nameEn: 'Extra Lotus Dip', price: 25 },
    ],
    addons: [],
    relatedProducts: ['cookies', 'brownies', 'happiness-box'],
  },
  {
    id: 'happiness-box',
    nameAr: 'بوكس السعادة المشكل',
    nameEn: 'Happiness Signature Box',
    shortDescriptionAr: 'كل الحلو اللي بتحبيه في بوكس واحد: تيراميسو، براونيز، كوكيز كبير، ميني كوكيز، وصوص.',
    shortDescriptionEn: 'All your sweet favorites in one box: Tiramisu, Brownie, Big Cookie, Mini Cookies & Dip.',
    descriptionAr: 'البوكس الأكثر طلباً وحباً عند عملاء برام سو! يحتوي على علبة تيراميسو إيطالي كريمي، قطعة براونيز فادج غنية، كوكي عملاقة طرية، تشكيلة ميني كوكيز مقرمشة، وعلبة صوص شوكولاتة للغمس. متعة كاملة في بوكس واحد.',
    descriptionEn: 'Our most loved and requested signature box! Includes an Italian tiramisu cup, rich fudge brownie, a giant warm cookie, crunchy mini cookies, and a chocolate dipping sauce. Pure bliss in every box.',
    price: 290,
    category: { ar: 'بوكسات', en: 'Boxes', id: 'boxes' },
    pieces: { ar: 'مشكل فاخر', en: 'Assorted Gourmet' },
    isBox: true,
    available: true,
    bestSeller: true,
    images: [happinessBoxMain, happinessBoxImage2],
    sizes: [
      { id: 'box-sweet', nameAr: 'بوكس السعادة كلاسيك (حلويات وتيراميسو)', nameEn: 'Happiness Sweet Box', pieces: { ar: 'متنوع', en: 'Assorted' }, price: 290 },
      { id: 'box-trio', nameAr: 'بوكس الثلاثي المبهج (بيتزا + براونيز + كوكيز)', nameEn: 'Joyful Trio Box', pieces: 3, price: 195 },
    ],
    hasBaseSauce: true,
    baseSauces: [
      { id: 'base-box-choco', nameAr: 'مع صوص شوكولاتة بلجيكية للغمس', nameEn: 'With Belgian Chocolate Dip' },
      { id: 'base-box-nutella', nameAr: 'مع صوص نوتيلا أصلي للغمس', nameEn: 'With Nutella Dip' },
      { id: 'base-box-caramel', nameAr: 'مع صوص كراميل مملح للغمس', nameEn: 'With Salted Caramel Dip' },
    ],
    extraSauces: [
      { id: 'sauce-extra-dip', nameAr: 'علبة صوص نوتيلا إضافية', nameEn: 'Extra Nutella Dip', price: 25 },
    ],
    addons: [],
    relatedProducts: ['cookies', 'brownies', 'cup-cookie'],
  },
  {
    id: 'mini-pizza',
    nameAr: 'ميني بيتزا طازجة',
    nameEn: 'Fresh Mini Pizzas',
    shortDescriptionAr: 'ميني بيتزا بعجينة هشة وقطنية مع جبنة غنية وصلصة طازجة وزيتون.',
    shortDescriptionEn: 'Savory bite-sized pizzas with fluffy dough, melted cheese and olives.',
    descriptionAr: 'مخبوزات برام سو الطازجة المحضّرة يومياً بأجود أنواع الجبن وصلصة الطماطم المتبلة بالأعشاب مع الفلفل والزيتون. خفيفة، هشة، ولذيذة جداً للأفطار والجمعات والمناسبات.',
    descriptionEn: 'Freshly baked mini pizzas with fluffy, cloud-like dough, rich savory herb tomato sauce, mozzarella, peppers, and olives. Light, delicious and crowd-pleasing.',
    price: 130,
    category: { ar: 'مخبوزات', en: 'Bakery', id: 'bakery' },
    pieces: 8,
    isBox: true,
    available: true,
    bestSeller: true,
    images: [miniPizzaMain, miniPizzaImage2],
    sizes: [
      { id: 'box-8', nameAr: 'بوكس 8 قطع', nameEn: 'Box of 8 pcs', pieces: 8, price: 130 },
      { id: 'box-16', nameAr: 'بوكس عائلي 16 قطعة', nameEn: 'Family Box of 16 pcs', pieces: 16, price: 240 },
    ],
    hasBaseSauce: false,
    baseSauces: [],
    extraSauces: [],
    addons: [
      { id: 'addon-extra-cheese', nameAr: 'مكس جبن إضافي', nameEn: 'Extra Cheese Mix', price: 20 },
    ],
    relatedProducts: ['pizza-bread', 'happiness-box'],
  },
  {
    id: 'pizza-bread',
    nameAr: 'عيش بيتزا ومخبوزات طرية',
    nameEn: 'Soft Pizza Bread Pillows',
    shortDescriptionAr: 'قرص ومخبوزات هشة وطرية بنكهة البيتزا والسمسم، مناسبة لكل الوجبات.',
    shortDescriptionEn: 'Tender golden baked bread pillows infused with savory bakery aroma.',
    descriptionAr: 'أقراص عيش ومخبوزات طرية وذهبية، هشة زي القطن ولذيذة جداً بمذاق بلدي أصيل يفوح برائحة الخبيز الطازج. مثالية للإفطار أو العشاء بجانب مشروبك المفضل.',
    descriptionEn: 'Golden, pillowy soft bread discs freshly baked to perfection. Incredibly fluffy, light and satisfying, filled with the warmth of traditional homemade baking.',
    price: 110,
    category: { ar: 'مخبوزات', en: 'Bakery', id: 'bakery' },
    pieces: 10,
    isBox: true,
    available: true,
    bestSeller: false,
    images: [pizzaBreadMain],
    sizes: [
      { id: 'box-10', nameAr: 'بوكس 10 قطع', nameEn: 'Box of 10 pcs', pieces: 10, price: 110 },
      { id: 'box-20', nameAr: 'بوكس 20 قطعة', nameEn: 'Box of 20 pcs', pieces: 20, price: 200 },
    ],
    hasBaseSauce: false,
    baseSauces: [],
    extraSauces: [],
    addons: [],
    relatedProducts: ['mini-pizza'],
  },
];
