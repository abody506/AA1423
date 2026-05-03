// ===== مساعد الطالب - الكلية التطبيقية =====
// نظام ذكاء اصطناعي محلي - قواعد دقيقة لكل سؤال

// ===== تطبيع النص =====
function norm(t) {
  return t.toLowerCase()
    .replace(/[\u064B-\u065F]/g, '')
    .replace(/[أإآا]/g, 'ا')
    .replace(/[ةه]/g, 'ه')
    .replace(/[يى]/g, 'ي')
    .replace(/[ؤو]/g, 'و')
    .replace(/\s+/g, ' ').trim();
}

function has(text, words) {
  var n = norm(text);
  return words.some(function(w){ return n.indexOf(norm(w)) !== -1; });
}

function hasAll(text, words) {
  var n = norm(text);
  return words.every(function(w){ return n.indexOf(norm(w)) !== -1; });
}

// ===== محرك القواعد الدقيق =====
// كل قاعدة: { test: fn(input) => bool, answer: string }
// الترتيب مهم - الأكثر تحديداً أولاً

function localAI(input) {
  var t = norm(input);

  // ===== تحيات =====
  if (has(t, ['مرحبا','هلا','السلام عليكم','اهلا','صباح الخير','مساء الخير','هاي','hello','hi','مرحبتين','هلو','كيف حالك','كيف الحال'])) {
    return 'أهلاً وسهلاً! أنا مساعدك الافتراضي في الكلية التطبيقية بجامعة القصيم. يسعدني مساعدتك في أي استفسار عن التخصصات أو القبول أو الحياة الجامعية. تفضل بسؤالك!';
  }

  // ===== من أنت =====
  if (has(t, ['من انت','مين انت','ما اسمك','وش اسمك','عرف نفسك','ايش انت','انت مين','كيف تشتغل','هولوجرام'])) {
    return 'أنا مساعد افتراضي ذكي مصمم خصيصاً لطلاب الكلية التطبيقية بجامعة القصيم. أجيب على استفساراتك عن التخصصات والقبول والحياة الجامعية. شخصيتي ودية ومتعاونة وأنا هنا لأسهّل بدايتك الجامعية!';
  }

  // ===== الموقع =====
  if (has(t, ['وين الكليه','وين الكلية','اين الكلية','موقع الكلية','عنوان الكلية','كيف اوصل للكلية','المليداء','مدينة جامعية','وين تقع','اين تقع'])) {
    return 'المقر الرئيسي للكلية التطبيقية يقع في المدينة الجامعية لجامعة القصيم في المليداء.';
  }

  // ===== المكافأة والمجانية =====
  if (has(t, ['مجاني','مجانية','مجانا','مكافأه','مكافأة','راتب','فلوس','مال','تكلفه','تكلفة','رسوم','مصاريف','كم تكلف','بكم الدراسه','بكم الدراسة','بدل','كم المكافاه','كم المكافأة'])) {
    return 'نعم! الدراسة مجانية تماماً، وتُصرف مكافأة جامعية شهرية للطلاب المنتظمين حسب لوائح الجامعة.';
  }

  // ===== مدة الدراسة =====
  if (has(t, ['كم مده','كم مدة','مدة الدراسه','مدة الدراسة','كم سنه','كم سنة','كم وقت','متى اتخرج','وقت الدراسه','كم فصل','كم تاخذ','كم تستغرق'])) {
    return 'مدة الدراسة تتراوح بين سنتين إلى سنتين ونصف، وهذا شامل التدريب الميداني التطبيقي.';
  }

  // ===== التسجيل والقبول =====
  if (has(t, ['كيف اسجل','كيف اقدم','طريقة التسجيل','طريقة التقديم','شروط القبول','موعد القبول','متى يفتح القبول','بوابة القبول','كيف ادخل الكلية','كيف التحق','كيف انتسب','تقديم الكلية'])) {
    return 'التقديم يتم إلكترونياً عبر بوابة القبول الموحد لجامعة القصيم خلال فترات القبول المعتمدة، وغالباً تكون في فترة الصيف.';
  }

  // ===== اعتماد الشهادة =====
  if (has(t, ['هل الشهاده معتمده','هل الشهادة معتمدة','شهادة معتمده','شهادة معتمدة','هل تنفع الشهاده','هل تنفع الشهادة','قيمة الشهاده','قيمة الشهادة','معترف بالشهاده','معترف بالشهادة','هل الدبلوم معتمد'])) {
    return 'بالتأكيد! الشهادة معتمدة رسمياً من جامعة القصيم، والبرامج مصممة لتلبية احتياجات سوق العمل وتأهيلك للوظيفة مباشرة.';
  }

  // ===== إكمال البكالوريوس =====
  if (has(t, ['بكالوريوس','تجسير','اكمال الدراسه','اكمال الدراسة','بعد الدبلوم','ارفع الشهاده','ارفع الشهادة','اكمل بكالوريوس','ماجستير بعد الدبلوم'])) {
    return 'نظام التجسير لإكمال البكالوريوس يعتمد على اللوائح والشروط المحدثة للجامعة. يمكنك متابعة إعلانات عمادة القبول والتسجيل لمعرفة آخر المستجدات.';
  }

  // ===== الأنظمة الإلكترونية =====
  if (has(t, ['بلاك بورد','blackboard','بوابة الكترونيه','بوابة الكترونية','نظام الجامعه','نظام الجامعة','تطبيق الجامعه','تطبيق الجامعة','كيف اشوف درجاتي','كيف اشوف جدولي','انظمة الجامعه','انظمة الجامعة'])) {
    return 'ستستخدم نظام البلاك بورد Blackboard لمتابعة المحاضرات والواجبات، والبوابة الإلكترونية للجامعة لمعرفة الجداول والدرجات.';
  }

  // ===== الزي الرسمي =====
  if (has(t, ['زي رسمي','ايش البس','وش البس','كيف البس','ملابس الكليه','ملابس الكلية','يونيفورم','uniform','سكراب','زي الطلاب','لبس الكليه','لبس الكلية'])) {
    return 'التخصصات الصحية تتطلب زياً خاصاً مثل السكراب الطبي، بينما باقي التخصصات تلتزم بالزي الوطني.';
  }

  // ===== الكافتيريا والأكل =====
  if (has(t, ['كافتيريا','مطعم','اكل','طعام','وجبه','وجبة','قهوه','قهوة','بريك','استراحه','استراحة','جوعان','وين اكل','فين اكل'])) {
    return 'متوفر كافتيريات وأكشاك قهوة وأماكن جلوس مخصصة للطلاب داخل الحرم الجامعي.';
  }

  // ===== المرشد الأكاديمي =====
  if (has(t, ['مرشد اكاديمي','مرشد أكاديمي','مشكله اكاديميه','مشكلة أكاديمية','مشكله بالجدول','مشكلة بالجدول','شؤون الطلاب','لمين اروح','وين اروح اذا في مشكله','من يساعدني'])) {
    return 'تواصل مع المرشد الأكاديمي المخصص لك، أو راجع قسم شؤون الطلاب في الكلية وهم بخدمتك.';
  }

  // ===== الحرمان والغياب =====
  if (has(t, ['حرمان','نسبة الغياب','كم غياب','متى احرم','يحرمني','25 بالمئه','25 بالمئة','نسبة الحضور','كم مره اغيب','كم مرة اغيب','غياب المحاضره','غياب المحاضرة'])) {
    return 'إذا تجاوزت نسبة غيابك 25% من إجمالي المحاضرات بدون عذر مقبول، يصدر بحقك قرار حرمان وتُمنع من دخول الاختبار النهائي.';
  }

  // ===== درجات النجاح والمعدل =====
  if (has(t, ['كم درجة النجاح','كم درجه النجاح','من كم النجاح','درجة النجاح','درجه النجاح','كم المعدل','المعدل التراكمي','gpa','من كم المعدل','60','نجاح المادة','نجاح الماده'])) {
    return 'درجة النجاح للمقرر هي 60 من 100، والمعدل التراكمي في جامعة القصيم يُحسب من 5.00.';
  }

  // ===== الحذف والإضافة =====
  if (has(t, ['حذف واضافه','حذف وإضافة','اغير تخصصي','اغير تخصص','تغيير تخصص','احذف ماده','احذف مادة','اضيف ماده','اضيف مادة','تعديل المواد','تعديل الجدول'])) {
    return 'يوجد فترة مخصصة للحذف والإضافة وتغيير التخصص في الأسبوع الأول من كل فصل دراسي، وتتم إلكترونياً عبر بوابتك الجامعية.';
  }

  // ===== الأندية والأنشطة =====
  if (has(t, ['نادي طلابي','اندية طلابيه','اندية طلابية','انشطه لامنهجيه','أنشطة لامنهجية','هوايات','مسابقات طلابيه','مسابقات طلابية','انشطه الكليه','أنشطة الكلية'])) {
    return 'الكلية والجامعة تدعم الأنشطة اللامنهجية، وتقدر تسجل في الأندية الطلابية التي تطور مهاراتك وتفيدك في مسيرتك.';
  }

  // ===== البطاقة الجامعية =====
  if (has(t, ['بطاقه جامعيه','بطاقة جامعية','هويه الطالب','هوية الطالب','كارت الجامعه','كارت الجامعة','استلام البطاقه','استلام البطاقة','متى اجيب البطاقه','متى اجيب البطاقة'])) {
    return 'بعد إتمام قبولك وإصدار رقمك الجامعي، سيُعلن عن مواعيد استلام البطاقات الجامعية من عمادة شؤون الطلاب. تابع إيميلك الجامعي.';
  }

  // ===== المواصلات =====
  if (has(t, ['باص الجامعه','باص الجامعة','مواصلات الجامعه','مواصلات الجامعة','نقل الطلاب','باصات الجامعه','باصات الجامعة','حافلة الجامعه','حافلة الجامعة','كيف اوصل للجامعه','كيف اوصل للجامعة'])) {
    return 'توفر جامعة القصيم خدمة النقل الترددي (الباصات) حسب مسارات معتمدة، وتقدر تسجل في الخدمة إلكترونياً.';
  }

  // ===== الكتب والمقررات =====
  if (has(t, ['من وين اجيب الكتب','من وين اجيب المقررات','كتب الدراسه','كتب الدراسة','مقررات الكليه','مقررات الكلية','مراجع الدراسه','مراجع الدراسة','مكتبة الجامعه','مكتبة الجامعة'])) {
    return 'أستاذ كل مادة يحدد المرجع الأساسي في أول محاضرة. بعض المراجع متوفرة في مكتبة الجامعة المركزية، وكثير منها يتوفر كنسخ إلكترونية.';
  }

  // ===== تأجيل الدراسة =====
  if (has(t, ['اجل دراستي','اجل الدراسه','اجل الدراسة','انسحاب من الفصل','اوقف دراستي','اوقف الدراسه','اوقف الدراسة','تاجيل الفصل','اعتذار عن الفصل'])) {
    return 'نعم، يمكن تأجيل الفصل الدراسي عند وجود ظروف قاهرة، ويتم رفع الطلب إلكترونياً عبر البوابة الأكاديمية ضمن المواعيد المحددة.';
  }

  // ===== الاختبارات =====
  if (has(t, ['موعد الاختبارات','جدول الاختبارات','متى الاختبار','فترة الاختبارات','ميد تيرم','اختبار نصفي','اختبار نهائي','متى الامتحانات','جدول الامتحانات'])) {
    return 'مواعيد الاختبارات النهائية محددة في التقويم الجامعي الرسمي. أما الاختبارات النصفية فيتفق عليها الأستاذ مع الطلاب خلال الفصل.';
  }

  // ===== مواقف السيارات =====
  if (has(t, ['مواقف السيارات','وين اركن','مكان السياره','مكان السيارة','باركنج','parking','ركن السياره','ركن السيارة','مواقف الطلاب'])) {
    return 'متوفر مواقف مخصصة وواسعة للطلاب داخل الحرم الجامعي قريبة من مباني الكليات.';
  }

  // ===== المركز الطبي =====
  if (has(t, ['مركز طبي','عيادة الجامعه','عيادة الجامعة','طوارئ الجامعه','طوارئ الجامعة','تعبت بالجامعه','تعبت بالجامعة','وجع بالجامعه','وجع بالجامعة','اسعاف الجامعه','اسعاف الجامعة'])) {
    return 'سلامتك أولاً! يوجد مركز طبي داخل الحرم الجامعي لتقديم الرعاية الصحية الأولية والتعامل مع الحالات الطارئة.';
  }

  // ===== التدريب الميداني =====
  if (has(t, ['تدريب ميداني','تدريب عملي','تدريب قبل التخرج','internship','تدريب الكليه','تدريب الكلية','فترة التدريب','هل في تدريب','يوجد تدريب'])) {
    return 'أكيد! التدريب الميداني من أهم مميزات الكلية التطبيقية. أغلب البرامج تتطلب اجتياز فترة تدريب في جهة عمل حقيقية قبل التخرج.';
  }

  return null;
}

