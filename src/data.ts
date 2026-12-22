export type Lang = 'ar' | 'en'
export type L = { ar: string; en: string }

export type CategoryId =
  | 'grocery' | 'produce' | 'meat' | 'dairy' | 'cleaning' | 'electronics' | 'home'

export type Category = {
  id: CategoryId
  name: L
  desc: L
  img: string
  count: number
}

export const categories: Category[] = [
  { id: 'grocery', name: { ar: 'بقالة', en: 'Grocery' }, desc: { ar: 'أرز، زيوت، معلبات ومؤونة البيت', en: 'Rice, oils, cans and pantry staples' }, img: '/img/grocery.webp', count: 2450 },
  { id: 'produce', name: { ar: 'خضار وفاكهة', en: 'Fruit & Veg' }, desc: { ar: 'طازة من السوق كل صباح', en: 'Fresh from the market every morning' }, img: '/img/produce.webp', count: 620 },
  { id: 'meat', name: { ar: 'لحوم ودواجن', en: 'Meat & Poultry' }, desc: { ar: 'لحوم بلدي وجزارة داخل الفرع', en: 'Local cuts and an in-store butcher' }, img: '/img/meat.webp', count: 310 },
  { id: 'dairy', name: { ar: 'ألبان وأجبان', en: 'Dairy' }, desc: { ar: 'لبن طازج، جبن وألبان مصنّعة', en: 'Fresh milk, cheeses and yogurt' }, img: '/img/dairy.webp', count: 480 },
  { id: 'cleaning', name: { ar: 'منظفات', en: 'Household' }, desc: { ar: 'منظفات ومساحيق ومستلزمات البيت', en: 'Cleaning, laundry and home care' }, img: '/img/cleaning.webp', count: 540 },
  { id: 'electronics', name: { ar: 'إلكترونيات', en: 'Electronics' }, desc: { ar: 'شاشات وأجهزة مطبخ صغيرة', en: 'Screens and small kitchen appliances' }, img: '/img/electronics.webp', count: 275 },
  { id: 'home', name: { ar: 'أدوات منزلية', en: 'Homeware' }, desc: { ar: 'أواني وأدوات وكل حاجة للمطبخ', en: 'Cookware, tools and kitchen essentials' }, img: '/img/homeware.webp', count: 390 },
]

export type Product = {
  id: string
  name: L
  unit: L
  cat: CategoryId
  price: number
  old: number
  img: string
  tag?: L
}

