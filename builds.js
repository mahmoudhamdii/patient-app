// One record per hospital. To publish a build: upload the APK as a GitHub
// release, then set the hospital's `test` or `live` here (null: none yet).
const UPDATED = '28 ديسمبر 2026';

const CLIENTS = [
  {
    id: 'salam',
    short: 'السلام',
    name: 'مستشفيات السلام',
    english: 'Al-Salam Hospitals',
    test: null,
    live: null,
  },
  {
    id: 'bakhsh',
    short: 'بخش',
    name: 'مجموعة مستشفيات الدكتور عبدالرحمن طه بخش',
    english: 'Dr. Bakhsh Hospital Group',
    test: {
      file: 'bakhsh-test_v(1.0.0)_date(28-12)_time(19-13)_release.apk',
      url: 'https://github.com/mahmoudhamdii/patient-app/releases/download/bakhsh-test-v1.0.0-28-12-1913/bakhsh-test_v.1.0.0._date.28-12._time.19-13._release.apk',
      version: '1.0.0',
      date: '28 ديسمبر 2026',
      time: '7:13 م',
      size: '208.1 ميجابايت',
      minAndroid: 'أندرويد 9 فأحدث',
      branch: 'client/bakhsh',
      commit: '1a24afd',
    },
    live: {
      file: 'bakhsh-live_v(1.0.0)_date(28-12)_time(19-12)_release.apk',
      url: 'https://github.com/mahmoudhamdii/patient-app/releases/download/bakhsh-live-v1.0.0-28-12-1912/bakhsh-live_v.1.0.0._date.28-12._time.19-12._release.apk',
      version: '1.0.0',
      date: '28 ديسمبر 2026',
      time: '7:12 م',
      size: '208.1 ميجابايت',
      minAndroid: 'أندرويد 9 فأحدث',
      branch: 'client/bakhsh',
      commit: '1a24afd',
    },
    changes: [
      'ملفات PDF للوصفة الطبية ونتيجة المختبر تفتح.',
      'منبه الدواء: التنبيه في موعده بالدقيقة، والجرعة كاملة في سطر مستقل.',
      '«تفعيل الحساب» بدلًا من «إنشاء حساب جديد».',
      'علم جنسية الطبيب بجانب اسمه، ورسمة للطبيب والطبيبة عند عدم وجود صورة.',
      'أزرار أندرويد السفلية واضحة فوق الصفحات الفاتحة.',
    ],
  },
  { id: 'louran', short: 'لوران', name: 'مستشفى لوران', english: 'Louran Hospital', test: null, live: null },
  { id: 'dab', short: 'دار البراء', name: 'مركز دار البراء الطبي', english: 'Dar Al-Baraa Medical Center', test: null, live: null },
  { id: 'maali', short: 'المعالي', name: 'مستشفى المعالي', english: 'Al Maali Hospital', test: null, live: null },
  { id: 'imc', short: 'المركز العالمي', name: 'المركز الطبي العالمي', english: 'International Medical Center', test: null, live: null },
  { id: 'afsh', short: 'المستشفى الجوي', name: 'المستشفى الجوي التخصصي', english: 'Air Force Hospital', test: null, live: null },
  { id: 'sun', short: 'صن', name: 'مستشفى صن', english: 'Sun Hospital', test: null, live: null },
];
