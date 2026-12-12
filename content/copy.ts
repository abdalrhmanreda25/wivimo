import type { Lang } from '@/lib/site';

export type Shot = 'devices' | 'wifi' | 'profile' | 'speed' | 'report' | 'devices-dark';
type Block = { shot: Shot; alt: string; title: string; body: string; points: string[]; note?: string; /** The picture is the lower half of the phone. */ low?: boolean };

const en = {
  nav: { features: 'Features', support: 'Support', contact: 'Contact', privacy: 'Privacy' },
  skip: 'Skip to content',
  home: 'Wivimo home',
  otherLang: 'العربية',
  disclaimer:
    'Wivimo is an independent app and is not affiliated with any router manufacturer. Product names belong to their owners.',
  meta: {
    home: ['Wivimo - Wi-Fi Guard', 'See who is on your home Wi-Fi, block devices you don’t know and test your internet speed.'],
    features: ['Features', 'What Wivimo does, and which features work with your router.'],
    support: ['Support', 'Setup help and answers for the Wivimo app.'],
    contact: ['Contact', 'How to contact the Wivimo team.'],
    privacy: ['Privacy policy', 'How the Wivimo app handles your information.'],
  },
  hero: {
    title: 'Someone new on your Wi-Fi?',
    body: 'Wivimo shows you the devices on your home network. If you don’t know one, block it from your phone.',
    soon: 'Coming soon to Google Play',
    get: 'Get it on Google Play',
    more: 'See all features',
    need: 'Blocking needs a supported router.',
  },
  demo: {
    label: 'Demo of a home network. Choose a device to see or block it.',
    hint: 'Try it: block the unknown phone.',
    onWifi: 'on Wi-Fi',
    blocked: 'blocked',
    isOn: 'Connected over Wi-Fi',
    isBlocked: 'Blocked. It can’t join again until you allow it.',
    own: 'This is your phone, so Wivimo won’t let you block it.',
    block: 'Block from Wi-Fi',
    allow: 'Allow on Wi-Fi',
    devices: ['Your phone', 'Laptop', 'Living room TV', 'Kids’ iPad', 'Unknown phone'],
  },
  blocks: [
    {
      shot: 'devices',
      alt: 'Wivimo device list showing eight devices, with one marked as new',
      title: 'Know every name on the list',
      body: 'See what is connected, give devices names you’ll recognise, and check when each one first appeared.',
      points: ['New devices are marked', 'Wi-Fi band, signal and IP address', 'First and last seen'],
    },
    {
      shot: 'wifi',
      alt: 'Wivimo Wi-Fi screen with Approved devices only turned on',
      title: 'Let in only the devices you approve',
      body: 'Turn on Approved devices only, and knowing the password is no longer enough to join.',
      points: ['Block or allow a device', 'Change the network name and password', 'Hide a network or limit how many devices join'],
    },
    {
      shot: 'profile',
      low: true,
      alt: 'Wivimo profile of a child’s iPad with internet time controls',
      title: 'Give the kids’ iPad a bedtime',
      body: 'Choose the hours when a device has no internet, or pause it now and resume it later.',
      points: ['Daily bedtime for each device', 'Pause and resume the internet', 'Block chosen apps and sites on your Wi-Fi'],
      note: 'Works with the ZTE H188A.',
    },
    {
      shot: 'speed',
      alt: 'Wivimo speed test showing 402.6 Mbps download',
      title: 'Find out why it’s slow',
      body: 'Test your speed, then walk around the house to see where the signal drops.',
      points: ['Download, upload and ping', 'Live signal strength and the least crowded channel (Android)', 'Ping, traceroute, DNS lookup and port scan'],
    },
    {
      shot: 'report',
      alt: 'Wivimo daily report showing the connection time and no outages',
      title: 'See what happened today',
      body: 'One report covers outages, router restarts, new devices and failed attempts to sign in to your router.',
      points: ['Outages over the last 7 days', 'New devices in the last 24 hours', 'Controls that are active now'],
      note: 'Works with the ZTE H188A.',
    },
  ] as Block[],
  night: {
    alt: 'Wivimo device list in dark mode',
    title: 'Make it yours',
    body: 'Choose from four colour styles, each with its own app icon, in light or dark mode. Wivimo speaks English, Arabic and French.',
  },
  privacy: {
    title: 'What you see stays with you',
    body: 'Wivimo has no accounts, ads or analytics. Your router password is stored encrypted on your phone and sent only to your router.',
    link: 'Read the privacy policy',
  },
  features: {
    title: 'What Wivimo can do',
    body: 'Some features depend on your router. Check the table before you start.',
    check: 'Check your router',
  },
  routers: {
    title: 'What works with your router',
    caption: 'Wivimo features by router',
    feature: 'Feature',
    names: ['ZTE H188A', 'OpenWrt', 'MikroTik RouterOS 7', 'Other routers'],
    beta: 'Beta',
    yes: 'Yes',
    no: 'No',
    rows: ['Find devices', 'Speed test and network tools', 'Block and allow devices', 'Approved devices only', 'Change Wi-Fi name and password', 'Turn 2.4 or 5 GHz on and off', 'Restart the router', '3-minute window for a new device', 'Pause, bedtime and app blocking', 'Daily report'],
    note: 'Other routers include TP-Link and Huawei. OpenWrt and MikroTik controls are in beta and have not been tested on a real router yet.',
    help: 'Get help with setup',
  },
};