// ===== قواعد التخصصات =====
function matchSpec(t) {

  // الجرافيكس - يجب أن يكون مع كلمة تخصص أو سؤال عنه
  if (has(t, ['جرافيكس','وسائط متعدده','وسائط متعددة','تصميم جرافيك','graphic design','موشن جرافيك']) ||
      (has(t, ['تصميم']) && has(t, ['تخصص','ايش','وش','ما هو','عن','اخبرني']))) {
    return 'تخصص الجرافيكس والوسائط المتعددة يختص بتصميم الصور، إنتاج الفيديوهات، والعمل الإبداعي. مناسب لمن يحب الفن الرقمي والتصميم البصري.';
  }

  // الأمن السيبراني
  if (has(t, ['امن سيبراني','أمن سيبراني','سيبراني','cybersecurity','cyber security','امن المعلومات','أمن المعلومات','حماية الشبكات','اختراق الانظمه','اختراق الأنظمة'])) {
    return 'تخصص الأمن السيبراني يُعنى بحماية الأنظمة والشبكات من الهجمات الرقمية. من أكثر التخصصات طلباً في سوق العمل حالياً.';
  }

  // البرمجة والتطبيقات
  if (has(t, ['برمجه','برمجة','تطوير تطبيقات','تطبيقات الجوال','تطبيقات الهاتف','programming','تطبيقات موبايل','كود','كودنج']) ||
      (has(t, ['تطبيق']) && has(t, ['تخصص','ايش','وش','ما هو','عن','اخبرني','تطوير']))) {
    return 'تخصص البرمجة والتطبيقات يُعلّمك تطوير تطبيقات الهواتف الذكية والبرمجيات. ستتعلم لغات برمجة حديثة وتبني تطبيقات حقيقية.';
  }

  // تطوير الويب
  if (has(t, ['تطوير ويب','تطوير الويب','web development','برمجة مواقع','تصميم مواقع انترنت']) ||
      (has(t, ['ويب','مواقع']) && has(t, ['تخصص','ايش','وش','ما هو','عن','اخبرني','تطوير','برمجه','برمجة']))) {
    return 'تخصص تطوير الويب يُعلّمك تصميم وبرمجة مواقع الإنترنت من الصفر حتى الاحتراف.';
  }

  // UI/UX
  if (has(t, ['ui ux','ui/ux','تجربة المستخدم','واجهة المستخدم','تصميم واجهات','user experience','user interface','يو اي','يو اكس'])) {
    return 'تخصص تصميم صفحات الويب وتجربة المستخدم UI/UX يُعلّمك تصميم واجهات مستخدم سهلة ومريحة وجذابة.';
  }

  // الحوسبة السحابية
  if (has(t, ['حوسبه سحابيه','حوسبة سحابية','cloud computing','سحابيه','سحابية','aws','azure','خوادم سحابيه','خوادم سحابية'])) {
    return 'تخصص الحوسبة السحابية يُعلّمك إدارة وتخزين البيانات عبر الخوادم السحابية. من أعلى التخصصات رواتباً في مجال التقنية.';
  }

  // تصميم وتحليل النظم
  if (has(t, ['تصميم نظم','تحليل نظم','تصميم وتحليل النظم','systems analysis','systems design'])) {
    return 'تخصص تصميم وتحليل النظم يُعلّمك دراسة احتياجات المؤسسات وتصميم أنظمة تقنية مناسبة لها.';
  }

  // أنظمة المؤسسة وإدارة البيانات
  if (has(t, ['انظمة المؤسسه','أنظمة المؤسسة','ادارة البيانات','إدارة البيانات','erp','قواعد بيانات المؤسسات','database management'])) {
    return 'تخصص أنظمة المؤسسة وإدارة البيانات يُعلّمك إدارة قواعد بيانات الشركات وتنظيمها باستخدام أحدث الأنظمة.';
  }

  // الدعم الفني
  if (has(t, ['دعم فني','it support','صيانة اجهزه','صيانة أجهزة','تقنية معلومات','تكنيشن','technician']) ||
      (has(t, ['صيانه','صيانة']) && has(t, ['تخصص','ايش','وش','ما هو','عن','اخبرني']))) {
    return 'تخصص الدعم الفني يُعلّمك تقديم المساندة التقنية وصيانة الأجهزة والشبكات. فرص عمل واسعة في جميع القطاعات.';
  }

  // مساعد طبيب أسنان
  if (has(t, ['مساعد طبيب اسنان','مساعد طبيب أسنان','اسنان','أسنان','dental','طب الاسنان','طب الأسنان','عيادة اسنان','عيادة أسنان'])) {
    return 'تخصص مساعد طبيب أسنان يُعدّك للعمل في عيادات الأسنان ومساعدة الأطباء في تقديم الرعاية للمرضى.';
  }

  // محضّرو المختبرات
  if (has(t, ['محضر مختبرات','محضّرو مختبرات','مختبرات طبيه','مختبرات طبية','lab technician','تحاليل طبيه','تحاليل طبية','مختبر'])) {
    return 'تخصص محضّرو المختبرات يُعلّمك تجهيز وإدارة المختبرات الطبية والعلمية.';
  }

  // فني رعاية مرضى
  if (has(t, ['رعاية مرضى','فني رعايه','فني رعاية','تمريض','nursing','patient care','رعاية المرضى'])) {
    return 'تخصص فني رعاية مرضى يُعدّك لتقديم الرعاية الأساسية للمرضى في المنشآت الصحية.';
  }

  // التعقيم الطبي
  if (has(t, ['تعقيم طبي','تعقيم الادوات','تعقيم الأدوات','sterilization','معقم','تعقيم'])) {
    return 'تخصص التعقيم الطبي يُعلّمك تعقيم الأدوات الطبية وضمان سلامة بيئة العمل الصحي.';
  }

  // المحاسبة
  if (has(t, ['محاسبه','محاسبة','accounting','تقارير ماليه','تقارير مالية','ميزانيه','ميزانية','حسابات ماليه','حسابات مالية'])) {
    return 'تخصص المحاسبة العامة يُعلّمك إدارة العمليات المالية وإعداد التقارير. من أكثر التخصصات طلباً في القطاع الخاص والحكومي.';
  }

  // التسويق الرقمي - قبل التسويق العام لأنه أكثر تحديداً
  if (has(t, ['تسويق رقمي','digital marketing','سوشيال ميديا','social media','تسويق الكتروني','تسويق إلكتروني','اعلانات رقميه','اعلانات رقمية','انستقرام','تويتر','يوتيوب'])) {
    return 'تخصص التسويق الرقمي يُعلّمك التسويق عبر منصات التواصل الاجتماعي والإنترنت. مجال في نمو مستمر وفرصه واسعة جداً.';
  }

  // التسويق والمبيعات
  if (has(t, ['تسويق ومبيعات','تسويق وبيع','مبيعات','sales','marketing','استراتيجية تسويق','دراسة السوق']) ||
      (has(t, ['تسويق']) && has(t, ['تخصص','ايش','وش','ما هو','عن','اخبرني']))) {
    return 'تخصص التسويق والمبيعات يُعلّمك استراتيجيات البيع ودراسة السوق وكيفية الوصول للعملاء.';
  }

  // سلاسل الإمداد
  if (has(t, ['سلاسل الامداد','سلاسل الإمداد','لوجستيات','logistics','supply chain','توزيع البضائع','مستودعات','شحن'])) {
    return 'تخصص إدارة سلاسل الإمداد والعمليات اللوجستية يُعلّمك إدارة حركة المنتجات وتوزيعها من المصنع للمستهلك.';
  }

  // خدمة العملاء
  if (has(t, ['خدمة العملاء','customer service','خدمة الزبائن','التعامل مع العملاء','مهارات التواصل مع العملاء'])) {
    return 'تخصص خدمة العملاء يُعلّمك احتراف مهارات التواصل وتلبية احتياجات العملاء. مطلوب في جميع القطاعات.';
  }

  // إدارة الفعاليات
  if (has(t, ['ادارة فعاليات','إدارة فعاليات','تنظيم فعاليات','تنظيم مؤتمرات','event management','تخطيط فعاليات','تنظيم احداث','تنظيم أحداث'])) {
    return 'تخصص إدارة وتنظيم الفعاليات يُعلّمك تخطيط وتنفيذ المؤتمرات والفعاليات بنجاح.';
  }

  // الطاقة الشمسية
  if (has(t, ['طاقه شمسيه','طاقة شمسية','solar','الواح شمسيه','ألواح شمسية','طاقه متجدده','طاقة متجددة','كهرباء شمسيه','كهرباء شمسية'])) {
    return 'تخصص تقنية الطاقة الشمسية يُعلّمك تركيب وصيانة أنظمة الطاقة المتجددة. مجال المستقبل في ظل التحول للطاقة النظيفة.';
  }

  // السلامة الصناعية
  if (has(t, ['سلامه صناعيه','سلامة صناعية','امن صناعي','أمن صناعي','safety','سلامة مهنيه','سلامة مهنية','وقاية من الحوادث','بيئة العمل الامنه','بيئة العمل الآمنة'])) {
    return 'تخصص السلامة والأمن الصناعي يُعلّمك ضمان وتطبيق معايير السلامة في بيئات العمل والحد من الحوادث.';
  }

  // تعليم اللغة العربية
  if (has(t, ['تعليم اللغه العربيه','تعليم اللغة العربية','لغه عربيه للاجانب','لغة عربية للأجانب','ناطقين بغيرها','تدريس العربيه','تدريس العربية','arabic language teaching'])) {
    return 'تخصص تعليم اللغة العربية للناطقين بغيرها يُعدّك لتدريس وتأسيس غير الناطقين باللغة العربية.';
  }

  return null;
}

