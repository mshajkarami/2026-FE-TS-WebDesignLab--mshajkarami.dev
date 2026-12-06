import type { HomeworkSession } from '../domain/homework';

export const REPOSITORY_URL =
  'https://github.com/mshajkarami/2026-FE-TS-WebDesignLab--mshajkarami.dev';

export const LIVE_DEMO_URL =
  'https://mshajkarami.github.io/2026-FE-TS-WebDesignLab--mshajkarami.dev/';

export const HOMEWORK_SESSIONS: readonly HomeworkSession[] = [
  {
    id: 'session-01',
    sessionNumber: 'جلسه ۰۱',
    title: 'تمرینات عملی HTML5 پایه و معنایی',
    englishTitle: 'Semantic HTML5 Fundamentals',
    folderName: 'session-01-html-basics',
    score: '۰.۳۳ نمره',
    difficulty: 'medium',
    summary:
      'مجموعه ۴ تمرین عملی شامل صفحه پروفایل شخصی، فرم تماس استاندارد با اعتبارسنجی، جدول ۷×۳ برنامه هفتگی انتخاب واحد و صفحه فرود محصول ExecuAi.',
    highlights: [
      'بیش از ۸ تگ معنایی استاندارد HTML5 (header, nav, main, article, figure, address)',
      'فرم تماس کامل با fieldset، optgroup و انواع input تخصصی',
      'جدول برنامه هفتگی واقعی منطبق با انتخاب واحد دانشگاه شهید مهاجر',
      'صفحه فرود جامع محصول ExecuAi Workspace صرفاً با ساختار خالص HTML',
    ],
    tags: ['HTML5', 'Semantic Tags', 'Forms', 'Tables', 'CSS3'],
    pages: [
      {
        id: 'index',
        title: 'درگاه فهرست جلسه ۱',
        subtitle: 'معرفی و فهرست کامل ۴ تمرین جلسه اول',
        fileName: 'index.html',
        badge: 'صفحه اصلی',
      },
      {
        id: 'profile',
        title: 'تمرین ۱: پروفایل شخصی',
        subtitle: 'رزومه، مهارت‌ها و لینک‌های تخصصی استایل‌دهی‌شده',
        fileName: 'profile.html',
        badge: 'آسان',
      },
      {
        id: 'contact',
        title: 'تمرین ۲: فرم تماس و همکاری',
        subtitle: 'انواع ورودی‌ها، select گروه‌بندی‌شده و برچسب‌های استاندارد',
        fileName: 'contact.html',
        badge: 'متوسط',
      },
      {
        id: 'schedule',
        title: 'تمرین ۳: جدول برنامه هفتگی',
        subtitle: 'جدول ۳×۷ دروس دانشگاهی با thead، tbody، tfoot و scope',
        fileName: 'schedule.html',
        badge: 'متوسط',
      },
      {
        id: 'landing',
        title: 'تمرین ۴: صفحه فرود محصول',
        subtitle: 'لندینگ ExecuAi با بخش‌های Hero، تعرفه، نظرات و FAQ',
        fileName: 'landing.html',
        badge: 'چالش',
      },
    ],
  },
  {
    id: 'session-02',
    sessionNumber: 'جلسه ۰۲',
    title: 'سبک‌نامه شخصی و سلکتورهای CSS',
    englishTitle: 'Personal Style Guide & CSS Selectors',
    folderName: 'session-02-style-guide',
    score: '۰.۵ نمره',
    difficulty: 'medium',
    summary:
      'طراحی سیستم هویت بصری شامل پالت رنگی (HEX, RGB, RGBA)، سلسله‌مراتب تایپوگرافی، کامپوننت‌های تعاملی با Transition و پیاده‌سازی ۱۰ نوع سلکتور CSS.',
    highlights: [
      'متغیرهای ریشه CSS Custom Properties و واحدهای ترکیبی px, em, rem, %',
      'نمایش عملی ۱۰ نوع سلکتور (Type, Class, ID, Child, Descendant, Attribute, Pseudo)',
      'طراحی کاملاً مبتنی بر Box Model سنتی طبق محدودیت صورت مسئله جلسه دوم',
      'دکمه‌ها و فیلد ورودی با افکت‌های نرم Hover و Focus',
    ],
    tags: ['CSS3', 'Design System', 'Selectors', 'Box Model', 'Variables'],
    pages: [
      {
        id: 'index',
        title: 'صفحه Personal Style Guide',
        subtitle: 'پالت رنگ، تایپوگرافی، اجزای UI و تحلیل ۱۰ سلکتور',
        fileName: 'index.html',
        badge: 'پروژه جلسه ۲',
      },
    ],
  },
  {
    id: 'session-08',
    sessionNumber: 'جلسه ۰۸',
    title: 'ویژگی‌های مدرن جاوااسکریپت — ES6+ Features',
    englishTitle: 'ES6+ Destructuring & Async/Await Fetch',
    folderName: 'session-08-es6-features',
    score: '۰.۵ نمره',
    difficulty: 'challenge',
    summary:
      'دو تمرین عملی شامل استخراج فیلدهای شیء کاربر با Object Destructuring و Template Literal در توابع، و دریافت لیست کاربران از API واقعی با Async/Await و مدیریت خطای شبکه با try/catch.',
    highlights: [
      'تمرین ۱ (کلاسی): تابع معرفی کاربر با Destructuring پارامتر و تست ۳ کاربر فرضی + فرم تست تعاملی',
      'تمرین ۲ (منزل): فراخوانی سرویس JSONPlaceholder با fetch و Async/Await و نمایش ۵ کاربر اول در جدول HTML',
      'نمایش وضعیت بارگذاری («در حال بارگذاری...») با اسپینر و مدیریت خطای شبکه با بلوک try/catch/finally',
      'مجهز به دکمه شبیه‌سازی خطای شبکه جهت تست آنی رفتار بلوک catch',
    ],
    tags: ['JavaScript', 'ES6+', 'Destructuring', 'Async/Await', 'Fetch API'],
    pages: [
      {
        id: 'index',
        title: 'تمرین ۱ و ۲ جلسه ۸ (ES6+)',
        subtitle: 'Destructuring در توابع + جدول API با Async/Await و try/catch',
        fileName: 'index.html',
        badge: 'کلاسی + منزل',
      },
    ],
  },
];