export const products: Product[] = [
  { id: 'p1', name: { ar: 'زيت زيتون بكر ممتاز', en: 'Extra virgin olive oil' }, unit: { ar: '1 لتر', en: '1 L' }, cat: 'grocery', price: 219, old: 340, img: '/img/p-oliveoil.webp', tag: { ar: 'الأكثر مبيعًا', en: 'Best seller' } },
  { id: 'p2', name: { ar: 'أرز بسمتي فاخر', en: 'Premium basmati rice' }, unit: { ar: '5 كجم', en: '5 kg' }, cat: 'grocery', price: 189, old: 285, img: '/img/p-rice.webp' },
  { id: 'p3', name: { ar: 'لبن طازج كامل الدسم', en: 'Fresh full-cream milk' }, unit: { ar: '1 لتر', en: '1 L' }, cat: 'dairy', price: 29, old: 42, img: '/img/p-milk.webp' },
  { id: 'p4', name: { ar: 'دجاج بلدي كامل', en: 'Whole farm chicken' }, unit: { ar: '1.2 كجم', en: '1.2 kg' }, cat: 'meat', price: 109, old: 165, img: '/img/p-chicken.webp', tag: { ar: 'طازج اليوم', en: 'Fresh today' } },
  { id: 'p5', name: { ar: 'سائل غسيل مركز', en: 'Concentrated laundry liquid' }, unit: { ar: '3 لتر', en: '3 L' }, cat: 'cleaning', price: 139, old: 210, img: '/img/p-detergent.webp' },
  { id: 'p6', name: { ar: 'شاشة سمارت 55 بوصة', en: '55" Smart TV' }, unit: { ar: '4K UHD', en: '4K UHD' }, cat: 'electronics', price: 13490, old: 18900, img: '/img/p-tv.webp', tag: { ar: 'أقوى تخفيض', en: 'Biggest cut' } },
  { id: 'p7', name: { ar: 'تمر مجدول فاخر', en: 'Premium medjool dates' }, unit: { ar: '1 كجم', en: '1 kg' }, cat: 'grocery', price: 219, old: 320, img: '/img/p-dates.webp' },
  { id: 'p8', name: { ar: 'جبنة بيضاء طازة', en: 'Fresh white cheese' }, unit: { ar: '500 جم', en: '500 g' }, cat: 'dairy', price: 64, old: 95, img: '/img/p-cheese.webp' },
  { id: 'p9', name: { ar: 'طماطم بلدي', en: 'Local tomatoes' }, unit: { ar: '1 كجم', en: '1 kg' }, cat: 'produce', price: 13, old: 22, img: '/img/produce.webp' },
  { id: 'p10', name: { ar: 'برتقال عصير', en: 'Juicing oranges' }, unit: { ar: '2 كجم', en: '2 kg' }, cat: 'produce', price: 29, old: 48, img: '/img/produce.webp' },
  { id: 'p11', name: { ar: 'لحم بتلو مفروم', en: 'Minced veal' }, unit: { ar: '1 كجم', en: '1 kg' }, cat: 'meat', price: 289, old: 380, img: '/img/meat.webp' },
  { id: 'p12', name: { ar: 'خبز فينو طازج', en: 'Fresh fino bread' }, unit: { ar: '6 حبات', en: '6 pieces' }, cat: 'grocery', price: 19, old: 30, img: '/img/bakery.webp' },
  { id: 'p13', name: { ar: 'خلاط كهربائي 1.5 لتر', en: 'Blender 1.5 L' }, unit: { ar: '600 وات', en: '600 W' }, cat: 'electronics', price: 899, old: 1450, img: '/img/electronics.webp' },
  { id: 'p14', name: { ar: 'طقم أطباق 18 قطعة', en: '18-piece dinner set' }, unit: { ar: 'بورسلين', en: 'Porcelain' }, cat: 'home', price: 599, old: 890, img: '/img/homeware.webp' },
  { id: 'p15', name: { ar: 'زيت طبخ ذرة', en: 'Corn cooking oil' }, unit: { ar: '2 لتر', en: '2 L' }, cat: 'grocery', price: 119, old: 165, img: '/img/grocery.webp' },
  { id: 'p16', name: { ar: 'جبنة رومي قديمة', en: 'Aged romi cheese' }, unit: { ar: '500 جم', en: '500 g' }, cat: 'dairy', price: 189, old: 260, img: '/img/p-cheese.webp' },
]

export type Branch = {
  id: string
  name: L
  city: L
  address: L
  lat: number
  lng: number
  hours: L
  phone: string
  tags: L[]
}

