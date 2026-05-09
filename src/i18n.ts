import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        about: "About",
        services: "Services",
        portfolio: "Portfolio",
        contact: "Contact"
      },
      hero: {
        headline: "Dynamic Digital Solutions",
        subheadline: "Empowering your brand with cutting-edge web experiences.",
        revenue: "Revenue Growth",
        clients: "Client Satisfaction"
      },
      whyChooseUs: {
        title: "Why Choose Us",
        innovation: "Innovation",
        innovationDesc: "We push the boundaries of design and technology.",
        performance: "Performance",
        performanceDesc: "Lightning fast web applications built for scale.",
        design: "Premium Design",
        designDesc: "Award-winning user interfaces that convert."
      },
      services: {
        title: "Our Expertise",
        web: "Web Development",
        mobile: "Mobile Apps",
        marketing: "Digital Marketing",
        security: "Cyber Security"
      },
      contact: {
        title: "Contact Us",
        name: "Full Name",
        email: "Email Address",
        message: "Your Message",
        submit: "Send Message"
      }
    }
  },
  ar: {
    translation: {
      nav: {
        about: "من نحن",
        services: "الخدمات",
        portfolio: "أعمالنا",
        contact: "اتصل بنا"
      },
      hero: {
        headline: "حلول رقمية ديناميكية",
        subheadline: "تمكين علامتك التجارية من خلال تجارب ويب متطورة.",
        revenue: "نمو الإيرادات",
        clients: "رضا العملاء"
      },
      whyChooseUs: {
        title: "لماذا تختارنا",
        innovation: "الابتكار",
        innovationDesc: "ندفع حدود التصميم والإبداع.",
        performance: "الأداء",
        performanceDesc: "تطبيقات ويب فائقة السرعة وقابلة للتوسع.",
        design: "تصميم استثنائي",
        designDesc: "واجهات مستخدم حائزة على جوائز تزيد المبيعات."
      },
      services: {
        title: "خبراتنا",
        web: "تطوير الويب",
        mobile: "تطبيقات الموبايل",
        marketing: "التسويق الرقمي",
        security: "الأمن السيبراني"
      },
      contact: {
        title: "اتصل بنا",
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        message: "رسالتك",
        submit: "إرسال الرسالة"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false 
    }
  });

// Detect user location via IP and set default language
const detectLocationAndSetLanguage = async () => {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    
    // List of ISO 3166-1 alpha-2 country codes for Arabic speaking countries
    const arabicCountries = ['AE', 'BH', 'DJ', 'DZ', 'EG', 'IQ', 'JO', 'KM', 'KW', 'LB', 'LY', 'MA', 'MR', 'OM', 'PS', 'QA', 'SA', 'SD', 'SY', 'TN', 'YE'];
    
    // Only set language automatically if the user hasn't explicitly chosen one yet
    const userStoredLang = localStorage.getItem('i18nextLng');
    
    if (!userStoredLang || userStoredLang.includes('en-US')) {
      if (arabicCountries.includes(data.country_code)) {
        i18n.changeLanguage('ar');
        document.documentElement.dir = 'rtl';
      } else {
        i18n.changeLanguage('en');
        document.documentElement.dir = 'ltr';
      }
    } else {
      document.documentElement.dir = userStoredLang === 'ar' ? 'rtl' : 'ltr';
    }
  } catch (error) {
    console.error('Failed to detect location:', error);
  }
};

detectLocationAndSetLanguage();

export default i18n;
