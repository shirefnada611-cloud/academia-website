// Data for multi-language texts
const translations = {
  AR: {
    heroTitle: "تأطير مستقبلك الأكاديمي في أوزبكستان بأعلى معايير الجودة والاعتماد الدولي",
    heroDesc: "منصة القبول المباشر والخدمات المعتمدة للطلاب من كل أنحاء العالم في كبرى الجامعات الأوزبكية الحكومية والطبية بالتعاون مع وزارة التعليم العالي.",
    applyBtn: "قدم طلبك الآن مجاناً ➔",
    consultBtn: "استشارة مجانية",
    whatsappBtn: "💬 تواصل عبر واتساب"
  },
  EN: {
    heroTitle: "Shape Your Academic Future in Uzbekistan with High Quality Standards",
    heroDesc: "The direct admission portal and accredited services for students worldwide in top Uzbek state and medical universities.",
    applyBtn: "Apply Now For Free ➔",
    consultBtn: "Free Consultation",
    whatsappBtn: "💬 Contact via WhatsApp"
  },
  RU: {
    heroTitle: "Сформируйте свое академическое будущее в Узбекистане по высоким стандартам",
    heroDesc: "Портал прямого зачисления и аккредитованные услуги для студентов со всего мира в ведущих вузах Узбекистана.",
    applyBtn: "Подать заявку бесплатно ➔",
    consultBtn: "Бесплатная консультация",
    whatsappBtn: "💬 Связаться через WhatsApp"
  }
};

// Function to switch language
function changeLanguage(lang) {
  // Update button styles
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('bg-amber-500', 'text-black');
    btn.classList.add('bg-transparent', 'text-gray-300');
  });

  const activeBtn = document.getElementById(`lang-${lang.toLowerCase()}`);
  if (activeBtn) {
    activeBtn.classList.remove('bg-transparent', 'text-gray-300');
    activeBtn.classList.add('bg-amber-500', 'text-black');
  }

  // Update Page Text & Direction
  const data = translations[lang];
  if (!data) return;

  document.documentElement.dir = (lang === 'AR') ? 'rtl' : 'ltr';
  document.documentElement.lang = lang.toLowerCase();

  document.getElementById('hero-title').innerText = data.heroTitle;
  document.getElementById('hero-desc').innerText = data.heroDesc;
  document.getElementById('btn-apply').innerText = data.applyBtn;
  document.getElementById('btn-consult').innerText = data.consultBtn;
  document.getElementById('btn-whatsapp').innerText = data.whatsappBtn;
}