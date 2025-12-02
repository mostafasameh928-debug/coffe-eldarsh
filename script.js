// ====================================
// 1. التمرير الناعم (Smooth Scrolling)
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// ====================================
// 2. شريط التنقل الثابت (Sticky Navbar)
// ====================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    // يضيف كلاس 'scrolled' عندما يكون التمرير أبعد من 50 بكسل
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
// ====================================
// 3. حفظ بيانات النموذج كملف تنزيل (Download File)
// ====================================

// 1. استهداف النموذج
const contactForm = document.querySelector('.contact-form');

// 2. الاستماع لحدث الإرسال (Submit)
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault(); // منع الإرسال الافتراضي إلى الخادم

        // 3. جمع البيانات من حقول النموذج
        const name = this.querySelector('input[name="name"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const message = this.querySelector('textarea[name="message"]').value;

        // الحصول على التاريخ والوقت الحالي
        const timestamp = new Date().toLocaleString();

        // 4. تنسيق البيانات في متغير نصي
        const dataContent = `
========================================
سجل بيانات اتصال Sweet Coffee
========================================
التاريخ والوقت: ${timestamp}
الاسم: ${name}
البريد الإلكتروني: ${email}
الرسالة:
----------------------------------------
${message}
----------------------------------------
        `;

        // 5. إنشاء كائن Blob (بيانات ثنائية) من المحتوى النصي
        const blob = new Blob([dataContent], { type: 'text/plain' });

        // 6. إنشاء رابط تنزيل (Download Link)
        const a = document.createElement('a');

        // تعيين اسم الملف الذي سيتم تنزيله
        a.download = `Order_Log_${name.replace(/\s/g, '_')}_${new Date().getTime()}.txt`;

        // إنشاء رابط مؤقت للكائن Blob
        a.href = URL.createObjectURL(blob);

        // 7. محاكاة النقر على الرابط لبدء التنزيل
        document.body.appendChild(a);
        a.click();

        // 8. تنظيف الرابط المؤقت
        document.body.removeChild(a);

        // رسالة تنبيه بسيطة
        alert('تم تنزيل سجل الطلب بنجاح على جهازك!');

        // مسح النموذج بعد الإرسال
        this.reset();
    });
}