// ===== قاعدة قائمة التخصصات الكاملة =====
function matchAllSpecs(t) {
  if (has(t, ['كل التخصصات','جميع التخصصات','قائمة التخصصات','ايش في الكليه','ايش في الكلية','وش في الكليه','وش في الكلية',
              'ماذا يوجد في الكليه','ماذا يوجد في الكلية','كم تخصص','عدد التخصصات','التخصصات المتاحه','التخصصات المتاحة',
              'التخصصات المتوفره','التخصصات المتوفرة','اعرض التخصصات','اذكر التخصصات','ما هي التخصصات']) ||
     (has(t, ['تخصصات']) && has(t, ['كل','جميع','قائمه','قائمة','كم','عدد','ايش','وش','ما هي','ماذا']))) {
    return 'الكلية التطبيقية تقدم 22 تخصصاً في أربعة مجالات. التقنية: الجرافيكس، الأمن السيبراني، البرمجة، تطوير الويب، UI/UX، الحوسبة السحابية، تصميم النظم، أنظمة المؤسسة، الدعم الفني. الصحية: مساعد طبيب أسنان، محضّرو مختبرات، فني رعاية مرضى، التعقيم الطبي. الإدارية: المحاسبة، التسويق والمبيعات، التسويق الرقمي، سلاسل الإمداد، خدمة العملاء، إدارة الفعاليات. المتنوعة: الطاقة الشمسية، السلامة الصناعية، تعليم اللغة العربية.';
  }
  return null;
}

