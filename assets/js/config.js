// Mariam Hamdan Design Studio: everything that changes often lives here.
// Contact details, the booking calendar, services and projects. Edit this file, then refresh.

export const SITE = {
  // Shows a thin "Preview" ribbon on every page while the texts and photos are still samples.
  // Set to false once the real content (from the questionnaire) is in.
  preview: false,

  phone: "+961 76 169 712",
  whatsapp: "+961 76 169 712",            // number WhatsApp messages go to (international format)
  email: "mariamhamdan@designstudio.com",
  instagram: "mariamhamdan.studio",       // without the @ (empty = hidden)
  facebook: "https://www.facebook.com/mariamhamdan.studio",            // full link (empty = hidden). SAMPLE: replace with the real page
  linkedin: "https://www.linkedin.com/company/mariamhamdan-studio",    // full link (empty = hidden). SAMPLE: replace with the real page

  // The studio's address (footer and contact) and its map link.
  address: { en: "Near Al-Rabita Al-Thaqafia, Tripoli, North Lebanon", ar: "قرب الرابطة الثقافية، طرابلس، لبنان الشمالي" },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("الرابطة الثقافية طرابلس لبنان"),

  // Booking calendar shown on Contact. Paste the booking link of the calendar Mariam uses:
  //  - Cal.com (recommended): https://cal.com/your-name/consultation
  //  - Google Calendar: Appointment schedule > Share > Website embed > Inline, copy the link inside src="..."
  //    (https://calendar.google.com/calendar/appointments/schedules/...?gv=true). The short "Booking page"
  //    link (https://calendar.app.google/...) also works, but opens in a new tab.
  //  - Calendly: https://calendly.com/your-name/30min
  // Empty = the page offers WhatsApp and the call request instead.
  calendarUrl: "",

  // Until a calendar is connected, the Contact form offers these meeting times (Lebanon time).
  // Day numbers: 1 Monday ... 6 Saturday (0 Sunday is closed). Each day: first and last start time.
  hours: { 1: ["10:00", "17:00"], 2: ["10:00", "17:00"], 3: ["10:00", "17:00"], 4: ["10:00", "17:00"], 5: ["10:00", "17:00"], 6: ["10:00", "13:00"] },
  slotMinutes: 60,

  // Where the studio is based and works today.
  base: { en: "Lebanon", ar: "لبنان", city: { en: "Tripoli", ar: "طرابلس" } },

  // Places the studio has project experience in. Their keys are used by projects below.
  locations: {
    lb: { en: "Lebanon", ar: "لبنان", city: { en: "Tripoli", ar: "طرابلس" } },
    ae: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة", short: { en: "UAE", ar: "الإمارات" }, city: { en: "Dubai", ar: "دبي" } },
  },
};

// Photos: assets/img/photos/<name>.jpg (1600 px) and <name>-sm.jpg (800 px).
// They are stand-ins (Unsplash licence) until the studio's own photos are in.
export const photo = (name) => `assets/img/photos/${name}.jpg`;
export const photoSm = (name) => `assets/img/photos/${name}-sm.jpg`;

