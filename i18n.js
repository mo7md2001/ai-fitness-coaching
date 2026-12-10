/* AI Fitness Coach — Arabic / English.
   Arabic is the default. The choice is remembered in localStorage.
   This file translates the rendered page, keeps translating whatever the app
   renders later, and flips the document to RTL for Arabic. */
(function () {
  var K = 'fitai.lang.v1';
  var lang = 'ar';
  try { var saved = localStorage.getItem(K); if (saved === 'en' || saved === 'ar') lang = saved; } catch (e) {}

  var DICT = {
    'Today': 'النهاردة',
    'Exercises': 'التمارين',
    'Workout': 'الجلسة',
    'Progress': 'التقدم',
    'Main': 'الرئيسية',
    'Language': 'اللغة',

    'Plan, target and the session in front of you': 'خطة وهدف وجلسة مستنياك',
    'day streak': 'يوم متتالي',
    'Coach engine': 'محرك المدرب',
    'A plan built from your numbers, not a template.': 'خطة مبنية على أرقامك، مش قالب جاهز.',
    'Height, weight, age, activity and goal go into the same equation a sports scientist would use. You get a calorie target, macros and a split you can actually keep.':
      'الطول والوزن والسن والنشاط والهدف بيدخلوا نفس المعادلة اللي بيستخدمها أخصائي تغذية رياضية. النتيجة هدف سعرات وماكروز وتقسيم تقدر تكمل عليه.',
    'Build my plan': 'اعمل خطتي',
    'Browse exercises': 'اتفرج على التمارين',
    'Sessions logged': 'جلسة مسجلة',
    'Day streak': 'يوم متتالي',
    'Exercises in library': 'تمرين في المكتبة',
    'Muscle groups': 'مجموعة عضلية',
    'Build your plan': 'اعمل خطتك',
    'Six fields. Nothing leaves the browser.': 'ست خانات. مفيش حاجة بتطلع من المتصفح.',
    'Sex': 'النوع',
    'Male': 'ذكر',
    'Female': 'أنثى',
    'Age': 'السن',
    'Height (cm)': 'الطول (سم)',
    'Weight (kg)': 'الوزن (كجم)',
    'Activity': 'النشاط',
    'Desk job, little walking': 'شغل مكتبي، مشي قليل',
    'Light — 1-2 workouts a week': 'خفيف — تمرين أو اتنين في الأسبوع',
    'Moderate — 3-4 workouts a week': 'متوسط — 3 لـ 4 تمارين في الأسبوع',
    'High — 5+ or on your feet all day': 'عالي — 5+ أو واقف على رجلك طول اليوم',
    'Goal': 'الهدف',
    'Cut — lose fat': 'تنشيف — تخسيس دهون',
    'Maintain': 'ثبات',
    'Build — add muscle': 'تضخيم — زيادة عضل',
    'Days a week': 'أيام في الأسبوع',
    'Experience': 'الخبرة',
    'Beginner': 'مبتدئ',
    'Intermediate': 'متوسط',
    'Generate my plan': 'طلع خطتي',
    'Maintenance plan': 'خطة الثبات',
    'Cutting plan': 'خطة التنشيف',
    'Building plan': 'خطة التضخيم',
    'Edit inputs': 'عدّل البيانات',
    'kcal / day': 'سعرة / يوم',
    'g protein': 'جم بروتين',
    'g carbs': 'جم كارب',
    'g fat': 'جم دهون',
    'Protein': 'بروتين',
    'Carbs': 'كارب',
    'Fat': 'دهون',
    'sessions ·': 'جلسة ·',
    'sets': 'سِت',
    'Today —': 'النهاردة —',
    'The first session of your split. Open it to track sets.': 'أول جلسة في تقسيمك. افتحها وتابع السِتات.',
    'Start session': 'ابدأ الجلسة',
    'How the numbers are made': 'الأرقام بتتحسب إزاي',
    'No black box. This is the whole calculation.': 'مفيش صندوق مقفول. دي الحسبة كلها.',
    'Maintenance': 'الثبات',
    'Target': 'الهدف',
    '−18% to cut, +12% to build, unchanged to maintain': '−18% للتنشيف، +12% للتضخيم، من غير تغيير للثبات',
    '1.9 g/kg, or 2.2 g/kg on a cut': '1.9 جم/كجم، أو 2.2 جم/كجم في التنشيف',

    'Exercise library': 'مكتبة التمارين',
    'Filter by what you have in the room': 'فلتر على حسب اللي متاح في الصالة',
    'Search an exercise, muscle or piece of equipment': 'دوّر على تمرين أو عضلة أو أداة',
    'Muscle': 'العضلة',
    'Equipment': 'الأداة',
    'All': 'الكل',
    'Chest': 'صدر',
    'Back': 'ظهر',
    'Legs': 'رجل',
    'Shoulders': 'كتف',
    'Arms': 'ذراع',
    'Core': 'بطن',
    'Dumbbell': 'دمبل',
    'Barbell': 'بار',
    'Kettlebell': 'كيتل بل',
    'Cable': 'كابل',
    'Bodyweight': 'وزن الجسم',
    'Nothing matches those filters.': 'مفيش حاجة مطابقة للفلاتر دي.',
    'Start →': 'ابدأ ←',
    'Dumbbell Bench Press': 'بنش دمبل',
    'Goblet Squat': 'سكوات جوبلت',
    'Romanian Deadlift': 'رفعة رومانية',
    'Cable Row': 'سحب كابل',
    'Lat Pulldown': 'سحب علوي',
    'Dumbbell Shoulder Press': 'كتف دمبل',
    'Kettlebell Swing': 'مرجحة كيتل بل',
    'Push-Up': 'بوش أب',
    'Split Squat': 'سكوات مشطور',
    'Face Pull': 'سحب للوش',
    'Plank': 'بلانك',
    'Cable Triceps Pushdown': 'ترايسبس كابل',
    'Dumbbell Curl': 'بايسبس دمبل',
    'Hanging Knee Raise': 'رفع ركب معلق',

    "Today's session": 'جلسة النهاردة',
    'Loading your plan…': 'بنجهّز خطتك…',
    'Working sets': 'سِتات الشغل',
    'Tap a set to tick it off. The bar fills as you go.': 'دوس على السِت لما تخلصه. الشريط بيتملى معاك.',
    'Rest timer': 'مؤقت الراحة',
    'Start': 'ابدأ',
    'Pause': 'وقّف',
    'Reset': 'تصفير',
    'Session': 'الجلسة',
    'sets done': 'سِت خلصت',
    'Finish session': 'خلّص الجلسة',
    'Finishing saves the session to your log on the Progress page.': 'لما تخلّص، الجلسة بتتحفظ في سجلك في صفحة التقدم.',

    'Everything you have logged, on this device': 'كل اللي سجلته، على الجهاز ده',
    'This week': 'الأسبوع ده',
    'Total sets': 'إجمالي السِتات',
    'Latest bodyweight': 'آخر وزن',
    'Bodyweight': 'الوزن',
    'Last 8 check-ins': 'آخر 8 قياسات',
    'Log a weigh-in': 'سجّل وزنك',
    "Add today's bodyweight in kilograms. The chart keeps your last eight.": 'اكتب وزنك النهاردة بالكيلو. الرسم بيحفظ آخر 8 قياسات.',
    'e.g. 79.4': 'مثال 79.4',
    'Save': 'حفظ',
    'How it works': 'بيشتغل إزاي',
    "Weigh in once a week, same time of day. The line shows the trend, not a single day's water weight.":
      'اتوزن مرة في الأسبوع، نفس الوقت من اليوم. الخط بيوضح الاتجاه مش وزن المية بتاع يوم واحد.',
    'History': 'السجل',
    'Recent sessions': 'آخر الجلسات',
    'Date': 'التاريخ',
    'Sets': 'السِتات',
    'No sessions logged yet. Finish a workout and it lands here.': 'مفيش جلسات مسجلة لسه. خلّص تمرينة وهتلاقيها هنا.',
    'Bodyweight over time': 'الوزن مع الوقت',
    'kg': 'كجم',

    'About you': 'عنك',
    'Your training': 'تمرينك',
    'Food and cardio': 'الأكل والكارديو',
    'Pace': 'الإيقاع',
    'Gentle — slow and easy': 'هادي — بالراحة',
    'Steady — balanced': 'منتظم — متوازن',
    'Aggressive — fast': 'شديد — بسرعة',
    'Session length': 'مدة الجلسة',
    '30 minutes': '30 دقيقة',
    '45 minutes': '45 دقيقة',
    '60 minutes': '60 دقيقة',
    '75 minutes': '75 دقيقة',
    'Advanced': 'متقدم',
    'Full gym': 'جيم كامل',
    'Dumbbells and a bench': 'دمبل وبنش',
    'Kettlebell and bodyweight': 'كيتل بل ووزن الجسم',
    'Bodyweight only': 'وزن الجسم بس',
    'Split': 'التقسيم',
    'Auto — best fit': 'تلقائي — الأنسب',
    'Full body': 'جسم كامل',
    'Upper / lower': 'علوي / سفلي',
    'Push / pull / legs': 'دفع / سحب / رجل',
    'Diet style': 'نظام الأكل',
    'Balanced': 'متوازن',
    'High protein': 'بروتين عالي',
    'Lower carb': 'كارب أقل',
    'Cardio': 'كارديو',
    'None': 'مفيش',
    '1–2 sessions a week': 'جلسة أو اتنين في الأسبوع',
    '3+ sessions a week': '3 جلسات أو أكتر في الأسبوع',
    'Your plan': 'خطتك',
    'Weekly change': 'التغيير الأسبوعي',
    'Sessions': 'جلسات',
    'Your week': 'أسبوعك',
    'Fourteen choices. Nothing leaves the browser.': 'أربعتاشر اختيار. مفيش حاجة بتطلع من المتصفح.',
    'Full body C': 'جسم كامل ج',
    'Incline Push-Up': 'بوش أب مايل',
    'Pike Push-Up': 'بوش أب بايك',
    'Bodyweight Squat': 'سكوات وزن الجسم',
    'Glute Bridge': 'جسر الحوض',
    'Reverse Lunge': 'لانج للخلف',
    'Inverted Row': 'سحب مقلوب',
    'Superman Hold': 'سوبرمان ثابت',
    'Dead Bug': 'ديد بق',
    'Side Plank': 'بلانك جانبي',
    'Bench Dip': 'غطس على البنش',
    '12% to 26% off to cut, 8% to 18% on to build, scaled by the pace you pick': 'من 12% لـ 26% نقص للتنشيف، ومن 8% لـ 18% زيادة للتضخيم، على حسب الإيقاع',
    'Adds 3% to 6% to maintenance before the target is set': 'بيزود من 3% لـ 6% على الثبات قبل ما الهدف يتحسب',
    '1.9 to 2.4 g/kg depending on diet and goal': 'من 1.9 لـ 2.4 جم/كجم على حسب النظام والهدف',
    '25% to 34% of calories depending on diet': 'من 25% لـ 34% من السعرات على حسب النظام',
    'Whatever is left after protein and fat': 'اللي يفضل بعد البروتين والدهون',
    'BMR × activity factor (1.2 to 1.725)': 'BMR × معامل النشاط (1.2 لـ 1.725)',

    'Push': 'دفع',
    'Pull': 'سحب',
    'Upper': 'علوي',
    'Lower': 'سفلي',
    'Full body A': 'جسم كامل أ',
    'Full body B': 'جسم كامل ب'
  };

  var RULES = [
    [/^(\d+) exercises?$/, function (m) { return m[1] + ' تمرين'; }],
    [/^(\d+) sets?$/, function (m) { return m[1] + ' سِت'; }],
    [/^(\d+) day streak$/, function (m) { return m[1] + ' يوم متتالي'; }],
    [/^(\d+) sessions a week · ([\d,]+) kcal target$/, function (m) { return m[1] + ' جلسة في الأسبوع · ' + m[2] + ' سعرة'; }],
    [/^Rest (\d+)s$/, function (m) { return 'راحة ' + m[1] + ' ث'; }],
    [/^(\d+)s$/, function (m) { return m[1] + ' ث'; }],
    [/^Set (\d+) of (\d+) · (.+) reps$/, function (m) { return 'سِت ' + m[1] + ' من ' + m[2] + ' · ' + m[3] + ' تكرار'; }],
    [/^(\d+) exercises · about (\d+) min$/, function (m) { return m[1] + ' تمرين · حوالي ' + m[2] + ' دقيقة'; }],
    [/^(\d+) sets? across (\d+) exercises?$/, function (m) { return m[1] + ' سِت في ' + m[2] + ' تمرين'; }],
    [/^Session saved — (.+)$/, function (m) { return 'الجلسة اتحفظت — ' + tr(m[1]); }],
    [/^Day (\d+)$/, function (m) { return 'يوم ' + m[1]; }],
    [/^([+\u2212-]?[\d.]+) kg \/ week$/, function (m) { return '\u2066\u200e' + m[1] + '\u2069 كجم / أسبوع'; }],
    [/^(\d+) min$/, function (m) { return m[1] + ' دقيقة'; }]
  ];

  function tr(str) {
    if (!str) return str;
    var key = str.trim();
    if (!key) return str;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return str.replace(key, DICT[key]);
    for (var i = 0; i < RULES.length; i++) {
      var m = key.match(RULES[i][0]);
      if (m) { var out = RULES[i][1](m); if (out && out !== key) return str.replace(key, out); }
    }
    if (key.indexOf(' · ') > -1) {
      var changed = false;
      var mapped = key.split(' · ').map(function (p) { var t = tr(p); if (t !== p) changed = true; return t; });
      if (changed) return str.replace(key, mapped.join(' · '));
    }
    return str;
  }

  var MUSCLE_AR = { 'Chest': 'صدر', 'Back': 'ظهر', 'Legs': 'رجل', 'Shoulders': 'كتف', 'Arms': 'ذراع', 'Core': 'بطن', 'All': 'الكل' };
  var EQUIP_AR = { 'Dumbbell': 'دمبل', 'Barbell': 'بار', 'Kettlebell': 'كيتل بل', 'Cable': 'كابل', 'Bodyweight': 'وزن الجسم', 'All': 'الكل' };
  var POOLS = {
    'Push': [['Chest', 'صدر'], ['Shoulders', 'كتف'], ['Arms', 'ذراع']],
    'Pull': [['Back', 'ظهر'], ['Arms', 'ذراع'], ['Core', 'بطن']],
    'Legs': [['Legs', 'رجل'], ['Core', 'بطن']],
    'Upper': [['Chest', 'صدر'], ['Back', 'ظهر'], ['Shoulders', 'كتف']],
    'Lower': [['Legs', 'رجل'], ['Core', 'بطن']],
    'Full body A': [['Legs', 'رجل'], ['Chest', 'صدر'], ['Back', 'ظهر']],
    'Full body B': [['Legs', 'رجل'], ['Shoulders', 'كتف'], ['Core', 'بطن']],
    'Full body C': [['Legs', 'رجل'], ['Back', 'ظهر'], ['Core', 'بطن']]
  };

  function localiseData() {
    if (typeof EXERCISES === 'undefined') return;
    EXERCISES.forEach(function (e) {
      if (DICT[e.name]) e.name = DICT[e.name];
      if (MUSCLE_AR[e.muscle]) e.muscle = MUSCLE_AR[e.muscle];
      if (EQUIP_AR[e.equipment]) e.equipment = EQUIP_AR[e.equipment];
    });
    if (typeof MUSCLES !== 'undefined') { for (var i = 0; i < MUSCLES.length; i++) { MUSCLES[i] = MUSCLE_AR[MUSCLES[i]] || MUSCLES[i]; } }
    if (typeof EQUIPMENT !== 'undefined') { for (var k = 0; k < EQUIPMENT.length; k++) { EQUIPMENT[k] = EQUIP_AR[EQUIPMENT[k]] || EQUIPMENT[k]; } }
    var EQUIP_POOL_AR = {
      full: null,
      dumbbell: ['دمبل', 'كيتل بل', 'وزن الجسم'],
      minimal: ['كيتل بل', 'وزن الجسم'],
      body: ['وزن الجسم']
    };
    var SESSION_SIZE = { 30: 3, 45: 4, 60: 5, 75: 6 };
    function levelOkAr(e, level) {
      if (level === 'Advanced') return true;
      if (level === 'Intermediate') return e.level !== 'Advanced';
      return e.level === 'Beginner';
    }
    window.sessionFor = function (splitName, opts) {
      if (typeof opts === 'string') opts = { level: opts };
      opts = opts || {};
      var level = opts.level || 'Beginner';
      var allowed = EQUIP_POOL_AR[opts.equipment] || null;
      var n = SESSION_SIZE[opts.length] || 5;
      var want = POOLS[splitName] || POOLS['Full body A'];
      var cands = EXERCISES.filter(function (e) {
        return (!allowed || allowed.indexOf(e.equipment) > -1) && levelOkAr(e, level);
      });
      var picks = [];
      want.forEach(function (pair, i) {
        var list = cands.filter(function (e) { return e.muscle === pair[1]; });
        if (list.length) picks.push(list[(splitName.length + pair[0].length + i) % list.length]);
      });
      var guard = 0;
      while (picks.length < n && guard < 40) {
        var pair = want[guard % want.length];
        var list = cands.filter(function (e) { return e.muscle === pair[1] && picks.indexOf(e) === -1; });
        if (list.length) picks.push(list[(splitName.length + picks.length) % list.length]);
        guard++;
      }
      return picks.slice(0, n);
    };
  }

  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/;
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];

  function textNode(n) {
    var t = n.nodeValue;
    if (!t || !t.trim()) return;
    var o = tr(t);
    if (o !== t) n.nodeValue = o;
  }
  function doAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) { var o = tr(v); if (o !== v) el.setAttribute(ATTRS[i], o); }
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { textNode(root); return; }
    if (root.nodeType !== 1) return;
    if (SKIP.test(root.tagName)) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = w.nextNode())) textNode(n);
    if (root.querySelectorAll) {
      var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
      for (var i = 0; i < els.length; i++) doAttrs(els[i]);
    }
  }

  var TITLES = {
    home: { ar: 'AI Fitness Coach — تمرين مبني على أرقامك', en: 'AI Fitness Coach — training that follows the numbers' },
    exercises: { ar: 'مكتبة التمارين — AI Fitness Coach', en: 'Exercise library — AI Fitness Coach' },
    workout: { ar: 'جلسة النهاردة — AI Fitness Coach', en: "Today's session — AI Fitness Coach" },
    progress: { ar: 'التقدم — AI Fitness Coach', en: 'Progress — AI Fitness Coach' }
  };
  var DESCS = {
    home: 'AI Fitness Coach بيبني لك تقسيم أسبوعي وهدف سعرات وماكروز من أرقامك، وبيتابع كل سِت بتخلصه.',
    exercises: 'دوّر وفلتر كل التمارين في مكتبة AI Fitness Coach حسب العضلة والأداة.',
    workout: 'نفّذ جلسة النهاردة: علّم كل سِت لما تخلصه، استخدم مؤقت الراحة، واحفظ الجلسة في سجلك.',
    progress: 'تقدمك: الجلسات المسجلة، الأيام المتتالية، إجمالي السِتات، رسم الوزن، وسجل الجلسات.'
  };

  function buildToggle() {
    var bar = document.querySelector('.topbar');
    if (!bar || bar.querySelector('.lang')) return;
    var wrap = document.createElement('div');
    wrap.className = 'lang';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', lang === 'ar' ? 'اللغة' : 'Language');
    [['ar', 'ع'], ['en', 'EN']].forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = p[1];
      b.setAttribute('data-lang', p[0]);
      b.setAttribute('aria-pressed', String(lang === p[0]));
      b.addEventListener('click', function () {
        if (p[0] === lang) return;
        try { localStorage.setItem(K, p[0]); } catch (e) {}
        location.reload();
      });
      wrap.appendChild(b);
    });
    var who = bar.querySelector('.who');
    if (who) who.insertBefore(wrap, who.firstChild); else bar.appendChild(wrap);
  }

  if (lang === 'ar') localiseData();

  function boot() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var page = document.body.getAttribute('data-page') || 'home';
    if (lang === 'ar') {
      if (TITLES[page]) document.title = TITLES[page].ar;
      var md = document.querySelector('meta[name="description"]');
      if (md && DESCS[page]) md.setAttribute('content', DESCS[page]);
      walk(document.body);
    }
    buildToggle();
    if (lang === 'ar') {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'characterData') { textNode(m.target); }
          else { for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]); }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