// ===== الدالة الرئيسية =====
function smartAI(input) {
  if (!input || input.trim().length === 0) {
    return 'لم أسمعك جيداً. هل يمكنك إعادة السؤال؟';
  }

  var t = norm(input);

  // 1. تحيات
  var r = localAI(input);
  if (r) return r;

  // 2. قائمة التخصصات الكاملة
  r = matchAllSpecs(t);
  if (r) return r;

  // 3. تخصص محدد
  r = matchSpec(t);
  if (r) return r;

  // 4. سؤال عام عن التخصصات بدون تحديد
  if (has(t, ['تخصص','تخصصات','برنامج','برامج','دبلوم'])) {
    return 'الكلية التطبيقية تقدم 22 تخصصاً متنوعاً. هل تريد معرفة تخصص معين؟ يمكنك السؤال عن: الجرافيكس، الأمن السيبراني، البرمجة، تطوير الويب، المحاسبة، التسويق، الصحة، وغيرها.';
  }

  // 5. خارج النطاق
  var outOfScope = ['كره قدم','كرة قدم','رياضه','رياضة','سياسه','سياسة','دين','صلاه','صلاة','قران','قرآن',
                    'طبخ','وصفه','وصفة','فيلم','مسلسل','اغنيه','أغنية','موسيقى','طقس','اخبار','أخبار',
                    'جامعة الملك','جامعة الامام','جامعة طيبه','جامعة طيبة','جامعة تبوك','جامعة اخرى','جامعة أخرى'];
  if (has(t, outOfScope)) {
    return 'عذراً، أنا مبرمج فقط للإجابة عن استفسارات الكلية التطبيقية بجامعة القصيم وتخصصاتها. هل لديك سؤال عن الكلية؟';
  }

  // 6. لم يُفهم السؤال
  return 'لم أفهم سؤالك تماماً. يمكنك السؤال عن: التخصصات، القبول والتسجيل، المكافأة الجامعية، مدة الدراسة، الاختبارات، الحرمان، أو أي شيء يخص الكلية التطبيقية بجامعة القصيم.';
}

