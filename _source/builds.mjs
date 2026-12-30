// Every hospital and its three apps. After a change run `node _source/build.mjs`.
//
// To publish a build: upload the APK as a GitHub release, then set the app's
// `test` or `live` here (null: none yet). `page` is the folder in the link the
// hospital gets; changing it breaks the link already sent.
export const UPDATED = '29 ديسمبر 2026';

export const TEAM_PAGE = 'team-yebqa9hw';

const NONE = { test: null, live: null, changes: [] };

export const CLIENTS = [
  {
    id: 'salam',
    page: 'salam-gnabw4cx',
    short: 'السلام',
    name: 'مستشفيات السلام',
    english: 'Al-Salam Hospitals',
    patient: NONE,
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'bakhsh',
    page: 'bakhsh-y2sgc3bk',
    short: 'بخش',
    name: 'مجموعة مستشفيات الدكتور عبدالرحمن طه بخش',
    english: 'Dr. Bakhsh Hospital Group',
    patient: {
      test: {
        file: 'bakhsh-test_v(1.0.0)_date(29-12)_time(19-40)_release.apk',
        url: 'https://github.com/mahmoudhamdii/patient-app/releases/download/bakhsh-test-v1.0.0-29-12-1940/bakhsh-test_v.1.0.0._date.29-12._time.19-40._release.apk',
        version: '1.0.0',
        date: '29 ديسمبر 2026',
        time: '7:40 م',
        size: '208.1 ميجابايت',
        minAndroid: 'أندرويد 9 فأحدث',
        branch: 'client/bakhsh',
        commit: 'bef1bca',
      },
      live: {
        file: 'bakhsh-live_v(1.0.0)_date(29-12)_time(19-40)_release.apk',
        url: 'https://github.com/mahmoudhamdii/patient-app/releases/download/bakhsh-live-v1.0.0-29-12-1940/bakhsh-live_v.1.0.0._date.29-12._time.19-40._release.apk',
        version: '1.0.0',
        date: '29 ديسمبر 2026',
        time: '7:40 م',
        size: '208.1 ميجابايت',
        minAndroid: 'أندرويد 9 فأحدث',
        branch: 'client/bakhsh',
        commit: 'bef1bca',
      },
      changes: [
        'كلمة المرور الخطأ تُظهر رسالة، ويبقى المريض في صفحة الدخول.',
        'ملفات PDF للوصفة الطبية ونتيجة المختبر تفتح.',
        'منبه الدواء: التنبيه في موعده بالدقيقة، والجرعة كاملة في سطر مستقل.',
        '«تفعيل الحساب» بدلًا من «إنشاء حساب جديد».',
        'علم جنسية الطبيب بجانب اسمه، ورسمة للطبيب والطبيبة عند عدم وجود صورة.',
        'أزرار أندرويد السفلية واضحة فوق الصفحات الفاتحة.',
      ],
    },
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'louran',
    page: 'louran-svxshze6',
    short: 'لوران',
    name: 'مستشفى لوران',
    english: 'Louran Hospital',
    patient: NONE,
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'dab',
    page: 'dab-7cvamd9c',
    short: 'دار البراء',
    name: 'مركز دار البراء الطبي',
    english: 'Dar Al-Baraa Medical Center',
    patient: {
      test: null,
      live: {
        file: 'dab-live_v(1.0.0)_date(29-12)_time(17-39)_release.apk',
        url: 'https://github.com/mahmoudhamdii/patient-app/releases/download/dab-live-v1.0.0-29-12-1739/dab-live_v.1.0.0._date.29-12._time.17-39._release.apk',
        version: '1.0.0',
        date: '29 ديسمبر 2026',
        time: '5:39 م',
        size: '79.9 ميجابايت',
        minAndroid: 'أندرويد 7 فأحدث',
        branch: 'client/dab',
        commit: 'ba0913a',
      },
      changes: [
        'نبذة الطبيب: العناوين بخط عريض، والنص أكبر وأوضح.',
        'رسمة للطبيب والطبيبة بألوان المركز عند عدم وجود صورة.',
        'الملف الطبي في الصفحة الرئيسية.',
      ],
    },
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'maali',
    page: 'maali-eytc3ukh',
    short: 'المعالي',
    name: 'مستشفى المعالي',
    english: 'Al Maali Hospital',
    patient: NONE,
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'imc',
    page: 'imc-2jp9nadk',
    short: 'المركز العالمي',
    name: 'المركز الطبي العالمي',
    english: 'International Medical Center',
    patient: NONE,
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'afsh',
    page: 'afsh-udbdxkar',
    short: 'المستشفى الجوي',
    name: 'المستشفى الجوي التخصصي',
    english: 'Air Force Hospital',
    patient: NONE,
    doctor: NONE,
    hr: NONE,
  },
  {
    id: 'sun',
    page: 'sun-cd6qk2hb',
    short: 'صن',
    name: 'مستشفى صن',
    english: 'Sun Hospital',
    patient: NONE,
    doctor: NONE,
    hr: NONE,
  },
];