// Services: each has its own section on the Services page.
export const SERVICES = [
  {
    id: "full-design", photo: "rattan-living",
    en: {
      title: "Full interior design",
      short: "From the first sketch to the last cushion, followed on site until handover.",
      text: "We take the whole project off your hands. Layouts, materials, lighting, joinery, furniture and styling are designed together, so every room feels part of one home. Then we stay on site with the contractors until the day you move in.",
      includes: ["Site survey and measured drawings", "Space planning and furniture layouts", "Concept, moodboards and material samples", "3D views of the main rooms", "Lighting, joinery and ceiling design", "Furniture, fabrics and decor sourcing", "Site supervision and final styling"],
      ideal: "New homes, full renovations, villas and apartments",
      time: "4 to 9 months, depending on size",
      get: "Full drawing set, 3D views, material and furniture schedule",
    },
    ar: {
      title: "تصميم داخلي متكامل",
      short: "من الرسم الأول حتى آخر وسادة، مع متابعة في الموقع حتى التسليم.",
      text: "نتولّى المشروع بالكامل عنك. نصمّم المخططات والمواد والإضاءة والنجارة والأثاث والتنسيق معاً، لتبدو كل غرفة جزءاً من بيت واحد. ثم نبقى في الموقع مع المقاولين حتى يوم انتقالك.",
      includes: ["مسح الموقع ورسومات القياس", "تخطيط المساحات وتوزيع الأثاث", "الفكرة ولوحات الإلهام وعيّنات المواد", "مشاهد ثلاثية الأبعاد للغرف الرئيسية", "تصميم الإضاءة والنجارة والأسقف", "اختيار الأثاث والأقمشة والديكور", "الإشراف على التنفيذ والتنسيق النهائي"],
      ideal: "البيوت الجديدة والتجديد الكامل والفلل والشقق",
      time: "من ٤ إلى ٩ أشهر حسب المساحة",
      get: "مجموعة رسومات كاملة ومشاهد ثلاثية الأبعاد وجدول المواد والأثاث",
    },
  },
  {
    id: "architecture", photo: "timber-entry",
    en: {
      title: "Interior architecture",
      short: "New layouts, walls, ceilings and built-in pieces, drawn in detail for contractors.",
      text: "For homes being built or opened up. We rethink how the space flows, move walls where it helps, and design the ceilings, arches, niches and built-in pieces that give a home its character. Every detail is drawn so contractors can price and build it right.",
      includes: ["Existing-condition survey", "New layout options", "Walls, openings, arches and niches", "Ceiling and lighting plans", "Built-in joinery and wardrobes", "Kitchen and bathroom layouts", "Construction drawings and details"],
      ideal: "Renovations, shell-and-core apartments, new builds",
      time: "6 to 12 weeks of design",
      get: "Construction drawing set ready for tender",
    },
    ar: {
      title: "العمارة الداخلية",
      short: "مخططات جديدة وجدران وأسقف وقطع مدمجة، مرسومة بالتفصيل للمقاولين.",
      text: "للبيوت قيد البناء أو التي تحتاج إلى انفتاح. نعيد التفكير في حركة المساحة، ونحرّك الجدران حيث يفيد، ونصمّم الأسقف والأقواس والتجاويف والقطع المدمجة التي تمنح البيت طابعه. كل تفصيل مرسوم ليتمكّن المقاولون من تسعيره وتنفيذه بدقة.",
      includes: ["مسح الوضع القائم", "خيارات مخطط جديدة", "الجدران والفتحات والأقواس والتجاويف", "مخططات الأسقف والإضاءة", "النجارة المدمجة والخزائن", "مخططات المطابخ والحمّامات", "رسومات وتفاصيل تنفيذية"],
      ideal: "التجديد والشقق على العظم والمباني الجديدة",
      time: "من ٦ إلى ١٢ أسبوعاً للتصميم",
      get: "مجموعة رسومات تنفيذية جاهزة للمناقصة",
    },
  },
  {
    id: "hospitality", photo: "dark-restaurant",
    en: {
      title: "Hospitality & commercial",
      short: "Restaurants, cafés, boutiques and offices that guests remember.",
      text: "A space that works hard and still feels warm. We start from your brand and your guests: how they arrive, where they sit, what they see. Then we design a clear concept, durable materials and lighting that sets the mood from morning to night.",
      includes: ["Brand and guest-journey workshop", "Concept and atmosphere", "Seating and service layouts", "Bar, counter and display design", "Lighting scenes", "Signage and branding touch points", "Coordination with kitchen and MEP teams"],
      ideal: "Restaurants, cafés, boutiques, clinics and offices",
      time: "2 to 6 months, depending on size",
      get: "Concept book, drawings and a finishes schedule",
    },
    ar: {
      title: "الضيافة والمساحات التجارية",
      short: "مطاعم ومقاهٍ ومتاجر ومكاتب لا ينساها الزوّار.",
      text: "مساحة تعمل بجدّ وتبقى دافئة. ننطلق من علامتك وضيوفك: كيف يصلون وأين يجلسون وماذا يرون. ثم نصمّم فكرة واضحة ومواد متينة وإضاءة تصنع الأجواء من الصباح حتى المساء.",
      includes: ["ورشة عن العلامة ورحلة الضيف", "الفكرة والأجواء", "مخططات الجلوس والخدمة", "تصميم البار والكاونتر والعرض", "سيناريوهات الإضاءة", "اللافتات ونقاط العلامة", "التنسيق مع فرق المطبخ والكهروميكانيك"],
      ideal: "المطاعم والمقاهي والمتاجر والعيادات والمكاتب",
      time: "من شهرين إلى ٦ أشهر حسب المساحة",
      get: "كتيّب الفكرة والرسومات وجدول التشطيبات",
    },
  },
  {
    id: "styling", photo: "ivory-living",
    en: {
      title: "Furnishing & styling",
      short: "For spaces that are built but don't feel finished yet.",
      text: "The walls are done, but the rooms feel empty or don't quite come together. We choose and place the furniture, art, curtains, rugs, lamps and accessories that make a space feel lived in, using pieces you already love where we can.",
      includes: ["Walk-through of the space", "Furniture layout", "Colour and fabric palette", "Furniture and lighting selection", "Curtains, rugs and soft furnishings", "Art and accessories", "Delivery coordination and styling day"],
      ideal: "Newly built or rented homes, refreshes, holiday homes",
      time: "4 to 10 weeks",
      get: "A shopping list with links, then a styled, finished home",
    },
    ar: {
      title: "التأثيث والتنسيق",
      short: "للمساحات المبنية التي لا تبدو مكتملة بعد.",
      text: "الجدران جاهزة، لكن الغرف تبدو فارغة أو غير متناسقة. نختار ونضع الأثاث واللوحات والستائر والسجاد والإنارة والإكسسوارات التي تجعل المساحة مسكونة، مستفيدين من القطع التي تحبّها حين يمكن.",
      includes: ["جولة في المساحة", "توزيع الأثاث", "لوحة الألوان والأقمشة", "اختيار الأثاث والإنارة", "الستائر والسجاد والمفروشات", "اللوحات والإكسسوارات", "تنسيق التوصيل ويوم التنسيق"],
      ideal: "البيوت الجديدة أو المستأجرة، والتجديد الخفيف، وبيوت العطلات",
      time: "من ٤ إلى ١٠ أسابيع",
      get: "قائمة مشتريات مع الروابط، ثم بيت منسّق وجاهز",
    },
  },
  {
    id: "consultation", photo: "cream-living",
    en: {
      title: "Design consultation",
      short: "A focused session at your place, at the studio or online.",
      text: "Not ready for a full project, or stuck on one room? In one or two hours we look at your space together, answer your questions and give you clear direction on layout, colours, materials and lighting. You leave with a written list of next steps.",
      includes: ["One or two hours, on site or by video", "Layout and furniture advice", "Colour and material direction", "Lighting tips", "Answers to your questions", "Written summary with next steps"],
      ideal: "Single rooms, quick decisions, before you buy or build",
      time: "Booked within the week",
      get: "A written summary and a list of next steps",
    },
    ar: {
      title: "استشارة تصميم",
      short: "جلسة مركّزة في منزلك أو في الاستوديو أو عبر الإنترنت.",
      text: "لست جاهزاً لمشروع كامل، أو عالق في غرفة واحدة؟ خلال ساعة أو ساعتين ننظر إلى مساحتك معاً، ونجيب عن أسئلتك، ونعطيك توجيهاً واضحاً في التوزيع والألوان والمواد والإضاءة. وتغادر مع قائمة مكتوبة بالخطوات التالية.",
      includes: ["ساعة أو ساعتان، في الموقع أو بالفيديو", "نصائح في التوزيع والأثاث", "توجيه في الألوان والمواد", "نصائح للإضاءة", "إجابات عن أسئلتك", "ملخّص مكتوب بالخطوات التالية"],
      ideal: "غرفة واحدة، قرارات سريعة، قبل الشراء أو البناء",
      time: "موعد خلال الأسبوع",
      get: "ملخّص مكتوب وقائمة بالخطوات التالية",
    },
  },
  {
    id: "supervision", photo: "oak-kitchen",
    en: {
      title: "Site supervision",
      short: "One point of contact on site, so what is built matches what was designed.",
      text: "Already have a design, or working with your own contractor? We visit the site regularly, check quality and details, answer the contractors' questions and keep the suppliers on time. You get a short report after every visit.",
      includes: ["Weekly or fortnightly site visits", "Quality and detail checks", "Coordination with contractors and suppliers", "Samples and mock-up approvals", "Snag list before handover", "Photo report after each visit"],
      ideal: "Projects with drawings in hand, owners living abroad",
      time: "For the length of the works",
      get: "Visit reports and a final snag list",
    },
    ar: {
      title: "الإشراف على التنفيذ",
      short: "جهة تواصل واحدة في الموقع، ليطابق التنفيذ ما صُمّم.",
      text: "لديك تصميم جاهز، أو تعمل مع مقاولك الخاص؟ نزور الموقع بانتظام، ونراقب الجودة والتفاصيل، ونجيب عن أسئلة المقاولين، ونحافظ على مواعيد الموردين. وتصلك ملاحظات مختصرة بعد كل زيارة.",
      includes: ["زيارات أسبوعية أو كل أسبوعين", "مراقبة الجودة والتفاصيل", "التنسيق مع المقاولين والموردين", "الموافقة على العيّنات والنماذج", "قائمة الملاحظات قبل التسليم", "تقرير مصوّر بعد كل زيارة"],
      ideal: "مشاريع لديها رسومات، ومالكون يعيشون في الخارج",
      time: "طوال مدة الأعمال",
      get: "تقارير الزيارات وقائمة الملاحظات النهائية",
    },
  },
];