// ===== حالة التطبيق =====
var state = {
  isListening: false,
  isSpeaking: false,
  isThinking: false,
  recognition: null,
  synthesis: window.speechSynthesis,
  audioContext: null,
  analyser: null,
  microphone: null,
  autoRestart: true,
  restartTimeout: null,
  lastInput: '',
};

// ===== عناصر DOM =====
var DOM = {
  loadingScreen: document.getElementById('loading-screen'),
  mainApp: document.getElementById('main-app'),
  statusDot: document.getElementById('status-dot'),
  statusText: document.getElementById('status-text'),
  avatarMouth: document.getElementById('avatar-mouth'),
  soundWaves: document.getElementById('sound-waves'),
  chatMessages: document.getElementById('chat-messages'),
  transcriptText: document.getElementById('transcript-text'),
  micBtn: document.getElementById('mic-btn'),
  micIcon: document.getElementById('mic-icon'),
  stopBtn: document.getElementById('stop-btn'),
  aiThinking: document.getElementById('ai-thinking'),
  errorToast: document.getElementById('error-toast'),
  vizBars: document.getElementById('viz-bars'),
};

// ===== تهيئة التطبيق =====
window.addEventListener('DOMContentLoaded', function() {
  initParticles();
  setTimeout(function() {
    DOM.loadingScreen.classList.add('fade-out');
    setTimeout(function() {
      DOM.loadingScreen.style.display = 'none';
      DOM.mainApp.classList.remove('hidden');
      initApp();
    }, 800);
  }, 2200);
});

