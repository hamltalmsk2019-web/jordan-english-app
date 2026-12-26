// ملف بيانات الدروس والصفوف - المنهاج الأردني (إنجليزي بريطاني UK)
// يحتوي على وحدات الصف الخامس والسادس والسابع (معاني + ترجمة + قواعد + اختبارات)
// يعمل تلقائياً مع ملف index.html وميزة النطق الصوتي الذكي

const APP_DATA = {
    grade3: {
        name: "الصف الثالث",
        units: []
    },
    grade4: {
        name: "الصف الرابع",
        units: []
    },

    // ==================== الصف الخامس ====================
    grade5: {
        name: "الصف الخامس",
        units: [
            {
                id: "g5_u1",
                title: "الوحدة 1: العادات والروتين اليومي",
                vocab: [
                    { en: "Library", ar: "مكتبة", ph: "/ˈlaɪbrəri/", ex: "I read books in the school library." },
                    { en: "Favourite", ar: "مفضّل (إملاء بريطاني بحرف u)", ph: "/ˈfeɪvərɪt/", ex: "My favourite subject is English." },
                    { en: "Always", ar: "دائماً (100%)", ph: "/ˈɔːlweɪz/", ex: "I always brush my teeth before bed." },
                    { en: "Usually", ar: "عادةً (80%)", ph: "/ˈjuːʒuəli/", ex: "He usually goes to school by bus." },
                    { en: "Sometimes", ar: "أحياناً (50%)", ph: "/ˈsʌmtaɪmz/", ex: "We sometimes play football in the park." },
                    { en: "Never", ar: "أبداً (0%)", ph: "/ˈnevə/", ex: "She never wakes up late." }
                ],
                reading: [
                    { en: "I always go to the school library on Monday.", ar: "أنا أذهب دائماً إلى مكتبة المدرسة يوم الإثنين." },
                    { en: "My favourite subject is English.", ar: "مادتي المفضلة هي اللغة الإنجليزية." },
                    { en: "She usually helps her mother in the kitchen.", ar: "هي عادةً تساعد والدتها في المطبخ." },
                    { en: "He never forgets to do his homework.", ar: "هو لا ينسى أبداً أن يحل واجبه المنزلي." }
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
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. He usually ________ to school by bus.",
                        options: ["go", "goes", "going"],
                        correct: 1,
                        exp: "لأن الفاعل (He) مفرد، نضيف (es) للفعل (go) في المضارع البسيط."
                    },
                    {
                        q: "2. ما معنى كلمة Library؟",
                        options: ["ملعب", "مكتبة", "مختبر"],
                        correct: 1,
                        exp: "Library تعني مكتبة نقرأ فيها الكتب."
                    },
                    {
                        q: "3. صح أم خطأ: We always visits our grandmother on Friday.",
                        options: ["صح", "خطأ"],
                        correct: 1,
                        exp: "خطأ! مع الضمير (We) لا نضيف حرف (s) للفعل. الصحيح: We always visit."
                    },
                    {
                        q: "4. أي كلمة تعني أبداً (0%)؟",
                        options: ["Always", "Sometimes", "Never"],
                        correct: 2,
                        exp: "Never تعني أبداً (0%)."
                    }
                ]
            },
            {
                id: "g5_u2",
                title: "الوحدة 2: العمل والمهن (Jobs)",
                vocab: [
                    { en: "Doctor", ar: "طبيب", ph: "/ˈdɒktə/", ex: "A doctor works in a hospital." },
                    { en: "Teacher", ar: "معلم / معلمة", ph: "/ˈtiːtʃə/", ex: "Our teacher helps us learn English." },
                    { en: "Pilot", ar: "طيار", ph: "/ˈpaɪlət/", ex: "A pilot flies a plane." },
                    { en: "Chef", ar: "طاهٍ / شيف", ph: "/ʃef/", ex: "The chef cooks delicious food." },
                    { en: "Hospital", ar: "مستشفى", ph: "/ˈhɒspɪtəl/", ex: "She works in a big hospital." },
                    { en: "Help", ar: "يساعد", ph: "/help/", ex: "I help my parents at home." }
                ],
                reading: [
                    { en: "My uncle is a pilot and he flies to many countries.", ar: "عمي طيار وهو يسافر بالطائرة إلى العديد من الدول." },
                    { en: "A doctor helps sick people in the hospital.", ar: "الطبيب يساعد المرضى في المستشفى." },
                    { en: "The teacher is explaining the lesson right now.", ar: "المعلم يشرح الدرس في هذه اللحظة." }
                ],
                grammar: {
                    title: "المضارع المستمر (Present Continuous)",
                    intro: "نستخدم المضارع المستمر للتحدث عن شيء يحدث <b>الآن</b> في لحظة الكلام (مع كلمات مثل now, right now, look).",
                    rules: [
                        {
                            heading: "1. التكوين:",
                            desc: "الفاعل + <code>am / is / are</code> + الفعل مضافاً إليه <code>ing</code>.",
                            example: "I <b>am reading</b>. / She <b>is cooking</b>. / They <b>are playing</b>."
                        },
                        {
                            heading: "2. التوزيع:",
                            desc: "<code>I → am</code> | <code>He, She, It → is</code> | <code>You, We, They → are</code>.",
                            example: "Look! The pilot <b>is flying</b> the plane."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. Look! The chef ________ delicious food now.",
                        options: ["cook", "is cooking", "cooks"],
                        correct: 1,
                        exp: "وجود كلمة Look و now يدل على المضارع المستمر (is + ing)."
                    },
                    {
                        q: "2. من هو الشخص الذي يعمل في Hospital؟",
                        options: ["Pilot", "Doctor", "Teacher"],
                        correct: 1,
                        exp: "Doctor (الطبيب) يعمل في Hospital (المستشفى)."
                    },
                    {
                        q: "3. They ________ playing football in the park right now.",
                        options: ["is", "am", "are"],
                        correct: 2,
                        exp: "الضمير (They) جمع، لذلك نستخدم معه (are)."
                    }
                ]
            },
            {
                id: "g5_u3",
                title: "الوحدة 3: الحيوانات والطبيعة (Animals & Nature)",
                vocab: [
                    { en: "Desert", ar: "صحراء", ph: "/ˈdezət/", ex: "Camels live in the desert." },
                    { en: "Forest", ar: "غابة", ph: "/ˈfɒrɪst/", ex: "Many birds live in the forest." },
                    { en: "Camel", ar: "جمل", ph: "/ˈkæməl/", ex: "The camel is strong and patient." },
                    { en: "Fast", ar: "سريع", ph: "/fɑːst/", ex: "The cheetah is faster than the lion." },
                    { en: "Strong", ar: "قوي", ph: "/strɒŋ/", ex: "Elephants are very strong animals." },
                    { en: "Protect", ar: "يحمي", ph: "/prəˈtekt/", ex: "We must protect wild animals." }
                ],
                reading: [
                    { en: "A camel is bigger than a fox.", ar: "الجمل أكبر من الثعلب." },
                    { en: "We should protect the trees in the forest.", ar: "يجب أن نحمي الأشجار في الغابة." },
                    { en: "The desert is hotter than the mountains.", ar: "الصحراء أشد حرارة من الجبال." }
                ],
                grammar: {
                    title: "المقارنة (Comparatives)",
                    intro: "نستخدم المقارنة لنقارن بين شيئين أو حيوانين اثنين.",
                    rules: [
                        {
                            heading: "1. الصفات القصيرة:",
                            desc: "نضيف <code>er</code> لنهاية الصفة ثم نضع كلمة <code>than</code>.",
                            example: "fast → <b>faster than</b> / big → <b>bigger than</b>."
                        },
                        {
                            heading: "2. الصفات الطويلة (أكثر من مقطعين):",
                            desc: "نضع <code>more</code> قبل الصفة ثم <code>than</code> بعدها.",
                            example: "dangerous → <b>more dangerous than</b>."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. The desert is ________ than the forest.",
                        options: ["hot", "hotter", "hottest"],
                        correct: 1,
                        exp: "لأننا نقارن بين شيئين (صحراء وغابة) ووجود than نستخدم الصفة + er."
                    },
                    {
                        q: "2. ما معنى كلمة Protect؟",
                        options: ["يدمر", "يحمي", "يسافر"],
                        correct: 1,
                        exp: "Protect تعني يحمي."
                    },
                    {
                        q: "3. صح أم خطأ: A lion is more dangerous than a rabbit.",
                        options: ["صح", "خطأ"],
                        correct: 0,
                        exp: "صحيحة! dangerous صفة طويلة، فنضع قبلها more وبعدها than."
                    }
                ]
            },
            {
                id: "g5_u4",
                title: "الوحدة 4: في الماضي (In the Past)",
                vocab: [
                    { en: "Museum", ar: "متحف", ph: "/mjuːˈziːəm/", ex: "We visited the museum yesterday." },
                    { en: "Yesterday", ar: "أمس / البارحة", ph: "/ˈjestədeɪ/", ex: "It was rainy yesterday." },
                    { en: "Ancient", ar: "قديم جداً / أثري", ph: "/ˈeɪnʃənt/", ex: "Petra is an ancient city in Jordan." },
                    { en: "Bridge", ar: "جسر", ph: "/brɪdʒ/", ex: "They walked across the old bridge." },
                    { en: "Visit", ar: "يزور", ph: "/ˈvɪzɪt/", ex: "We visited Jerash last week." },
                    { en: "Enjoy", ar: "يستمتع", ph: "/ɪnˈdʒɔɪ/", ex: "I enjoyed the school trip." }
                ],
                reading: [
                    { en: "Yesterday, we visited the museum in Amman.", ar: "أمس، زرنا المتحف في عمّان." },
                    { en: "Petra is an ancient and beautiful city.", ar: "البتراء مدينة أثرية وجميلة." },
                    { en: "The weather was sunny last Friday.", ar: "كان الطقس مشمساً يوم الجمعة الماضي." }
                ],
                grammar: {
                    title: "الماضي البسيط (Past Simple) – الأفعال المنتظمة و Was/Were",
                    intro: "نستخدم الماضي البسيط لحدث انتهى في الماضي (مع كلمات مثل yesterday, last week, ago).",
                    rules: [
                        {
                            heading: "1. الأفعال المنتظمة:",
                            desc: "نضيف <code>ed</code> لنهاية الفعل.",
                            example: "visit → <b>visited</b> / play → <b>played</b> / enjoy → <b>enjoyed</b>."
                        },
                        {
                            heading: "2. فعل الكينونة في الماضي (was / were):",
                            desc: "مع المفرد (<code>I, He, She, It</code>) نستخدم <code>was</code>، ومع الجمع (<code>You, We, They</code>) نستخدم <code>were</code>.",
                            example: "It <b>was</b> sunny. / We <b>were</b> happy."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. Yesterday, I ________ my grandmother.",
                        options: ["visit", "visited", "visiting"],
                        correct: 1,
                        exp: "كلمة Yesterday تدل على الماضي، لذلك نضيف (ed) للفعل."
                    },
                    {
                        q: "2. We ________ very happy on the trip last week.",
                        options: ["was", "were", "are"],
                        correct: 1,
                        exp: "الفاعل (We) جمع في الماضي، فنستخدم معه (were)."
                    },
                    {
                        q: "3. ما معنى كلمة Ancient؟",
                        options: ["حديث", "قديم جداً / أثري", "صغير"],
                        correct: 1,
                        exp: "Ancient تعني قديم جداً أو أثري مثل مدينة البتراء."
                    }
                ]
            }
        ]
    },

    // ==================== الصف السادس ====================
    grade6: {
        name: "الصف السادس",
        units: [
            {
                id: "g6_u1",
                title: "الوحدة 1: التخطيط والخطط المستقبلية",
                vocab: [
                    { en: "Journey", ar: "رحلة طويلة", ph: "/ˈdʒɜːni/", ex: "Our journey to Aqaba was amazing." },
                    { en: "Exciting", ar: "مثير / مشوّق", ph: "/ɪkˈsaɪtɪŋ/", ex: "Reading adventure stories is exciting." },
                    { en: "Collect", ar: "يجمع", ph: "/kəˈlekt/", ex: "I like to collect old coins." },
                    { en: "Prepare", ar: "يُحضّر / يجهّز", ph: "/prɪˈpeə/", ex: "We prepare our bags for the trip." },
                    { en: "Tomorrow", ar: "غداً", ph: "/təˈmɒrəʊ/", ex: "We are going to travel tomorrow." },
                    { en: "Festival", ar: "مهرجان", ph: "/ˈfestɪvəl/", ex: "Jerash festival is famous in Jordan." }
                ],
                reading: [
                    { en: "We are going to visit the Jerash festival tomorrow.", ar: "نحن سنزور مهرجان جرش غداً." },
                    { en: "She is going to prepare a nice presentation.", ar: "هي ستحضّر عرضاً تقديمياً جميلاً." },
                    { en: "Our journey to the Dead Sea is going to be exciting.", ar: "رحلتنا إلى البحر الميت ستكون مشوقة." }
                ],
                grammar: {
                    title: "المستقبل باستخدام (be going to)",
                    intro: "نستخدم (<code>am / is / are + going to + الفعل المجرد</code>) للتحدث عن خطة قررنا فعلها في المستقبل.",
                    rules: [
                        {
                            heading: "1. التكوين:",
                            desc: "الفاعل + <code>am / is / are</code> + <code>going to</code> + الفعل المجرد (بدون إضافات).",
                            example: "I <b>am going to travel</b>. / He <b>is going to study</b>."
                        },
                        {
                            heading: "2. الكلمات الدالة:",
                            desc: "<code>tomorrow</code> (غداً)، <code>next week</code> (الأسبوع القادم).",
                            example: "They <b>are going to visit</b> Petra next week."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. Tomorrow, we ________ going to visit the museum.",
                        options: ["is", "are", "am"],
                        correct: 1,
                        exp: "مع الضمير (We) نستخدم (are)."
                    },
                    {
                        q: "2. She is going to ________ a cake for the party.",
                        options: ["bake", "baked", "baking"],
                        correct: 0,
                        exp: "بعد (going to) يأتي الفعل مجرداً دائماً بدون أي إضافة."
                    },
                    {
                        q: "3. ما معنى كلمة Journey؟",
                        options: ["رحلة طويلة", "مكتبة", "مادة دراسية"],
                        correct: 0,
                        exp: "Journey تعني رحلة طويلة."
                    }
                ]
            },
            {
                id: "g6_u2",
                title: "الوحدة 2: التكنولوجيا والحاسوب (Technology)",
                vocab: [
                    { en: "Keyboard", ar: "لوحة المفاتيح", ph: "/ˈkiːbɔːd/", ex: "I type words using the keyboard." },
                    { en: "Screen", ar: "شاشة", ph: "/skriːn/", ex: "Do not sit too close to the screen." },
                    { en: "Website", ar: "موقع إلكتروني", ph: "/ˈwebsaɪt/", ex: "This website helps us study English." },
                    { en: "Password", ar: "كلمة المرور", ph: "/ˈpɑːswɜːd/", ex: "Keep your password safe." },
                    { en: "Useful", ar: "مفيد", ph: "/ˈjuːsfəl/", ex: "The internet is very useful for learning." },
                    { en: "Search", ar: "يبحث", ph: "/sɜːtʃ/", ex: "Let's search for information online." }
                ],
                reading: [
                    { en: "You should keep your password secret and safe.", ar: "يجب أن تحافظ على كلمة المرور الخاصة بك سرية وآمنة." },
                    { en: "You shouldn't spend too many hours in front of the screen.", ar: "لا ينبغي لك أن تقضي ساعات طويلة أمام الشاشة." },
                    { en: "This website is very useful for students.", ar: "هذا الموقع الإلكتروني مفيد جداً للطلاب." }
                ],
                grammar: {
                    title: "إعطاء النصيحة باستخدام (Should / Shouldn't)",
                    intro: "نستخدم <code>should</code> (ينبغي أن) لإعطاء نصيحة إيجابية، و <code>shouldn't</code> (لا ينبغي أن) للنهي عن شيء ضار.",
                    rules: [
                        {
                            heading: "القاعدة الثابتة:",
                            desc: "بعد <code>should</code> أو <code>shouldn't</code> يأتي الفعل <b>مجرداً</b> دائماً.",
                            example: "You <b>should study</b> hard. / You <b>shouldn't play</b> too much."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. You ________ share your password with strangers.",
                        options: ["should", "shouldn't", "must"],
                        correct: 1,
                        exp: "لا ينبغي مشاركة كلمة المرور مع الغرباء، فنستخدم shouldn't."
                    },
                    {
                        q: "2. You should ________ your homework before playing.",
                        options: ["do", "did", "doing"],
                        correct: 0,
                        exp: "بعد should يأتي الفعل مجرداً دائماً (do)."
                    },
                    {
                        q: "3. ما معنى كلمة Useful؟",
                        options: ["خطير", "مفيد", "بطيء"],
                        correct: 1,
                        exp: "Useful تعني مفيد."
                    }
                ]
            },
            {
                id: "g6_u3",
                title: "الوحدة 3: الكون والفضاء (Space & Science)",
                vocab: [
                    { en: "Planet", ar: "كوكب", ph: "/ˈplænɪt/", ex: "Earth is a beautiful planet." },
                    { en: "Astronaut", ar: "رائد فضاء", ph: "/ˈæstrənɔːt/", ex: "An astronaut travels into space." },
                    { en: "Telescope", ar: "تلسكوب / مقراب", ph: "/ˈtelɪskəʊp/", ex: "We can see stars with a telescope." },
                    { en: "Bright", ar: "ساطع / لامع", ph: "/braɪt/", ex: "The sun is the brightest star in our sky." },
                    { en: "Far", ar: "بعيد", ph: "/fɑː/", ex: "Mars is far from Earth." },
                    { en: "Rocket", ar: "صاروخ", ph: "/ˈrɒkɪt/", ex: "The rocket flew to the moon." }
                ],
                reading: [
                    { en: "Jupiter is the biggest planet in our solar system.", ar: "المشتري هو أكبر كوكب في مجموعتنا الشمسية." },
                    { en: "Astronauts use a rocket to travel into space.", ar: "رواد الفضاء يستخدمون الصاروخ للسفر إلى الفضاء." },
                    { en: "We looked at the bright moon through the telescope.", ar: "نظرنا إلى القمر الساطع عبر التلسكوب." }
                ],
                grammar: {
                    title: "التفضيل (Superlatives)",
                    intro: "نستخدم التفضيل لنقارن بين واحد ومجموعة كاملة (مثل: الأكبر في المجموعة).",
                    rules: [
                        {
                            heading: "1. الصفات القصيرة:",
                            desc: "نضع <code>the</code> قبل الصفة ونضيف <code>est</code> لنهايتها.",
                            example: "big → <b>the biggest</b> / bright → <b>the brightest</b>."
                        },
                        {
                            heading: "2. الصفات الطويلة:",
                            desc: "نضع <code>the most</code> قبل الصفة.",
                            example: "exciting → <b>the most exciting</b>."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. Jupiter is ________ planet in the solar system.",
                        options: ["bigger", "the biggest", "big"],
                        correct: 1,
                        exp: "مقارنة كوكب واحد بكل الكواكب (تفضيل)، فنستخدم the + الصفة + est."
                    },
                    {
                        q: "2. ما معنى كلمة Astronaut؟",
                        options: ["طبيب", "رائد فضاء", "مهندس"],
                        correct: 1,
                        exp: "Astronaut تعني رائد فضاء."
                    },
                    {
                        q: "3. صح أم خطأ: We can see stars with a telescope.",
                        options: ["صح", "خطأ"],
                        correct: 0,
                        exp: "صحيحة! نستخدم التلسكوب لرؤية النجوم والكواكب."
                    }
                ]
            }
        ]
    },

    // ==================== الصف السابع ====================
    grade7: {
        name: "الصف السابع",
        units: [
            {
                id: "g7_u1",
                title: "الوحدة 1: الثقافات والأماكن حول العالم",
                vocab: [
                    { en: "Culture", ar: "ثقافة", ph: "/ˈkʌltʃə/", ex: "Jordan has a rich and welcoming culture." },
                    { en: "Traditional", ar: "تقليدي / تراثي", ph: "/trəˈdɪʃənəl/", ex: "Mansaf is a traditional Jordanian dish." },
                    { en: "Explore", ar: "يستكشف", ph: "/ɪkˈsplɔː/", ex: "Tourists love to explore Petra." },
                    { en: "Friendly", ar: "ودود / لطيف", ph: "/ˈfrendli/", ex: "The people in Jordan are very friendly." },
                    { en: "Adventure", ar: "مغامرة", ph: "/ədˈventʃə/", ex: "Camping in Wadi Rum is a great adventure." },
                    { en: "Population", ar: "عدد السكان", ph: "/ˌpɒpjʊˈleɪʃən/", ex: "Amman has the largest population in Jordan." }
                ],
                reading: [
                    { en: "Have you ever visited the ancient city of Petra?", ar: "هل سبق لك وأن زرت مدينة البتراء الأثرية؟" },
                    { en: "Tourists from all over the world explore Jordan every year.", ar: "السياح من جميع أنحاء العالم يستكشفون الأردن كل عام." },
                    { en: "Mansaf is a famous traditional dish in our culture.", ar: "المنسف طبق تقليدي مشهور في ثقافتنا." }
                ],
                grammar: {
                    title: "المضارع التام (Present Perfect)",
                    intro: "نستخدم المضارع التام للتحدث عن تجارب حياتية حدثت في الماضي بدون تحديد وقت دقیق (مع كلمات مثل <code>ever, never, already, yet</code>).",
                    rules: [
                        {
                            heading: "1. التكوين:",
                            desc: "الفاعل + <code>have / has</code> + التصريف الثالث للفعل (<code>V3</code>).",
                            example: "I <b>have visited</b> Petra. / She <b>has explored</b> Wadi Rum."
                        },
                        {
                            heading: "2. التوزيع:",
                            desc: "<code>I, We, You, They → have</code> | <code>He, She, It → has</code>.",
                            example: "<b>Have</b> you ever <b>tried</b> camping?"
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. Have you ever ________ to Wadi Rum?",
                        options: ["go", "went", "been"],
                        correct: 2,
                        exp: "بعد Have في المضارع التام نستخدم التصريف الثالث (V3)، وهو been."
                    },
                    {
                        q: "2. She ________ already finished her project.",
                        options: ["have", "has", "is"],
                        correct: 1,
                        exp: "الفاعل المفرد (She) يأخذ (has) في المضارع التام."
                    },
                    {
                        q: "3. ما معنى كلمة Traditional؟",
                        options: ["تقليدي / تراثي", "مستقبلي", "صناعي"],
                        correct: 0,
                        exp: "Traditional تعني تقليدي أو تراثي."
                    }
                ]
            },
            {
                id: "g7_u2",
                title: "الوحدة 2: حماية البيئة والمناخ",
                vocab: [
                    { en: "Environment", ar: "البيئة", ph: "/ɪnˈvaɪrənmənt/", ex: "We must keep our environment clean." },
                    { en: "Recycle", ar: "يُعيد التدوير", ph: "/ˌriːˈsaɪkəl/", ex: "Let's recycle plastic and paper." },
                    { en: "Pollution", ar: "التلوث", ph: "/pəˈluːʃən/", ex: "Trees help reduce air pollution." },
                    { en: "Energy", ar: "طاقة", ph: "/ˈenədʒi/", ex: "Solar energy is clean and renewable." },
                    { en: "Save", ar: "يوفر / يحفظ", ph: "/seɪv/", ex: "Turn off the lights to save electricity." },
                    { en: "Climate", ar: "المناخ", ph: "/ˈklaɪmət/", ex: "Planting trees helps our climate." }
                ],
                reading: [
                    { en: "If we recycle plastic, we will reduce pollution.", ar: "إذا أعدنا تدوير البلاستيك، فسوف نقلل من التلوث." },
                    { en: "Solar energy is a great way to save electricity.", ar: "الطاقة الشمسية طريقة رائعة لتوفير الكهرباء." },
                    { en: "Everyone should help protect the environment.", ar: "يجب على الجميع المساعدة في حماية البيئة." }
                ],
                grammar: {
                    title: "الجملة الشرطية الأولى (First Conditional)",
                    intro: "نستخدمها للتحدث عن نتيجة محتملة الحدوث في المستقبل إذا تحقق الشرط.",
                    rules: [
                        {
                            heading: "القاعدة:",
                            desc: "<code>If</code> + مضارع بسيط ، <code>will</code> + الفعل المجرد.",
                            example: "If we <b>plant</b> trees, the air <b>will be</b> cleaner."
                        },
                        {
                            heading: "ملاحظة:",
                            desc: "يمكننا عكس الجملتين بدون وضع فاصلة.",
                            example: "We <b>will save</b> water if we <b>take</b> shorter showers."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. If we ________ plastic, we will help the environment.",
                        options: ["recycle", "recycled", "will recycle"],
                        correct: 0,
                        exp: "الجزء الذي يأتي مباشرة بعد (If) يكون دائماً في المضارع البسيط."
                    },
                    {
                        q: "2. If you turn off the lights, you ________ energy.",
                        options: ["save", "will save", "saved"],
                        correct: 1,
                        exp: "جواب الشرط في الجملة الشرطية الأولى يتكون من (will + الفعل المجرد)."
                    },
                    {
                        q: "3. ما معنى كلمة Pollution؟",
                        options: ["التلوث", "إعادة التدوير", "الطاقة"],
                        correct: 0,
                        exp: "Pollution تعني التلوث."
                    }
                ]
            },
            {
                id: "g7_u3",
                title: "الوحدة 3: الإنجازات والعلوم (Achievements)",
                vocab: [
                    { en: "Invent", ar: "يخترع", ph: "/ɪnˈvent/", ex: "Scientists invent useful machines." },
                    { en: "Discover", ar: "يكتشف", ph: "/dɪsˈkʌvə/", ex: "They hope to discover new medicines." },
                    { en: "Success", ar: "نجاح", ph: "/səkˈses/", ex: "Hard work always leads to success." },
                    { en: "Improve", ar: "يُحسّن / يطور", ph: "/ɪmˈpruːv/", ex: "Reading daily will improve your English." },
                    { en: "Achieve", ar: "يحقق / ينجز", ph: "/əˈtʃiːv/", ex: "You can achieve your dreams with effort." },
                    { en: "Electricity", ar: "الكهرباء", ph: "/ɪˌlekˈtrɪsəti/", ex: "Modern homes depend on electricity." }
                ],
                reading: [
                    { en: "Many useful machines were invented in the last century.", ar: "العديد من الآلات المفيدة اختُرعت في القرن الماضي." },
                    { en: "Hard work and patience help you achieve success.", ar: "العمل الجاد والصبر يساعدانك على تحقيق النجاح." },
                    { en: "New medicines are discovered by scientists every year.", ar: "أدوية جديدة تُكتشف من قِبل العلماء كل عام." }
                ],
                grammar: {
                    title: "المبني للمجهول في المضارع البسيط (Present Simple Passive)",
                    intro: "نستخدم المبني للمجهول عندما يكون <b>الحدث أو المفعول به</b> أهم من الشخص الذي قام به.",
                    rules: [
                        {
                            heading: "القاعدة:",
                            desc: "المفعول به + <code>is / are</code> + التصريف الثالث للفعل (<code>V3</code>).",
                            example: "English <b>is spoken</b> in many countries. / Books <b>are printed</b> here."
                        }
                    ]
                },
                quiz: [
                    {
                        q: "1. English ________ spoken all over the world.",
                        options: ["is", "are", "was"],
                        correct: 0,
                        exp: "اللغة الإنجليزية مفرد في المضارع، فنستخدم (is) + التصريف الثالث (spoken)."
                    },
                    {
                        q: "2. Many new phones ________ made every year.",
                        options: ["is", "are", "be"],
                        correct: 1,
                        exp: "الهواتف (phones) جمع، لذلك نستخدم (are) + التصريف الثالث (made)."
                    },
                    {
                        q: "3. ما الفرق بين Invent و Discover؟",
                        options: ["Invent يخترع شيئاً جديداً، Discover يكتشف شيئاً موجوداً", "لهما نفس المعنى", "Invent تعني يكتب"],
                        correct: 0,
                        exp: "Invent تعني يخترع شيئاً لم يكن موجوداً، أما Discover فتعني يكتشف شيئاً كان موجوداً مسبقاً."
                    }
                ]
            }
        ]
    }
};