// Projects on the Projects page. location: "lb" or "ae" (see locations above).
// photos: names from assets/img/photos (see photo() above) or full paths. The first one is the cover.
// size: "tall" or "wide" changes the card's shape on the Projects page.
export const PROJECTS = [
  {
    id: "mina-apartment", location: "lb", year: 2025, featured: true, size: "tall",
    en: { title: "El Mina Apartment", place: "Tripoli", type: "Residential · 220 m²", text: "A family apartment by the sea, opened up around the light: oak, travertine and linen in quiet layers. Two small rooms became one bright living space, with a rattan-lit dining corner by the window." },
    ar: { title: "شقة الميناء", place: "طرابلس", type: "سكني · ٢٢٠ م²", text: "شقة عائلية قرب البحر انفتحت حول الضوء: سنديان وترافرتين وكتان بطبقات هادئة. تحوّلت غرفتان صغيرتان إلى صالة واحدة مضيئة، مع زاوية طعام قرب النافذة تحت إنارة من الخيزران." },
    photos: ["rattan-living", "ivory-living", "green-dining"],
  },
  {
    id: "batroun-villa", location: "lb", year: 2024, size: "wide",
    en: { title: "Batroun Sea Villa", place: "Batroun", type: "Residential · 480 m²", text: "A summer house facing the sea, with lime-washed walls, long low sofas and cool stone underfoot. Every room opens to the terrace and the evening light." },
    ar: { title: "فيلا البترون البحرية", place: "البترون", type: "سكني · ٤٨٠ م²", text: "بيت صيفي يطل على البحر، بجدران مطلية بالجير وأرائك طويلة منخفضة وحجر بارد تحت الأقدام. كل غرفة تنفتح على الشرفة وضوء المساء." },
    photos: ["sea-villa", "long-living", "sea-terrace", "stone-bath"],
  },
  {
    id: "old-souk-cafe", location: "lb", year: 2024,
    en: { title: "Old Souk Café", place: "Tripoli", type: "Hospitality · 140 m²", text: "A neighbourhood café in an old stone house near the souks: plants, walnut and soft brass light, with a long bar that turns into a wine counter at night." },
    ar: { title: "مقهى السوق القديم", place: "طرابلس", type: "ضيافة · ١٤٠ م²", text: "مقهى حيّ في بيت حجري قديم قرب الأسواق: نباتات وخشب جوز ونور نحاسي ناعم، مع بار طويل يتحوّل إلى كاونتر نبيذ في المساء." },
    photos: ["garden-cafe", "cafe-bar", "dark-restaurant"],
  },
  {
    id: "palm-residence", location: "ae", year: 2025, featured: true, size: "wide",
    en: { title: "Palm Jumeirah Residence", place: "Dubai", type: "Residential · 650 m²", text: "A calm retreat above the water: warm plaster, fluted timber and sand-toned stone, with a walnut feature wall that runs the length of the living room." },
    ar: { title: "منزل نخلة جميرا", place: "دبي", type: "سكني · ٦٥٠ م²", text: "ملاذ هادئ فوق الماء: جصّ دافئ وخشب مضلّع وحجر بلون الرمال، مع جدار من خشب الجوز يمتد على طول الصالة." },
    photos: ["walnut-living", "cream-living", "oak-kitchen"],
  },
  {
    id: "downtown-penthouse", location: "ae", year: 2025, size: "tall",
    en: { title: "Downtown Penthouse", place: "Dubai", type: "Residential · 310 m²", text: "City views framed by deep window seats, espresso joinery and hand-woven rugs. A timber-lined entry sets the tone from the first step." },
    ar: { title: "بنتهاوس وسط المدينة", place: "دبي", type: "سكني · ٣١٠ م²", text: "إطلالات على المدينة تحيط بها مقاعد نوافذ عميقة ونجارة بلون الإسبريسو وسجاد منسوج يدوياً. ومدخل مكسوّ بالخشب يحدّد الطابع من الخطوة الأولى." },
    photos: ["timber-entry", "espresso-bedroom", "leather-living"],
  },
  {
    id: "jumeirah-boutique", location: "ae", year: 2024,
    en: { title: "Jumeirah Boutique", place: "Dubai", type: "Retail · 120 m²", text: "A fashion boutique built around a single arched niche, lit like a gallery, with a quiet lounge for private fittings." },
    ar: { title: "بوتيك جميرا", place: "دبي", type: "تجاري · ١٢٠ م²", text: "بوتيك أزياء صُمّم حول تجويف مقوّس واحد، مضاء كصالة عرض، مع ركن هادئ للقياس الخاص." },
    photos: ["arch-lounge", "boutique", "warm-bedroom"],
  },
];