function initApp() {
  createVizBars();
  initSpeechRecognition();
  setupEventListeners();
  setTimeout(function() { startListening(); }, 800);
}

function createVizBars() {
  var container = document.createElement('div');
  container.className = 'viz-bars-container';
  for (var i = 0; i < 20; i++) {
    var bar = document.createElement('div');
    bar.className = 'viz-bar-item';
    bar.style.height = '4px';
    container.appendChild(bar);
  }
  DOM.vizBars.parentElement.appendChild(container);
  DOM.vizBars.remove();
}

function initSpeechRecognition() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showError('متصفحك لا يدعم التعرف على الصوت. استخدم Google Chrome.'); return; }

  state.recognition = new SR();
  state.recognition.lang = 'ar-SA';
  state.recognition.continuous = true;
  state.recognition.interimResults = true;
  state.recognition.maxAlternatives = 1;

  state.recognition.onstart = function() {
    state.isListening = true;
    updateStatus('listening');
    DOM.micBtn.classList.add('listening');
    DOM.micIcon.textContent = '🔴';
    DOM.transcriptText.textContent = 'أستمع إليك...';
    DOM.transcriptText.classList.add('active');
  };

  state.recognition.onresult = function(event) {
    var interim = '', final = '';
    for (var i = event.resultIndex; i < event.results.length; i++) {
      var t = event.results[i][0].transcript;
      if (event.results[i].isFinal) final += t;
      else interim += t;
    }
    if (interim) DOM.transcriptText.textContent = interim;
    if (final.trim()) {
      DOM.transcriptText.textContent = final.trim();
      handleUserInput(final.trim());
    }
  };

  state.recognition.onerror = function(e) {
    if (e.error === 'no-speech' || e.error === 'aborted') {
      if (state.autoRestart && !state.isSpeaking) restartListening();
      return;
    }
    if (e.error === 'not-allowed') { showError('يرجى السماح بالوصول إلى المايكروفون.'); updateStatus('error'); return; }
    if (state.autoRestart && !state.isSpeaking) restartListening();
  };

  state.recognition.onend = function() {
    state.isListening = false;
    DOM.micBtn.classList.remove('listening');
    DOM.micIcon.textContent = '🎤';
    DOM.transcriptText.classList.remove('active');
    if (state.autoRestart && !state.isSpeaking && !state.isThinking) restartListening();
    else if (!state.isSpeaking && !state.isThinking) {
      updateStatus('ready');
      DOM.transcriptText.textContent = 'استمع... تحدث الآن';
    }
  };
}