const ar: typeof en = {
  nav: { features: 'المميزات', support: 'الدعم', contact: 'تواصل معنا', privacy: 'الخصوصية' },
  skip: 'انتقل إلى المحتوى',
  home: 'الصفحة الرئيسية لتطبيق Wivimo',
  otherLang: 'English',
  disclaimer: 'تطبيق Wivimo مستقل وغير تابع لأي شركة مصنّعة لأجهزة الراوتر، وأسماء المنتجات ملك لأصحابها.',
  meta: {
    home: ['Wivimo - حارس الواي فاي', 'اعرف المتصلين بشبكة الواي فاي في منزلك، واحظر الأجهزة الغريبة، وقِس سرعة الإنترنت.'],
    features: ['المميزات', 'ما يقدمه Wivimo، والمميزات التي تعمل مع الراوتر لديك.'],
    support: ['الدعم', 'خطوات الإعداد وإجابات الأسئلة الشائعة عن تطبيق Wivimo.'],
    contact: ['تواصل معنا', 'كيف تتواصل مع فريق Wivimo.'],
    privacy: ['سياسة الخصوصية', 'كيف يتعامل تطبيق Wivimo مع معلوماتك.'],
  },
  hero: {
    title: 'جهاز غريب على شبكتك؟',
    body: 'يعرض لك Wivimo الأجهزة الموجودة على شبكة منزلك. وإذا وجدت جهازًا لا تعرفه، فاحظره من هاتفك.',
    soon: 'قريبًا على Google Play',
    get: 'حمّله من Google Play',
    more: 'شاهد كل المميزات',
    need: 'يحتاج الحظر إلى راوتر مدعوم.',
  },
  demo: {
    label: 'نموذج لشبكة منزلية. اختر جهازًا لعرضه أو حظره.',
    hint: 'جرّب بنفسك: احظر الهاتف المجهول.',
    onWifi: 'على الواي فاي',
    blocked: 'محظور',
    isOn: 'متصل عبر الواي فاي',
    isBlocked: 'محظور، ولا يمكنه الاتصال مجددًا حتى تسمح له.',
    own: 'هذا هاتفك، لذلك لا يسمح Wivimo بحظره.',
    block: 'حظر من الواي فاي',
    allow: 'السماح على الواي فاي',
    devices: ['هاتفك', 'لابتوب', 'تلفاز الصالة', 'آيباد الأطفال', 'هاتف مجهول'],
  },
  blocks: [
    {
      shot: 'devices',
      alt: 'قائمة الأجهزة في Wivimo وبها ثمانية أجهزة، أحدها جديد',
      title: 'اعرف كل جهاز في القائمة',
      body: 'شاهد الأجهزة المتصلة، وأعطِ كل جهاز اسمًا تعرفه، واطّلع على وقت ظهوره لأول مرة.',
      points: ['تمييز الأجهزة الجديدة', 'نطاق الواي فاي وقوة الإشارة وعنوان IP', 'أول وآخر ظهور'],
    },
    {
      shot: 'wifi',
      alt: 'شاشة الواي فاي في Wivimo مع تفعيل الأجهزة الموافق عليها فقط',
      title: 'لا يدخل إلا من توافق عليه',
      body: 'فعّل خيار الأجهزة الموافق عليها فقط، ولن تكفي معرفة كلمة المرور للاتصال بشبكتك.',
      points: ['احظر أي جهاز أو اسمح له', 'غيّر اسم الشبكة وكلمة المرور', 'أخفِ الشبكة أو حدد عدد الأجهزة'],
    },
    {
      shot: 'profile',
      low: true,
      alt: 'صفحة آيباد الأطفال في Wivimo مع التحكم في وقت الإنترنت',
      title: 'وقت نوم لآيباد الأطفال',
      body: 'حدد الساعات التي ينقطع فيها الإنترنت عن الجهاز، أو أوقفه الآن وأعده لاحقًا.',
      points: ['وقت نوم يومي لكل جهاز', 'إيقاف الإنترنت مؤقتًا وإعادته', 'حظر تطبيقات ومواقع تختارها على شبكتك'],
      note: 'تعمل هذه الميزة مع ZTE H188A.',
    },
    {
      shot: 'speed',
      alt: 'اختبار السرعة في Wivimo ويظهر سرعة تحميل 402.6 ميجابت في الثانية',
      title: 'اعرف سبب بطء الإنترنت',
      body: 'قِس السرعة، ثم تجوّل في المنزل لتعرف أين تضعف الإشارة.',
      points: ['سرعة التحميل والرفع وزمن الاستجابة', 'قوة الإشارة مباشرة والقناة الأقل ازدحامًا (Android)', 'أدوات Ping وTraceroute وDNS وفحص المنافذ'],
    },
    {
      shot: 'report',
      alt: 'التقرير اليومي في Wivimo ويظهر مدة الاتصال وعدم وجود انقطاعات',
      title: 'اعرف ما حدث اليوم',
      body: 'تقرير واحد يجمع الانقطاعات وإعادة تشغيل الراوتر والأجهزة الجديدة ومحاولات الدخول الفاشلة إلى الراوتر.',
      points: ['الانقطاعات خلال آخر 7 أيام', 'الأجهزة الجديدة خلال آخر 24 ساعة', 'القيود المفعّلة الآن'],
      note: 'تعمل هذه الميزة مع ZTE H188A.',
    },
  ],
  night: {
    alt: 'قائمة الأجهزة في Wivimo بالوضع الداكن',
    title: 'اختر الشكل الذي يناسبك',
    body: 'أربعة أنماط ألوان، لكل منها أيقونة خاصة، بوضع فاتح أو داكن. ويتوفر Wivimo بالعربية والإنجليزية والفرنسية.',
  },
  privacy: {
    title: 'ما تراه يبقى لديك',
    body: 'لا يحتوي Wivimo على حسابات أو إعلانات أو أدوات تحليل. تُحفظ كلمة مرور الراوتر مشفرة على هاتفك ولا تُرسل إلا إلى الراوتر.',
    link: 'اقرأ سياسة الخصوصية',
  },
  features: {
    title: 'ما الذي يقدمه Wivimo؟',
    body: 'تعتمد بعض المميزات على نوع الراوتر. راجع الجدول قبل أن تبدأ.',
    check: 'تحقق من الراوتر لديك',
  },
  routers: {
    title: 'ما الذي يعمل مع الراوتر لديك؟',
    caption: 'مميزات Wivimo حسب نوع الراوتر',
    feature: 'الميزة',
    names: ['ZTE H188A', 'OpenWrt', 'MikroTik RouterOS 7', 'أجهزة أخرى'],
    beta: 'تجريبي',
    yes: 'نعم',
    no: 'لا',
    rows: ['العثور على الأجهزة', 'اختبار السرعة وأدوات الشبكة', 'حظر الأجهزة والسماح لها', 'الأجهزة الموافق عليها فقط', 'تغيير اسم الشبكة وكلمة المرور', 'تشغيل وإيقاف نطاق 2.4 أو 5 جيجاهرتز', 'إعادة تشغيل الراوتر', 'فتح الشبكة 3 دقائق لجهاز جديد', 'إيقاف الإنترنت ووقت النوم وحظر التطبيقات', 'التقرير اليومي'],
    note: 'تشمل الأجهزة الأخرى TP-Link وHuawei. التحكم في OpenWrt وMikroTik ما زال تجريبيًا ولم يُختبر بعد على راوتر حقيقي.',
    help: 'احصل على مساعدة في الإعداد',
  },
};

export const copy: Record<Lang, typeof en> = { en, ar };

/** y = works, b = beta, n = not available. One letter per router, in names order. */
export const support = ['ybby', 'yyyy', 'ybbn', 'ybbn', 'ybbn', 'ybnn', 'ybbn', 'ynnn', 'ynnn', 'ynnn'];
