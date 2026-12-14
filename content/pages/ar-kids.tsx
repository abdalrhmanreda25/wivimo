import Link from 'next/link';
import { FilterCheck } from '@/components/FilterCheck';

export default function ArKids() {
  return (
    <>
<h1>حماية الأطفال</h1>
<p className="soft">اعرف هل المواقع الإباحية محجوبة على الهاتف، وكيف تحجبها. افتح هذه الصفحة على هاتف طفلك.</p>
<FilterCheck lang="ar" />
<h2>هاتف Android</h2>
<p>نفّذ الخطوات الثلاث على هاتف طفلك. الأولى تحجب المواقع، والخطوتان الأخريان تمنعان تطبيقات VPN من تجاوز الحجب.</p>
<ol>
<li><strong>فعّل الحجب.</strong> افتح الإعدادات وابحث عن «DNS»، ثم افتح DNS الخاص. اختر إدخال اسم مضيف الموفّر، واكتب <bdi className="whole"><strong>family.cloudflare-dns.com</strong></bdi> ثم احفظ. يعمل ذلك على الواي فاي وبيانات الهاتف.</li>
<li><strong>وافق على كل تطبيق جديد.</strong> ثبّت تطبيق Google Family Link على هاتفك أنت وأضف طفلك. افتح عناصر التحكم، ثم Google Play، واجعل الموافقة مطلوبة على «كل المحتوى».</li>
<li><strong>احذف تطبيقات VPN</strong> الموجودة على الهاتف.</li>
</ol>
<h2>iPhone أو iPad</h2>
<ol>
<li><strong>احجب مواقع البالغين.</strong> افتح الإعدادات، ثم مدة استخدام الجهاز، ثم قيود المحتوى والخصوصية وفعّلها. في محتوى الويب، اختر تقييد مواقع البالغين.</li>
<li><strong>امنع التطبيقات الجديدة.</strong> في المكان نفسه، افتح مشتريات iTunes وApp Store، واجعل تثبيت التطبيقات «عدم السماح». ثم ضع رمز دخول لمدة استخدام الجهاز لا يعرفه طفلك.</li>
<li><strong>احذف تطبيقات VPN</strong> الموجودة على الهاتف.</li>
</ol>
<h2>كل الأجهزة على الواي فاي</h2>
<p>افتح صفحة إعدادات الراوتر وابحث عن DNS، وغالبًا تجده في LAN أو DHCP. اكتب العناوين الحالية عندك أولًا، ثم أدخل <bdi>1.1.1.3</bdi> و<bdi>1.0.0.3</bdi>. لست متأكدًا؟ اسأل من ركّب لك الإنترنت.</p>
<h2>من المهم أن تعرف</h2>
<ul>
<li>يخفي VPN كل شيء عن الراوتر، فلا يستطيع أي إعداد في الراوتر إيقافه. لهذا ننفذ الخطوات على هاتف طفلك.</li>
<li>لا يوجد حجب يمنع كل شيء، والطفل الذي يعرف الإعدادات يستطيع إيقافه. أعد الفحص من وقت لآخر، وتحدث مع طفلك عن الأمر.</li>
<li>مع راوتر ZTE H188A، يستطيع Wivimo إيقاف الإنترنت عن جهاز واحد. يوقف ذلك كل شيء على الواي فاي، لكنه لا يوقف بيانات الهاتف.</li>
</ul>
<p>الحجب خدمة مجانية من Cloudflare اسمها <a href="https://one.one.one.one/family/"><bdi>1.1.1.1 for Families</bdi></a>. عند تفعيلها، تجيب Cloudflare عن طلبات الهاتف للبحث عن عناوين المواقع. تطبيق Wivimo غير تابع لشركات Cloudflare أو Google أو Apple.</p>
<h2>المساعدة الرسمية</h2>
<ul>
<li><a href="https://developers.cloudflare.com/1.1.1.1/setup/android/">Cloudflare: تفعيل الحجب على Android (بالإنجليزية)</a></li>
<li><a href="https://support.google.com/families/answer/7039872?hl=ar">Google: الموافقة على تنزيلات طفلك</a></li>
<li><a href="https://support.apple.com/ar-ae/105121">Apple: أدوات الرقابة الأبوية على iPhone وiPad</a></li>
</ul>
<p><Link className="btn" href="/ar/contact">تواصل معنا</Link></p>
    </>
  );
}