function restartListening() {
  clearTimeout(state.restartTimeout);
  state.restartTimeout = setTimeout(function() {
    if (state.autoRestart && !state.isSpeaking && !state.isThinking) {
      try { state.recognition.start(); } catch(e) {}
    }
  }, 400);
}

function startListening() {
  if (!state.recognition) { showError('التعرف على الصوت غير متاح.'); return; }
  state.autoRestart = true;
  try { state.recognition.start(); } catch(e) {}
  initAudioVisualizer();
}

function stopListening() {
  state.autoRestart = false;
  clearTimeout(state.restartTimeout);
  try { state.recognition.stop(); } catch(e) {}
  state.isListening = false;
  DOM.micBtn.classList.remove('listening');
  DOM.micIcon.textContent = '🎤';
  updateStatus('ready');
  DOM.transcriptText.textContent = 'المايكروفون متوقف - اضغط للتشغيل';
  DOM.transcriptText.classList.remove('active');
}

async function initAudioVisualizer() {
  try {
    var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    state.analyser = state.audioContext.createAnalyser();
    state.analyser.fftSize = 64;
    state.microphone = state.audioContext.createMediaStreamSource(stream);
    state.microphone.connect(state.analyser);
    animateVisualizer();
  } catch(e) {}
}

function animateVisualizer() {
  if (!state.analyser) return;
  var bufLen = state.analyser.frequencyBinCount;
  var data = new Uint8Array(bufLen);
  var bars = document.querySelectorAll('.viz-bar-item');
  function draw() {
    requestAnimationFrame(draw);
    state.analyser.getByteFrequencyData(data);
    bars.forEach(function(bar, i) {
      var val = data[Math.floor((i / bars.length) * bufLen)];
      bar.style.height = (state.isListening ? Math.max(4, (val/255)*36) : 4) + 'px';
      bar.style.opacity = state.isListening ? 0.4 + (val/255)*0.6 : 0.3;
    });
  }
  draw();
}

function handleUserInput(text) {
  if (!text || state.isThinking || norm(text) === norm(state.lastInput)) return;
  state.lastInput = text;
  try { state.recognition.stop(); } catch(e) {}
  addMessage(text, 'user');
  state.isThinking = true;
  showThinking(true);
  updateStatus('thinking');
  setTimeout(function() {
    var response = smartAI(text);
    showThinking(false);
    state.isThinking = false;
    addMessage(response, 'assistant');
    speakText(response);
  }, 200 + Math.random() * 200);
}

