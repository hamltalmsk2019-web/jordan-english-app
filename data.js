// ملف بيانات الدروس والصفوف - المنهاج الأردني (إنجليزي بريطاني UK)
// يمكنكِ إضافة وحدات أو صفوف جديدة بسهولة باتباع نفس الشكل

const APP_DATA = {
    grade3: {
        name: "الصف الثالث",
        units: []
    },
    grade4: {
        name: "الصف الرابع",
        units: []
    },
    grade5: {
        name: "الصف الخامس",
        units: [
            {
                id: "u1",
                title: "الوحدة الأولى: العادات والروتين اليومي",
                vocab: [
                    { en: "Library", ar: "مكتبة", ph: "/ˈlaɪbrəri/", ex: "I read books in the school library." },
                    { en: "Favourite", ar: "مفضّل (إملاء بريطاني بحرف u)", ph: "/ˈfeɪvərɪt/", ex: "My favourite subject is English." },
                    { en: "Always", ar: "دائماً (100%)", ph: "/ˈɔːlweɪz/", ex: "I always brush my teeth before bed." },
                    { en: "Usually", ar: "عادةً (80%)", ph: "/ˈjuːʒuəli/", ex: "He usually goes to school by bus." },
                    { en: "Sometimes", ar: "أحياناً (50%)", ph: "/ˈsʌmtaɪmz/", ex: "We sometimes play football in the park." },
                    { en: "Never", ar: "أبداً (0%)", ph: "/ˈnevə/", ex: "She never wakes up late." },
                    { en: "Weekend", ar: "عطلة نهاية الأسبوع", ph: "/ˌwiːkˈend/", ex: "We visit our grandparents at the weekend." },
                    { en: "Timetable", ar: "جدول الحصص", ph: "/ˈtaɪmteɪbəl/", ex: "Check your school timetable for Monday." },
                    { en: "Playground", ar: "ساحة المدرسة / ملعب", ph: "/ˈpleɪɡraʊnd/", ex: "The children are in the playground." },
                    { en: "Tidy", ar: "مرتب / يُرتب", ph: "/ˈtaɪdi/", ex: "I always tidy my bedroom on Saturday." }
                ],
                reading: [
                    { en: "I always go to the school library on Monday.", ar: "أنا أذهب دائماً إلى مكتبة المدرسة يوم الإثنين." },
                    { en: "My favourite subject is English.", ar: "مادتي المفضلة هي اللغة الإنجليزية." },
                    { en: "She usually helps her mother in the kitchen.", ar: "هي عادةً تساعد والدتها في المطبخ." },
                    { en: "We sometimes play in the playground at break time.", ar: "نحن أحياناً نلعب في ساحة المدرسة وقت الاستراحة." },
                    { en: "He never forgets to do his homework.", ar: "هو لا ينسى أبداً أن يحل واجبه المنزلي." },
                    { en: "At the weekend, I always tidy my room.", ar: "في عطلة نهاية الأسبوع، أنا دائماً أرتب غرفتي." }
                ],
                grammar: {
                    title: "المضارع البسيط (Present Simple) مع ظروف التكرار",
                    intro: "نستخدم ظروف التكرار (always دائماً، usually عادةً، sometimes أحياناً، never أبداً) لنخبر عن عدد مرات فعل الشيء. مكانها يكون قبل الفعل الأساسي.",
                    rules: [
                        {
                            heading: "1. مع المفرد (He / She / It):",
                            desc: "نضيف حرف <code>s</code> أو <code>es</code> إلى نهاية الفعل.",
                            example: "She always <b>reads</b> books. / He usually <b>goes</b> by bus."
                        },
                        {
                            heading: "2. مع الجمع والمتكلم (I / We / You / They):",
                            desc: "يبقى الفعل كما هو <b>بدون</b> أي إضافة.",
                            example: "I usually <b>read</b> books. / We sometimes <b>play</b> outside."
                        },
                        {
                            heading: "3. ملاحظة مهمة مع النفي:",
                            desc: "عند استخدام <code>never</code> لا نحتاج لإضافة <code>not</code>؛ لأنها تفيد النفي وحدها.",
                            example: "He <b>never</b> wakes up late. (صحيحة)"
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. He usually ________ to school by bus.",
                        options: ["go", "goes", "going"],
                        correct: 1,
                        exp: "لأن الفاعل هو (He) مفرد، يجب أن نضيف (es) للفعل (go) في المضارع البسيط."
                    },
                    {
                        q: "2. ما معنى كلمة Library؟",
                        options: ["ملعب", "مكتبة", "جدول حصص"],
                        correct: 1,
                        exp: "Library تعني مكتبة نقرأ فيها الكتب، أما الملعب فهو Playground."
                    },
                    {
                        q: "3. صح أم خطأ: We always visits our grandmother on Friday.",
                        options: ["صح", "خطأ"],
                        correct: 1,
                        exp: "خطأ! مع الضمير (We) لا نضيف حرف (s) للفعل. الصحيح هو: We always visit."
                    },
                    {
                        q: "4. إذا كنت لا تفعل الشيء إطلاقاً (0%)، أي كلمة تختار؟",
                        options: ["Always", "Sometimes", "Never"],
                        correct: 2,
                        exp: "كلمة Never تعني أبداً (0%)، بينما Always تعني دائماً (100%)."
                    },
                    {
                        q: "5. أي كلمة مكتوبة بالإملاء البريطاني الصحيح المعتمد في الأردن؟",
                        options: ["Favorite", "Favourite", "Faverit"],
                        correct: 1,
                        exp: "في الإنجليزية البريطانية (المنهاج الأردني) نكتب Favourite بحرف u."
                    },
                    {
                        q: "6. My sister ________ her bedroom every weekend.",
                        options: ["tidy", "tidies", "tidying"],
                        correct: 1,
                        exp: "الفاعل (My sister) مفرد، والفعل ينتهي بـ y مسبوقاً بحرف ساكن، فنقلبه إلى ies."
                    },
                    {
                        q: "7. ما معنى كلمة Timetable؟",
                        options: ["عطلة نهاية الأسبوع", "جدول الحصص", "مادة مفضلة"],
                        correct: 1,
                        exp: "Timetable تعني جدول الحصص أو المواعيد الدراسية."
                    },
                    {
                        q: "8. صح أم خطأ: He never wakes up late.",
                        options: ["صح", "خطأ"],
                        correct: 0,
                        exp: "صحيحة! الفاعل مفرد (He) فأضفنا s للفعل (wakes)، واستخدمنا never بدون not."
                    }
                ]
            }
        ]
    },
    grade6: {
        name: "الصف السادس",
        units: []
    },
    grade7: {
        name: "الصف السابع",
        units: []
    }
};
