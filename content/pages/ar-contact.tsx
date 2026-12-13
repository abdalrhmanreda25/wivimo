import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';

export default function ArContact() {
  return (
    <>
<h1>تواصل معنا</h1>
<p className="soft">نرحب بالأسئلة والإبلاغ عن المشكلات وطلبات الخصوصية واقتراحات دعم أجهزة الراوتر.</p>
<ContactForm lang="ar" />
<div className="ways">
<section>
<h2>الدعم عبر البريد الإلكتروني</h2>
<p>الأنسب لمعظم الأسئلة ولأي أمر خاص.</p>
<p><a className="btn quiet" href="mailto:abdalrhamanreda4@gmail.com?subject=Wivimo%20support">راسلنا</a></p>
<p><a href="mailto:abdalrhamanreda4@gmail.com?subject=Wivimo%20support"><bdi>abdalrhamanreda4@gmail.com</bdi></a></p>
</section>
<section>
<h2>أبلغ عن مشكلة بشكل عام</h2>
<p>افتح طلبًا على GitHub. ستحتاج إلى حساب GitHub مجاني، و<strong>يمكن للجميع رؤية ما تنشره</strong>.</p>
<p><a className="btn quiet" href="https://github.com/abdalrhmanreda25/wivimo/issues/new">افتح طلبًا</a></p>
</section>
</div>
<h2>ما الذي تذكره؟</h2>
<ul><li>طراز هاتفك وإصدار Android أو iOS</li><li>إصدار Wivimo الظاهر في الإعدادات</li><li>شركة الراوتر وطرازه</li><li>ما فعلته وما حدث</li></ul>
<div className="card"><p><strong>لا ترسل كلمات المرور أبدًا.</strong> لن نطلب منك كلمة مرور الواي فاي أو الراوتر. وأخفِ أسماء الشبكات وعناوين الأجهزة في لقطات الشاشة.</p></div>
<p>ستجد إجابات لمشكلات كثيرة في <Link href="/ar/support">صفحة الدعم</Link>.</p>
    </>
  );
}