function speakText(text) {
  if (!state.synthesis) { afterSpeak(); return; }
  state.synthesis.cancel();
  var clean = text.replace(/[*_~#]/g,'').replace(/\n+/g,'. ').replace(/\s+/g,' ').trim();
  var utt = new SpeechSynthesisUtterance(clean);
  utt.lang = 'ar-SA';
  utt.rate = 0.92;
  utt.pitch = 1.05;
  utt.volume = 1.0;
  var voices = state.synthesis.getVoices();
  var arVoice = voices.find(function(v){ return v.lang === 'ar-SA'; }) ||
                voices.find(function(v){ return v.lang.startsWith('ar'); }) ||
                voices.find(function(v){ return v.name.toLowerCase().includes('arabic'); });
  if (arVoice) utt.voice = arVoice;
  state.isSpeaking = true;
  updateStatus('speaking');
  DOM.avatarMouth.classList.add('talking');
  DOM.soundWaves.classList.add('active');
  utt.onend = utt.onerror = function() { afterSpeak(); };
  state.synthesis.speak(utt);
}

function afterSpeak() {
  state.isSpeaking = false;
  state.lastInput = '';
  DOM.avatarMouth.classList.remove('talking');
  DOM.soundWaves.classList.remove('active');
  updateStatus('ready');
  DOM.transcriptText.textContent = 'استمع... تحدث الآن';
  if (state.autoRestart) {
    setTimeout(function() { try { state.recognition.start(); } catch(e) {} }, 500);
  }
}

function addMessage(text, sender) {
  var div = document.createElement('div');
  div.className = 'message ' + (sender === 'user' ? 'user-message' : 'assistant-message');
  var av = document.createElement('div');
  av.className = 'message-avatar';
  av.textContent = sender === 'user' ? '👤' : '🤖';
  var bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  text.split('\n').filter(function(p){ return p.trim(); }).forEach(function(para) {
    var p = document.createElement('p');
    p.textContent = para.replace(/[*_~#]/g,'').trim();
    if (p.textContent) bubble.appendChild(p);
  });
  if (sender === 'user') { div.appendChild(bubble); div.appendChild(av); }
  else { div.appendChild(av); div.appendChild(bubble); }
  DOM.chatMessages.appendChild(div);
  DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
}

function updateStatus(s) {
  var map = {
    ready:    { text: 'جاهز للاستماع',     dot: '' },
    listening:{ text: 'أستمع إليك...',     dot: 'listening' },
    thinking: { text: 'يفكر المساعد...',   dot: 'speaking' },
    speaking: { text: 'المساعد يتحدث',     dot: 'speaking' },
    error:    { text: 'خطأ في المايكروفون', dot: 'listening' },
  };
  var st = map[s] || map.ready;
  DOM.statusText.textContent = st.text;
  DOM.statusDot.className = 'status-dot ' + st.dot;
}

function showThinking(show) { DOM.aiThinking.classList.toggle('visible', show); }

function showError(msg) {
  DOM.errorToast.textContent = msg;
  DOM.errorToast.classList.add('visible');
  setTimeout(function() { DOM.errorToast.classList.remove('visible'); }, 5000);
}

function askQuestion(q) {
  if (state.isThinking || state.isSpeaking) return;
  state.lastInput = '';
  handleUserInput(q);
}

function setupEventListeners() {
  DOM.micBtn.addEventListener('click', function() {
    if (state.isListening) stopListening();
    else { state.autoRestart = true; startListening(); }
  });
  DOM.stopBtn.addEventListener('click', function() {
    if (state.synthesis) state.synthesis.cancel();
    afterSpeak();
  });
  if (state.synthesis) {
    state.synthesis.onvoiceschanged = function() { state.synthesis.getVoices(); };
  }
}

function initParticles() {
  var canvas = document.getElementById('particles-canvas');
  var ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  var particles = [];
  for (var i = 0; i < 70; i++) {
    particles.push({
      x: Math.random()*canvas.width, y: Math.random()*canvas.height,
      vx: (Math.random()-0.5)*0.35, vy: (Math.random()-0.5)*0.35,
      size: Math.random()*1.8+0.4, opacity: Math.random()*0.45+0.1,
      color: Math.random()>0.5 ? '0,212,255' : '123,47,255'
    });
  }
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (var i=0;i<particles.length;i++) {
      for (var j=i+1;j<particles.length;j++) {
        var dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
        var d=Math.sqrt(dx*dx+dy*dy);
        if (d<110) {
          ctx.beginPath();
          ctx.strokeStyle='rgba(0,212,255,'+(0.04*(1-d/110))+')';
          ctx.lineWidth=0.5;
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.stroke();
        }
      }
    }
    particles.forEach(function(p) {
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
      ctx.fillStyle='rgba('+p.color+','+p.opacity+')';
      ctx.fill();
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>canvas.width) p.vx*=-1;
      if(p.y<0||p.y>canvas.height) p.vy*=-1;
    });
    requestAnimationFrame(draw);
  }
  draw();
  window.addEventListener('resize', function() {
    canvas.width=window.innerWidth; canvas.height=window.innerHeight;
  });
}