export const branches: Branch[] = [
  {
    id: 'nasr-city',
    name: { ar: 'مِيرة مدينة نصر', en: 'Meera Nasr City' },
    city: { ar: 'القاهرة', en: 'Cairo' },
    address: { ar: 'شارع عباس العقاد، مدينة نصر، القاهرة', en: 'Abbas El Akkad St., Nasr City, Cairo' },
    lat: 30.0566, lng: 31.3300,
    hours: { ar: '9:00 ص — 12:00 م', en: '9:00 AM — 12:00 AM' },
    phone: '02 2401 5566',
    tags: [{ ar: 'توصيل', en: 'Delivery' }, { ar: 'جزارة', en: 'Butcher' }, { ar: 'مخبز', en: 'Bakery' }],
  },
  {
    id: 'maadi',
    name: { ar: 'مِيرة المعادي', en: 'Meera Maadi' },
    city: { ar: 'القاهرة', en: 'Cairo' },
    address: { ar: 'شارع 9، المعادي، القاهرة', en: 'Road 9, Maadi, Cairo' },
    lat: 29.9602, lng: 31.2569,
    hours: { ar: '24 ساعة', en: 'Open 24 hours' },
    phone: '02 2703 4411',
    tags: [{ ar: '24 ساعة', en: '24 hours' }, { ar: 'توصيل', en: 'Delivery' }, { ar: 'باركينج', en: 'Parking' }],
  },
  {
    id: 'new-cairo',
    name: { ar: 'مِيرة التجمع الخامس', en: 'Meera Fifth Settlement' },
    city: { ar: 'القاهرة', en: 'Cairo' },
    address: { ar: 'التسعين الشمالي، التجمع الخامس، القاهرة الجديدة', en: 'North 90th St., Fifth Settlement, New Cairo' },
    lat: 30.0086, lng: 31.4913,
    hours: { ar: '9:00 ص — 1:00 ص', en: '9:00 AM — 1:00 AM' },
    phone: '02 2758 9900',
    tags: [{ ar: 'توصيل', en: 'Delivery' }, { ar: 'إلكترونيات', en: 'Electronics' }, { ar: 'تقسيط', en: 'Installments' }],
  },
  {
    id: 'sheikh-zayed',
    name: { ar: 'مِيرة الشيخ زايد', en: 'Meera Sheikh Zayed' },
    city: { ar: 'الجيزة', en: 'Giza' },
    address: { ar: 'المحور المركزي، الشيخ زايد، الجيزة', en: 'Central Axis, Sheikh Zayed, Giza' },
    lat: 30.0113, lng: 30.9758,
    hours: { ar: '10:00 ص — 12:00 م', en: '10:00 AM — 12:00 AM' },
    phone: '02 3854 2200',
    tags: [{ ar: 'توصيل', en: 'Delivery' }, { ar: 'باركينج', en: 'Parking' }, { ar: 'كافيه', en: 'Cafe' }],
  },
  {
    id: 'dokki',
    name: { ar: 'مِيرة الدقي', en: 'Meera Dokki' },
    city: { ar: 'الجيزة', en: 'Giza' },
    address: { ar: 'شارع التحرير، الدقي، الجيزة', en: 'El Tahrir St., Dokki, Giza' },
    lat: 30.0382, lng: 31.2118,
    hours: { ar: '8:00 ص — 12:00 م', en: '8:00 AM — 12:00 AM' },
    phone: '02 3337 8811',
    tags: [{ ar: 'توصيل', en: 'Delivery' }, { ar: 'جزارة', en: 'Butcher' }],
  },
  {
    id: 'smouha',
    name: { ar: 'مِيرة سموحة', en: 'Meera Smouha' },
    city: { ar: 'الإسكندرية', en: 'Alexandria' },
    address: { ar: 'شارع فوزي معاذ، سموحة، الإسكندرية', en: 'Fawzy Moaz St., Smouha, Alexandria' },
    lat: 31.2156, lng: 29.9551,
    hours: { ar: '9:00 ص — 12:00 م', en: '9:00 AM — 12:00 AM' },
    phone: '03 4299 700',
    tags: [{ ar: 'توصيل', en: 'Delivery' }, { ar: 'أسماك', en: 'Seafood' }, { ar: 'مخبز', en: 'Bakery' }],
  },
  {
    id: 'sidi-gaber',
    name: { ar: 'مِيرة سيدي جابر', en: 'Meera Sidi Gaber' },
    city: { ar: 'الإسكندرية', en: 'Alexandria' },
    address: { ar: 'شارع مصطفى كامل، سيدي جابر، الإسكندرية', en: 'Mostafa Kamel St., Sidi Gaber, Alexandria' },
    lat: 31.2197, lng: 29.9446,
    hours: { ar: '24 ساعة', en: 'Open 24 hours' },
    phone: '03 4288 150',
    tags: [{ ar: '24 ساعة', en: '24 hours' }, { ar: 'توصيل', en: 'Delivery' }, { ar: 'باركينج', en: 'Parking' }],
  },
]

export type Job = {
  id: string
  title: L
  dept: L
  city: L
  type: L
  open: number
}