// Courses page: the full programme (package), the single courses, and private lessons.
// DRAFT: only "Interior Design Foundations" (6 weeks, $450, 12 seats, 1 Feb 2027) comes from the studio's
// registrations sheet. Replace the other courses, dates and fees with the real ones before relying on them.
// Fees are in USD. start: "YYYY-MM-DD" (empty = "dates on request"). photo: a name from assets/img/photos.
export const COURSES = {
  list: [
    {
      id: "foundations", weeks: 6, start: "2027-02-01", fee: 450, seats: 12, photo: "timber-entry",
      en: { title: "Interior Design Foundations", text: "Where every project begins: how to read a space, the principles of proportion and balance, and how to turn a brief into a clear concept.", topics: ["Reading a space and its light", "Proportion, scale and balance", "From brief to concept board", "Your first room scheme"] },
      ar: { title: "أساسيات التصميم الداخلي", text: "من هنا يبدأ كل مشروع: كيف تقرأ المساحة، ومبادئ النِّسب والتوازن، وكيف تحوّل المتطلبات إلى فكرة واضحة.", topics: ["قراءة المساحة وضوئها", "النِّسب والمقياس والتوازن", "من المتطلبات إلى لوحة الفكرة", "مخططك الأول لغرفة"] },
    },
    {
      id: "colour-materials", weeks: 3, start: "2027-03-22", fee: 250, seats: 12, photo: "cream-living",
      en: { title: "Colour & Materials", text: "Build calm, layered palettes and choose wood, stone, plaster and fabric that age beautifully together.", topics: ["Warm and cool palettes", "Natural materials and finishes", "Building a material board", "Working with suppliers"] },
      ar: { title: "الألوان والمواد", text: "ابنِ لوحات ألوان هادئة ومتدرّجة، واختر الخشب والحجر والجصّ والأقمشة التي تتناغم مع مرور الوقت.", topics: ["لوحات الألوان الدافئة والباردة", "المواد والتشطيبات الطبيعية", "إعداد لوحة المواد", "التعامل مع المورّدين"] },
    },
    {
      id: "space-planning", weeks: 3, start: "2027-04-19", fee: 250, seats: 12, photo: "long-living",
      en: { title: "Space Planning & Layout", text: "Plan rooms that flow: furniture layouts, circulation and storage, drawn to scale and ready to build.", topics: ["Measuring and drawing to scale", "Circulation and zoning", "Furniture layouts that work", "Storage and built-in joinery"] },
      ar: { title: "تخطيط المساحات والتوزيع", text: "خطّط غرفاً تنساب فيها الحركة: توزيع الأثاث والممرّات والتخزين، مرسومة بمقياس وجاهزة للتنفيذ.", topics: ["القياس والرسم بمقياس", "الحركة وتقسيم المناطق", "توزيع أثاث عملي", "التخزين والنجارة المدمجة"] },
    },
    {
      id: "lighting", weeks: 2, start: "2027-05-17", fee: 200, seats: 10, photo: "dark-restaurant",
      en: { title: "Lighting Design", text: "Light is the first material. Layer ambient, task and accent light to shape mood from morning to evening.", topics: ["Daylight and orientation", "Ambient, task and accent layers", "Choosing fittings and colour temperature", "A lighting plan, step by step"] },
      ar: { title: "تصميم الإضاءة", text: "الضوء هو المادة الأولى. ادمج الإضاءة العامة والوظيفية والجمالية لتصنع الأجواء من الصباح حتى المساء.", topics: ["ضوء النهار والاتجاه", "طبقات الإضاءة العامة والوظيفية والجمالية", "اختيار الوحدات ودرجة حرارة اللون", "مخطط إضاءة خطوة بخطوة"] },
    },
    {
      id: "visualisation", weeks: 4, start: "2027-06-07", fee: 350, seats: 10, photo: "oak-kitchen",
      en: { title: "3D Visualisation", text: "Show clients the room before it exists: model it in SketchUp and present it with clear, realistic renders.", topics: ["SketchUp from first line to model", "Materials and lighting in 3D", "Realistic renders", "Presenting to a client"] },
      ar: { title: "التصوّر ثلاثي الأبعاد", text: "أرِ العميل الغرفة قبل أن تُبنى: صمّمها على SketchUp واعرضها بصور واقعية وواضحة.", topics: ["SketchUp من الخط الأول إلى النموذج", "المواد والإضاءة ثلاثية الأبعاد", "صور واقعية", "العرض على العميل"] },
    },
  ],

  // Every course above, taken in order, at one price.
  package: {
    fee: 1200, start: "2027-02-01", seats: 12, photo: "walnut-living",
    en: { title: "The Complete Interior Design Programme", text: "All five courses, in order, with one group from the first lesson to a finished portfolio project reviewed by Mariam.", extras: ["A final portfolio project with personal review", "Studio visit and a live site visit", "Certificate from Mariam Hamdan Design Studio"] },
    ar: { title: "البرنامج المتكامل للتصميم الداخلي", text: "الدورات الخمس بالترتيب، مع المجموعة نفسها من الدرس الأول حتى مشروع ختامي لملفّ أعمالك تراجعه مريم.", extras: ["مشروع ختامي لملفّ الأعمال مع مراجعة شخصية", "زيارة إلى الاستوديو وزيارة موقع قيد التنفيذ", "شهادة من استوديو مريم حمدان للتصميم"] },
  },

  // One-to-one lessons with Mariam.
  private: {
    feeHour: 60, photo: "ivory-living",
    en: { title: "Private lessons with Mariam", text: "One-to-one, at your pace. Pick topics from any course, or bring your own home or project and learn by designing it together.", points: ["Online or at the studio in Tripoli", "Times that suit you, weekdays or Saturday", "Any topic from the courses, or your own project", "Single sessions or a set of lessons"] },
    ar: { title: "دروس خاصة مع مريم", text: "دروس فردية وبالوتيرة التي تناسبك. اختر مواضيع من أي دورة، أو أحضر منزلك أو مشروعك وتعلّم بتصميمه معاً.", points: ["عبر الإنترنت أو في الاستوديو في طرابلس", "مواعيد تناسبك، خلال الأسبوع أو يوم السبت", "أي موضوع من الدورات، أو مشروعك الخاص", "جلسة واحدة أو مجموعة دروس"] },
  },
};