export const jobs: Job[] = [
  { id: 'j1', title: { ar: 'كاشير', en: 'Cashier' }, dept: { ar: 'عمليات الفروع', en: 'Store Operations' }, city: { ar: 'القاهرة', en: 'Cairo' }, type: { ar: 'دوام كامل', en: 'Full time' }, open: 6 },
  { id: 'j2', title: { ar: 'أخصائي مشتريات', en: 'Procurement Specialist' }, dept: { ar: 'المشتريات', en: 'Procurement' }, city: { ar: 'الجيزة', en: 'Giza' }, type: { ar: 'دوام كامل', en: 'Full time' }, open: 2 },
  { id: 'j3', title: { ar: 'سائق توصيل', en: 'Delivery Driver' }, dept: { ar: 'التوصيل', en: 'Delivery' }, city: { ar: 'الإسكندرية', en: 'Alexandria' }, type: { ar: 'دوام كامل', en: 'Full time' }, open: 4 },
  { id: 'j4', title: { ar: 'مسؤول مخزن', en: 'Warehouse Supervisor' }, dept: { ar: 'المخازن', en: 'Warehouse' }, city: { ar: 'القاهرة', en: 'Cairo' }, type: { ar: 'ورديات', en: 'Shifts' }, open: 3 },
]

export const services = [
  {
    id: 'delivery',
    title: { ar: 'توصيل في ساعة', en: 'One-hour delivery' },
    desc: { ar: 'طلبك من الفرع الأقرب لك، ويوصلك في أقل من ساعة داخل نطاق التوصيل.', en: 'We pick from your nearest branch and deliver in under an hour inside the zone.' },
    img: '/img/delivery.webp',
    icon: 'truck',
  },
  {
    id: 'online',
    title: { ar: 'سوق مِيرة أونلاين', en: 'Meera Online Market' },
    desc: { ar: 'أكتر من 12 ألف منتج بنفس أسعار الفرع، وتقدر تتابع طلبك لحظة بلحظة.', en: 'Over 12,000 items at branch prices, with live order tracking.' },
    img: '/img/carts.webp',
    icon: 'cart',
  },
  {
    id: 'installments',
    title: { ar: 'تقسيط بدون فوائد', en: 'Zero-interest installments' },
    desc: { ar: 'قسّط الإلكترونيات والأدوات المنزلية على 6 أو 12 شهر بدون فوائد.', en: 'Split electronics and homeware over 6 or 12 months with no interest.' },
    img: '/img/electronics.webp',
    icon: 'card',
  },
  {
    id: 'fresh',
    title: { ar: 'ضمان الطزاجة', en: 'Freshness guarantee' },
    desc: { ar: 'مش راضي عن أي منتج طازج؟ رجّعه في نفس اليوم واستلم قيمته كاملة.', en: 'Not happy with anything fresh? Return it the same day for a full refund.' },
    img: '/img/produce.webp',
    icon: 'leaf',
  },
]

export const stats = [
  { value: 7, suffix: '', label: { ar: 'فروع في 3 محافظات', en: 'Branches in 3 governorates' } },
  { value: 12000, suffix: '+', label: { ar: 'منتج على الرفوف', en: 'Products on the shelves' } },
  { value: 250, suffix: 'K', label: { ar: 'عميل بيشترى مننا', en: 'Customers shopping with us' } },
  { value: 28, suffix: '', label: { ar: 'سنة في السوق', en: 'Years in business' } },
]

export const marqueeItems: L[] = [
  { ar: 'خصم 65% على الإلكترونيات', en: 'Up to 65% off electronics' },
  { ar: 'طازة كل يوم من السوق', en: 'Fresh from the market daily' },
  { ar: 'توصيل في ساعة', en: 'One-hour delivery' },
  { ar: 'نقاط مضاعفة على كارت الولاء', en: 'Double points on the loyalty card' },
  { ar: 'تقسيط بدون فوائد', en: 'Zero-interest installments' },
  { ar: 'ضمان الطزاجة أو فلوسك ترجع', en: 'Freshness guarantee or your money back' },
  { ar: 'عروض الأسبوع لحد الخميس', en: 'Weekly offers until Thursday' },
]
