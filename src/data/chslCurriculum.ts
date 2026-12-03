import { SprintDay } from '../types/curriculum';

export const SPRINT_DAYS: SprintDay[] = [
  {
    day: 1,
    phase: 'Phase 1: Core Repeaters',
    title: 'Percentage, Number Series & Verb Agreement',
    subtitle: 'Most repeated Day-1 foundation patterns from 2006–2025 papers',
    targetMarks: 18,
    estimatedMinutes: 35,
    focusSections: ['Quant', 'Reasoning', 'English'],
    dayGoalHinglish:
      'Aaj sirf 3 patterns pakke karo — har saal SSC CHSL ke har shift mein ye 3 sawal pakke aate hain.',
    questions: [
      {
        id: 'd1-q1',
        day: 1,
        section: 'Quant',
        topic: 'Percentage Constant Expenditure',
        title: 'Price Up, Kharcha Same — 5-Sec Fraction Trick',
        repeatCount: 24,
        yearsAsked: ['2008', '2011', '2014', '2017', '2019', '2021', '2023', '2025'],
        probability2026: '97% Expected',
        solveTimeTraditional: '65 sec',
        solveTimeTrick: '6 sec',
        visualMode: 'percentage_split',
        questionText:
          'If the price of sugar increases by 25%, by what percentage must a family reduce its consumption so that total expenditure remains the same?',
        questionTextHi:
          'यदि चीनी के मूल्य में 25% की वृद्धि हो जाती है, तो एक परिवार को अपनी खपत में कितने प्रतिशत की कमी करनी चाहिए ताकि कुल खर्च समान रहे?',
        options: ['25%', '20%', '16.66%', '15%'],
        optionsHi: ['25%', '20%', '16.66%', '15%'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Socho mummy ke paas ₹100 hain aur 100 toffee aati thi. Ab toffee mehengi hoke ₹125 ki ho gayi, par mummy ke paas ₹100 hi hain. Toh ₹25 ki kam toffee leni padegi ₹125 mein se!',
        class1AnalogyHi:
          'सोचो मम्मी के पास ₹100 हैं और पहले ₹100 की चीनी आती थी। अब चीनी महँगी होकर ₹125 की हो गई, लेकिन जेब में ₹100 ही हैं। तो ₹125 में से ₹25 की चीनी कम करनी पड़ेगी (25/125 = 20%)!',
        class1AnalogyEnglish:
          'Imagine you have ₹100 to buy 100 candies. Now the shop raises the price to ₹125, but your pocket money is still ₹100. You must drop ₹25 worth out of the new ₹125 price!',
        slowMethodSummary:
          'Assuming P = 100, Q = 100, Expenditure = 10,000, then dividing 10,000 by 125 and subtracting from 100 wastes 60+ seconds.',
        speedTrickTitle: 'Up-Add-Divide Rule (x / (100 + x))',
        speedTrickFormula: 'Reduction % = [x / (100 + x)] × 100  OR  1/4 ↑ becomes 1/5 ↓ = 20%',
        sscMindset:
          'SSC ALWAYS puts the exact same number (25%) as Option A! In 2022–2025 shifts, SSC also twists this into "Length of rectangle +25%, Breadth −?% so Area stays same" — identical 1/4↑ → 1/5↓ logic.',
        sscMindsetHi:
          'SSC जानबूझकर Option (A) में वही 25% रखता है ताकि जल्दी में छात्र गलत टिक करें। 2022–2025 में SSC इसी को "आयत की लंबाई +25%, चौड़ाई कितने % कम करें कि क्षेत्रफल समान रहे" बनाकर पूछता है — दोनों में 1/4↑ → 1/5↓ = 20% ही लगता है!',
        examTrap:
          '80% beginners tick 25% directly because price rose by 25%. Always divide by the NEW price (125), never 100!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: '₹100 Budget, Price Jumped to ₹125',
            boardLines: [
              'Old Sugar Price = ₹100',
              'New Sugar Price = ₹125 (+25)',
              'Pocket Money Fixed = ₹100',
            ],
            highlightPill: 'Extra = ₹25',
            hinglishVoice:
              'Bilkul aasaan tarike se dekho! Maan lo pehle chini 100 rupaye ki thi. Ab 25 percent badhkar 125 rupaye ki ho gayi. Par kharch 100 hi rakhna hai, toh 25 rupaye kam karne padenge.',
            hindiVoice:
              'बिल्कुल आसान तरीके से देखिए! मान लें पहले चीनी सौ रुपये की थी। अब पच्चीस प्रतिशत बढ़कर एक सौ पच्चीस रुपये की हो गई। पर खर्च सौ ही रखना है, इसलिए पच्चीस रुपये कम करने होंगे।',
            englishVoice:
              'Look at the simplest logic! Assume the old sugar price is 100 rupees, and now it rises to 125. To keep spending fixed at 100, you must reduce 25 from the new 125 price.',
            visualCue: { labelA: 'Old Price', valueA: '₹100', labelB: 'New Cost', valueB: '₹125' },
          },
          {
            stageLabel: 'Visual Fraction',
            headline: '25% Increase = 1/4 Rise → Cut 1/5',
            boardLines: [
              '25% = 25 / 100 = 1/4 increase',
              '4 units rose to 4 + 1 = 5 units',
              'To come back: cut 1 unit out of 5 = 1/5',
            ],
            highlightPill: 'Cut 1 out of 5',
            hinglishVoice:
              '25 percent matlab 1 by 4. Yani 4 hisse badhkar 5 hisse ho gaye. Wapas 4 pe aane ke liye, 5 mein se 1 hissa ghatana padega!',
            hindiVoice:
              'पच्चीस प्रतिशत का मतलब एक बटा चार होता है। यानी चार हिस्से अब पाँच हिस्से हो गए। वापस चार पर आने के लिए पाँच में से एक हिस्सा घटाना होगा!',
            englishVoice:
              '25 percent is 1 over 4. Four parts grew to five parts. To return to four, remove 1 part out of 5!',
            visualCue: { equation: '1/4 ↑  →  1/5 ↓', stepHighlight: 2 },
          },
          {
            stageLabel: 'Copy Step Math',
            headline: 'Copy Mein Step-by-Step Calculation',
            boardLines: [
              'Formula: Reduction % = [25 ÷ (100 + 25)] × 100',
              'Step 1: = (25 ÷ 125) × 100',
              'Step 2: = (1 ÷ 5) × 100 = 20%',
            ],
            highlightPill: '20% Answer',
            hinglishVoice:
              'Exam trick ekdum seedhi: 25 upar likho, neeche 100 mein 25 jodo matlab 125. 25 by 125 hua 1 by 5, aur 1 by 5 hota hai 20 percent!',
            hindiVoice:
              'परीक्षा की सीधी ट्रिक: ऊपर पच्चीस लिखो और नीचे सौ में पच्चीस जोड़कर एक सौ पच्चीस लिखो। पच्चीस बटा एक सौ पच्चीस यानी एक बटा पाँच, और एक बटा पाँच होता है बीस प्रतिशत!',
            englishVoice:
              'Here is the 5-second formula: put 25 on top, and 100 plus 25, which is 125, below. 25 over 125 is one-fifth, which equals 20 percent!',
            visualCue: { equation: '25 / 125 × 100 = 20%', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (B) 20% — Never Tick 25%!',
            boardLines: [
              'Correct Answer: 20%',
              'Trap Alert: Price ↑ 25% ≠ Cut 25%',
              'Bonus: If Price ↓ 20% → Consumption ↑ 25%',
            ],
            highlightPill: 'Tick (B) 20%',
            hinglishVoice:
              'Sahi jawab hai option B, 20 percent! Yaad rakhna, price 25 badhe toh khapat 25 kam nahi hoti, hamesha ek step neeche 20 hoti hai.',
            hindiVoice:
              'सही उत्तर है विकल्प बी, बीस प्रतिशत! याद रखना, दाम पच्चीस प्रतिशत बढ़े तो खपत पच्चीस कम नहीं होती, हमेशा एक कदम नीचे बीस प्रतिशत होती है।',
            englishVoice:
              'Option B, 20 percent is right! Never tick 25 percent—an increase of one-fourth always needs a decrease of one-fifth.',
            visualCue: { equation: 'Answer: 20%', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd1-q2',
        day: 1,
        section: 'Reasoning',
        topic: 'Double-Jump Number Series',
        title: '×2 + 1 Ladder Series — Instant Jump Detection',
        repeatCount: 29,
        yearsAsked: ['2007', '2010', '2013', '2016', '2019', '2022', '2024', '2025'],
        probability2026: '98% Expected',
        solveTimeTraditional: '50 sec',
        solveTimeTrick: '5 sec',
        visualMode: 'number_hops',
        questionText: 'Find the missing number in the series: 5, 11, 23, 47, 95, ?',
        questionTextHi: 'निम्नलिखित श्रृंखला में प्रश्नवाचक चिन्ह (?) के स्थान पर कौन-सी संख्या आएगी: 5, 11, 23, 47, 95, ?',
        options: ['189', '190', '191', '193'],
        optionsHi: ['189', '190', '191', '193'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Ek magic machine hai jo har number ko DOUBLE karke usme 1 chocolate aur mila deti hai. 5 ka double 10, aur 1 joda toh 11!',
        class1AnalogyHi:
          'एक जादुई मशीन हर संख्या को दोगुना करके उसमें 1 जोड़ देती है! 5 का दोगुना 10, और 1 जोड़ा तो 11; ऐसे ही 95 का दोगुना 190, और 1 जोड़ा तो 191!',
        class1AnalogyEnglish:
          'Imagine a magic doubling machine that doubles every number and adds 1 extra candy. Double of 5 is 10, plus 1 gives 11!',
        slowMethodSummary:
          'Calculating differences 6, 12, 24, 48 and adding 96 to 95 takes two steps instead of seeing the direct ×2 + 1 rule.',
        speedTrickTitle: 'Last-Digit Double + 1 Check',
        speedTrickFormula: 'Next = (Current × 2) + 1  |  Last digit: 5×2 + 1 = 1 (ends in 1)',
        sscMindset:
          'SSC sets 190 (just ×2), 189 (×2 − 1), 191 (×2 + 1), and 193 (×2 + 3) all next to each other! Always check the LAST jump AND the unit digit.',
        sscMindsetHi:
          'SSC जानबूझकर 189, 190, 191 और 193 चारों पास-पास रखता है ताकि जल्दी में +1 या −1 की गलती हो जाए। हमेशा आखिरी अंक (unit digit) से चेक करें!',
        examTrap:
          'Students double 95 to 190 and forget the +1, picking Option (B) 190 in a hurry.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Spot the "Almost Double" Jump',
            boardLines: [
              '5 → 11 (nearly double)',
              '11 → 23 (nearly double)',
              '47 → 95 (nearly double)',
            ],
            highlightPill: 'Rule: Double + 1',
            hinglishVoice:
              'Dekhte hi pehchano! 5 se 11, 11 se 23, 47 se 95 — har number pichle wale ke double ke bilkul paas hai!',
            hindiVoice:
              'देखते ही पहचानो! पाँच से ग्यारह, ग्यारह से तेईस, और सैंतालीस से पचानवे — हर संख्या पिछली संख्या के दोगुने के बिल्कुल पास है!',
            englishVoice:
              'Spot it at a glance! 5 to 11, 11 to 23, 47 to 95 — every number is just above double the previous number.',
            visualCue: { labelA: '5 → 11', valueA: '×2 + 1', labelB: '47 → 95', valueB: '×2 + 1' },
          },
          {
            stageLabel: 'Pattern Lock',
            headline: 'Test the Machine on Every Step',
            boardLines: [
              '5 × 2 + 1 = 11',
              '11 × 2 + 1 = 23',
              '23 × 2 + 1 = 47 → 47 × 2 + 1 = 95',
            ],
            highlightPill: 'Pattern Locked',
            hinglishVoice:
              'Check karo: 5 dooni 10 plus 1 gaya 11. 11 dooni 22 plus 1 gaya 23. Matlab har baar gunaa 2 plus 1 chal raha hai.',
            hindiVoice:
              'जाँच करो: पाँच दूनी दस और एक ग्यारह। ग्यारह दूनी बाईस और एक तेईस। हर कदम पर दोगुना करके एक जोड़ा जा रहा है।',
            englishVoice:
              'Check every step: 5 times 2 plus 1 is 11. 11 times 2 plus 1 is 23. Every single jump is times 2 plus 1.',
            visualCue: { equation: 'n → 2n + 1', stepHighlight: 2 },
          },
          {
            stageLabel: '5-Sec Trick',
            headline: 'Unit-Digit Shortcut Saves Time',
            boardLines: [
              '95 × 2 = 190',
              '190 + 1 = 191',
              'Unit digit check: (5×2)+1 ends in 1!',
            ],
            highlightPill: 'Ends in 1 → 191',
            hinglishVoice:
              'Ab 95 ka double 190 aur usme 1 joda toh 191. Option mein sirf 191 ke end mein 1 hai — 3 second mein solve!',
            hindiVoice:
              'अब पचानवे का दोगुना एक सौ नब्बे और उसमें एक जोड़ा तो एक सौ इक्यानवे! केवल विकल्प सी के अंत में एक है, तीन सेकंड में उत्तर तैयार!',
            englishVoice:
              'Now double 95 to get 190, add 1 to get 191. Even faster: 5 times 2 plus 1 ends in 1, and only 191 ends in 1!',
            visualCue: { equation: '95 × 2 + 1 = 191', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (C) 191 — Watch Out for 190!',
            boardLines: [
              'Correct Answer: 191',
              'Trap Alert: 190 misses the +1',
              'Also watch ×2 - 1 series in 2026!',
            ],
            highlightPill: 'Tick (C) 191',
            hinglishVoice:
              'Option C, 191 bilkul sahi hai! Jaldi mein 190 mat tick kar dena. Isi tarah ×2 minus 1 bhi exam mein aata hai.',
            hindiVoice:
              'विकल्प सी, एक सौ इक्यानवे बिल्कुल सही है! जल्दी में एक सौ नब्बे पर टिक मत करना।',
            englishVoice:
              'Option C, 191 is the answer! Don’t fall for the 190 trap by forgetting the plus 1.',
            visualCue: { equation: 'Answer: 191', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd1-q3',
        day: 1,
        section: 'English',
        topic: 'Neither-Nor Verb Agreement',
        title: 'Nearest Boss Rule — 3-Second Grammar Fix',
        repeatCount: 22,
        yearsAsked: ['2009', '2012', '2015', '2018', '2020', '2023', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '30 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'grammar_spotlight',
        questionText:
          'Fill in the blank: Neither the manager nor the employees ___ aware of the revised shift timing.',
        questionTextHi:
          'English Question (हिंदी अर्थ: न तो मैनेजर और न ही कर्मचारी बदले हुए शिफ्ट समय के बारे में जानते थे): Neither the manager nor the employees ___ aware of the revised shift timing.',
        options: ['was', 'is', 'were', 'has been'],
        optionsHi: ['was (एकवचन)', 'is (एकवचन)', 'were (बहुवचन)', 'has been (एकवचन)'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Jab "Neither...nor" aaye, toh blank ke sabse PAAS jo baitha hai wahi boss hota hai! Blank ke paas "employees" (bahut saare log) hai, toh plural verb aayega.',
        class1AnalogyHi:
          'जब वाक्य में "Neither...nor" आए, तो खाली स्थान (blank) के सबसे पास जो शब्द बैठा हो वही बॉस होता है! यहाँ खाली स्थान के पास "employees" (बहुत सारे लोग) है, इसलिए बहुवचन क्रिया "were" आएगी।',
        class1AnalogyEnglish:
          'In a "Neither...nor" sentence, whoever sits CLOSEST to the blank is the boss! Here "employees" (many people) sits next to the blank, so use a plural verb.',
        slowMethodSummary:
          'Translating the sentence into Hindi often confuses students into using singular "was" because "manager" is singular.',
        speedTrickTitle: 'Closest-Neighbor Boss Rule',
        speedTrickFormula: 'Neither A nor B + [Verb matches B only]',
        sscMindset:
          'SSC loves putting a SINGULAR noun first (manager) and PLURAL noun second (employees) — or vice versa — because Hindi speakers instinctively match the first noun!',
        sscMindsetHi:
          'SSC जानबूझकर पहला शब्द एकवचन (manager) और दूसरा बहुवचन (employees) रखता है क्योंकि छात्र पहले शब्द के हिसाब से was लगा देते हैं!',
        examTrap:
          'Do not confuse "Neither...nor" with "Neither of the...". "Neither of" ALWAYS takes a singular verb, while "Neither A nor B" follows B!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Who Sits Closest to the Chair?',
            boardLines: [
              'Neither [manager] nor [employees] ___',
              'Manager = 1 person (far)',
              'Employees = many people (closest!)',
            ],
            highlightPill: 'Boss = employees',
            hinglishVoice:
              'Aasaan niyam samjho! Blank ki kursi ke sabse paas kaun baitha hai? Manager door hai, par employees bilkul paas hain. Jo paas, wahi boss!',
            hindiVoice:
              'खाली जगह की कुर्सी के सबसे पास कौन बैठा है? मैनेजर दूर है, लेकिन कर्मचारी यानी employees बिल्कुल पास हैं। जो सबसे पास, वही बॉस!',
            englishVoice:
              'Imagine musical chairs! Who sits closest to the blank? Manager is far away, employees sits right next to it. Closest noun is the boss!',
            visualCue: { labelA: 'Far Noun', valueA: 'manager (1)', labelB: 'Closest Boss', valueB: 'employees (many)' },
          },
          {
            stageLabel: 'Rule Check',
            headline: 'Ignore the First Subject Completely',
            boardLines: [
              'Rule: Neither A nor B → look only at B',
              'Rule: Either A or B → look only at B',
              'Rule: Not only A but also B → look only at B',
            ],
            highlightPill: 'Match B Only',
            hinglishVoice:
              'Neither nor, Either or, Not only but also — in teeno mein pehle wale ko bhool jao, sirf doosre wale subject ko dekho.',
            hindiVoice:
              'नीदर नॉर, ईदर ऑर, और नॉट ओनली बट ऑल्सो — इन तीनों में पहले नाम को भूल जाओ, सिर्फ दूसरे वाले को देखो।',
            englishVoice:
              'For Neither-nor, Either-or, and Not only-but also, ignore the first noun and match only the second noun.',
            visualCue: { equation: 'nor + employees (Plural) → Plural Verb', stepHighlight: 2 },
          },
          {
            stageLabel: '3-Sec Elimination',
            headline: 'Eliminate All 3 Singular Options',
            boardLines: [
              '(A) was → Singular ❌',
              '(B) is → Singular ❌',
              '(D) has been → Singular ❌',
              '(C) were → Plural ✅',
            ],
            highlightPill: 'Only 1 Plural: were',
            hinglishVoice:
              'Options check karo: was, is, aur has been — teeno singular hain, cut kar do! Akela plural option C "were" bacha!',
            hindiVoice:
              'विकल्प देखो: was, is और has been तीनों एकवचन हैं, इन्हें काट दो! अकेला बहुवचन विकल्प सी "were" बचा है!',
            englishVoice:
              'Check the options: was, is, and has been are all singular, so cut all three! Only option C, were, is plural.',
            visualCue: { equation: 'employees + were', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (C) were — Remember "Neither of" Exception',
            boardLines: [
              'Correct Answer: were',
              'Trap: "Neither of the boys WAS" (singular!)',
              'Zero confusion between the two rules.',
            ],
            highlightPill: 'Tick (C) were',
            hinglishVoice:
              'Sahi jawab hai option C were! Bas ek trap yaad rakhna: agar "Neither of" aaye toh singular verb lagta hai.',
            hindiVoice:
              'सही उत्तर है विकल्प सी "were"! बस याद रखना कि "Neither of" आने पर हमेशा एकवचन क्रिया लगती है।',
            englishVoice:
              'Option C, were is correct! Just remember the twin trap: "Neither of the..." always takes singular, whereas "Neither A nor B" follows B.',
            visualCue: { equation: 'Answer: were', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 2,
    phase: 'Phase 1: Core Repeaters',
    title: 'Time & Work (Chocolate Method) + Opposite Coding',
    subtitle: 'Convert fractions into whole chocolates and master A–Z 27-pairs',
    targetMarks: 16,
    estimatedMinutes: 35,
    focusSections: ['Quant', 'Reasoning'],
    dayGoalHinglish:
      'Time & Work mein kabhi 1/12 + 1/15 mat karna! Chocolate method se har sawal 10 second mein niklega.',
    questions: [
      {
        id: 'd2-q1',
        day: 2,
        section: 'Quant',
        topic: 'Time & Work Leaving Mid-Way',
        title: 'LCM Chocolate Box Trick — Zero Fractions',
        repeatCount: 26,
        yearsAsked: ['2006', '2009', '2013', '2016', '2018', '2021', '2024', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '80 sec',
        solveTimeTrick: '10 sec',
        visualMode: 'chocolate_work',
        questionText:
          'A can complete a piece of work in 12 days and B in 15 days. They work together for 4 days and then A leaves. In how many more days will B finish the remaining work?',
        questionTextHi:
          'A किसी कार्य को 12 दिनों में और B उसे 15 दिनों में पूरा कर सकता है। वे दोनों 4 दिनों तक साथ कार्य करते हैं और फिर A कार्य छोड़कर चला जाता है। शेष कार्य को B कितने और दिनों में पूरा करेगा?',
        options: ['5 days', '6 days', '8 days', '9 days'],
        optionsHi: ['5 दिन', '6 दिन', '8 दिन', '9 दिन'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Maan lo total 60 chocolates ka dibba khatam karna hai! A ek din mein 5 chocolate khata hai, B 4 khata hai. Dono milke roz 9 khate hain. 4 din mein 36 khatam, bachi 24, jo B akele 6 din mein khayega!',
        class1AnalogyHi:
          'मान लो कुल 60 चॉकलेट का डिब्बा खत्म करना है! A एक दिन में 5 चॉकलेट खाता है और B 4 खाता है। दोनों मिलकर रोज़ 9 खाते हैं। 4 दिन में 36 खत्म, बची 24, जिसे B अकेले 6 दिन में खाएगा!',
        class1AnalogyEnglish:
          'Imagine a box of 60 chocolates! A eats 5 per day, B eats 4 per day. Together they eat 9 daily. In 4 days they eat 36, leaving 24 chocolates for B to finish in 6 days!',
        slowMethodSummary:
          'Writing 4 × (1/12 + 1/15) = 4 × 9/60 = 3/5, remaining 2/5, then dividing 2/5 by 1/15 wastes time and invites fraction errors.',
        speedTrickTitle: 'LCM Total Chocolates Method',
        speedTrickFormula: 'Total Work = LCM(12, 15) = 60  |  Rate(A)=5, Rate(B)=4',
        sscMindset:
          'SSC switches the ending phrase between "in how many MORE days" (6) and "in how many TOTAL days" (10), or changes "A leaves after 4 days" to "A leaves 4 days BEFORE completion"!',
        sscMindsetHi:
          'SSC प्रश्न के अंत में "कितने और दिनों में" (6 दिन) और "कुल कितने दिनों में" (10 दिन) बदलकर छात्रों को फँसाता है। कभी-कभी "4 दिन पहले काम छोड़ा" भी देता है!',
        examTrap:
          'Check whether the question asks "in how many MORE days" (6 days) or "TOTAL days" (4 + 6 = 10 days).',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Make a Box of 60 Chocolates (LCM)',
            boardLines: [
              'A finishes in 12 days | B in 15 days',
              'LCM(12, 15) = 60 Chocolates',
              'A eats 60/12 = 5/day | B eats 60/15 = 4/day',
            ],
            highlightPill: '60 Chocolates Total',
            hinglishVoice:
              'Fraction bhool jao! 12 aur 15 ka LCM hua 60. Maan lo 60 chocolates khani hain. A roz 5 khata hai, aur B roz 4 khata hai.',
            hindiVoice:
              'बटे वाले तरीके को भूल जाओ! बारह और पंद्रह का ल.स. साठ हुआ। मान लो साठ चॉकलेट खानी हैं। ए रोज़ पाँच और बी रोज़ चार खाता है।',
            englishVoice:
              'Forget fractions! LCM of 12 and 15 is 60. Imagine 60 chocolates to eat. A eats 5 per day, and B eats 4 per day.',
            visualCue: { labelA: 'A Speed', valueA: '5 / day', labelB: 'B Speed', valueB: '4 / day' },
          },
          {
            stageLabel: '4 Days Together',
            headline: 'Count Eaten & Remaining Chocolates',
            boardLines: [
              'Together speed = 5 + 4 = 9 chocolates/day',
              'In 4 days eaten = 4 × 9 = 36 chocolates',
              'Remaining = 60 - 36 = 24 chocolates',
            ],
            highlightPill: '24 Left',
            hinglishVoice:
              'Dono milke ek din mein 5 plus 4, matlab 9 khate hain. 4 din mein 36 khatam! Ab 60 mein se 36 gayi, toh 24 chocolates bachi.',
            hindiVoice:
              'दोनों मिलकर एक दिन में पाँच और चार, यानी नौ खाते हैं। चार दिन में छत्तीस खत्म! साठ में से छत्तीस गया तो चौबीस चॉकलेट बचीं।',
            englishVoice:
              'Together they eat 5 plus 4, which is 9 per day. In 4 days they eat 36 chocolates, leaving 24 chocolates in the box.',
            visualCue: { equation: '60 - (4 × 9) = 24 left', stepHighlight: 2 },
          },
          {
            stageLabel: '10-Sec Finish',
            headline: 'B Alone Finishes 24 at 4/Day',
            boardLines: [
              'A left the table!',
              'B eats 4 chocolates per day',
              'Days for B = 24 ÷ 4 = 6 days',
            ],
            highlightPill: '24 ÷ 4 = 6 Days',
            hinglishVoice:
              'Ab A chala gaya. Bachi 24 chocolates B ko akele khani hain. B roz 4 khata hai, toh 24 divide by 4, seedha 6 din!',
            hindiVoice:
              'अब ए चला गया। बची हुई चौबीस चॉकलेट बी को अकेले खानी हैं। बी रोज़ चार खाता है, तो चौबीस बटा चार बराबर छह दिन!',
            englishVoice:
              'Now A leaves. B must eat the remaining 24 chocolates alone at 4 per day. 24 divided by 4 equals 6 days!',
            visualCue: { equation: '24 ÷ 4 = 6 days', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (B) 6 Days — Read "More Days" Carefully',
            boardLines: [
              'Correct Answer: 6 days',
              'Trap: Total time is 4 + 6 = 10 days',
              'Question asked "how many more days" → 6!',
            ],
            highlightPill: 'Tick (B) 6 Days',
            hinglishVoice:
              'Option B, 6 days bilkul pakka! Bas aakhri line dhyaan se padhna: more days poocha hai toh 6, total days poocha hota toh 10.',
            hindiVoice:
              'विकल्प बी, छह दिन बिल्कुल सही है! बस आखिरी पंक्ति ध्यान से पढ़ना कि शेष दिन पूछा है या कुल दिन।',
            englishVoice:
              'Option B, 6 days is correct! Always verify whether the prompt asks for remaining days or total days.',
            visualCue: { equation: 'Answer: 6 days', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd2-q2',
        day: 2,
        section: 'Reasoning',
        topic: 'Opposite Letter Coding',
        title: 'Sum-27 Mirror Pairs (A-Z, B-Y, C-X)',
        repeatCount: 25,
        yearsAsked: ['2008', '2011', '2014', '2017', '2020', '2022', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '4 sec',
        visualMode: 'alphabet_ruler',
        questionText:
          'In a certain code language, MASTER is written as NZHGVI. How will CHSL be written in that language?',
        questionTextHi:
          'एक निश्चित कूट भाषा में, MASTER को NZHGVI लिखा जाता है। उसी कूट भाषा में CHSL को कैसे लिखा जाएगा?',
        options: ['XSHO', 'XTHO', 'XSHP', 'YSHO'],
        optionsHi: ['XSHO', 'XTHO', 'XSHP', 'YSHO'],
        correctIndex: 0,
        class1AnalogyHinglish:
          'A se Z tak ki line ko beech se fold kar do! A ke upar Z aayega, B ke upar Y, C ke upar X. Har opposite jodi ka jod hamesha 27 hota hai!',
        class1AnalogyHi:
          'A से Z तक की पट्टी को बीच से मोड़ दो! A के ऊपर Z, B के ऊपर Y और C के ऊपर X आएगा। हर विपरीत जोड़ी का योग हमेशा 27 होता है!',
        class1AnalogyEnglish:
          'Fold the A-to-Z alphabet strip right down the middle! A touches Z, B touches Y, C touches X. Every mirror pair adds up to 27!',
        slowMethodSummary:
          'Writing all 26 letters A to M and N to Z on rough paper wastes precious seconds every shift.',
        speedTrickTitle: 'Story Pairs + Sum = 27 Rule',
        speedTrickFormula: 'C-X (Six), H-S (High School), S-H (High School), L-O (LOVE)',
        sscMindset:
          'In 2023–2025, SSC mixes opposite-pair coding with REVERSE order (last letter coded first) or +1 shift after opposite! Always verify the 1st AND last letter.',
        sscMindsetHi:
          '2023–2025 में SSC विपरीत अक्षर के साथ कभी-कभी अक्षरों को उल्टे क्रम (Reverse) में भी लिखता है। हमेशा पहले और आखिरी दोनों अक्षर मिलाएँ!',
        examTrap:
          'Sometimes SSC reverses the opposite letters (back-to-front). Always check the first and last letter!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Fold the Alphabet Ribbon in Half',
            boardLines: [
              'A(1) ↔ Z(26)  |  1 + 26 = 27',
              'M(13) ↔ N(14) | 13 + 14 = 27',
              'Every opposite pair sums to 27!',
            ],
            highlightPill: 'Pair Sum = 27',
            hinglishVoice:
              'A se Z ribbon ko beech se mod do! Pehla A aur aakhri Z dost hain. M aur N beech ke dost hain. Har jodi ka total 27 hota hai.',
            hindiVoice:
              'ए से ज़ेड की पट्टी को बीच से मोड़ दो! पहला ए और आखिरी ज़ेड दोस्त हैं। हर विपरीत जोड़ी का जोड़ हमेशा सत्ताईस होता है।',
            englishVoice:
              'Fold the alphabet ribbon in half! First letter A pairs with last letter Z. Every opposite pair always adds up to 27.',
            visualCue: { labelA: 'M (13)', valueA: 'N (14)', labelB: 'A (1)', valueB: 'Z (26)' },
          },
          {
            stageLabel: 'Verify MASTER',
            headline: 'Decode MASTER → NZHGVI Using Memory Words',
            boardLines: [
              'M ↔ N (MaN) | A ↔ Z (AZad)',
              'S ↔ H (High School) | T ↔ G (GT Road)',
              'E ↔ V (EVening) | R ↔ I (Indian Railway)',
            ],
            highlightPill: 'All Opposite Pairs!',
            hinglishVoice:
              'Dekho: M-N Man, A-Z Azad, S-H High School, T-G GT Road, E-V Evening, R-I Indian Railway! Saare seedhe opposite letters hain.',
            hindiVoice:
              'मास्टर शब्द देखो: एम-एन मैन, ए-ज़ेड आज़ाद, एस-एच हाई स्कूल, टी-जी जीटी रोड, ई-वी इवनिंग, और आर-आई इंडियन रेलवे — सब सीधे विपरीत अक्षर हैं!',
            englishVoice:
              'Check MASTER: M-N Man, A-Z Azad, S-H High School, T-G GT Road, E-V Evening, R-I Indian Railway. Pure opposite pairs!',
            visualCue: { equation: 'MASTER ↔ NZHGVI', stepHighlight: 2 },
          },
          {
            stageLabel: '4-Sec Solve',
            headline: 'Flip CHSL Letter by Letter',
            boardLines: [
              'C → X (Crux / 27-3=24)',
              'H → S (High School)',
              'S → H | L → O (LOVE)',
            ],
            highlightPill: 'C-H-S-L → X-S-H-O',
            hinglishVoice:
              'Ab CHSL ko flip karo: C ka X, H ka S, S ka H, aur L-O Love se L ka O! Ban gaya X-S-H-O!',
            hindiVoice:
              'अब सी-एच-एस-एल को पलटो: सी का एक्स, एच का एस, एस का एच, और एल का ओ! उत्तर बना एक्स-एस-एच-ओ!',
            englishVoice:
              'Now flip CHSL: C becomes X, H becomes S, S becomes H, and L becomes O from the word LOVE. Result: XSHO!',
            visualCue: { equation: 'CHSL → XSHO', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Check',
            headline: 'Option (A) XSHO — 2-Second First-Last Check',
            boardLines: [
              'Correct Answer: XSHO',
              'Pro Tip: Check C→X & L→O first to cut options',
              'Memorize LOVE, AZAD, GT ROAD, SHIRT!',
            ],
            highlightPill: 'Tick (A) XSHO',
            hinglishVoice:
              'Option A XSHO ekdum correct! Exam mein sirf pehla aur aakhri letter check karke hi aadhe options cut jaate hain.',
            hindiVoice:
              'विकल्प ए बिल्कुल सही है! परीक्षा में सिर्फ पहला और आखिरी अक्षर देखकर ही आधे विकल्प कट जाते हैं।',
            englishVoice:
              'Option A, XSHO is right! Checking just the first and last letters eliminates wrong options in two seconds.',
            visualCue: { equation: 'Answer: XSHO', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 3,
    phase: 'Phase 1: Core Repeaters',
    title: 'Algebra (x + 1/x) Powers & Conditional Grammar',
    subtitle: 'Solve cubic algebra in 5 seconds and master "Had + V3" conditionals',
    targetMarks: 16,
    estimatedMinutes: 35,
    focusSections: ['Quant', 'English'],
    dayGoalHinglish:
      'Algebra ka x + 1/x SSC ka sabse pyara sawal hai — bina x nikale seedhe cube aur square nikalna seekho.',
    questions: [
      {
        id: 'd3-q1',
        day: 3,
        section: 'Quant',
        topic: 'Algebra Power Jump',
        title: 'Cube Shortcut: k³ − 3k Without Finding x',
        repeatCount: 28,
        yearsAsked: ['2007', '2010', '2012', '2015', '2018', '2020', '2023', '2025'],
        probability2026: '98% Expected',
        solveTimeTraditional: '70 sec',
        solveTimeTrick: '4 sec',
        visualMode: 'algebra_scale',
        questionText: 'If x + 1/x = 5, then what is the value of x³ + 1/x³?',
        questionTextHi: 'यदि x + 1/x = 5 है, तो x³ + 1/x³ का मान क्या होगा?',
        options: ['125', '110', '115', '140'],
        optionsHi: ['125', '110', '115', '140'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Socho number 5 ek superhero hai. Power 3 pe jaane ke liye superhero apna CUBE (5×5×5 = 125) banata hai, par tax mein apna 3 guna (3×5 = 15) chhod deta hai. Bacha 110!',
        class1AnalogyHi:
          'सोचो संख्या 5 एक सुपरहीरो है। पावर 3 पर जाने के लिए वह अपना घन (5×5×5 = 125) बनाता है, और टैक्स में अपना 3 गुना (3×5 = 15) घटा देता है। बचा 110!',
        class1AnalogyEnglish:
          'Think of 5 as a hero climbing to Level 3. First take its cube (125), then pay a small "3 times hero" tax (3×5 = 15). You land right on 110!',
        slowMethodSummary:
          'Writing (x + 1/x)³ = x³ + 1/x³ + 3(x)(1/x)(x + 1/x) every time wastes 45 seconds.',
        speedTrickTitle: 'Cube Minus 3K Formula',
        speedTrickFormula: 'If x + 1/x = k  →  x² + 1/x² = k² − 2  |  x³ + 1/x³ = k³ − 3k',
        sscMindset:
          'SSC twists this in 2024–2026 by giving x² − 5x + 1 = 0 (just divide by x to get x + 1/x = 5!) or asking x⁶ + 1/x⁶ (do square first, then cube!).',
        sscMindsetHi:
          'SSC अब इसी सवाल को x² − 5x + 1 = 0 लिखकर घुमाता है — बस पूरे समीकरण को x से भाग देने पर वापस x + 1/x = 5 ही बन जाता है!',
        examTrap:
          'If the question gives MINUS (x − 1/x = k), you MUST ADD: k³ + 3k! Never subtract when minus is given.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Hero Number k = 5 Wants Level 3',
            boardLines: [
              'Given: x + 1/x = 5 (here k = 5)',
              'Need: x³ + 1/x³ (Level 3 Power)',
              'Never try to solve for x alone!',
            ],
            highlightPill: 'k = 5',
            hinglishVoice:
              'Kabhi bhi x ki value nikalne mat baithna! Yahan hamara hero number k barabar 5 hai, aur hume power 3 tak pahunchna hai.',
            hindiVoice:
              'कभी भी x का मान अलग से निकालने मत बैठना! यहाँ हमारी मुख्य संख्या पाँच है, और हमें तीन घात तक पहुँचना है।',
            englishVoice:
              'Never waste time solving for x! Our hero number k is 5, and we just need to jump to power 3.',
            visualCue: { labelA: 'Input k', valueA: '5', labelB: 'Target Power', valueB: 'Cube (3)' },
          },
          {
            stageLabel: 'Plus-Minus Rule',
            headline: 'Opposite Sign Rule: + Gives −',
            boardLines: [
              'Plus (+) given → Subtract (−) tax',
              'Square Jump: k² − 2',
              'Cube Jump: k³ − 3k',
            ],
            highlightPill: 'k³ − 3k',
            hinglishVoice:
              'Yaad rakhne ka mast rule: Agar sawal mein PLUS diya hai toh jawab mein MINUS karna hai. Cube ke liye formula hai k cube minus 3k!',
            hindiVoice:
              'याद रखने का आसान नियम: अगर प्रश्न में प्लस दिया है, तो ट्रिक में माइनस करना है। घन के लिए सूत्र है k घन माइनस 3k!',
            englishVoice:
              'Remember the opposite-sign rule: Plus in the question means Minus in the shortcut. For cubes, use k cubed minus 3k!',
            visualCue: { equation: 'k³ − 3k', stepHighlight: 2 },
          },
          {
            stageLabel: '4-Sec Calculation',
            headline: 'Plug k = 5 Into k³ − 3k',
            boardLines: [
              '5³ = 5 × 5 × 5 = 125',
              '3 × 5 = 15',
              '125 − 15 = 110',
            ],
            highlightPill: '125 − 15 = 110',
            hinglishVoice:
              'Ab 5 rakho: 5 ka cube 125. Usme se 3 panje 15 ghataya. 125 minus 15 hua 110! Bas 4 second lage!',
            hindiVoice:
              'अब पाँच रखो: पाँच का घन एक सौ पच्चीस। उसमें से तीन पंचे पंद्रह घटाया। एक सौ पच्चीस माइनस पंद्रह बराबर एक सौ दस!',
            englishVoice:
              'Plug in 5: 5 cubed is 125. Subtract 3 times 5, which is 15. 125 minus 15 equals 110 in four seconds!',
            visualCue: { equation: '125 − 15 = 110', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (B) 110 — Watch Out for 125 & 140!',
            boardLines: [
              'Correct Answer: 110',
              'Trap: 125 + 15 = 140 (that is for x − 1/x = 5)',
              'Bonus: Square x² + 1/x² = 25 − 2 = 23',
            ],
            highlightPill: 'Tick (B) 110',
            hinglishVoice:
              'Option B 110 bilkul sahi hai! Agar sawal mein x minus 1 by x hota, tab 125 plus 15, matlab 140 aata.',
            hindiVoice:
              'विकल्प बी, एक सौ दस बिल्कुल सही है! अगर सवाल में माइनस होता, तब उत्तर एक सौ चालीस आता।',
            englishVoice:
              'Option B, 110 is right! Notice 140 is the trap answer if the question had a minus sign.',
            visualCue: { equation: 'Answer: 110', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd3-q2',
        day: 3,
        section: 'English',
        topic: 'Third Conditional Formula',
        title: 'Had + V3 Pairs ONLY With Would Have + V3',
        repeatCount: 21,
        yearsAsked: ['2010', '2013', '2016', '2018', '2021', '2023', '2025'],
        probability2026: '94% Expected',
        solveTimeTraditional: '30 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'grammar_spotlight',
        questionText: 'Complete the sentence: Had she worked harder, she ___ the examination.',
        questionTextHi:
          'English Question (हिंदी अर्थ: यदि उसने अधिक मेहनत की होती, तो वह परीक्षा पास कर चुकी होती): Had she worked harder, she ___ the examination.',
        options: ['would pass', 'will pass', 'would have passed', 'had passed'],
        optionsHi: ['would pass', 'will pass', 'would have passed', 'had passed'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Ye dosti ki jodi hai! Agar pehle part mein "Had + V3" dikhe, toh doosre part mein hamesha "would have + V3" hi aata hai — kabhi alag nahi hote.',
        class1AnalogyHi:
          'यह पक्की जोड़ी है! जब पहले भाग में "Had + V3" दिखे, तो दूसरे भाग में हमेशा "would have + V3" ही आता है।',
        class1AnalogyEnglish:
          'Think of it as a matching shoe pair! Left shoe "Had + V3" always pairs ONLY with right shoe "would have + V3".',
        slowMethodSummary:
          'Guessing by sound leads many students to pick "would pass" (which pairs with V2, not Had + V3).',
        speedTrickTitle: '3-Conditional Lock Table',
        speedTrickFormula: 'If/Had + V3  ↔  would have + V3',
        sscMindset:
          'SSC hides "If" by inverting "If she had worked" into "Had she worked" — both follow the exact same Had + V3 → would have + V3 rule!',
        sscMindsetHi:
          'SSC जानबूझकर "If she had worked" को छिपाकर "Had she worked" लिखता है — दोनों का नियम एक ही है: would have + V3!',
        examTrap:
          'Never put "would have" inside the IF/HAD clause! Only put it in the result clause.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Matching Best-Friend Pair',
            boardLines: [
              'Left Side: "Had she worked" (Had + V3)',
              'Right Side: Needs its best friend!',
              'Had + V3 ↔ would have + V3',
            ],
            highlightPill: 'Had + V3 Pair',
            hinglishVoice:
              'Ye do pakke dost hain! Left side mein Had worked dikha, matlab Had plus V3. Iska pakka dost hai would have plus V3!',
            hindiVoice:
              'ये दोनों पक्के दोस्त हैं! बाईं तरफ "Had worked" यानी Had और क्रिया का तीसरा रूप है, तो दाईं तरफ हमेशा "would have" आएगा!',
            englishVoice:
              'These two are lifelong best friends! Left side has "Had worked", which is Had plus V3, so the right side MUST be "would have" plus V3!',
            visualCue: { labelA: 'Left Clause', valueA: 'Had + V3', labelB: 'Right Clause', valueB: 'would have + V3' },
          },
          {
            stageLabel: 'All 3 Conditionals',
            headline: 'Memorize All 3 SSC Pairs in 10 Sec',
            boardLines: [
              '1) V1/V5 → will + V1',
              '2) V2 / were → would + V1',
              '3) Had + V3 → would have + V3',
            ],
            highlightPill: '3 Golden Pairs',
            hinglishVoice:
              'Teeno level dekho: V1 ke saath will, V2 ke saath would, aur Had V3 ke saath would have V3! Ekdam simple ladder hai.',
            hindiVoice:
              'तीनों नियम याद रखें: V1 के साथ will, V2 के साथ would, और Had V3 के साथ would have V3 आता है।',
            englishVoice:
              'Three simple rungs: Present pairs with will, Past V2 pairs with would, and Had V3 pairs with would have V3.',
            visualCue: { equation: 'Had + V3  →  would have + V3', stepHighlight: 2 },
          },
          {
            stageLabel: '3-Sec Scan',
            headline: 'Scan Options for "would have + V3"',
            boardLines: [
              '(A) would pass → Missing "have" ❌',
              '(B) will pass → Wrong tense ❌',
              '(C) would have passed → Exact match ✅',
            ],
            highlightPill: 'Option (C) Exact Match',
            hinglishVoice:
              'Options mein sirf ek jagah "would have passed" likha hai. Aankh band karke option C lagao!',
            hindiVoice:
              'विकल्पों में केवल एक जगह "would have passed" लिखा है। तुरंत विकल्प सी चुनें!',
            englishVoice:
              'Scan the four options: only option C has "would have passed". Zero doubt, click C immediately!',
            visualCue: { equation: 'would have passed ✅', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (C) would have passed',
            boardLines: [
              'Correct Answer: would have passed',
              'Trap: "would pass" only goes with "If she worked"',
              'Guaranteed 2 marks in Error Spotting too!',
            ],
            highlightPill: 'Tick (C) would have passed',
            hinglishVoice:
              'Option C bilkul sahi! Error spotting mein bhi agar Had plus V3 ke saath would pass likha mile toh turant galti pakad lena.',
            hindiVoice:
              'विकल्प सी बिल्कुल सही है! Error Spotting में भी यही जोड़ी पूछी जाती है।',
            englishVoice:
              'Option C is right! In error spotting too, whenever you see Had + V3 paired with plain "would + V1", you found the error!',
            visualCue: { equation: 'Answer: would have passed', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 4,
    phase: 'Phase 1: Core Repeaters',
    title: 'Markup-Discount Profit + 3-Sec Active/Passive',
    subtitle: 'Successive net profit formula and helping-verb elimination',
    targetMarks: 14,
    estimatedMinutes: 30,
    focusSections: ['Quant', 'English'],
    dayGoalHinglish:
      'Shopkeeper wale sawal aur Active-Passive milke 8+ marks dete hain — aaj dono ka 5-second formula seekho.',
    questions: [
      {
        id: 'd4-q1',
        day: 4,
        section: 'Quant',
        topic: 'Markup & Discount Profit',
        title: 'x + y + xy/100 Tag Trick',
        repeatCount: 24,
        yearsAsked: ['2007', '2011', '2014', '2016', '2019', '2022', '2024', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '55 sec',
        solveTimeTrick: '6 sec',
        visualMode: 'profit_tag',
        questionText:
          'A shopkeeper marks his goods 40% above the cost price and allows a discount of 25% on the marked price. Find his net profit percentage.',
        questionTextHi:
          'एक दुकानदार अपनी वस्तुओं का मूल्य क्रय मूल्य से 40% अधिक अंकित करता है और अंकित मूल्य पर 25% की छूट देता है। उसका शुद्ध लाभ प्रतिशत ज्ञात कीजिए।',
        options: ['15%', '10%', '5%', '8%'],
        optionsHi: ['15%', '10%', '5%', '8%'],
        correctIndex: 2,
        class1AnalogyHinglish:
          '₹100 ka khilona tha. Dukandar ne ₹40 badha ke ₹140 ka sticker chipkaya. Phir ₹140 ka 25% (ek chauthai = ₹35) chhoot di. ₹140 minus ₹35 = ₹105 mein becha, matlab ₹5 ka fayda!',
        class1AnalogyHi:
          'मान लो खिलौना ₹100 का था। दुकानदार ने ₹40 बढ़ाकर ₹140 का स्टीकर चिपकाया। फिर ₹140 पर 25% (चौथाई = ₹35) छूट दी। ₹140 − ₹35 = ₹105 में बिका, यानी 5% लाभ!',
        class1AnalogyEnglish:
          'A toy costs ₹100. The seller puts a ₹140 tag (+40%). Then gives 1/4th discount off ₹140, which is ₹35 off! Sold for ₹105 — a clean ₹5 profit!',
        slowMethodSummary:
          'Calculating 0.75 × 1.40 × CP manually is slower than the 1-line successive formula.',
        speedTrickTitle: 'Successive Net % Formula',
        speedTrickFormula: 'Net % = (+M) − D − (M × D)/100',
        sscMindset:
          'SSC sets Option (A) as 15% (40 − 25) to trap rushed students! Also watch for the Dishonest Weight twist: giving 800g instead of 1000g adds a +25% (200/800) gain.',
        sscMindsetHi:
          'SSC जानबूझकर Option (A) 15% (40 − 25) रखता है। बेईमान दुकानदार वाले सवाल (1000g की जगह 800g तौलना) में भी यही 200/800 = 25% लाभ जुड़ता है!',
        examTrap:
          'Beginners subtract 40 - 25 = 15% and tick Option (A)! Discount applies on the HIGHER ₹140 price, not ₹100.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: '₹100 Toy → ₹140 Sticker → 1/4th Off',
            boardLines: [
              'Cost Price (CP) = ₹100',
              'Sticker Price (MP) = ₹140 (+40%)',
              'Discount = 25% (1/4 of 140 = ₹35)',
            ],
            highlightPill: 'Discount = ₹35',
            hinglishVoice:
              'Maan lo saman 100 ka hai. 40 percent badhaya toh sticker 140 ka lag gaya. Ab 25 percent discount matlab 140 ka chautha hissa 35 rupaye kam kar do.',
            hindiVoice:
              'मान लो सामान सौ रुपये का है। चालीस प्रतिशत बढ़ाकर स्टीकर एक सौ चालीस का लगाया। अब पच्चीस प्रतिशत छूट यानी एक सौ चालीस का चौथाई पैंतीस रुपये कम कर दो।',
            englishVoice:
              'Suppose the item costs 100 rupees. Mark it up 40 percent to 140. A 25 percent discount is one-fourth of 140, which is 35 off.',
            visualCue: { labelA: 'Sticker MP', valueA: '₹140', labelB: 'Discount', valueB: '-₹35' },
          },
          {
            stageLabel: 'Selling Price',
            headline: '140 − 35 = ₹105 Selling Price',
            boardLines: [
              'Selling Price = 140 − 35 = ₹105',
              'Profit = ₹105 − ₹100 = ₹5',
              'Since base is ₹100 → 5% Profit!',
            ],
            highlightPill: 'Sold at ₹105',
            hinglishVoice:
              '140 mein se 35 ghataya toh 105 mein bika! 100 ki cheez 105 mein biki, seedha 5 percent profit!',
            hindiVoice:
              'एक सौ चालीस में से पैंतीस घटाया तो एक सौ पाँच में बिका! सौ की चीज़ एक सौ पाँच में बिकी, सीधा पाँच प्रतिशत लाभ!',
            englishVoice:
              '140 minus 35 equals 105! Bought for 100 and sold for 105 — that is a straight 5 percent profit.',
            visualCue: { equation: '140 - 35 = 105 (+5%)', stepHighlight: 2 },
          },
          {
            stageLabel: '6-Sec Formula',
            headline: 'Even Faster: +M − D − (MD)/100',
            boardLines: [
              'M = +40, D = −25',
              'Net = 40 − 25 − (40 × 25)/100',
              '= 15 − 1000/100 = 15 − 10 = +5%',
            ],
            highlightPill: '15 − 10 = +5%',
            hinglishVoice:
              'Aur tez dekho: 40 minus 25 hua 15. Phir 40 guna 25 hota hai 1000, 100 se kata toh 10. 15 minus 10 barabar 5 percent!',
            hindiVoice:
              'और तेज़ ट्रिक देखें: चालीस माइनस पच्चीस हुआ पंद्रह। फिर चालीस गुना पच्चीस बटा सौ हुआ दस। पंद्रह माइनस दस बराबर पाँच प्रतिशत!',
            englishVoice:
              'Even faster with the formula: 40 minus 25 is 15. Then 40 times 25 over 100 is 10. 15 minus 10 equals 5 percent!',
            visualCue: { equation: '40 − 25 − 10 = 5%', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Trap',
            headline: 'Option (C) 5% — Avoid the 15% Trap!',
            boardLines: [
              'Correct Answer: 5% Profit',
              'Trap: 40 − 25 = 15% ignores the extra 10%',
              'Plus result = Profit, Minus result = Loss!',
            ],
            highlightPill: 'Tick (C) 5%',
            hinglishVoice:
              'Option C 5 percent bilkul sahi! 40 minus 25 karke 15 kabhi mat tick karna, wo exam ka sabse bada jaal hai.',
            hindiVoice:
              'विकल्प सी, पाँच प्रतिशत बिल्कुल सही है! चालीस माइनस पच्चीस करके पंद्रह कभी मत लगाना।',
            englishVoice:
              'Option C, 5 percent is right! Never subtract directly to pick 15 percent — that is the classic trap.',
            visualCue: { equation: 'Answer: 5%', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd4-q2',
        day: 4,
        section: 'English',
        topic: 'Active-Passive Verb Tag',
        title: 'Never Read the Whole Sentence — Match Verb Only',
        repeatCount: 27,
        yearsAsked: ['2006', '2009', '2012', '2015', '2018', '2021', '2024', '2025'],
        probability2026: '97% Expected',
        solveTimeTraditional: '35 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'grammar_spotlight',
        questionText: 'Change into Passive Voice: "The police caught the thief."',
        questionTextHi:
          'English Passive Voice (हिंदी अर्थ: पुलिस ने चोर को पकड़ा): "The police caught the thief."',
        options: [
          'The thief is caught by the police.',
          'The thief was being caught by the police.',
          'The thief was caught by the police.',
          'The thief had been caught by the police.',
        ],
        optionsHi: [
          'The thief is caught by the police.',
          'The thief was being caught by the police.',
          'The thief was caught by the police.',
          'The thief had been caught by the police.',
        ],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Active se Passive mein sirf VERB ka kapda badalta hai, time (tense) nahi! "Caught" Past Simple (V2) hai, toh passive mein sirf "was/were + V3" dhundho!',
        class1AnalogyHi:
          'Active से Passive बनाते समय कभी Tense नहीं बदलता! यहाँ "caught" भूतकाल (V2) है, इसलिए विकल्पों में सिर्फ "was/were + caught" ढूँढो!',
        class1AnalogyEnglish:
          'Changing voice never changes the tense! "Caught" is simple past (V2), so look ONLY for "was/were + caught" in the options!',
        slowMethodSummary:
          'Reading all 4 full sentences word-by-word wastes 30 seconds on an easy 3-second mark.',
        speedTrickTitle: 'V2 → was/were + V3 Instant Filter',
        speedTrickFormula: 'V1 → is/am/are + V3  |  V2 → was/were + V3  |  V-ing → + being',
        sscMindset:
          'SSC includes 3 options with almost identical words, changing ONLY the helping verb (is / was being / was / had been). Always scan the helping verb FIRST.',
        sscMindsetHi:
          'SSC चारों विकल्पों के शब्द एक जैसे रखता है और सिर्फ सहायक क्रिया (is / was being / was / had been) बदलता है। हमेशा पहले verb देखें!',
        examTrap:
          'Option (B) "was being caught" adds "being", which ONLY belongs to continuous tense ("was catching").',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Look ONLY at the Action Word (Verb)',
            boardLines: [
              'Sentence: The police [caught] the thief.',
              'Verb = caught (Past V2)',
              'No "ing", no "had", no "is"!',
            ],
            highlightPill: 'Verb = V2 (Past)',
            hinglishVoice:
              'Pura sentence mat padho! Sirf kaam wala shabd dekho: caught. Ye V2 past form hai, isme koi ing ya had nahi hai.',
            hindiVoice:
              'पूरा वाक्य मत पढ़ो! सिर्फ क्रिया देखो: caught। यह भूतकाल का दूसरा रूप है, इसमें कोई ing या had नहीं है।',
            englishVoice:
              'Don’t read the full sentence! Look only at the action word: caught. It is simple past V2 with no -ing and no had.',
            visualCue: { labelA: 'Active Verb', valueA: 'caught (V2)', labelB: 'Need Passive', valueB: 'was/were + V3' },
          },
          {
            stageLabel: 'Option Filter',
            headline: 'Eliminate Wrong Tenses in 2 Seconds',
            boardLines: [
              '(A) is caught → Present ❌',
              '(B) was being caught → Has "being" ❌',
              '(D) had been caught → Has "had" ❌',
            ],
            highlightPill: '3 Options Cut!',
            hinglishVoice:
              'Option A mein "is" hai — present, cut! B mein "being" hai par sawal mein ing nahi — cut! D mein "had" kahan se aaya — cut!',
            hindiVoice:
              'विकल्प ए में is है, काटो! बी में being है जो प्रश्न में नहीं है, काटो! डी में had भी नहीं चलेगा, काटो!',
            englishVoice:
              'Option A uses present "is" — cut! B adds "being" without -ing — cut! D invents "had" — cut!',
            visualCue: { equation: 'Cut is / being / had', stepHighlight: 2 },
          },
          {
            stageLabel: '3-Sec Lock',
            headline: 'Option (C) "was caught" Matches 100%',
            boardLines: [
              'Rule: V2  →  was / were + V3',
              'caught (V2)  →  was caught',
              'Subject & Object swap positions cleanly',
            ],
            highlightPill: 'was caught ✅',
            hinglishVoice:
              'Akela Option C bacha: The thief was caught by the police. Bas V2 ko was plus V3 mein badla aur 2 marks jeb mein!',
            hindiVoice:
              'अकेला विकल्प सी बचा: The thief was caught by the police। बस तीन सेकंड में दो नंबर पक्के!',
            englishVoice:
              'Only Option C remains: "The thief was caught by the police." V2 becomes was plus V3 — two easy marks!',
            visualCue: { equation: 'caught → was caught', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Cheat Code',
            headline: 'Option (C) — Keep This 3-Line Cheat Sheet',
            boardLines: [
              'Correct Answer: Option (C)',
              'V1 → is/am/are + V3  |  V2 → was/were + V3',
              'V-ing → + being  |  has/have/had → + been',
            ],
            highlightPill: 'Tick (C)',
            hinglishVoice:
              'Option C sahi hai! Ye teen rules yaad rakho: ing mein being, has-have-had mein been, aur V2 mein was ya were!',
            hindiVoice:
              'विकल्प सी सही है! बस याद रखें: ing में being, has-have-had में been, और V2 में was या were लगता है!',
            englishVoice:
              'Option C is right! Keep that cheat code: -ing adds being, has/have/had adds been, and V2 uses was or were!',
            visualCue: { equation: 'Answer: Option (C)', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 5,
    phase: 'Phase 1: Core Repeaters',
    title: 'Syllogism Venn Circles + Polity Must-Know Articles',
    subtitle: 'Solve All/Some reasoning with 2 circles and lock Article 14–32',
    targetMarks: 16,
    estimatedMinutes: 35,
    focusSections: ['Reasoning', 'General Awareness'],
    dayGoalHinglish:
      'Day 5 ke baad aap Phase 1 (80+ core repeating marks) complete kar lenge! Syllogism aur Polity articles kabhi galat nahi honge.',
    questions: [
      {
        id: 'd5-q1',
        day: 5,
        section: 'Reasoning',
        topic: 'Syllogism Venn Logic',
        title: '2-Circle Rule: Positive Statements Never Prove "No"',
        repeatCount: 23,
        yearsAsked: ['2008', '2012', '2015', '2017', '2019', '2022', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '6 sec',
        visualMode: 'venn_circles',
        questionText:
          'Statements: 1. All pens are books. 2. Some books are pencils. Conclusions: I. Some pens are pencils. II. Some books are pens.',
        questionTextHi:
          'कथन: 1. सभी पेन किताबें हैं। 2. कुछ किताबें पेंसिल हैं। निष्कर्ष: I. कुछ पेन पेंसिल हैं। II. कुछ किताबें पेन हैं।',
        options: [
          'Only conclusion I follows',
          'Only conclusion II follows',
          'Both I and II follow',
          'Neither I nor II follows',
        ],
        optionsHi: [
          'केवल निष्कर्ष I अनुसरण करता है',
          'केवल निष्कर्ष II अनुसरण करता है',
          'I और II दोनों अनुसरण करते हैं',
          'न तो I और न ही II अनुसरण करता है',
        ],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Pen ka chhota gola Books ke bade gole ke ANDAR hai! Pencil ka gola Books ko chhoota hai, par Pen ko chhoo bhi sakta hai ya door bhi reh sakta hai — isliye Pen-Pencil pakka nahi, par "Kuch Books Pen hain" 100% pakka hai!',
        class1AnalogyHi:
          'पेन का छोटा गोला किताबों के बड़े गोले के अंदर है! पेंसिल का गोला किताबों को छूता है, लेकिन पेन को छुए यह पक्का नहीं। पर किताबों का जो हिस्सा पेन ने घेरा है, उससे "कुछ किताबें पेन हैं" 100% पक्का है!',
        class1AnalogyEnglish:
          'Put a small Pens circle INSIDE a big Books circle. The Pencils circle touches Books, so it might NOT touch Pens! Thus Pens-Pencils is uncertain, while "Some Books are Pens" is 100% guaranteed.',
        slowMethodSummary:
          'Drawing multiple possibility diagrams wastes time when checking basic "All A are B → Some B are A".',
        speedTrickTitle: 'Inside-Out Circle Rule',
        speedTrickFormula: 'If All A are B → Some B are A is ALWAYS TRUE',
        sscMindset:
          'SSC tricks students who think "Some books are pencils" connects Pens to Pencils! Also watch for Either-Or cases when both "Some" and "No" appear.',
        sscMindsetHi:
          'SSC यह सोचकर भ्रमित करता है कि किताब और पेंसिल जुड़े हैं तो पेन और पेंसिल भी जुड़े होंगे! याद रखें: संदिग्ध रिश्ता हमेशा गलत होता है।',
        examTrap:
          'Seeing Pencils touch Books does NOT mean Pencils touch Pens. Never assume an unstated link!',
        scenes: [
          {
            stageLabel: 'Simple Circles',
            headline: 'Put Small Pen Box Inside Big Book Box',
            boardLines: [
              '1. All Pens are Books → [Pens] inside [Books]',
              '2. Some Books are Pencils → Pencils touches Books edge',
              'Pens & Pencils have NO direct link!',
            ],
            highlightPill: 'Pens ⊂ Books',
            hinglishVoice:
              'Seedha diagram banao! Saare Pen, Books ke bade gole ke andar hain. Ab Pencil ka gola sirf Books ko chhoota hai, Pen se uski koi jaan-pehchan nahi.',
            hindiVoice:
              'सरल चित्र बनाओ! सारे पेन, किताब के बड़े गोले के अंदर हैं। पेंसिल का गोला सिर्फ किताब को छूता है, पेन से उसका कोई पक्का रिश्ता नहीं है।',
            englishVoice:
              'Draw simple circles! Put Pens inside the big Books circle. Pencils only touches the Books border—it has no guaranteed link with Pens.',
            visualCue: { labelA: 'Inner Circle', valueA: 'Pens', labelB: 'Outer Circle', valueB: 'Books' },
          },
          {
            stageLabel: 'Check Conclusion I',
            headline: 'Test I: "Some pens are pencils"',
            boardLines: [
              'Does Pencil HAVE to touch Pen? NO!',
              'Uncertain connection = FALSE in Syllogism',
              'Conclusion I ❌ Rejected',
            ],
            highlightPill: 'I is Uncertain ❌',
            hinglishVoice:
              'Conclusion 1 kehta hai kuch Pen, Pencil hain. Zaroori nahi! Ho sakta hai Pencil door ho. Syllogism mein "shayad" matlab GALAT.',
            hindiVoice:
              'निष्कर्ष एक कहता है कि कुछ पेन पेंसिल हैं। यह पक्का नहीं है! और न्याय निगमन में "शायद" हमेशा गलत माना जाता है।',
            englishVoice:
              'Conclusion 1 says some pens are pencils. Not guaranteed! In syllogism, "maybe" always means False.',
            visualCue: { equation: 'Pen ↔ Pencil = Uncertain ❌', stepHighlight: 2 },
          },
          {
            stageLabel: 'Check Conclusion II',
            headline: 'Test II: "Some books are pens"',
            boardLines: [
              'Pens sit inside Books',
              'So that portion of Books IS Pens!',
              'All A are B ⇒ Some B are A ✅ ALWAYS TRUE',
            ],
            highlightPill: 'II is 100% True ✅',
            hinglishVoice:
              'Conclusion 2 kehta hai kuch Books, Pen hain. Bilkul sahi! Kyunki bade Books gole ka jitna hissa Pen ne ghera hai, wo Books bhi toh Pen hain!',
            hindiVoice:
              'निष्कर्ष दो कहता है कुछ किताबें पेन हैं। यह सौ प्रतिशत सही है क्योंकि किताबों के गोले का जो हिस्सा पेन ने घेरा है, वह दोनों है!',
            englishVoice:
              'Conclusion 2 says some books are pens. 100 percent true! Because the space inside Books occupied by Pens belongs to both!',
            visualCue: { equation: 'All A are B ⇒ Some B are A ✅', stepHighlight: 3 },
          },
          {
            stageLabel: 'Answer & Rule',
            headline: 'Option (B) Only Conclusion II Follows',
            boardLines: [
              'Correct Answer: Only II follows',
              'Golden Rule: Positive statements → never negative conclusion',
              'All A are B always implies Some A are B & Some B are A.',
            ],
            highlightPill: 'Tick (B)',
            hinglishVoice:
              'Option B sahi hai! Ye rule gath bandh lo: All A are B diya ho, toh Some B are A hamesha sahi hota hai.',
            hindiVoice:
              'विकल्प बी बिल्कुल सही है! नियम पक्का कर लें: "सभी A, B हैं" से "कुछ B, A हैं" हमेशा सत्य होता है।',
            englishVoice:
              'Option B is correct! Lock this rule: "All A are B" always guarantees "Some B are A".',
            visualCue: { equation: 'Answer: Only II', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd5-q2',
        day: 5,
        section: 'General Awareness',
        topic: 'Fundamental Rights Articles',
        title: '14 to 32 Article Story — Never Forget Article 17',
        repeatCount: 25,
        yearsAsked: ['2006', '2009', '2013', '2016', '2019', '2021', '2023', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '20 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'gk_memory_card',
        questionText:
          'Which Article of the Indian Constitution abolishes "Untouchability" and forbids its practice in any form?',
        questionTextHi:
          'भारतीय संविधान का कौन-सा अनुच्छेद "अस्पृश्यता" (छुआछूत) को समाप्त करता है और किसी भी रूप में इसके आचरण को प्रतिबंधित करता है?',
        options: ['Article 14', 'Article 16', 'Article 17', 'Article 19'],
        optionsHi: ['अनुच्छेद 14', 'अनुच्छेद 16', 'अनुच्छेद 17', 'अनुच्छेद 19'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Number 17 ko "KHATRA" (17 = Khatra) se yaad rakho! Chhuachhoot (Untouchability) samaj ke liye KHATRA hai, isliye Article 17 ne ise khatam kiya!',
        class1AnalogyHi:
          'नंबर 17 (सत्रह) को "खतरा" से याद रखो! छुआछूत समाज के लिए खतरा है, इसलिए अनुच्छेद 17 ने इसे पूरी तरह समाप्त कर दिया!',
        class1AnalogyEnglish:
          'Link 17 with "Seventeen = Clean Equality" and "17 = Khatra (Danger)" in Hindi! Untouchability is a danger to society, abolished by Article 17.',
        slowMethodSummary:
          'Cramming all 395 Articles randomly causes mix-ups between 14, 15, 16, 17, and 18.',
        speedTrickTitle: '14-15-16-17-18 Equality Ladder',
        speedTrickFormula: '14 Law | 15 No Discrim | 16 Jobs | 17 Untouchability | 18 Titles',
        sscMindset:
          'SSC rotates Articles 14, 15, 16, 17, 18, 21A, and 32 across shifts! Know the exact difference: 15 = no discrimination, 17 = untouchability.',
        sscMindsetHi:
          'SSC हर शिफ्ट में अनुच्छेद 14 से 32 के बीच ही प्रश्न घुमाता है। 15 (भेदभाव निषेध) और 17 (अस्पृश्यता अंत) का अंतर पक्का रखें!',
        examTrap:
          'Students often confuse Article 15 (no caste/religion discrimination) with Article 17 (abolition of untouchability).',
        scenes: [
          {
            stageLabel: 'Memory Hook',
            headline: '17 = "Khatra" Rhyme Lock',
            boardLines: [
              '17 (Satrah) rhymes with Khatra!',
              'Untouchability = Khatra to Equality',
              'Article 17 = Abolition of Untouchability',
            ],
            highlightPill: '17 = Satrah / Khatra',
            hinglishVoice:
              'Aasaan rhyme banao: Satrah matlab Khatra! Chhuachhoot samaj ke liye khatra hai, isliye Article 17 ne use band kiya.',
            hindiVoice:
              'आसान तुकबंदी याद रखो: सत्रह मतलब खतरा! छुआछूत समाज के लिए खतरा है, इसलिए अनुच्छेद सत्रह ने इसे खत्म किया।',
            englishVoice:
              'Use a simple memory rhyme: 17 in Hindi is Satrah, which rhymes with Khatra (danger) — Article 17 bans the danger of untouchability!',
            visualCue: { labelA: 'Article 17', valueA: 'No Untouchability', labelB: 'Article 18', valueB: 'No Titles' },
          },
          {
            stageLabel: '5-Article Ladder',
            headline: 'Right to Equality (Articles 14–18)',
            boardLines: [
              'Art 14: Equal before Law',
              'Art 15: No Religion/Caste/Sex bias',
              'Art 16: Equal Govt Jobs | Art 17: Untouchability',
            ],
            highlightPill: '14-15-16-17-18',
            hinglishVoice:
              'Paanchon ek line mein: 14 Kanoon, 15 Bhedbhav band, 16 Naukri barabar, 17 Chhuachhoot khatam, aur 18 Maharaja jaise Titles band!',
            hindiVoice:
              'पाँचों एक क्रम में: चौदह कानून, पंद्रह भेदभाव बंद, सोलह सरकारी नौकरी में समानता, सत्रह छुआछूत अंत, और अठारह उपाधियों का अंत!',
            englishVoice:
              'Learn all five in order: 14 Law, 15 No discrimination, 16 Equal jobs, 17 Untouchability banned, 18 No titles.',
            visualCue: { equation: '14 Law · 15 Bias · 16 Jobs · 17 Ban', stepHighlight: 2 },
          },
          {
            stageLabel: 'Bonus 2026 Picks',
            headline: '3 More Articles Asked Every Year',
            boardLines: [
              'Art 21A: Right to Education (86th Amend)',
              'Art 32: Heart & Soul (Ambedkar)',
              'Art 40: Village Panchayats',
            ],
            highlightPill: 'Art 21A · 32 · 40',
            hinglishVoice:
              'Inke saath 3 bonus articles yaad rakho: 21A Shiksha ka adhikar, 32 Samvidhan ki aatma, aur 40 Gram Panchayat!',
            hindiVoice:
              'तीन और पक्के अनुच्छेद: इक्कीस ए शिक्षा का अधिकार, बत्तीस संवैधानिक उपचार, और चालीस ग्राम पंचायत!',
            englishVoice:
              'Pair it with 3 bonus repeaters: 21A Education, 32 Constitutional Remedies, and 40 Village Panchayats!',
            visualCue: { equation: 'Art 17 · Art 21A · Art 32', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) Article 17',
            boardLines: [
              'Correct Answer: Article 17',
              'Art 14 = Law | Art 16 = Jobs | Art 19 = Freedom of Speech',
              'Phase 1 Complete! 80+ Core Marks Locked.',
            ],
            highlightPill: 'Tick (C) Article 17',
            hinglishVoice:
              'Option C Article 17 bilkul sahi hai! Mubaraq ho, aapne Phase 1 ke top 5 din poore kar liye!',
            hindiVoice:
              'विकल्प सी, अनुच्छेद सत्रह बिल्कुल सही है! बधाई हो, आपने पहले चरण के पाँच दिन पूरे कर लिए!',
            englishVoice:
              'Option C, Article 17 is correct! Congratulations on completing Phase 1 of the 15-day sprint.',
            visualCue: { equation: 'Answer: Article 17', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 6,
    phase: 'Phase 2: High-Yield Speed',
    title: 'Circle Chord & Triangle Incenter Geometry',
    subtitle: '2-second geometry theorems that repeat in every Tier-1 shift',
    targetMarks: 14,
    estimatedMinutes: 35,
    focusSections: ['Quant'],
    dayGoalHinglish:
      'Advance Maths se darna band karo! Geometry ke sirf 4 chhote theorems har shift mein number dilate hain.',
    questions: [
      {
        id: 'd6-q1',
        day: 6,
        section: 'Quant',
        topic: 'Intersecting Chords Theorem',
        title: 'AP × PB = CP × PD — Balance Seesaw Trick',
        repeatCount: 21,
        yearsAsked: ['2009', '2012', '2015', '2018', '2020', '2022', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '4 sec',
        visualMode: 'circle_chord',
        questionText:
          'Two chords AB and CD of a circle intersect inside the circle at point P. If AP = 6 cm, PB = 4 cm, and CP = 3 cm, find the length of PD.',
        questionTextHi:
          'एक वृत्त की दो जीवाएँ AB और CD वृत्त के अंदर बिंदु P पर प्रतिच्छेद करती हैं। यदि AP = 6 सेमी, PB = 4 सेमी, और CP = 3 सेमी है, तो PD की लंबाई ज्ञात कीजिए।',
        options: ['6 cm', '8 cm', '9 cm', '12 cm'],
        optionsHi: ['6 सेमी', '8 सेमी', '9 सेमी', '12 सेमी'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Circle ke andar do dandi cross kar rahi hain! Ek dandi ke dono tukdon ka gunaa (6×4 = 24), doosri dandi ke dono tukdon ke gunaa (3×PD) ke barabar hona chahiye!',
        class1AnalogyHi:
          'वृत्त के अंदर दो डंडियाँ आपस में क्रॉस कर रही हैं! पहली डंडी के दोनों टुकड़ों का गुणा (6×4 = 24), दूसरी डंडी के दोनों टुकड़ों के गुणा (3×PD) के बराबर होना चाहिए!',
        class1AnalogyEnglish:
          'Imagine two sticks crossing inside a ring! Multiply the two pieces of stick 1 (6×4 = 24). Stick 2 pieces must also multiply to 24!',
        slowMethodSummary:
          'Trying to prove similar triangles ΔAPC ~ ΔDPB during the exam wastes 40 seconds.',
        speedTrickTitle: 'Cross-Stick Product Rule',
        speedTrickFormula: 'Piece 1 × Piece 2 = Piece 3 × Piece 4  (AP × PB = CP × PD)',
        sscMindset:
          'SSC gives AB = 10 cm and AP = 6 cm instead of directly giving PB = 4 cm! Always subtract (10 − 6 = 4) when full chord length AB is given.',
        sscMindsetHi:
          'SSC कभी-कभी PB = 4 देने के बजाय पूरी जीवा AB = 10 सेमी और AP = 6 सेमी देता है! ध्यान रखें: पहले 10 − 6 = 4 निकालना होगा।',
        examTrap:
          'Students sometimes ADD pieces (6 + 4 = 3 + PD → 7) instead of MULTIPLYING them!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Two Crossing Sticks Inside a Circle',
            boardLines: [
              'Stick AB cut into: 6 cm & 4 cm',
              'Stick CD cut into: 3 cm & PD',
              'Multiply pieces of each stick!',
            ],
            highlightPill: 'Multiply Both Sides',
            hinglishVoice:
              'Ek circle ke andar do dandi X bana ke cut rahi hain. Pehli dandi ke tukde hain 6 aur 4. Doosri ke hain 3 aur PD.',
            hindiVoice:
              'एक वृत्त के अंदर दो डंडियाँ X बनाकर कट रही हैं। पहली डंडी के टुकड़े छह और चार हैं। दूसरी के तीन और पी-डी हैं।',
            englishVoice:
              'Two sticks cross inside a circle forming an X. Stick one splits into 6 and 4. Stick two splits into 3 and PD.',
            visualCue: { labelA: 'Stick AB', valueA: '6 × 4', labelB: 'Stick CD', valueB: '3 × PD' },
          },
          {
            stageLabel: '4-Sec Equation',
            headline: '6 × 4 = 3 × PD',
            boardLines: [
              '6 × 4 = 24',
              '3 × PD = 24',
              'PD = 24 ÷ 3 = 8 cm',
            ],
            highlightPill: 'PD = 8 cm',
            hinglishVoice:
              'Bas dono taraf gunaa barabar karo! 6 chauke 24. Toh 3 mein kya gunaa karein ki 24 aaye? 3 atthe 24! Answer 8 cm!',
            hindiVoice:
              'दोनों तरफ गुणा बराबर रखो! छह चौके चौबीस। तो तीन में क्या गुणा करें कि चौबीस आए? तीन अट्ठे चौबीस! उत्तर आठ सेंटीमीटर!',
            englishVoice:
              'Set both products equal! 6 times 4 is 24. Now 3 times what equals 24? 3 times 8! So PD is 8 cm.',
            visualCue: { equation: '24 ÷ 3 = 8 cm', stepHighlight: 2 },
          },
          {
            stageLabel: 'Bonus Tangent Case',
            headline: 'What If They Meet Outside? Same Formula!',
            boardLines: [
              'Outside meeting: PA × PB = PC × PD',
              'Tangent PT & Secant PAB: PT² = PA × PB',
              'Measure EVERY piece from meeting point P!',
            ],
            highlightPill: 'Always from Point P',
            hinglishVoice:
              'Agar ye dono dandi circle ke BAHAR milein, tab bhi wahi trick: saari doori milne wale point P se naapna!',
            hindiVoice:
              'अगर ये जीवाएँ वृत्त के बाहर मिलें, तब भी यही ट्रिक लगती है: बस सारी दूरी मिलन बिंदु P से नापें!',
            englishVoice:
              'Even if they meet outside the circle, the same rule holds: always measure both lengths from the intersection point P!',
            visualCue: { equation: 'PA × PB = PC × PD', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 8 cm — Never Add Pieces!',
            boardLines: [
              'Correct Answer: 8 cm',
              'Trap: Do not add 6 + 4 = 3 + PD',
              'Saved 40 seconds in Geometry!',
            ],
            highlightPill: 'Tick (B) 8 cm',
            hinglishVoice:
              'Option B 8 cm bilkul sahi! Kabhi jodna mat, hamesha dono tukdon ka gunaa barabar rakhna hai.',
            hindiVoice:
              'विकल्प बी, आठ सेंटीमीटर बिल्कुल सही है! कभी जोड़ें नहीं, हमेशा टुकड़ों का गुणा बराबर रखें।',
            englishVoice:
              'Option B, 8 cm is right! Always multiply the segments, never add them.',
            visualCue: { equation: 'Answer: 8 cm', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd6-q2',
        day: 6,
        section: 'Quant',
        topic: 'Triangle Incenter Angle',
        title: '90° + Top/2 — Instant Incenter Trick',
        repeatCount: 20,
        yearsAsked: ['2010', '2013', '2016', '2018', '2021', '2023', '2024', '2025'],
        probability2026: '94% Expected',
        solveTimeTraditional: '50 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'triangle_triplet',
        questionText:
          'In triangle ABC, the internal angle bisectors of ∠B and ∠C meet at point I (Incenter). If ∠A = 70°, find ∠BIC.',
        questionTextHi:
          'त्रिभुज ABC में, ∠B और ∠C के आंतरिक कोण समद्विभाजक बिंदु I (अंतःकेंद्र) पर मिलते हैं। यदि ∠A = 70° है, तो ∠BIC का मान ज्ञात कीजिए।',
        options: ['110°', '125°', '140°', '105°'],
        optionsHi: ['110°', '125°', '140°', '105°'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Triangle ki chhat (∠A = 70°) ka AADHA karo = 35°. Bas usme 90° jod do! 90 + 35 = 125°. Andar wala angle hamesha 90 + aadha hota hai!',
        class1AnalogyHi:
          'त्रिभुज के ऊपर वाले कोण (∠A = 70°) का आधा करो = 35°। बस उसमें 90° जोड़ दो! 90 + 35 = 125°। अंतःकेंद्र हमेशा 90 + आधा होता है!',
        class1AnalogyEnglish:
          'Take HALF of the roof angle (70° ÷ 2 = 35°) and add it to 90°! 90 + 35 = 125°. Inside angle bisectors always give 90 + half!',
        slowMethodSummary:
          'Writing ∠B + ∠C = 180 - 70 = 110, dividing by 2 = 55, subtracting from 180 = 125 takes 4 steps.',
        speedTrickTitle: '90 + Half-Roof Shortcut',
        speedTrickFormula: 'Internal ∠BIC = 90° + ∠A/2  |  External = 90° − ∠A/2',
        sscMindset:
          'SSC puts ALL THREE center answers in the options: 110° (Orthocenter 180−A), 125° (Incenter 90+A/2), and 140° (Circumcenter 2A)! Read the center word carefully.',
        sscMindsetHi:
          'SSC विकल्पों में तीनों केंद्रों के उत्तर रखता है: 110° (लंबकेंद्र), 125° (अंतःकेंद्र), और 140° (परिकेंद्र)! प्रश्न में नाम ध्यान से पढ़ें।',
        examTrap:
          'If question asks for CIRCUMCENTER (not incenter), ∠BOC = 2 × ∠A = 140°! Check the center name first.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Cut Roof Angle 70° in Half',
            boardLines: [
              'Roof Angle ∠A = 70°',
              'Half of 70° = 35°',
              'Add to 90° for Incenter I',
            ],
            highlightPill: '70 ÷ 2 = 35°',
            hinglishVoice:
              'Triangle ki chhat pe 70 degree baitha hai. Iska aadha karo: 70 ka aadha 35. Ab 90 mein 35 jod do!',
            hindiVoice:
              'त्रिभुज की चोटी पर सत्तर डिग्री बैठा है। इसका आधा करो: पैंतीस डिग्री। अब नब्बे में पैंतीस जोड़ दो!',
            englishVoice:
              'The roof angle A is 70 degrees. Cut it in half to get 35. Now add 35 to 90!',
            visualCue: { labelA: 'Roof ∠A', valueA: '70°', labelB: 'Half Roof', valueB: '35°' },
          },
          {
            stageLabel: '3-Sec Math',
            headline: '90° + 35° = 125°',
            boardLines: [
              'Internal bisectors (Incenter): 90° + A/2',
              '90° + 35° = 125°',
              'If External bisectors: 90° − 35° = 55°',
            ],
            highlightPill: '90 + 35 = 125°',
            hinglishVoice:
              '90 plus 35 hua 125 degree! Agar bisector triangle ke bahar milein, toh 90 minus 35 karna hota hai.',
            hindiVoice:
              'नब्बे प्लस पैंतीस हुआ एक सौ पच्चीस डिग्री! अगर समद्विभाजक बाहर मिलें तो नब्बे में से पैंतीस घटाते हैं।',
            englishVoice:
              '90 plus 35 equals 125 degrees! If the bisectors meet outside the triangle, subtract 35 from 90 instead.',
            visualCue: { equation: '90° + 70°/2 = 125°', stepHighlight: 2 },
          },
          {
            stageLabel: '3 Centers Map',
            headline: 'Don’t Mix Up the 3 Centers!',
            boardLines: [
              'Incenter (Bisectors) → 90° + A/2 = 125°',
              'Circumcenter → 2 × A = 140°',
              'Orthocenter → 180° − A = 110°',
            ],
            highlightPill: 'Know All 3!',
            hinglishVoice:
              'Teeno center yaad rakho: Incenter mein 90 plus A/2, Circumcenter mein double 140, aur Orthocenter mein 180 minus A matlab 110!',
            hindiVoice:
              'तीनों केंद्र याद रखें: अंतःकेंद्र में नब्बे प्लस आधा, परिकेंद्र में दोगुना एक सौ चालीस, और लंबकेंद्र में एक सौ अस्सी माइनस ए!',
            englishVoice:
              'Compare all three centers: Incenter is 90 + A/2, Circumcenter is double A, and Orthocenter is 180 minus A!',
            visualCue: { equation: 'In: 125° | Circum: 140° | Ortho: 110°', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 125°',
            boardLines: [
              'Correct Answer: 125°',
              'Solved mentally in 3 seconds!',
            ],
            highlightPill: 'Tick (B) 125°',
            hinglishVoice:
              'Option B 125 degree bilkul sahi hai! Bina pen uthaye 3 second mein jawab nikla.',
            hindiVoice:
              'विकल्प बी, एक सौ पच्चीस डिग्री बिल्कुल सही है!',
            englishVoice:
              'Option B, 125 degrees is right — solved mentally in three seconds!',
            visualCue: { equation: 'Answer: 125°', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 7,
    phase: 'Phase 2: High-Yield Speed',
    title: 'Trigonometry Magic Tricks (Value Put & Twin = 2)',
    subtitle: 'Crack scary sin/cos powers in 3 seconds using value putting',
    targetMarks: 14,
    estimatedMinutes: 30,
    focusSections: ['Quant'],
    dayGoalHinglish:
      'Trigonometry mein θ=45° aur "sin + cosec = 2" wale sawal har saal aate hain — dono ko 3 second mein uda do.',
    questions: [
      {
        id: 'd7-q1',
        day: 7,
        section: 'Quant',
        topic: 'Trigo Reciprocal Sum = 2',
        title: 'sin θ + cosec θ = 2 → Power 1000 Bhi 2 Hi Hoga!',
        repeatCount: 23,
        yearsAsked: ['2009', '2012', '2015', '2017', '2020', '2022', '2024', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '55 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'trigo_angle',
        questionText:
          'If sin θ + cosec θ = 2, then what is the value of sin¹⁰⁰θ + cosec¹⁰⁰θ?',
        questionTextHi:
          'यदि sin θ + cosec θ = 2 है, तो sin¹⁰⁰θ + cosec¹⁰⁰θ का मान क्या होगा?',
        options: ['1', '2', '100', '0'],
        optionsHi: ['1', '2', '100', '0'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Duniya mein sirf EK number hai jisko uske ulte mein jodne par 2 aata hai: 1 + 1 = 2! Ab 1 ke upar chahe 100 power lagao ya 1 lakh, 1 hamesha 1 hi rehta hai! Toh 1 + 1 = 2!',
        class1AnalogyHi:
          'दुनिया में केवल एक संख्या है जिसे उसके उलटे में जोड़ने पर 2 आता है: 1 + 1 = 2! अब 1 की घात चाहे 100 हो या 1000, 1 हमेशा 1 ही रहता है। इसलिए 1 + 1 = 2!',
        class1AnalogyEnglish:
          'Only ONE number plus its reciprocal equals 2: 1 + 1 = 2! Raising 1 to power 100 still gives 1. So 1 + 1 is ALWAYS 2!',
        slowMethodSummary:
          'Making a quadratic sin²θ - 2sinθ + 1 = 0 wastes time on a 2-second question.',
        speedTrickTitle: 'Always-1 Identity Lock',
        speedTrickFormula: 'If sin θ + cosec θ = 2  ⇒  sin θ = 1, cosec θ = 1  ⇒  Any Power Sum = 2',
        sscMindset:
          'SSC writes huge scary powers like sin²⁰²⁶θ + cosec²⁰²⁶θ just to scare students! Or swaps + for − in the question so 1 − 1 = 0.',
        sscMindsetHi:
          'SSC छात्रों को डराने के लिए घात में 100 या 2026 लिख देता है! बस बीच का + या − चिह्न ध्यान से देखें।',
        examTrap:
          'Watch out for MINUS in the question! If it asks sin¹⁰⁰θ − cosec¹⁰⁰θ, then 1 − 1 = 0!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: '1 + 1 = 2 — The Only Possibility!',
            boardLines: [
              'cosec θ is just 1 / sin θ',
              'Number + (1 / Number) = 2',
              'Only possible when Number = 1!',
            ],
            highlightPill: 'sin θ = 1',
            hinglishVoice:
              'Bilkul seedha hisaab hai! Kis number mein uska ulta jodne se 2 aata hai? Sirf 1 plus 1 barabar 2! Matlab sin theta pakka 1 hai.',
            hindiVoice:
              'बिल्कुल सीधा हिसाब है! किस संख्या में उसका उलटा जोड़ने पर दो आता है? केवल एक प्लस एक बराबर दो! यानी sin थीटा पक्का एक है।',
            englishVoice:
              'Simple math logic! Which number added to its reciprocal equals 2? Only 1 plus 1! So sin theta must be 1.',
            visualCue: { labelA: 'sin θ', valueA: '1', labelB: 'cosec θ', valueB: '1' },
          },
          {
            stageLabel: 'Power Immunity',
            headline: '1 Raised to ANY Power Stays 1',
            boardLines: [
              '1¹⁰⁰ = 1 × 1 × 1 ... = 1',
              '1¹⁰⁰ + 1¹⁰⁰ = 1 + 1 = 2',
              'Same for tan θ + cot θ = 2 or cos θ + sec θ = 2!',
            ],
            highlightPill: '1¹⁰⁰ + 1¹⁰⁰ = 2',
            hinglishVoice:
              'Ab 1 ki power 100 ho ya 1 crore, wo 1 hi rehta hai! Toh 1 plus 1 wapas 2 aayega. Tan-cot ya cos-sec mein bhi yahi answer aata hai.',
            hindiVoice:
              'अब एक की घात सौ हो या एक करोड़, वह एक ही रहता है! तो एक प्लस एक वापस दो आएगा।',
            englishVoice:
              '1 raised to power 100 is still 1! So 1 plus 1 equals 2. Works identically for tan + cot = 2 or cos + sec = 2!',
            visualCue: { equation: '1¹⁰⁰ + 1¹⁰⁰ = 2', stepHighlight: 2 },
          },
          {
            stageLabel: 'Trap Check',
            headline: 'Check Plus vs Minus in the Question',
            boardLines: [
              'sin¹⁰⁰θ + cosec¹⁰⁰θ = 1 + 1 = 2',
              'If minus: sin¹⁰⁰θ − cosec¹⁰⁰θ = 1 − 1 = 0',
              'Also works for x + 1/x = 2 in Algebra!',
            ],
            highlightPill: '+ gives 2 | − gives 0',
            hinglishVoice:
              'Bas aakhri nishaan dekh lena: beech mein PLUS hai toh 2, aur agar MINUS pooch le toh 1 minus 1 zero!',
            hindiVoice:
              'बस बीच का चिह्न देख लें: प्लस है तो उत्तर दो, और माइनस पूछ ले तो उत्तर शून्य!',
            englishVoice:
              'Just double-check the sign in the question: plus gives 2, and minus gives 0!',
            visualCue: { equation: 'Answer: 2', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 2 — 2 Seconds Flat!',
            boardLines: [
              'Correct Answer: 2',
              'Zero calculation needed!',
            ],
            highlightPill: 'Tick (B) 2',
            hinglishVoice:
              'Option B, 2 bilkul sahi jawab hai! Dekhte hi 2 second mein tick karo.',
            hindiVoice:
              'विकल्प बी, दो बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B, 2 is right! Answer in two seconds flat.',
            visualCue: { equation: 'Answer: 2', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd7-q2',
        day: 7,
        section: 'Quant',
        topic: 'Trigonometry Ratio Substitution',
        title: 'Direct Plug: tan θ = 3/4 ⇒ sin = 3, cos = 4',
        repeatCount: 20,
        yearsAsked: ['2008', '2011', '2014', '2017', '2019', '2022', '2024', '2025'],
        probability2026: '93% Expected',
        solveTimeTraditional: '60 sec',
        solveTimeTrick: '5 sec',
        visualMode: 'trigo_angle',
        questionText: 'If tan θ = 3/4, find the value of (4 sin θ − cos θ) / (4 sin θ + cos θ).',
        questionTextHi: 'यदि tan θ = 3/4 है, तो (4 sin θ − cos θ) / (4 sin θ + cos θ) का मान ज्ञात कीजिए।',
        options: ['1/3', '1/2', '2/3', '3/4'],
        optionsHi: ['1/3', '1/2', '2/3', '3/4'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Jab upar aur neeche sin-cos ki power BARABAR (homogeneous) ho, toh hypotenuse nikalne ki zaroorat hi nahi! tan = sin/cos hota hai, toh seedha sin = 3 aur cos = 4 rakh do!',
        class1AnalogyHi:
          'जब अंश और हर में sin-cos की घात बराबर हो, तो कर्ण (hypotenuse) निकालने की ज़रूरत नहीं! tan = sin/cos होता है, इसलिए सीधा sin = 3 और cos = 4 रख दो!',
        class1AnalogyEnglish:
          'Since top and bottom have matching powers of sin and cos, skip the triangle! Write tan = sin/cos = 3/4, and plug sin = 3, cos = 4 directly!',
        slowMethodSummary:
          'Drawing a 3-4-5 right triangle, finding sin=3/5 and cos=4/5, and cancelling 5 from denominators wastes 45 seconds.',
        speedTrickTitle: 'Direct sin/cos Plug (No Hypotenuse)',
        speedTrickFormula: 'tan θ = a/b  ⇒  Put sin θ = a, cos θ = b in homogeneous ratios',
        sscMindset:
          'SSC writes 5 tan θ = 4 or 3 cot θ = 2 to add one tiny step — simply move the number to the other side (tan θ = 4/5) and plug directly!',
        sscMindsetHi:
          'SSC कभी-कभी 4 tan θ = 3 लिख देता है — बस 4 को नीचे भेजकर tan θ = 3/4 बना लें और सीधा मान रख दें!',
        examTrap:
          'Only skip hypotenuse when ALL terms top and bottom have the same degree (no bare "+ 1" without sin/cos).',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'tan θ = sin θ / cos θ = 3 / 4',
            boardLines: [
              'Every term has power 1 (sin or cos)',
              'Hypotenuse (5) cancels out top & bottom!',
              'Directly put: sin θ = 3, cos θ = 4',
            ],
            highlightPill: 'sin=3, cos=4',
            hinglishVoice:
              'Triangle mat banao! Jab upar aur neeche sab jagah sin ya cos ho, toh hypotenuse 5 cut jaata hai. Seedha sin ko 3 aur cos ko 4 maan lo!',
            hindiVoice:
              'त्रिभुज मत बनाओ! ऊपर और नीचे हर जगह sin या cos है, इसलिए कर्ण आपस में कट जाएगा। सीधा sin को तीन और cos को चार मान लो!',
            englishVoice:
              'Don’t draw a triangle! Because every term has sin or cos, the hypotenuse cancels out. Just plug in sin = 3 and cos = 4!',
            visualCue: { labelA: 'sin θ', valueA: '3', labelB: 'cos θ', valueB: '4' },
          },
          {
            stageLabel: '5-Sec Plug',
            headline: 'Put 3 and 4 Into the Fraction',
            boardLines: [
              'Top: 4(3) − 4 = 12 − 4 = 8',
              'Bottom: 4(3) + 4 = 12 + 4 = 16',
              'Fraction: 8 / 16 = 1/2',
            ],
            highlightPill: '8 / 16 = 1/2',
            hinglishVoice:
              'Ab rakh ke dekho: upar 4 tiya 12 minus 4 barabar 8. Neeche 12 plus 4 barabar 16. 8 by 16 hua 1 by 2!',
            hindiVoice:
              'मान रखकर देखो: ऊपर चार तिया बारह माइनस चार बराबर आठ। नीचे बारह प्लस चार बराबर सोलह। आठ बटा सोलह यानी एक बटा दो!',
            englishVoice:
              'Plug them in: top is 4 times 3 minus 4 equals 8. Bottom is 12 plus 4 equals 16. 8 over 16 simplifies to 1/2!',
            visualCue: { equation: '(12 − 4) / (12 + 4) = 1/2', stepHighlight: 2 },
          },
          {
            stageLabel: 'Safety Check',
            headline: 'When NOT to Skip Hypotenuse?',
            boardLines: [
              'Safe ✅: (sin + cos) / (sin − cos)',
              'Safe ✅: (sin² + cos²) / (sin·cos)',
              'Need 5 ❌: sin θ + 1 (has bare number 1)',
            ],
            highlightPill: 'Check Same Power',
            hinglishVoice:
              'Ek chhota rule: agar kisi question mein bina sin-cos ke akela "+ 1" likha ho, sirf tab 3-4-5 triangle banana. Warna direct rakhna!',
            hindiVoice:
              'एक छोटा नियम: अगर प्रश्न में बिना sin-cos के अकेला "+ 1" लिखा हो, तभी 3-4-5 त्रिभुज बनाएँ। वरना सीधा मान रखें!',
            englishVoice:
              'One safety check: only draw the 3-4-5 triangle if there is a bare constant like "+ 1". Otherwise plug directly!',
            visualCue: { equation: '8/16 = 1/2', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 1/2',
            boardLines: [
              'Correct Answer: 1/2',
              'Solved in 5 seconds!',
            ],
            highlightPill: 'Tick (B) 1/2',
            hinglishVoice:
              'Option B, 1 by 2 bilkul sahi hai! Is trick se aapka ek minute bachega.',
            hindiVoice:
              'विकल्प बी, एक बटा दो बिल्कुल सही है!',
            englishVoice:
              'Option B, 1/2 is right! That shortcut saves nearly a full minute.',
            visualCue: { equation: 'Answer: 1/2', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 8,
    phase: 'Phase 2: High-Yield Speed',
    title: 'Compound Interest Difference & Doubling Trick',
    subtitle: '2-year CI-SI difference in one line & exponential doubling',
    targetMarks: 12,
    estimatedMinutes: 30,
    focusSections: ['Quant'],
    dayGoalHinglish:
      'CI ke bade-bade formulas chhodo! Aaj ke dono tricks se 2 saal ka difference aur guna-hone wale sawal 5 second mein banenge.',
    questions: [
      {
        id: 'd8-q1',
        day: 8,
        section: 'Quant',
        topic: 'CI vs SI 2-Year Difference',
        title: 'Diff = P(R/100)² — Interest on Interest Only!',
        repeatCount: 22,
        yearsAsked: ['2007', '2010', '2014', '2017', '2019', '2021', '2023', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '60 sec',
        solveTimeTrick: '5 sec',
        visualMode: 'ci_tree',
        questionText:
          'The difference between Compound Interest and Simple Interest on a certain sum of money at 10% per annum for 2 years is ₹65. Find the Principal sum.',
        questionTextHi:
          'एक निश्चित धनराशि पर 10% वार्षिक ब्याज की दर से 2 वर्षों के लिए चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर ₹65 है। मूलधन ज्ञात कीजिए।',
        options: ['₹5,500', '₹6,000', '₹6,500', '₹7,000'],
        optionsHi: ['₹5,500', '₹6,000', '₹6,500', '₹7,000'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Pehle saal dono interest same hote hain! Doosre saal CI mein bas pehle saal ke byaaj par ek chhota byaaj aur milta hai. Matlab 10% ka 10% = 1% hi ₹65 hai! Jab 1% = ₹65, toh 100% = ₹6,500!',
        class1AnalogyHi:
          'पहले वर्ष दोनों ब्याज समान होते हैं! दूसरे वर्ष चक्रवृद्धि ब्याज में बस पहले वर्ष के ब्याज पर ब्याज मिलता है: 10% का 10% = 1%। यदि 1% = ₹65 है, तो 100% मूलधन = ₹6,500!',
        class1AnalogyEnglish:
          'Year 1 interest is identical! In Year 2, CI only adds interest on Year 1 interest: 10% of 10% = 1%! If 1% is ₹65, then 100% is ₹6,500!',
        slowMethodSummary:
          'Writing P[(1+R/100)² - 1] - (P×R×2)/100 = 65 creates ugly brackets.',
        speedTrickTitle: 'R²/100 % Rule',
        speedTrickFormula: '2-Yr CI − SI = P × (R/100)²  |  Or (R²/100)% of P',
        sscMindset:
          'SSC also asks this in reverse (Principal ₹6,500 & Diff ₹65 given → find Rate R!) or uses "half-yearly" compounding for 1 year (1 year half-yearly = 2 cycles at R/2!).',
        sscMindsetHi:
          'SSC इसे उलटकर दर (Rate R%) भी पूछता है, या "1 वर्ष के लिए छमाही (Half-yearly)" लिख देता है — छमाही में भी 2 चक्र होते हैं, बस दर आधी हो जाती है!',
        examTrap:
          'This direct formula is for 2 YEARS only. For 3 years, multiply by (3 + R/100)!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Difference Is Just 10% of 10% = 1%',
            boardLines: [
              'Year 1 SI = 10% | Year 1 CI = 10% (Same!)',
              'Year 2 Extra in CI = 10% of Year 1 (10%)',
              '10% × 10% = 1% difference!',
            ],
            highlightPill: 'Diff = 1% of P',
            hinglishVoice:
              'Aasaan logic dekho! Pehle saal toh dono barabar hote hain. Doosre saal CI sirf pehle saal ke 10 percent par 10 percent aur leta hai — matlab 1 percent!',
            hindiVoice:
              'पहले साल दोनों ब्याज बराबर होते हैं। दूसरे साल चक्रवृद्धि ब्याज केवल पहले साल के दस प्रतिशत पर दस प्रतिशत अतिरिक्त लेता है — यानी एक प्रतिशत!',
            englishVoice:
              'Simple logic! Year 1 is identical. In Year 2, the extra CI is simply 10 percent of 10 percent, which is 1 percent of the money!',
            visualCue: { labelA: 'CI - SI %', valueA: '1%', labelB: 'Value', valueB: '₹65' },
          },
          {
            stageLabel: '5-Sec Scale',
            headline: 'If 1% = ₹65, Then 100% = ₹6,500!',
            boardLines: [
              '1% of Principal = ₹65',
              'Multiply both sides by 100',
              '100% Principal = ₹6,500',
            ],
            highlightPill: '₹6,500 Instant!',
            hinglishVoice:
              'Jab 1 percent 65 rupaye hai, toh 100 percent kitna hoga? Bas do zero chipka do — 6,500!',
            hindiVoice:
              'जब एक प्रतिशत पैंसठ रुपये है, तो सौ प्रतिशत कितना होगा? बस दो शून्य लगा दो — छह हजार पाँच सौ रुपये!',
            englishVoice:
              'If 1 percent equals 65, just add two zeros to find 100 percent: 6,500!',
            visualCue: { equation: '65 × 100 = ₹6,500', stepHighlight: 2 },
          },
          {
            stageLabel: 'Universal Formula',
            headline: 'Works for Any Rate R',
            boardLines: [
              'Formula: Diff = P × (R/100)²',
              '65 = P × (10/100)² = P / 100',
              'P = 65 × 100 = ₹6,500',
            ],
            highlightPill: 'P(R/100)²',
            hinglishVoice:
              'Koi bhi rate ho, bas P into R by 100 ka square lagao! 10 by 100 hua 1 by 10, square hua 1 by 100, seedha 6,500.',
            hindiVoice:
              'कोई भी दर हो, बस मूलधन गुना दर बटा सौ का वर्ग लगाएं और पांच सेकंड में उत्तर पाएं।',
            englishVoice:
              'For any rate R, use P times (R/100) squared. With 10%, it is P over 100 equals 65, giving 6,500.',
            visualCue: { equation: '65 = P × (1/10)²', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) ₹6,500',
            boardLines: [
              'Correct Answer: ₹6,500',
              '3-Year Bonus: Diff = P(R/100)² × (3 + R/100)',
            ],
            highlightPill: 'Tick (C) ₹6,500',
            hinglishVoice:
              'Option C 6,500 bilkul sahi! Bina kisi lambe bracket ke 5 second mein jawab aa gaya.',
            hindiVoice:
              'विकल्प सी, छह हजार पाँच सौ रुपये बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 6,500 is right — solved cleanly in five seconds!',
            visualCue: { equation: 'Answer: ₹6,500', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd8-q2',
        day: 8,
        section: 'Quant',
        topic: 'CI Exponential Doubling',
        title: 'Power × Years — Money Grows by Multiples in CI',
        repeatCount: 18,
        yearsAsked: ['2008', '2012', '2016', '2018', '2021', '2023', '2025'],
        probability2026: '92% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'ci_tree',
        questionText:
          'A sum of money at Compound Interest doubles itself in 5 years. In how many years will it become 8 times itself at the same rate?',
        questionTextHi:
          'चक्रवृद्धि ब्याज (CI) पर एक धनराशि 5 वर्षों में स्वयं की दोगुनी हो जाती है। उसी ब्याज दर पर वह कितने वर्षों में स्वयं की 8 गुनी हो जाएगी?',
        options: ['10 years', '15 years', '20 years', '40 years'],
        optionsHi: ['10 वर्ष', '15 वर्ष', '20 वर्ष', '40 वर्ष'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Har 5 saal mein paisa DOUBLE hota hai! ₹1 se 5 saal mein ₹2, agle 5 saal mein ₹4, aur agle 5 saal mein ₹8! Total 3 baar 5 saal = 15 saal!',
        class1AnalogyHi:
          'हर 5 वर्ष में पैसा दोगुना होता है! ₹1 से 5 साल में ₹2, 10 साल में ₹4, और 15 साल में ₹8! कुल तीन छलाँग × 5 वर्ष = 15 वर्ष!',
        class1AnalogyEnglish:
          'Money doubles every 5 years! ₹1 becomes ₹2 in 5 yrs, ₹4 in 10 yrs, and ₹8 in 15 yrs! Three jumps of 5 years = 15 years!',
        slowMethodSummary:
          'Using (1+R/100)^5 = 2 and taking logs or roots is completely unnecessary.',
        speedTrickTitle: 'Power-Jump Multiplication Trick',
        speedTrickFormula: 'If 2¹ in 5 yrs  →  8 = 2³ in (3 × 5) = 15 yrs',
        sscMindset:
          'SSC sets Option (C) 20 years (thinking 2×4 = 8, so 5×4 = 20) and Option (D) 40 years (5×8)! Remember: CI grows by POWERS, not simple multiplication.',
        sscMindsetHi:
          'SSC जानबूझकर Option (C) 20 वर्ष और (D) 40 वर्ष रखता है। याद रखें: चक्रवृद्धि ब्याज में घात (power) को वर्षों से गुणा करते हैं!',
        examTrap:
          'In SIMPLE Interest, doubling in 5 yrs means +100% every 5 yrs, so 8 times (+700%) takes 35 yrs. Check CI vs SI!',
        scenes: [
          {
            stageLabel: 'Step Jumps',
            headline: 'Count the 5-Year Doubling Hops',
            boardLines: [
              'Start: ₹1',
              'After 5 yrs: ₹2 (×2)',
              'After 10 yrs: ₹4 (×2) → After 15 yrs: ₹8 (×2)',
            ],
            highlightPill: '3 Hops × 5 Yrs',
            hinglishVoice:
              'Ungliyon pe gino! Shuru mein 1 rupya. 5 saal mein double 2. Agle 5 saal mein 4. Agle 5 saal mein 8! Total 15 saal lage!',
            hindiVoice:
              'उंगलियों पर गिनो! शुरू में एक रुपया। पाँच साल में दो, दस साल में चार, और पंद्रह साल में आठ! कुल पंद्रह साल लगे!',
            englishVoice:
              'Count on your fingers! Start with 1. In 5 years: 2. In 10 years: 4. In 15 years: 8!',
            visualCue: { labelA: 'Jump Rule', valueA: '×2 per 5 yrs', labelB: 'Target', valueB: '8 = 2³' },
          },
          {
            stageLabel: '3-Sec Power Trick',
            headline: 'Write 8 as Power of 2: 8 = 2³',
            boardLines: [
              '2¹ takes 5 years',
              '8 = 2³ (power is 3)',
              'Multiply power × years = 3 × 5 = 15 years',
            ],
            highlightPill: '3 × 5 = 15 Years',
            hinglishVoice:
              'Trick dekho: 8 matlab 2 ki power 3. Bas upar wali power 3 ko 5 saal se gunaa karo — 3 panje 15 saal!',
            hindiVoice:
              'ट्रिक देखो: आठ मतलब दो की घात तीन। बस ऊपर वाली घात तीन को पाँच साल से गुणा करो — तीन पंचे पंद्रह साल!',
            englishVoice:
              'Shortcut: 8 equals 2 to the power 3. Simply multiply the power 3 by 5 years to get 15 years!',
            visualCue: { equation: '2³ → 3 × 5 = 15 yrs', stepHighlight: 2 },
          },
          {
            stageLabel: 'CI vs SI Trap',
            headline: 'Do NOT Mix Up CI and SI Doubling!',
            boardLines: [
              'CI: Multiply money (×2, ×4, ×8) each cycle',
              'SI: Add same profit (+1, +2, +3...) each cycle',
              'Question says Compound Interest → 15 yrs!',
            ],
            highlightPill: 'CI = Multiply',
            hinglishVoice:
              'Yaad rakhna: Compound Interest mein paisa GUNAA hota hai. Simple Interest mein har baar utna hi JUDTA hai.',
            hindiVoice:
              'याद रखना: चक्रवृद्धि ब्याज में पैसा हर चक्र में गुणा होता है, जबकि साधारण ब्याज में बराबर जुड़ता है।',
            englishVoice:
              'Remember: Compound Interest multiplies each cycle, while Simple Interest only adds the same amount.',
            visualCue: { equation: 'CI: 1 → 2 → 4 → 8', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 15 Years',
            boardLines: [
              'Correct Answer: 15 years',
              'Zero algebra needed!',
            ],
            highlightPill: 'Tick (B) 15 Years',
            hinglishVoice:
              'Option B 15 saal bilkul pakka hai! Aise sawal 3 second mein poore marks dete hain.',
            hindiVoice:
              'विकल्प बी, पंद्रह वर्ष बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B, 15 years is right — guaranteed marks in three seconds!',
            visualCue: { equation: 'Answer: 15 years', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 9,
    phase: 'Phase 2: High-Yield Speed',
    title: 'Train Crossing (5/18) + Replacement Average',
    subtitle: 'Convert km/h to m/s cleanly and solve replacement age/weight in 3 seconds',
    targetMarks: 12,
    estimatedMinutes: 30,
    focusSections: ['Quant'],
    dayGoalHinglish:
      'Train aur Average ke sawal 100% scoring hain — ek baar 5/18 aur chocolate-weight trick samajh lo, phir galti nahi hogi.',
    questions: [
      {
        id: 'd9-q1',
        day: 9,
        section: 'Quant',
        topic: 'Train + Platform Length',
        title: '72 km/h = 20 m/s Table + Add Both Lengths',
        repeatCount: 20,
        yearsAsked: ['2006', '2010', '2014', '2017', '2020', '2022', '2024', '2025'],
        probability2026: '94% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '6 sec',
        visualMode: 'speed_train',
        questionText:
          'A 180 m long train running at 72 km/h crosses a 220 m long platform in how many seconds?',
        questionTextHi:
          '72 किमी/घंटा की गति से चल रही 180 मीटर लंबी एक ट्रेन 220 मीटर लंबे प्लेटफॉर्म को कितने सेकंड में पार करेगी?',
        options: ['15 sec', '18 sec', '20 sec', '25 sec'],
        optionsHi: ['15 सेकंड', '18 सेकंड', '20 सेकंड', '25 सेकंड'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Train ko platform paar karne ke liye pehle platform (220m) aur phir apna khud ka lamba dabba (180m) poora nikalna padta hai! Total doori = 400m. Aur 72 km/h ka matlab hota hai 20 meter har second!',
        class1AnalogyHi:
          'ट्रेन को प्लेटफॉर्म पार करने के लिए प्लेटफॉर्म (220 मी.) और अपनी खुद की लंबाई (180 मी.) दोनों चलना पड़ता है! कुल दूरी = 400 मीटर, और 72 किमी/घंटा = 20 मीटर प्रति सेकंड!',
        class1AnalogyEnglish:
          'To clear the platform, the train must travel the platform (220m) PLUS its own length (180m) = 400m total! And 72 km/h equals 20 meters per second!',
        slowMethodSummary:
          'Forgetting to add the train length to platform length, or mixing up 5/18 vs 18/5.',
        speedTrickTitle: '18-Table Speed Map + Total Length',
        speedTrickFormula: '18 km/h = 5 m/s → 72 km/h = 20 m/s  |  Time = (L1 + L2) / Speed',
        sscMindset:
          'SSC also pairs this with "two trains running in opposite/same direction" — always ADD lengths in both cases, only ADD speeds for opposite and SUBTRACT speeds for same direction.',
        sscMindsetHi:
          'SSC दो ट्रेनों वाले सवाल भी पूछता है: लंबाई हमेशा जुड़ती है, बस विपरीत दिशा में चाल जोड़ें और समान दिशा में चाल घटाएँ!',
        examTrap:
          'Using 18/5 instead of 5/18! Remember: Small unit (m/s) needs SMALL number (5) on top.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Train Must Clear Both Lengths!',
            boardLines: [
              'Platform Length = 220 m',
              'Train Length = 180 m',
              'Total Distance = 220 + 180 = 400 m',
            ],
            highlightPill: 'Total = 400 m',
            hinglishVoice:
              'Seedha logic: Jab tak train ki aakhri bogie platform se bahar na nikle, paar nahi mani jaati! Isliye dono lambai jodo: 180 plus 220 barabar 400 meter.',
            hindiVoice:
              'जब तक ट्रेन का आखिरी डिब्बा प्लेटफॉर्म से बाहर न निकले, वह पार नहीं मानी जाती! इसलिए दोनों लंबाइयाँ जोड़ो: एक सौ अस्सी प्लस दो सौ बीस बराबर चार सौ मीटर।',
            englishVoice:
              'Imagine the train tail leaving the platform! It must cover the 220m platform plus its own 180m length — 400 meters total.',
            visualCue: { labelA: 'Train + Plat', valueA: '400 m', labelB: '72 km/h', valueB: '20 m/s' },
          },
          {
            stageLabel: '5/18 Memory Trick',
            headline: '18 km/h = 5 m/s Instant Table',
            boardLines: [
              '18 km/h = 5 m/s  |  36 = 10 m/s',
              '54 = 15 m/s  |  72 km/h = 20 m/s',
              '(Or 72 × 5/18 = 4 × 5 = 20 m/s)',
            ],
            highlightPill: '72 km/h = 20 m/s',
            hinglishVoice:
              '18 ka pahada yaad rakho! 18 matlab 5, 36 matlab 10, 54 matlab 15, aur 72 matlab 20 meter per second!',
            hindiVoice:
              'अठारह का पहाड़ा याद रखो! अठारह मतलब पाँच, छत्तीस मतलब दस, चौवन मतलब पंद्रह, और बहत्तर मतलब बीस मीटर प्रति सेकंड!',
            englishVoice:
              'Use the 18-table: 18 km/h is 5 m/s, 36 is 10, 54 is 15, and 72 km/h is 20 meters per second!',
            visualCue: { equation: '72 × 5/18 = 20 m/s', stepHighlight: 2 },
          },
          {
            stageLabel: 'Divide & Done',
            headline: '400 m ÷ 20 m/s = 20 Seconds',
            boardLines: [
              'Time = Distance ÷ Speed',
              '= 400 ÷ 20 = 20 seconds',
            ],
            highlightPill: '20 Seconds',
            hinglishVoice:
              'Ab 400 meter ko 20 se divide karo — zero se zero kata, 40 ka aadha 20 second!',
            hindiVoice:
              'अब चार सौ मीटर को बीस से भाग दो — उत्तर आया बीस सेकंड!',
            englishVoice:
              'Divide 400 meters by 20 meters per second — equals 20 seconds!',
            visualCue: { equation: '400 ÷ 20 = 20 s', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 20 sec',
            boardLines: [
              'Correct Answer: 20 sec',
              'Bonus: Crossing a pole/man uses ONLY train length!',
            ],
            highlightPill: 'Tick (C) 20 sec',
            hinglishVoice:
              'Option C 20 second bilkul sahi! Agar platform ki jagah koi khamba ya aadmi ho, tab sirf train ki lambai lete hain.',
            hindiVoice:
              'विकल्प सी, बीस सेकंड बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 20 seconds is right! Note that crossing a pole or person uses only the train length.',
            visualCue: { equation: 'Answer: 20 sec', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd9-q2',
        day: 9,
        section: 'Quant',
        topic: 'Replacement Average Trick',
        title: 'Old + (Count × Change) — 3-Second Average',
        repeatCount: 19,
        yearsAsked: ['2009', '2013', '2016', '2019', '2021', '2023', '2025'],
        probability2026: '93% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'chocolate_work',
        questionText:
          'The average weight of 10 boys increases by 1.5 kg when one boy weighing 40 kg is replaced by a new boy. Find the weight of the new boy.',
        questionTextHi:
          '10 लड़कों का औसत वजन 1.5 किग्रा बढ़ जाता है जब 40 किग्रा वजन वाले एक लड़के के स्थान पर एक नया लड़का आ जाता है। नए लड़के का वजन ज्ञात कीजिए।',
        options: ['50 kg', '55 kg', '45 kg', '60 kg'],
        optionsHi: ['50 किग्रा', '55 किग्रा', '45 किग्रा', '60 किग्रा'],
        correctIndex: 1,
        class1AnalogyHinglish:
          '40 kilo wala ladka gaya, par naya ladka itna bhari aaya ki usne sabhi 10 doston ko 1.5-1.5 kilo extra baant diya! 10 × 1.5 = 15 kg extra laya, matlab 40 + 15 = 55 kg!',
        class1AnalogyHi:
          '40 किग्रा वाला लड़का गया और नया लड़का आया, जिसने सभी 10 दोस्तों को 1.5-1.5 किग्रा अतिरिक्त वजन बाँटा! 10 × 1.5 = 15 किग्रा ज्यादा लाया, यानी 40 + 15 = 55 किग्रा!',
        class1AnalogyEnglish:
          'A 40 kg boy leaves. The new boy brings 40 kg to replace him PLUS 1.5 kg extra for all 10 boys (10 × 1.5 = 15 kg)! So 40 + 15 = 55 kg!',
        slowMethodSummary:
          'Assuming initial average x, writing 10x - 40 + N = 10(x + 1.5) wastes unnecessary algebra.',
        speedTrickTitle: 'Gift Distribution Trick',
        speedTrickFormula: 'New Value = Replaced Value ± (Total People × Change in Avg)',
        sscMindset:
          'SSC writes "average of a teacher + 10 students" (11 people total!) or "1 person replaced" (still 10 people) — always count exact heads after the change!',
        sscMindsetHi:
          'SSC कभी "शामिल होने" (संख्या बढ़ेगी) और कभी "बदलने" (संख्या वही रहेगी) का फर्क डालता है — हमेशा अंतिम कुल संख्या से गुणा करें!',
        examTrap:
          'Multiplying by 9 instead of 10! Because it is a REPLACEMENT, total boys remain 10.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'New Boy Brings Gift Weight for All 10!',
            boardLines: [
              'Boy who left = 40 kg',
              'Everyone’s average went UP by 1.5 kg',
              'Total boys = Still 10 (1 out, 1 in)',
            ],
            highlightPill: '10 Boys × 1.5 kg',
            hinglishVoice:
              'Aasaan tarike se socho! 40 kg wala gaya, uski jagah naya aaya. Naye ladke ne sabhi 10 doston ko 1.5 kilo extra diya!',
            hindiVoice:
              'चालीस किग्रा वाला लड़का गया और उसकी जगह नया आया। नए लड़के ने सभी दस दोस्तों को डेढ़-डेढ़ किग्रा अतिरिक्त वजन दिया!',
            englishVoice:
              'Think simply! A 40 kg boy leaves and a new boy takes his spot, giving +1.5 kg to every one of the 10 boys!',
            visualCue: { labelA: 'Replaced Boy', valueA: '40 kg', labelB: 'Extra Gift', valueB: '10 × 1.5 kg' },
          },
          {
            stageLabel: '3-Sec Math',
            headline: '40 + (10 × 1.5) = 55 kg',
            boardLines: [
              'Extra weight brought = 10 × 1.5 = 15 kg',
              'New boy weight = 40 + 15 = 55 kg',
            ],
            highlightPill: '40 + 15 = 55 kg',
            hinglishVoice:
              '10 guna 1.5 hua 15 kg! Purane wale 40 mein 15 jod do — naya ladka 55 kg ka hai!',
            hindiVoice:
              'दस गुना डेढ़ हुआ पंद्रह किग्रा! पुराने चालीस में पंद्रह जोड़ दो — नया लड़का पचपन किग्रा का है!',
            englishVoice:
              '10 times 1.5 is 15 kg. Add 15 to the 40 kg boy who left — the new boy weighs 55 kg!',
            visualCue: { equation: '40 + 15 = 55 kg', stepHighlight: 2 },
          },
          {
            stageLabel: 'Plus vs Minus',
            headline: 'Average Drops? Just Subtract!',
            boardLines: [
              'Average Increased → ADD (+15)',
              'Average Decreased → SUBTRACT (−15)',
              'If 1 new boy JOINED (11 total) → multiply by 11',
            ],
            highlightPill: '↑ Add | ↓ Subtract',
            hinglishVoice:
              'Agar average badhe toh jodo, aur agar average ghat jaaye toh ghata do! Bas itna hi hai.',
            hindiVoice:
              'अगर औसत बढ़े तो जोड़ें, और अगर औसत घटे तो घटा दें!',
            englishVoice:
              'If the average increases, add; if the average decreases, subtract!',
            visualCue: { equation: '40 + 15 = 55 kg', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 55 kg',
            boardLines: [
              'Correct Answer: 55 kg',
              'No x variable needed!',
            ],
            highlightPill: 'Tick (B) 55 kg',
            hinglishVoice:
              'Option B 55 kg bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प बी, पचपन किग्रा बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B, 55 kg is correct!',
            visualCue: { equation: 'Answer: 55 kg', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 10,
    phase: 'Phase 2: High-Yield Speed',
    title: 'Clock Mirror Image (11:60) + Coin Ratio Bag',
    subtitle: '2-second mirror time trick and value-ratio conversion',
    targetMarks: 14,
    estimatedMinutes: 30,
    focusSections: ['Reasoning', 'Quant'],
    dayGoalHinglish:
      'Day 10 par Phase 2 poora hoga! Ghadi ka mirror image aur sikke-wale ratio sawal aaj 100% pakke ho jayenge.',
    questions: [
      {
        id: 'd10-q1',
        day: 10,
        section: 'Reasoning',
        topic: 'Clock Mirror Image',
        title: 'Subtract From 11:60 — 2-Second Mirror Time',
        repeatCount: 21,
        yearsAsked: ['2007', '2011', '2014', '2017', '2019', '2021', '2024', '2025'],
        probability2026: '94% Expected',
        solveTimeTraditional: '30 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'mirror_flip',
        questionText:
          'If a clock shows 3:40, what time will appear in a vertical plane mirror placed in front of it?',
        questionTextHi:
          'यदि एक घड़ी में 3:40 बज रहे हैं, तो उसके सामने रखे ऊर्ध्वाधर समतल दर्पण (Mirror) में क्या समय दिखाई देगा?',
        options: ['8:40', '8:20', '9:20', '7:20'],
        optionsHi: ['8:40', '8:20', '9:20', '7:20'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Sheeshe mein ghadi ulti dikhti hai, par dono ka jod hamesha 12 baje (11 ghante 60 minute) hota hai! Bas 11:60 mein se 3:40 ghata do!',
        class1AnalogyHi:
          'शीशे में घड़ी उल्टी दिखती है, लेकिन असली समय और दर्पण समय का जोड़ हमेशा 12:00 (यानी 11 घंटे 60 मिनट) होता है! बस 11:60 में से 3:40 घटा दो!',
        class1AnalogyEnglish:
          'A clock and its mirror reflection always add up to 12:00 (which is 11:60)! Just subtract 3:40 from 11:60!',
        slowMethodSummary:
          'Drawing a clock face and flipping hands visually often misreads the hour hand between 8 and 9.',
        speedTrickTitle: '11:60 Subtraction Rule',
        speedTrickFormula: 'Mirror Time = 11:60 − Given Time  (For 12:xx, use 23:60)',
        sscMindset:
          'SSC traps students by giving 12:25 (subtract from 23:60 → 11:35) or asking WATER IMAGE instead of Mirror Image (subtract from 18:30)!',
        sscMindsetHi:
          'SSC कभी 12:25 देकर फँसाता है (इसे 23:60 से घटाएँ) या दर्पण के बजाय जल प्रतिबिंब (18:30 से घटाएँ) पूछ लेता है!',
        examTrap:
          'Do NOT subtract from 12:00! Students get 9:40 or 8:40 by mistake. Always write 12:00 as 11:60!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Clock + Mirror Always Equals 12:00',
            boardLines: [
              '12:00 written in minutes = 11 hours 60 mins',
              'Write 11:60 on top',
              'Write 03:40 below',
            ],
            highlightPill: 'Base = 11:60',
            hinglishVoice:
              'Seedha ghatao hai! 12 baje ko 11 bajkar 60 minute likho. Ab uske neeche 3 bajkar 40 minute likh ke ghata do!',
            hindiVoice:
              'बिल्कुल आसान घटाव है! बारह बजे को ग्यारह बजकर साठ मिनट लिखो, और उसके नीचे तीन बजकर चालीस मिनट लिखकर घटा दो!',
            englishVoice:
              'Easy subtraction! Write 12:00 as 11 hours 60 minutes, then subtract 3:40 right underneath!',
            visualCue: { labelA: 'Mirror Base', valueA: '11:60', labelB: 'Real Time', valueB: '03:40' },
          },
          {
            stageLabel: '2-Sec Subtract',
            headline: '11 − 3 = 8  |  60 − 40 = 20',
            boardLines: [
              'Hours: 11 − 3 = 8',
              'Minutes: 60 − 40 = 20',
              'Mirror Time = 8:20!',
            ],
            highlightPill: '8:20 Instant!',
            hinglishVoice:
              '11 mein se 3 gaya 8! Aur 60 mein se 40 gaya 20! Jawab aa gaya 8 bajkar 20 minute!',
            hindiVoice:
              'ग्यारह में से तीन गया आठ, और साठ में से चालीस गया बीस! उत्तर आ गया आठ बजकर बीस मिनट!',
            englishVoice:
              '11 minus 3 is 8, and 60 minus 40 is 20! The mirror shows 8:20!',
            visualCue: { equation: '11:60 − 3:40 = 8:20', stepHighlight: 2 },
          },
          {
            stageLabel: 'Water Image Bonus',
            headline: 'What If They Ask WATER Image?',
            boardLines: [
              'Vertical Mirror → Subtract from 11:60',
              'Water Image (Horizontal) → Subtract from 18:30',
              'If time is 12:20 → use 23:60 − 12:20 = 11:40',
            ],
            highlightPill: 'Mirror 11:60 | Water 18:30',
            hinglishVoice:
              'Bonus tip: Mirror pooche toh 11:60 se ghatana, aur agar Water image pooche toh 18:30 se ghatana!',
            hindiVoice:
              'बोनस ट्रिक: दर्पण प्रतिबिंब पूछे तो ग्यारह-साठ से घटाएं, और जल प्रतिबिंब पूछे तो अठारह-तीस से घटाएं!',
            englishVoice:
              'Bonus rule: for a vertical mirror subtract from 11:60, and for a water reflection subtract from 18:30!',
            visualCue: { equation: 'Mirror: 11:60 | Water: 18:30', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 8:20',
            boardLines: [
              'Correct Answer: 8:20',
              'Trap: 8:40 forgets to subtract minutes from 60!',
            ],
            highlightPill: 'Tick (B) 8:20',
            hinglishVoice:
              'Option B 8:20 bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प बी, आठ बजकर बीस मिनट बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B, 8:20 is correct!',
            visualCue: { equation: 'Answer: 8:20', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd10-q2',
        day: 10,
        section: 'Quant',
        topic: 'Coins & Rupee Bag Ratio',
        title: '1-Pocket Value Trick — Turn Ratio into ₹1 Set',
        repeatCount: 19,
        yearsAsked: ['2008', '2012', '2015', '2018', '2020', '2023', '2025'],
        probability2026: '93% Expected',
        solveTimeTraditional: '50 sec',
        solveTimeTrick: '7 sec',
        visualMode: 'profit_tag',
        questionText:
          'A bag contains ₹1, 50-paise, and 25-paise coins in the ratio 2 : 3 : 4. If the total amount in the bag is ₹180, how many 50-paise coins are there?',
        questionTextHi:
          'एक थैले में ₹1, 50 पैसे और 25 पैसे के सिक्के 2 : 3 : 4 के अनुपात में हैं। यदि थैले में कुल राशि ₹180 है, तो 50 पैसे के कितने सिक्के हैं?',
        options: ['90', '120', '150', '160'],
        optionsHi: ['90', '120', '150', '160'],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Ek chhoti thaili mein 2 sikke ₹1 ke (₹2), 3 sikke athanni (₹1.50), aur 4 sikke chavanni (₹1) rakho! Ek thaili mein total ₹4.50 hue. ₹180 mein aisi 40 thailiyan banengi, aur har thaili mein 3 athanni hain = 120!',
        class1AnalogyHi:
          'एक छोटी पोटली बनाओ: 2 सिक्के ₹1 के (₹2), 3 सिक्के 50 पैसे के (₹1.50), और 4 सिक्के 25 पैसे के (₹1) = कुल ₹4.50! ₹180 में ऐसी 40 पोटलियां बनेंगी, तो 50 पैसे के सिक्के = 40 × 3 = 120!',
        class1AnalogyEnglish:
          'Make 1 sample pouch: two ₹1 coins (₹2) + three 50p coins (₹1.50) + four 25p coins (₹1) = ₹4.50 per pouch! ₹180 makes 40 pouches, so 40 × 3 = 120 coins!',
        slowMethodSummary:
          'Converting everything to paise (200x + 150x + 100x = 18000) creates big zeros.',
        speedTrickTitle: '1-Pouch Value Divider',
        speedTrickFormula: '1 Pouch = ₹2 + ₹1.5 + ₹1 = ₹4.5  |  Pouches = 180 / 4.5 = 40',
        sscMindset:
          'SSC swaps "ratio of COINS" vs "ratio of VALUE" and swaps "Total ₹180" vs "Total 360 coins"! Always check whether the given total is in Rupees or Coin Count.',
        sscMindsetHi:
          'SSC कभी "सिक्कों का अनुपात" और कभी "मूल्य का अनुपात" देता है। हमेशा देखें कि कुल मान रुपये में दिया है या सिक्कों की संख्या में!',
        examTrap:
          'Make sure whether the ratio is of COINS or of VALUE. Here it is coin count 2:3:4.',
        scenes: [
          {
            stageLabel: 'Coin Values',
            headline: 'Build One Sample Coin Pouch',
            boardLines: [
              '2 coins of ₹1 = ₹2.00',
              '3 coins of 50p = ₹1.50',
              '4 coins of 25p = ₹1.00  →  Total = ₹4.50',
            ],
            highlightPill: '1 Pouch = ₹4.50',
            hinglishVoice:
              'Ek chhoti thaili banao: 2 sikke ek ke matlab 2 rupaye, 3 athanni matlab 1.50, 4 chavanni matlab 1 rupya. Kul mila ke 4.50!',
            hindiVoice:
              'एक छोटी पोटली बनाओ: दो सिक्के एक रुपये के यानी दो रुपये, तीन अठन्नी यानी डेढ़ रुपया, चार चवन्नी यानी एक रुपया। कुल साढ़े चार रुपये!',
            englishVoice:
              'Pack one sample pouch: two 1-rupee coins give 2, three 50p give 1.50, four 25p give 1 — total 4.50!',
            visualCue: { labelA: '1 Pouch Value', valueA: '₹4.50', labelB: 'Bag Total', valueB: '₹180' },
          },
          {
            stageLabel: 'Count Pouches',
            headline: 'How Many ₹4.50 Pouches in ₹180?',
            boardLines: [
              'Double ₹4.50 = ₹9 (easy divide!)',
              '₹180 ÷ ₹9 = 20 pairs → 20 × 2 = 40 pouches',
            ],
            highlightPill: '40 Pouches',
            hinglishVoice:
              '4.5 ka double hota hai 9! 180 ko 9 se kaata toh 20, uska double 40! Matlab 40 thailiyan hain.',
            hindiVoice:
              'साढ़े चार का दोगुना नौ होता है! एक सौ अस्सी को नौ से काटा तो बीस, और बीस का दोगुना चालीस पोटलियां!',
            englishVoice:
              'Double 4.5 to get 9! 180 divided by 9 is 20, times 2 gives 40 pouches!',
            visualCue: { equation: '180 ÷ 4.5 = 40', stepHighlight: 2 },
          },
          {
            stageLabel: 'Find 50p Coins',
            headline: '40 Pouches × 3 Coins = 120 Coins',
            boardLines: [
              'Each pouch has 3 coins of 50-paise',
              'Total 50p coins = 40 × 3 = 120',
            ],
            highlightPill: '40 × 3 = 120',
            hinglishVoice:
              'Har thaili mein 3 athanni hain! Toh 40 thaili mein 40 tiya 120 athanni hongi!',
            hindiVoice:
              'हर पोटली में पचास पैसे के तीन सिक्के हैं! तो चालीस पोटलियों में चालीस तिया एक सौ बीस सिक्के होंगे!',
            englishVoice:
              'Each pouch holds three 50p coins, so 40 times 3 equals 120 coins!',
            visualCue: { equation: '40 × 3 = 120', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 120 Coins',
            boardLines: [
              'Correct Answer: 120',
              'Bonus: ₹1 coins = 80, 25p coins = 160',
            ],
            highlightPill: 'Tick (B) 120',
            hinglishVoice:
              'Option B 120 bilkul sahi hai! Phase 2 complete — ab bas aakhri 5 din bache hain!',
            hindiVoice:
              'विकल्प बी, एक सौ बीस बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B, 120 is right! Phase 2 complete — only 5 final days to go!',
            visualCue: { equation: 'Answer: 120', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 11,
    phase: 'Phase 3: Final 2026 Blast',
    title: 'Mixture Ratio Constant + High-Repeat English Idioms',
    subtitle: 'Freeze the unchanged liquid and learn visual idiom stories',
    targetMarks: 14,
    estimatedMinutes: 30,
    focusSections: ['Quant', 'English'],
    dayGoalHinglish:
      'Day 11 se Phase 3 shuru! Mixture ke sawal mein jo cheez nahi badli bas use pakdo, aur Idioms ko kahani se yaad karo.',
    questions: [
      {
        id: 'd11-q1',
        day: 11,
        section: 'Quant',
        topic: 'Milk-Water Mixture Addition',
        title: 'Freeze What Didn’t Change! (Milk = 30L)',
        repeatCount: 20,
        yearsAsked: ['2007', '2011', '2015', '2018', '2020', '2022', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '5 sec',
        visualMode: 'percentage_split',
        questionText:
          'In 40 liters of a mixture of milk and water, the ratio of milk to water is 3 : 1. How much water must be added to make the ratio 2 : 1?',
        questionTextHi:
          'दूध और पानी के 40 लीटर मिश्रण में दूध और पानी का अनुपात 3 : 1 है। अनुपात को 2 : 1 बनाने के लिए इसमें कितना पानी और मिलाया जाना चाहिए?',
        options: ['4 liters', '5 liters', '8 liters', '10 liters'],
        optionsHi: ['4 लीटर', '5 लीटर', '8 लीटर', '10 लीटर'],
        correctIndex: 1,
        class1AnalogyHinglish:
          '40 liter mein 30 liter doodh aur 10 liter paani hai. Humne sirf PAANI milaya, DOODH bilkul nahi chheda! Naye ratio 2:1 mein 2 hissa doodh = 30 liter, toh 1 hissa paani = 15 liter. Pehle 10 tha, ab 15, matlab 5 liter paani milaya!',
        class1AnalogyHi:
          '40 लीटर में 30 लीटर दूध और 10 लीटर पानी है। हमने केवल पानी मिलाया है, दूध उतना ही (30 लीटर) रहेगा! नए 2:1 अनुपात में 2 भाग दूध = 30 लीटर, तो 1 भाग पानी = 15 लीटर। बढ़ा = 15 − 10 = 5 लीटर!',
        class1AnalogyEnglish:
          'In 40L, Milk = 30L and Water = 10L. You only added water—Milk stays 30L! In the new 2:1 ratio, 2 parts Milk = 30L, so 1 part Water = 15L. Added = 15 - 10 = 5L!',
        slowMethodSummary:
          'Cross-multiplying 30 / (10 + x) = 2 / 1 takes algebra steps when mental ratio scaling works in 5 seconds.',
        speedTrickTitle: 'Freeze-the-Constant Method',
        speedTrickFormula: 'Split 40L (30M, 10W) → Freeze Milk (2 parts = 30L → 1 part = 15L) → +5L',
        sscMindset:
          'SSC sets Option (C) 8L or (D) 10L for students who accidentally freeze Water instead of Milk! Always freeze whichever ingredient is NOT added or removed.',
        sscMindsetHi:
          'SSC उन छात्रों के लिए गलत विकल्प रखता है जो दूध के बजाय पानी को स्थिर मान लेते हैं! जिसे मिलाया जाए उसके दूसरे वाले को हमेशा स्थिर रखें।',
        examTrap:
          'Always check WHICH liquid is added! Freeze the OTHER liquid.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Split 40 Liters Into 3:1 (30L Milk, 10L Water)',
            boardLines: [
              '3 + 1 = 4 parts = 40L → 1 part = 10L',
              'Milk = 30L | Water = 10L',
              'We add ONLY Water → Milk stays 30L!',
            ],
            highlightPill: 'Milk Frozen = 30L',
            hinglishVoice:
              '40 liter ko 3 aur 1 mein baanto: 30 liter doodh aur 10 liter paani. Kyunki sirf paani milaya hai, doodh 30 liter hi rahega!',
            hindiVoice:
              'चालीस लीटर को तीन और एक में बाँटो: तीस लीटर दूध और दस लीटर पानी। चूंकि सिर्फ पानी मिलाया है, इसलिए दूध तीस लीटर ही रहेगा!',
            englishVoice:
              'Split 40 liters into 3:1: that is 30L milk and 10L water. Since we only add water, milk stays frozen at 30L!',
            visualCue: { labelA: 'Milk (Frozen)', valueA: '30 L', labelB: 'Old Water', valueB: '10 L' },
          },
          {
            stageLabel: '5-Sec Match',
            headline: 'New Ratio 2 : 1 Means Water = Half of Milk',
            boardLines: [
              'New ratio Milk : Water = 2 : 1',
              '2 parts = 30L Milk',
              '1 part = 15L Water',
            ],
            highlightPill: 'New Water = 15L',
            hinglishVoice:
              'Naya ratio hai 2 is to 1, matlab paani doodh ka aadha hona chahiye! 30 ka aadha hua 15 liter paani.',
            hindiVoice:
              'नया अनुपात दो अनुपात एक है, यानी पानी दूध का आधा होना चाहिए! तीस का आधा हुआ पंद्रह लीटर पानी।',
            englishVoice:
              'The new 2:1 ratio means water must be half of milk! Half of 30L is 15L of water.',
            visualCue: { equation: '30L ÷ 2 = 15L Water', stepHighlight: 2 },
          },
          {
            stageLabel: 'Subtract',
            headline: '15L − 10L = 5 Liters Added!',
            boardLines: [
              'Old Water = 10L',
              'Needed Water = 15L',
              'Added = 15 − 10 = 5 Liters',
            ],
            highlightPill: '+5 Liters',
            hinglishVoice:
              'Pehle 10 liter paani tha, ab 15 chahiye. Matlab 5 liter paani aur milaya!',
            hindiVoice:
              'पहले दस लीटर पानी था, अब पंद्रह चाहिए। यानी पाँच लीटर पानी और मिलाया!',
            englishVoice:
              'We started with 10L water and need 15L — so we added 5 liters!',
            visualCue: { equation: '15 − 10 = 5 L', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) 5 Liters',
            boardLines: [
              'Correct Answer: 5 liters',
              'Works for Alloy (Copper/Zinc) questions too!',
            ],
            highlightPill: 'Tick (B) 5 L',
            hinglishVoice:
              'Option B 5 liters bilkul sahi hai! Copper-Zinc wale sawal mein bhi yahi trick lagti hai.',
            hindiVoice:
              'विकल्प बी, पाँच लीटर बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B, 5 liters is right — works for alloy questions too!',
            visualCue: { equation: 'Answer: 5 liters', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd11-q2',
        day: 11,
        section: 'English',
        topic: 'Top-Repeated SSC Idioms',
        title: '"A Bolt From the Blue" — Picture Story Recall',
        repeatCount: 24,
        yearsAsked: ['2006', '2009', '2012', '2016', '2019', '2021', '2023', '2025'],
        probability2026: '94% Expected',
        solveTimeTraditional: '15 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'gk_memory_card',
        questionText: 'Select the most appropriate meaning of the idiom: "A bolt from the blue".',
        questionTextHi:
          'English Idiom (मुहावरा अर्थ बताएं): "A bolt from the blue"',
        options: [
          'A heavy rainstorm',
          'A complete and unexpected shock',
          'A bright sunny morning',
          'Winning a blue ribbon',
        ],
        optionsHi: [
          'A heavy rainstorm (भारी तूफ़ान)',
          'A complete and unexpected shock (अचानक बड़ा झटका)',
          'A bright sunny morning (चमकदार सुबह)',
          'Winning a blue ribbon (नीला रिबन जीतना)',
        ],
        correctIndex: 1,
        class1AnalogyHinglish:
          'Blue matlab saaf neela aasman! Agar bilkul saaf neele aasman se achanak BIJLI (bolt) gir jaaye, toh kitna bada achanak jhatka lagega — bas wahi matlab hai!',
        class1AnalogyHi:
          'Blue यानी साफ नीला आसमान! अगर बिना बादल वाले नीले आसमान से अचानक बिजली (bolt) गिर पड़े, तो कितना बड़ा अप्रत्याशित झटका लगेगा — बस यही इसका अर्थ है!',
        class1AnalogyEnglish:
          'Picture a clear BLUE sky with zero clouds, and suddenly a lightning BOLT strikes! It means a sudden, completely unexpected shock!',
        slowMethodSummary:
          'Rote-memorizing alphabetical idiom lists without mental pictures leads to blanking out in the exam.',
        speedTrickTitle: 'Picture-Word Visualization',
        speedTrickFormula: 'Bolt (Lightning) + Blue (Clear Sky) = Unexpected Shock',
        sscMindset:
          'SSC includes literal weather distractors ("heavy rainstorm" / "blue sky") to fool students who translate word-by-word instead of visualizing the idiom!',
        sscMindsetHi:
          'SSC जानबूझकर मौसम या रंग से जुड़े विकल्प (rainstorm, blue ribbon) रखता है ताकि शब्द-दर-शब्द अनुवाद करने वाले छात्र फँसें!',
        examTrap:
          'Do not pick "heavy rainstorm" — lightning from a CLEAR blue sky specifically means UNEXPECTED!',
        scenes: [
          {
            stageLabel: 'Visual Map',
            headline: 'Lightning From a Clear Blue Sky!',
            boardLines: [
              'Blue = Clear, calm blue sky (no warning)',
              'Bolt = Sudden lightning bolt',
              'Meaning: Total unexpected shock!',
            ],
            highlightPill: 'Clear Sky + Lightning',
            hinglishVoice:
              'Aankhon ke saamne picture banao: neela saaf aasman hai, koi baadal nahi, aur achanak bijli gir gayi! Matlab bilkul achanak aaya hua shock!',
            hindiVoice:
              'आँखों के सामने चित्र बनाओ: साफ नीला आसमान है, कोई बादल नहीं, और अचानक बिजली गिर जाए — यानी एक बिल्कुल अप्रत्याशित झटका!',
            englishVoice:
              'Picture a calm, cloudless blue sky — and suddenly a lightning bolt hits! That means a total unexpected shock.',
            visualCue: { labelA: 'Blue', valueA: 'Clear Sky', labelB: 'Bolt', valueB: 'Sudden Shock' },
          },
          {
            stageLabel: '3 Twin SSC Idioms',
            headline: 'Master 3 More Top-20 PYQ Idioms Now',
            boardLines: [
              '1. Spill the beans = Reveal a secret',
              '2. Bite the bullet = Face tough thing bravely',
              '3. Once in a blue moon = Very rarely',
            ],
            highlightPill: '4 Idioms Locked',
            hinglishVoice:
              'Teen aur pakke PYQ idioms dekho: Spill the beans matlab raaz kholna, Bite the bullet matlab mushkil ka samna karna, Once in a blue moon matlab kabhi-kabhaar!',
            hindiVoice:
              'तीन और पक्के मुहावरे: Spill the beans यानी राज़ खोलना, Bite the bullet यानी हिम्मत से सामना करना, और Once in a blue moon यानी कभी-कभार!',
            englishVoice:
              'Three more top PYQ idioms: Spill the beans means reveal a secret, Bite the bullet means face difficulty bravely, Once in a blue moon means very rarely.',
            visualCue: { equation: 'Blue Sky + Bolt = Shock', stepHighlight: 2 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (B) A Complete & Unexpected Shock',
            boardLines: [
              'Correct Answer: Option (B)',
              'Never confuse with weather/rain options!',
            ],
            highlightPill: 'Tick (B)',
            hinglishVoice:
              'Option B bilkul sahi jawab hai! Picture yaad rahegi toh idiom kabhi nahi bhulega.',
            hindiVoice:
              'विकल्प बी बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option B is correct! With the picture in mind, you will never forget it.',
            visualCue: { equation: 'Answer: Option (B)', stepHighlight: 3 },
          },
          {
            stageLabel: 'Quick Recap',
            headline: 'Picture Trick = 100% Vocab Recall',
            boardLines: [
              'Bolt from the blue = Unexpected event',
              '2 marks secured in 2 seconds!',
            ],
            highlightPill: '2 Marks Locked',
            hinglishVoice:
              'Bas 2 second mein 2 marks pakke!',
            hindiVoice:
              'बस दो सेकंड में दो अंक पक्के!',
            englishVoice:
              'Two marks secured in two seconds!',
            visualCue: { equation: '2 Marks Locked', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 12,
    phase: 'Phase 3: Final 2026 Blast',
    title: 'Mensuration Area % Change + Classical Dances GK',
    subtitle: '2D area successive change and Assam-to-Kerala dance map',
    targetMarks: 12,
    estimatedMinutes: 25,
    focusSections: ['Quant', 'General Awareness'],
    dayGoalHinglish:
      'Mensuration ka radius badhne wala sawal aur GK ka Classical Dance har shift mein pakka aata hai!',
    questions: [
      {
        id: 'd12-q1',
        day: 12,
        section: 'Quant',
        topic: 'Circle / Square Area % Change',
        title: '2x + x²/100 — Instant Radius Area Trick',
        repeatCount: 23,
        yearsAsked: ['2007', '2010', '2013', '2016', '2019', '2021', '2024', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '45 sec',
        solveTimeTrick: '4 sec',
        visualMode: 'circle_chord',
        questionText:
          'If the radius of a circle is increased by 20%, by what percentage does its area increase?',
        questionTextHi:
          'यदि किसी वृत्त की त्रिज्या में 20% की वृद्धि कर दी जाए, तो उसके क्षेत्रफल में कितने प्रतिशत की वृद्धि होगी?',
        options: ['20%', '40%', '44%', '48%'],
        optionsHi: ['20%', '40%', '44%', '48%'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Area mein radius DO BAAR (r × r) aata hai! Pehle 20 aur 20 jodo = 40. Phir 2 × 2 = 4 aur jod do = 44%! Bilkul 2 saal ke CI byaaj jaisa!',
        class1AnalogyHi:
          'क्षेत्रफल में त्रिज्या दो बार (r × r) आती है! पहले 20 और 20 जोड़ो = 40, फिर 2 × 2 = 4 और जोड़ दो = 44%!',
        class1AnalogyEnglish:
          'Area uses radius TWICE (r × r)! Double 20% to get 40%, then add 2 × 2 = 4%! Total 44% — just like 2 years of compound growth!',
        slowMethodSummary:
          'Calculating π(1.2r)² - πr² wastes time writing π when π cancels out.',
        speedTrickTitle: 'Double + Square/100',
        speedTrickFormula: 'Area % ↑ = 2x + x²/100  |  (For 20%: 40 + 4 = 44%)',
        sscMindset:
          'SSC sets 20% (same as radius) and 40% (2×20) as traps, OR asks CIRCUMFERENCE instead of AREA where the answer actually IS 20%!',
        sscMindsetHi:
          'SSC क्षेत्रफल की जगह कभी-कभी परिधि (Circumference) पूछ लेता है — परिधि में केवल एक बार r आता है, इसलिए वहाँ उत्तर 20% ही रहता है!',
        examTrap:
          'If question asks CIRCUMFERENCE (perimeter), it has only one r, so answer stays 20%!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Area Uses Radius Twice (r × r)',
            boardLines: [
              'Circumference = 2πr (only 1 r → +20%)',
              'Area = π × r × r (TWO r’s → +20% twice!)',
              'Skip π completely!',
            ],
            highlightPill: '20% Twice',
            hinglishVoice:
              'Area ke formula mein r do baar aata hai, r into r! Isliye 20 percent bhi do baar badhega. Pi ko toh bhool hi jao!',
            hindiVoice:
              'क्षेत्रफल के सूत्र में त्रिज्या दो बार आती है! इसलिए बीस प्रतिशत की वृद्धि भी दो बार होगी।',
            englishVoice:
              'Area uses radius twice: r times r! So 20% happens twice, and pi cancels out completely!',
            visualCue: { labelA: 'Radius ↑', valueA: '+20%', labelB: 'Formula', valueB: 'r × r' },
          },
          {
            stageLabel: '4-Sec Shortcut',
            headline: '20 + 20 + (20×20)/100 = 44%',
            boardLines: [
              'Step 1: 20 + 20 = 40',
              'Step 2: 2 × 2 = 4',
              'Total = 40 + 4 = 44%',
            ],
            highlightPill: '40 + 4 = 44%',
            hinglishVoice:
              'Do second ka hisaab: 20 aur 20 joda 40. Do dooni 4. 40 mein 4 joda toh 44 percent!',
            hindiVoice:
              'दो सेकंड का हिसाब: बीस और बीस चालीस, और दो दूनी चार। चालीस में चार जोड़ा तो चौवालीस प्रतिशत!',
            englishVoice:
              'Quick mental math: 20 plus 20 is 40, plus 2 times 2 is 4. Total increase is 44 percent!',
            visualCue: { equation: '20 + 20 + 4 = 44%', stepHighlight: 2 },
          },
          {
            stageLabel: 'Cheat Table',
            headline: 'Memorize Top 4 SSC Values',
            boardLines: [
              '10% ↑ → 21%  |  20% ↑ → 44%',
              '25% ↑ → 56.25%  |  50% ↑ → 125%',
            ],
            highlightPill: '10→21 | 20→44',
            hinglishVoice:
              'Ye chaar rat lo: 10 ka 21, 20 ka 44, 25 ka 56.25, aur 50 ka 125 percent!',
            hindiVoice:
              'ये चार मान पक्के याद कर लें: दस का इक्कीस, बीस का चौवालीस, पच्चीस का छप्पन दशमलव दो पाँच, और पचास का एक सौ पच्चीस प्रतिशत!',
            englishVoice:
              'Lock these four values: 10% becomes 21%, 20% becomes 44%, 25% is 56.25%, 50% is 125%!',
            visualCue: { equation: '10→21 | 20→44 | 50→125', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 44%',
            boardLines: [
              'Correct Answer: 44%',
              'Trap: 40% forgets the extra 4%!',
            ],
            highlightPill: 'Tick (C) 44%',
            hinglishVoice:
              'Option C 44 percent bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प सी, चौवालीस प्रतिशत बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 44 percent is right!',
            visualCue: { equation: 'Answer: 44%', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd12-q2',
        day: 12,
        section: 'General Awareness',
        topic: 'Classical Dances of India',
        title: '8 Classical Dances — Assam’s Sattriya Memory Hook',
        repeatCount: 22,
        yearsAsked: ['2010', '2013', '2016', '2018', '2020', '2022', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '15 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'gk_memory_card',
        questionText: 'Sattriya is a classical dance form originating from which Indian state?',
        questionTextHi: 'सत्रिया (Sattriya) किस भारतीय राज्य से उत्पन्न एक शास्त्रीय नृत्य शैली है?',
        options: ['Manipur', 'Odisha', 'Assam', 'Kerala'],
        optionsHi: ['मणिपुर', 'ओडिशा', 'असम', 'केरल'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'SATTRIYA ke shuru mein "SA" aur ASSAM ke beech mein "SA" — Srimanta Sankardeva ne Assam ke Satra (monasteries) mein ise shuru kiya! Assam ki chai ke saath Sattriya yaad rakho!',
        class1AnalogyHi:
          'श्रीमंत शंकरदेव ने असम के "सत्र" मठों में सत्रिया नृत्य की शुरुआत की थी! सत्रिया और असम दोनों को एक साथ याद रखें!',
        class1AnalogyEnglish:
          'Sattriya was created in the Satras (monasteries) of ASSAM by Srimanta Sankardeva! Pair "Sattriya" with "Assam" and Sankardeva!',
        slowMethodSummary:
          'Confusing North-East dances (Manipuri vs Sattriya) costs easy GK marks.',
        speedTrickTitle: '8-Dance State Map',
        speedTrickFormula: 'Sattriya → Assam | Kathak → UP | Mohiniyattam/Kathakali → Kerala',
        sscMindset:
          'SSC asks Classical Dances + Gharana/Exponents in almost every shift since 2022! Also know: Birju Maharaj (Kathak), Kelucharan Mohapatra (Odissi), Rukmini Devi (Bharatanatyam).',
        sscMindsetHi:
          '2022 से SSC लगभग हर शिफ्ट में शास्त्रीय नृत्य, उनके राज्य और प्रसिद्ध कलाकार (बिरजू महाराज, केलुचरण महापात्र) पूछ रहा है!',
        examTrap:
          'Kathak is North India (UP), whereas Kathakali is Kerala! Watch the ending "-kali".',
        scenes: [
          {
            stageLabel: 'Memory Hook',
            headline: 'Satra Monasteries of Assam → Sattriya',
            boardLines: [
              'Founder: Srimanta Sankardeva (15th century)',
              'Recognized as 8th Classical Dance (2000)',
              'State: Assam!',
            ],
            highlightPill: 'Sattriya = Assam',
            hinglishVoice:
              'Yaad karne ki trick: Assam mein Satra math hote hain, jahan Sankardeva ji ne Sattriya dance shuru kiya. Bas Satra se Sattriya, state Assam!',
            hindiVoice:
              'याद करने की ट्रिक: असम में सत्र मठ होते हैं, जहाँ श्रीमंत शंकरदेव जी ने सत्रिया नृत्य शुरू किया था। इसलिए राज्य है असम!',
            englishVoice:
              'Memory hook: Sattriya takes its name from Assam’s Satra monasteries, founded by Srimanta Sankardeva!',
            visualCue: { labelA: 'Dance', valueA: 'Sattriya', labelB: 'State', valueB: 'Assam' },
          },
          {
            stageLabel: 'All 8 Dances',
            headline: 'Complete 8-Dance Cheat Card',
            boardLines: [
              'Bharatnatyam → Tamil Nadu | Kuchipudi → Andhra',
              'Kathakali & Mohiniyattam → Kerala',
              'Kathak → UP | Odissi → Odisha | Manipuri → Manipur',
            ],
            highlightPill: 'All 8 Covered!',
            hinglishVoice:
              'Saare 8 ek saans mein: Bharatnatyam Tamil Nadu, Kuchipudi Andhra, Kathakali aur Mohiniyattam Kerala, Kathak UP, aur Sattriya Assam!',
            hindiVoice:
              'आठों शास्त्रीय नृत्य एक साथ: भरतनाट्यम तमिलनाडु, कुचिपुड़ी आंध्र प्रदेश, कथकली और मोहिनीअट्टम केरल, कथक उत्तर प्रदेश, और सत्रिया असम!',
            englishVoice:
              'All 8 at a glance: Bharatnatyam Tamil Nadu, Kuchipudi Andhra, Kathakali & Mohiniyattam Kerala, Kathak UP, and Sattriya Assam!',
            visualCue: { equation: '8 Classical Dances Locked', stepHighlight: 2 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) Assam',
            boardLines: [
              'Correct Answer: Assam',
              'High-repeat 2026 Static GK pick!',
            ],
            highlightPill: 'Tick (C) Assam',
            hinglishVoice:
              'Option C Assam bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प सी, असम बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, Assam is correct!',
            visualCue: { equation: 'Answer: Assam', stepHighlight: 3 },
          },
          {
            stageLabel: 'Bonus Fact',
            headline: 'Remember Srimanta Sankardeva Too!',
            boardLines: [
              'SSC often asks: Who founded Sattriya?',
              'Answer: Srimanta Sankardeva',
            ],
            highlightPill: 'Sankardeva = Sattriya',
            hinglishVoice:
              'Agar poochein kisne shuru kiya, toh Srimanta Sankardeva tick karna!',
            hindiVoice:
              'अगर पूछें कि सत्रिया किसने शुरू किया, तो श्रीमंत शंकरदेव पर टिक करें!',
            englishVoice:
              'If asked who founded Sattriya, remember Srimanta Sankardeva!',
            visualCue: { equation: 'Founder: Sankardeva', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 13,
    phase: 'Phase 3: Final 2026 Blast',
    title: 'Boat & Stream Speed + Vitamin "Rath Ek Toffee" GK',
    subtitle: 'Downstream/Upstream time shortcut and instant Vitamin chemical names',
    targetMarks: 12,
    estimatedMinutes: 25,
    focusSections: ['Quant', 'General Awareness'],
    dayGoalHinglish:
      'Boat-Stream mein bas naav aur nadi ki speed jodo/ghatao, aur Vitamins ke liye "Rath Ek Toffee" yaad karo!',
    questions: [
      {
        id: 'd13-q1',
        day: 13,
        section: 'Quant',
        topic: 'Boat & Stream Round Trip',
        title: 'With River = Add, Against River = Subtract',
        repeatCount: 19,
        yearsAsked: ['2008', '2011', '2015', '2018', '2020', '2023', '2025'],
        probability2026: '93% Expected',
        solveTimeTraditional: '40 sec',
        solveTimeTrick: '6 sec',
        visualMode: 'speed_train',
        questionText:
          'A boat’s speed in still water is 12 km/h and the stream speed is 3 km/h. How much total time will it take to go 45 km downstream and return 45 km upstream?',
        questionTextHi:
          'शांत जल में एक नाव की गति 12 किमी/घंटा है और धारा की गति 3 किमी/घंटा है। धारा के अनुकूल 45 किमी जाने और धारा के प्रतिकूल 45 किमी वापस आने में कुल कितना समय लगेगा?',
        options: ['6 hours', '7 hours', '8 hours', '9 hours'],
        optionsHi: ['6 घंटे', '7 घंटे', '8 घंटे', '9 घंटे'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Jab nadi ke saath bahoge toh nadi dhakka degi: 12 + 3 = 15 ki speed! Jab ulta aaoge toh nadi rokegi: 12 − 3 = 9 ki speed! 45/15 = 3 ghante jaane mein, 45/9 = 5 ghante aane mein = 8 ghante!',
        class1AnalogyHi:
          'जब धारा के साथ चलोगे तो पानी धक्का देगा: 12 + 3 = 15 किमी/घंटा! वापस उल्टी दिशा में आओगे तो पानी रोकेगा: 12 − 3 = 9 किमी/घंटा! जाने में 45/15 = 3 घंटे, आने में 45/9 = 5 घंटे, कुल 8 घंटे!',
        class1AnalogyEnglish:
          'Going WITH the river pushes you: 12 + 3 = 15 km/h (45÷15 = 3 hrs). Coming AGAINST the river slows you: 12 - 3 = 9 km/h (45÷9 = 5 hrs). Total = 3 + 5 = 8 hours!',
        slowMethodSummary:
          'Trying to compute average speed 2ab/(a+b) when simple division takes 4 seconds.',
        speedTrickTitle: 'Push-Pull Speed Split',
        speedTrickFormula: 'Down = B + S = 15  |  Up = B − S = 9  |  45/15 + 45/9 = 3 + 5 = 8h',
        sscMindset:
          'SSC also asks the reverse: Downstream speed = 15, Upstream speed = 9 → Boat speed = (15+9)/2 = 12, Stream = (15−9)/2 = 3!',
        sscMindsetHi:
          'SSC इसे उल्टा भी पूछता है: अनुकूल चाल 15 और प्रतिकूल चाल 9 दी हो, तो नाव = (15+9)/2 = 12 और धारा = (15−9)/2 = 3!',
        examTrap:
          'Do NOT take average of 15 and 9 as 12 to divide 90/12 = 7.5 hrs! Upstream takes longer time, so average speed is NEVER 12!',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'River Pushes Downstream, Pulls Upstream',
            boardLines: [
              'Boat = 12 km/h | River = 3 km/h',
              'Downstream (Push): 12 + 3 = 15 km/h',
              'Upstream (Pull): 12 − 3 = 9 km/h',
            ],
            highlightPill: 'Down 15 | Up 9',
            hinglishVoice:
              'Bahut aasaan hai! Nadi ke saath jaoge toh speed judegi: 12 plus 3 = 15. Ulta aaoge toh ghategi: 12 minus 3 = 9!',
            hindiVoice:
              'बहुत आसान है! धारा के साथ चलोगे तो चाल जुड़ेगी: बारह प्लस तीन बराबर पंद्रह। उल्टा आओगे तो घटेगी: बारह माइनस तीन बराबर नौ!',
            englishVoice:
              'Super easy! With the river, add speeds: 12 + 3 = 15. Against the river, subtract: 12 - 3 = 9!',
            visualCue: { labelA: 'Downstream', valueA: '15 km/h', labelB: 'Upstream', valueB: '9 km/h' },
          },
          {
            stageLabel: '6-Sec Division',
            headline: '45÷15 = 3h  +  45÷9 = 5h',
            boardLines: [
              'Go 45 km @ 15 km/h = 3 hours',
              'Return 45 km @ 9 km/h = 5 hours',
              'Total Time = 3 + 5 = 8 hours',
            ],
            highlightPill: '3 + 5 = 8 Hours',
            hinglishVoice:
              '45 ko 15 se kata toh 3 ghante jaane ke, aur 45 ko 9 se kata toh 5 ghante aane ke! 3 plus 5 barabar 8 ghante!',
            hindiVoice:
              'पैंतालीस को पंद्रह से काटा तो तीन घंटे जाने के, और नौ से काटा तो पाँच घंटे आने के! तीन और पाँच कुल आठ घंटे!',
            englishVoice:
              '45 divided by 15 is 3 hours going, and 45 divided by 9 is 5 hours returning. 3 plus 5 equals 8 hours!',
            visualCue: { equation: '3h + 5h = 8 hours', stepHighlight: 2 },
          },
          {
            stageLabel: 'Trap Warning',
            headline: 'Never Divide 90 by 12!',
            boardLines: [
              'Trap: 90 ÷ 12 = 7.5 hours ❌ WRONG!',
              'Why? Boat spends MORE time at slow speed 9!',
            ],
            highlightPill: 'Avoid 90/12 Trap',
            hinglishVoice:
              'Khabardar! 90 ko 12 se divide mat karna, kyunki aane mein zyada samay lagta hai.',
            hindiVoice:
              'सावधान! नब्बे को बारह से भाग कभी मत देना, क्योंकि आने में अधिक समय लगता है।',
            englishVoice:
              'Careful! Never divide 90 by 12 — you spend more time traveling at the slower upstream speed.',
            visualCue: { equation: '3 + 5 = 8h ✅', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 8 Hours',
            boardLines: [
              'Correct Answer: 8 hours',
            ],
            highlightPill: 'Tick (C) 8 Hours',
            hinglishVoice:
              'Option C 8 hours bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प सी, आठ घंटे बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 8 hours is right!',
            visualCue: { equation: 'Answer: 8 hours', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd13-q2',
        day: 13,
        section: 'General Awareness',
        topic: 'Vitamins & Deficiency Diseases',
        title: '"Rath Ek Toffee" — Lock All 6 Vitamin Names',
        repeatCount: 25,
        yearsAsked: ['2006', '2009', '2012', '2015', '2018', '2021', '2023', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '15 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'gk_memory_card',
        questionText:
          'Deficiency of Vitamin C causes bleeding gums (Scurvy). What is the chemical name of Vitamin C?',
        questionTextHi:
          'विटामिन C की कमी से मसूड़ों से खून आना (स्कर्वी) रोग होता है। विटामिन C का रासायनिक नाम क्या है?',
        options: ['Retinol', 'Calciferol', 'Ascorbic Acid', 'Tocopherol'],
        optionsHi: ['रेटिनॉल (Retinol)', 'कैल्सीफेरोल (Calciferol)', 'एस्कॉर्बिक एसिड (Ascorbic Acid)', 'टोकोफेरोल (Tocopherol)'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Rath Ek Toffee yaad rakho (A-B-C-D-E-K): Ra=Retinol(A), Th=Thiamine(B), E=Ascorbic Acid(C), K=Calciferol(D), To=Tocopherol(E), Fee=Phylloquinone(K)!',
        class1AnalogyHi:
          '"रथ एक टॉफी" ट्रिक याद रखें (A-B-C-D-E-K): र=रेटिनॉल(A), थ=थायमिन(B), ए=एस्कॉर्बिक एसिड(C), क=कैल्सीफेरोल(D), टॉ=टोकोफेरोल(E), फी=फिलोक्विनोन(K)!',
        class1AnalogyEnglish:
          'Remember C = Citrus (lemons/oranges) = Scurvy = Ascorbic Acid! And use "Rath Ek Toffee" to unlock all 6 vitamins A, B, C, D, E, K!',
        slowMethodSummary:
          'Memorizing scientific names individually leads to mixing up Calciferol (D) and Tocopherol (E).',
        speedTrickTitle: 'RATH EK TOFFEE Code',
        speedTrickFormula: 'A:Retinol | B:Thiamine | C:Ascorbic | D:Calciferol | E:Tocopherol | K:Phyllo',
        sscMindset:
          'SSC asks Vitamin B12 (Cyanocobalamin - contains Cobalt!), Vitamin D (Calciferol - Rickets), and KEDA (fat-soluble) in Scientific Research GK!',
        sscMindsetHi:
          'SSC विज्ञान में विटामिन B12 (कोबाल्ट धातु वाला - सायनोकोबालामिन) और वसा में घुलनशील (K-E-D-A = कीड़ा) प्रश्न भी बार-बार पूछता है!',
        examTrap:
          'Vitamin D (sunlight/calcium) is CALCIFEROL (Calci = Calcium/Bones), not Tocopherol!',
        scenes: [
          {
            stageLabel: 'Memory Rhyme',
            headline: 'Rath Ek Toffee → A, B, C, D, E, K',
            boardLines: [
              'Ra (A) = Retinol (Night Blindness)',
              'Th (B) = Thiamine (Beriberi)',
              'Ek (C) = Ascorbic Acid (Scurvy)',
            ],
            highlightPill: 'C = Ascorbic Acid',
            hinglishVoice:
              'Yaad karne ki mast trick: Rath Ek Toffee! Ra se A Retinol, Tha se B Thiamine, aur E se C Ascorbic Acid!',
            hindiVoice:
              'याद करने की मज़ेदार ट्रिक: रथ एक टॉफी! र से रेटिनॉल ए, थ से थायमिन बी, और ए से एस्कॉर्बिक एसिड सी!',
            englishVoice:
              'Use the famous 3-word trick: Rath Ek Toffee! A is Retinol, B is Thiamine, C is Ascorbic Acid!',
            visualCue: { labelA: 'Vitamin C', valueA: 'Ascorbic Acid', labelB: 'Disease', valueB: 'Scurvy' },
          },
          {
            stageLabel: 'Second Half',
            headline: 'K = Calciferol (D), To = Tocopherol (E), Fee = K',
            boardLines: [
              'D = Calciferol (Rickets / Bones)',
              'E = Tocopherol (Beauty / Fertility)',
              'K = Phylloquinone (Blood Clotting)',
            ],
            highlightPill: 'All 6 Vitamins Locked!',
            hinglishVoice:
              'Aage dekho: Ka se D Calciferol, Ta se E Tocopherol, aur Fi se K Phylloquinone! Chhe ke chhe vitamins ekdum pakke!',
            hindiVoice:
              'आगे देखें: क से कैल्सीफेरोल डी, टॉ से टोकोफेरोल ई, और फी से फिलोक्विनोन के! सभी छह विटामिन पक्के!',
            englishVoice:
              'Finish the code: D is Calciferol for bones, E is Tocopherol, and K is Phylloquinone for blood clotting!',
            visualCue: { equation: 'A·B·C·D·E·K Locked', stepHighlight: 2 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) Ascorbic Acid',
            boardLines: [
              'Correct Answer: Ascorbic Acid',
              'C for Citrus (Amla, Lemon) → Ascorbic Acid!',
            ],
            highlightPill: 'Tick (C) Ascorbic Acid',
            hinglishVoice:
              'Option C Ascorbic Acid bilkul sahi hai! Khatte phalon mein Vitamin C hota hai.',
            hindiVoice:
              'विकल्प सी, एस्कॉर्बिक एसिड बिल्कुल सही है! खट्टे फलों में विटामिन सी होता है।',
            englishVoice:
              'Option C, Ascorbic Acid is right — found in citrus fruits!',
            visualCue: { equation: 'Answer: Ascorbic Acid', stepHighlight: 3 },
          },
          {
            stageLabel: 'Water vs Fat Soluble',
            headline: 'Bonus: Water = B & C | Fat = K, E, D, A (KEDA)',
            boardLines: [
              'Water-soluble: B & C',
              'Fat-soluble: K-E-D-A ("Keeda")',
            ],
            highlightPill: 'Fat = KEDA',
            hinglishVoice:
              'Bonus fact: Fat mein ghulne wale vitamins hain K-E-D-A matlab Keeda! Baki B aur C paani mein ghulte hain.',
            hindiVoice:
              'बोनस तथ्य: वसा में घुलनशील विटामिन हैं K-E-D-A यानी कीड़ा! बाकी बी और सी पानी में घुलते हैं।',
            englishVoice:
              'Bonus fact: Fat-soluble vitamins spell K-E-D-A, while B and C dissolve in water!',
            visualCue: { equation: 'Fat = KEDA | Water = BC', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 14,
    phase: 'Phase 3: Final 2026 Blast',
    title: 'HCF-LCM Ratio Trick + n(n+1) Reasoning Analogy',
    subtitle: '2026 high-probability predictor questions solved in under 5 seconds',
    targetMarks: 14,
    estimatedMinutes: 25,
    focusSections: ['Quant', 'Reasoning'],
    dayGoalHinglish:
      'Exam se 2 din pehle ye dono 2026 expected predictor patterns rat lo — 3 second se zyada nahi lagna chahiye.',
    questions: [
      {
        id: 'd14-q1',
        day: 14,
        section: 'Quant',
        topic: 'HCF & LCM Ratio Property',
        title: 'LCM = HCF × a × b — One-Step Multiply',
        repeatCount: 21,
        yearsAsked: ['2009', '2013', '2016', '2019', '2021', '2023', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '40 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'chocolate_work',
        questionText:
          'Two numbers are in the ratio 3 : 4 and their HCF is 15. Find their LCM.',
        questionTextHi:
          'दो संख्याएँ 3 : 4 के अनुपात में हैं और उनका महत्तम समापवर्तक (HCF) 15 है। उनका लघुत्तम समापवर्त्य (LCM) ज्ञात कीजिए।',
        options: ['120', '160', '180', '210'],
        optionsHi: ['120', '160', '180', '210'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'HCF sabka common hero hota hai! Jab ratio 3:4 aur HCF 15 diya ho, toh LCM nikalne ke liye bas teeno ko aapas mein gunaa kar do: 15 × 3 × 4 = 180!',
        class1AnalogyHi:
          'HCF सबका कॉमन हीरो होता है! जब अनुपात 3:4 और HCF 15 दिया हो, तो LCM निकालने के लिए बस तीनों को आपस में गुणा कर दो: 15 × 3 × 4 = 180!',
        class1AnalogyEnglish:
          'When two numbers are in co-prime ratio a:b and HCF is H, just multiply all three together! 15 × 3 × 4 = 180!',
        slowMethodSummary:
          'Finding both numbers (45 and 60) and then taking LCM of 45 and 60 adds extra work.',
        speedTrickTitle: 'H × a × b Triple Multiply',
        speedTrickFormula: 'LCM = HCF × a × b  (when a:b is simplified ratio)',
        sscMindset:
          'SSC sometimes gives LCM = 180 and Ratio = 3:4 and asks for HCF (just divide 180 ÷ 12 = 15!), or asks for the SUM of both numbers: 15×(3+4) = 105.',
        sscMindsetHi:
          'SSC कभी LCM = 180 और अनुपात 3:4 देकर HCF पूछ लेता है — बस 180 ÷ (3×4) = 15 कर दें!',
        examTrap:
          'Only multiply directly if ratio a:b has NO common factor (e.g., 3:4 is safe; 6:8 must be simplified to 3:4 first!).',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Multiply All Three Numbers Together!',
            boardLines: [
              'Ratio = 3 : 4 (no common factor)',
              'HCF = 15',
              'LCM = 15 × 3 × 4',
            ],
            highlightPill: '15 × 3 × 4',
            hinglishVoice:
              'Itna aasaan hai ki bina pen uthaye kar lo! Ratio 3 aur 4 hai, HCF 15 hai — teeno ko gunaa kar do: 15 tiya 45, aur 45 chauke 180!',
            hindiVoice:
              'इतना आसान है कि कुछ सेकंड में हल हो जाए! अनुपात तीन और चार है, और म.स. पंद्रह है — तीनों का गुणा करें: पंद्रह तिया पैंतालीस, और पैंतालीस चौके एक सौ अस्सी!',
            englishVoice:
              'Ultra-simple step! Multiply all three numbers together: 15 times 3 is 45, and 45 times 4 equals 180!',
            visualCue: { labelA: 'HCF', valueA: '15', labelB: 'Ratio', valueB: '3 : 4' },
          },
          {
            stageLabel: '3-Sec Product',
            headline: '15 × 12 = 180!',
            boardLines: [
              '3 × 4 = 12',
              '15 × 12 = 180',
              'Even faster: 15 × 4 = 60, 60 × 3 = 180!',
            ],
            highlightPill: '60 × 3 = 180',
            hinglishVoice:
              'Aur jaldi karna hai? Pehle 15 chauke 60 karo, phir 60 tiya 180! Ekdum 3 second mein jawab!',
            hindiVoice:
              'और जल्दी करना है? पहले पंद्रह चौके साठ करो, फिर साठ तिया एक सौ अस्सी! तीन सेकंड में उत्तर!',
            englishVoice:
              'Multiply 15 times 4 first to get 60, then 60 times 3 equals 180 in three seconds!',
            visualCue: { equation: '15 × 4 × 3 = 180', stepHighlight: 2 },
          },
          {
            stageLabel: 'Bonus Question',
            headline: 'What If They Ask SUM of Numbers?',
            boardLines: [
              'Sum = HCF × (a + b) = 15 × (3 + 4) = 105',
              'Difference = HCF × (b − a) = 15 × 1 = 15',
            ],
            highlightPill: 'Sum = H(a+b)',
            hinglishVoice:
              'Bonus trick: agar dono numbers ka JOD pooche, toh 15 guna 7 barabar 105!',
            hindiVoice:
              'बोनस ट्रिक: यदि दोनों संख्याओं का योग पूछे, तो पंद्रह गुणा सात बराबर एक सौ पाँच!',
            englishVoice:
              'Bonus trick: for the sum of both numbers, multiply HCF by (3 + 4): 15 times 7 = 105!',
            visualCue: { equation: 'LCM = 180 | Sum = 105', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 180',
            boardLines: [
              'Correct Answer: 180',
            ],
            highlightPill: 'Tick (C) 180',
            hinglishVoice:
              'Option C 180 bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प सी, एक सौ अस्सी बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 180 is right!',
            visualCue: { equation: 'Answer: 180', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd14-q2',
        day: 14,
        section: 'Reasoning',
        topic: 'Number Analogy n × (n+1)',
        title: '7 : 56 :: 9 : ? — Next-Door Friend Multiplication',
        repeatCount: 23,
        yearsAsked: ['2008', '2012', '2015', '2018', '2020', '2022', '2024', '2025'],
        probability2026: '95% Expected',
        solveTimeTraditional: '25 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'number_hops',
        questionText: 'Select the related number from the given alternatives: 7 : 56 :: 9 : ?',
        questionTextHi: 'दिए गए विकल्पों में से संबंधित संख्या चुनिए: 7 : 56 :: 9 : ?',
        options: ['72', '81', '90', '99'],
        optionsHi: ['72', '81', '90', '99'],
        correctIndex: 2,
        class1AnalogyHinglish:
          '7 ne apne agle padosi 8 se hath milaya: 7 × 8 = 56! Toh 9 apne agle padosi 10 se hath milayega: 9 × 10 = 90!',
        class1AnalogyHi:
          '7 ने अपने अगले पड़ोसी 8 से गुणा किया: 7 × 8 = 56! तो 9 अपने अगले पड़ोसी 10 से गुणा करेगा: 9 × 10 = 90!',
        class1AnalogyEnglish:
          '7 multiplies with its next-door neighbor 8: 7 × 8 = 56! So 9 multiplies with its next-door neighbor 10: 9 × 10 = 90!',
        slowMethodSummary:
          'Checking 7 × 8 = 56 and blindly multiplying 9 × 8 = 72 is the #1 exam trap here.',
        speedTrickTitle: 'n × (n + 1) Neighbor Rule',
        speedTrickFormula: 'n : n(n + 1)  OR  n² + n',
        sscMindset:
          'SSC puts 72 as Option (A) specifically to catch anyone doing ×8! In SSC Analogy priority order: Prime → Cube → Square → Multiply.',
        sscMindsetHi:
          'SSC जानबूझकर Option (A) में 72 (9×8) रखता है! SSC हमेशा गुणा से पहले वर्ग (n² + n) के नियम को प्राथमिकता देता है।',
        examTrap:
          'Option (A) 72 is 9 × 8! In SSC analogies, n × (n+1) is far more common than a fixed ×8 multiplier.',
        scenes: [
          {
            stageLabel: 'Easy Logic',
            headline: 'Multiply By Your Next-Door Neighbor!',
            boardLines: [
              '7’s next neighbor is 8 → 7 × 8 = 56',
              '9’s next neighbor is 10 → 9 × 10 = 90',
            ],
            highlightPill: '7×8 | 9×10',
            hinglishVoice:
              'Aasaan rule: Har number apne agle padosi se gunaa ho raha hai! 7 ka padosi 8, toh 7 atthe 56. 9 ka padosi 10, toh 9 daham 90!',
            hindiVoice:
              'हर संख्या अपने अगले पड़ोसी से गुणा हो रही है! सात का पड़ोसी आठ, तो सात अट्ठे छप्पन। नौ का पड़ोसी दस, तो नौ दहम नब्बे!',
            englishVoice:
              'Every number multiplies by its next-door neighbor! 7’s neighbor is 8 (56), so 9’s neighbor is 10 (90)!',
            visualCue: { labelA: '7 × (7+1)', valueA: '56', labelB: '9 × (9+1)', valueB: '90' },
          },
          {
            stageLabel: 'Trap Check',
            headline: 'Why 90 Beats 72 in SSC Priority',
            boardLines: [
              '7² + 7 = 49 + 7 = 56',
              '9² + 9 = 81 + 9 = 90',
              'SSC prefers n² + n rule over fixed ×8!',
            ],
            highlightPill: 'n² + n = 90',
            hinglishVoice:
              'Ise n square plus n bhi kehte hain: 7 ka square 49 plus 7 = 56. Toh 9 ka square 81 plus 9 = 90! 72 ke jaal mein mat phansna.',
            hindiVoice:
              'इसे n वर्ग प्लस n भी कहते हैं: नौ का वर्ग इक्यासी प्लस नौ बराबर नब्बे! बहत्तर के जाल में मत फँसना।',
            englishVoice:
              'It is also n squared plus n: 49 + 7 = 56, so 81 + 9 = 90. Always prefer n²+n over a flat multiplier!',
            visualCue: { equation: '9² + 9 = 90', stepHighlight: 2 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 90',
            boardLines: [
              'Correct Answer: 90',
              'Day 14 Complete — Tomorrow Is Final Revision!',
            ],
            highlightPill: 'Tick (C) 90',
            hinglishVoice:
              'Option C 90 bilkul sahi hai! Kal Day 15 aakhri blast hai, phir Day 16 ko exam phod dena!',
            hindiVoice:
              'विकल्प सी, नब्बे बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 90 is right! Tomorrow is Day 15 final blast before your Day 16 exam!',
            visualCue: { equation: 'Answer: 90', stepHighlight: 3 },
          },
          {
            stageLabel: 'Pattern Note',
            headline: 'Watch Out for n³ + n Too (2:10 :: 3:30)',
            boardLines: [
              '2³ + 2 = 10  |  3³ + 3 = 30',
              'Check squares & cubes first in Reasoning!',
            ],
            highlightPill: 'n³ + n Watch',
            hinglishVoice:
              'Cube plus same number bhi yaad rakhna: 2 ka cube 8 plus 2 = 10, 3 ka cube 27 plus 3 = 30!',
            hindiVoice:
              'इसी तरह घन प्लस वही संख्या भी याद रखें: दो का घन आठ प्लस दो बराबर दस!',
            englishVoice:
              'Also watch for n³ + n patterns like 2:10 and 3:30!',
            visualCue: { equation: '9 × 10 = 90', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
  {
    day: 15,
    phase: 'Phase 3: Final 2026 Blast',
    title: 'Divisibility-9 Digital Sum + 61st Amendment Final Wrap',
    subtitle: 'Day 15 final exam readiness check for tomorrow’s Day 16 SSC CHSL paper',
    targetMarks: 16,
    estimatedMinutes: 25,
    focusSections: ['Quant', 'General Awareness'],
    dayGoalHinglish:
      'Day 15 poora karte hi aapka 15-din ka full cycle ready hai! Kal Day 16 ko 15-15 minute ke sectional timer ke saath paper phod dena.',
    questions: [
      {
        id: 'd15-q1',
        day: 15,
        section: 'Quant',
        topic: 'Divisibility by 9 (Cut 9s)',
        title: 'Cancel Pairs That Add to 9 — 2-Second Divisibility',
        repeatCount: 26,
        yearsAsked: ['2010', '2014', '2017', '2019', '2021', '2022', '2024', '2025'],
        probability2026: '98% Expected',
        solveTimeTraditional: '35 sec',
        solveTimeTrick: '3 sec',
        visualMode: 'number_hops',
        questionText:
          'If the 8-digit number 4567x234 is completely divisible by 9, find the smallest single-digit value of x.',
        questionTextHi:
          'यदि 8 अंकों की संख्या 4567x234, 9 से पूर्णतः विभाज्य है, तो x का सबसे छोटा एकल-अंकीय मान ज्ञात कीजिए।',
        options: ['3', '4', '5', '6'],
        optionsHi: ['3', '4', '5', '6'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Jodna band karo, bas 9 banane wali jodiyan kaat do! 4+5=9 kata! 7+2=9 kata! 6+3=9 kata! Sirf 4 aur x bacha. 4 mein kya jodein ki 9 bane? 5!',
        class1AnalogyHi:
          'जोड़ना बंद करो, बस 9 बनाने वाली जोड़ियाँ काट दो! 4+5=9 कटा, 7+2=9 कटा, 6+3=9 कटा! केवल 4 और x बचा। 4 में क्या जोड़ें कि 9 बने? उत्तर 5!',
        class1AnalogyEnglish:
          'Don’t add all digits! Just cross out pairs that make 9: 4+5=9 (gone!), 7+2=9 (gone!), 6+3=9 (gone!). Only 4 + x remains — so x = 5!',
        slowMethodSummary:
          'Adding 4+5+6+7+2+3+4 = 31 and finding next multiple 36 is slower and error-prone on 10-digit numbers.',
        speedTrickTitle: '9-Cut Elimination Method',
        speedTrickFormula: 'Cross out 4+5, 7+2, 6+3  →  Leftover 4 + x = 9  ⇒  x = 5',
        sscMindset:
          'SSC’s #1 Number System trick in 2020–2025 is 72 (8×9) and 88 (8×11) divisibility! Always solve the 8-rule (last 3 digits) FIRST, then the 9-cut rule!',
        sscMindsetHi:
          '2020–2025 में SSC का सबसे पसंदीदा प्रश्न 72 (8×9) और 88 (8×11) से विभाज्यता है! पहले आखिरी 3 अंकों से 8 की जाँच करें, फिर 9 काटने वाली ट्रिक लगाएँ!',
        examTrap:
          'Works for 9 (and 3!). If question asks Divisible by 72, check 9 AND last 3 digits divisible by 8!',
        scenes: [
          {
            stageLabel: 'Quick Cut',
            headline: 'Play "Make 9 and Cross Out!"',
            boardLines: [
              'Digits: 4  5  6  7  x  2  3  4',
              'Cross 4 + 5 = 9 ❌',
              'Cross 7 + 2 = 9 ❌  |  Cross 6 + 3 = 9 ❌',
            ],
            highlightPill: '3 Pairs Crossed!',
            hinglishVoice:
              'Jodna band karo, bas jinke jod se 9 bane unhe kaat do! 4 aur 5 kata! 7 aur 2 kata! 6 aur 3 kata!',
            hindiVoice:
              'जोड़ना बंद करो, बस जिनके जोड़ से नौ बने उन्हें काट दो! चार और पाँच कटा, सात और दो कटा, छह और तीन कटा!',
            englishVoice:
              'Play the "Cross out 9s" game! 4 plus 5 is 9 — cross! 7 plus 2 is 9 — cross! 6 plus 3 is 9 — cross!',
            visualCue: { labelA: 'Crossed 9s', valueA: '4+5, 7+2, 6+3', labelB: 'Leftover', valueB: '4 + x' },
          },
          {
            stageLabel: '2-Sec Finish',
            headline: 'Only 4 and x Survived → 4 + x = 9',
            boardLines: [
              'Remaining digit: 4 + x',
              'To reach 9: 4 + 5 = 9',
              'So x = 5!',
            ],
            highlightPill: 'x = 5',
            hinglishVoice:
              'Ab sirf 4 aur x bacha! 4 mein kya jodein ki 9 ban jaaye? 5! Bas 3 second mein x = 5 nikal aaya!',
            hindiVoice:
              'अब केवल चार और x बचा! चार में क्या जोड़ें कि नौ बन जाए? पाँच! बस तीन सेकंड में x बराबर पाँच आ गया!',
            englishVoice:
              'Only 4 and x remain! What plus 4 equals 9? 5! Answer x = 5 in three seconds!',
            visualCue: { equation: '4 + x = 9 → x = 5', stepHighlight: 2 },
          },
          {
            stageLabel: '72 / 88 Combo',
            headline: '2026 Favorite: Divisible by 72 or 88',
            boardLines: [
              '72 = 8 × 9 → Last 3 digits ÷ 8, then Cut 9s!',
              '88 = 8 × 11 → Last 3 digits ÷ 8, then Alt sum ÷ 11!',
            ],
            highlightPill: '72 = 8×9 | 88 = 8×11',
            hinglishVoice:
              'Exam mein 72 ya 88 se divide wala sawal aaye toh pehle aakhri 3 digit 8 se check karo, phir 9 ya 11 lagao!',
            hindiVoice:
              'परीक्षा में बहत्तर या अट्ठासी का प्रश्न आए तो पहले अंतिम तीन अंक आठ से जाँचें, फिर नौ या ग्यारह का नियम लगाएं!',
            englishVoice:
              'For 72 or 88 divisibility questions, check the last 3 digits for 8 first, then apply 9 or 11!',
            visualCue: { equation: '72 = 8 × 9', stepHighlight: 3 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 5',
            boardLines: [
              'Correct Answer: 5',
            ],
            highlightPill: 'Tick (C) 5',
            hinglishVoice:
              'Option C, 5 bilkul sahi jawab hai!',
            hindiVoice:
              'विकल्प सी, पाँच बिल्कुल सही उत्तर है!',
            englishVoice:
              'Option C, 5 is right!',
            visualCue: { equation: 'Answer: 5', stepHighlight: 4 },
          },
        ],
      },
      {
        id: 'd15-q2',
        day: 15,
        section: 'General Awareness',
        topic: 'Top Constitutional Amendments',
        title: '61st Amendment (21 → 18) + 2026 Sectional Timer Plan',
        repeatCount: 24,
        yearsAsked: ['2007', '2010', '2014', '2017', '2019', '2022', '2024', '2025'],
        probability2026: '96% Expected',
        solveTimeTraditional: '15 sec',
        solveTimeTrick: '2 sec',
        visualMode: 'gk_memory_card',
        questionText:
          'Which Constitutional Amendment reduced the voting age in India from 21 years to 18 years?',
        questionTextHi:
          'किस संविधान संशोधन द्वारा भारत में मतदान की आयु 21 वर्ष से घटाकर 18 वर्ष की गई थी?',
        options: ['42nd Amendment', '44th Amendment', '61st Amendment', '86th Amendment'],
        optionsHi: ['42वाँ संशोधन', '44वाँ संशोधन', '61वाँ संशोधन', '86वाँ संशोधन'],
        correctIndex: 2,
        class1AnalogyHinglish:
          'Seedhi trick: 1988-89 mein 61st Amendment se vote dene ki umar 21 se 18 hui! Saath hi 42 (Mini Constitution), 44 (Property Right), 86 (Education) pakke yaad rakho.',
        class1AnalogyHi:
          '61वें संविधान संशोधन (1988) द्वारा मतदान की आयु 21 वर्ष से घटाकर 18 वर्ष की गई थी! इसके साथ 42वाँ (लघु संविधान), 44वाँ (संपत्ति अधिकार) और 86वाँ (शिक्षा का अधिकार) भी पक्के याद रखें।',
        class1AnalogyEnglish:
          'Lock the "Big 4 Amendments" of SSC CHSL: 42nd (Mini Constitution), 44th (Property Right), 61st (Voting 21→18), and 86th (Free Education)!',
        slowMethodSummary:
          'Getting confused between 42nd, 44th, 61st, and 73rd Amendments in the final exam.',
        speedTrickTitle: 'Big-4 Amendments Lock',
        speedTrickFormula: '42: Mini-Const | 44: Property | 61: Vote 21→18 | 86: Art 21A Education',
        sscMindset:
          'SSC 2026 Tier-1 has a STRICT 15-minute sectional timer for EACH of the 4 subjects (Para 13.8)! You cannot carry leftover GK time into Quant anymore — practice each subject inside 15 minutes!',
        sscMindsetHi:
          'SSC CHSL 2026 के नए पैटर्न (Para 13.8) में हर विषय के लिए 15 मिनट का अलग सेक्शनल टाइमर है! अब GK का बचा समय Quant में नहीं ले जा सकते, इसलिए हर विषय की प्रैक्टिस 15 मिनट में करें!',
        examTrap:
          'Do not confuse 61st Amendment (1988, Voting Age) with 86th Amendment (2002, Right to Education).',
        scenes: [
          {
            stageLabel: 'Big 4 Lock',
            headline: '61st Amendment (1988): Voting Age 21 → 18',
            boardLines: [
              '61st Amendment Act, 1988 (enforced 1989)',
              'Reduced Lok Sabha & Assembly voting age: 21 → 18',
              'PM at that time: Rajiv Gandhi',
            ],
            highlightPill: '61st = Vote 18',
            hinglishVoice:
              'SSC ka sabse pyara amendment: 61st Amendment 1988! Isse vote dene ki umar 21 saal se ghatakar 18 saal kar di gayi!',
            hindiVoice:
              'एसएससी का सबसे प्रमुख प्रश्न: इकसठवाँ संविधान संशोधन उन्नीस सौ अट्ठासी! इसके द्वारा मतदान की आयु इक्कीस से घटाकर अठारह वर्ष की गई!',
            englishVoice:
              'SSC’s favorite amendment: the 61st Amendment of 1988 lowered the voting age from 21 to 18 years!',
            visualCue: { labelA: 'Amendment', valueA: '61st (1988)', labelB: 'Voting Age', valueB: '21 → 18' },
          },
          {
            stageLabel: 'All 4 Together',
            headline: '42, 44, 61, 86 — Your Final GK Shield',
            boardLines: [
              '42nd (1976): Mini Constitution + Fundamental Duties',
              '44th (1978): Right to Property → Legal Right',
              '86th (2002): Free Education (Art 21A)',
            ],
            highlightPill: '42 · 44 · 61 · 86',
            hinglishVoice:
              'Charon ek saath yaad kar lo: 42 Mini Constitution, 44 Property right, 61 Vote umar 18, aur 86 Education Art 21A!',
            hindiVoice:
              'चारों संशोधन एक साथ याद करें: बयालीसवाँ लघु संविधान, चौवालीसवाँ संपत्ति अधिकार, इकसठवाँ मतदान आयु, और छियासीवाँ शिक्षा का अधिकार!',
            englishVoice:
              'Lock all four: 42nd is Mini Constitution, 44th moved Property right, 61st is Voting age 18, 86th is Education!',
            visualCue: { equation: '42 · 44 · 61 · 86 Locked', stepHighlight: 2 },
          },
          {
            stageLabel: 'Final Answer',
            headline: 'Option (C) 61st Amendment',
            boardLines: [
              'Correct Answer: 61st Amendment',
              'Day 15 Complete — Ready for Day 16 Exam!',
            ],
            highlightPill: 'Tick (C) 61st',
            hinglishVoice:
              'Option C 61st Amendment bilkul sahi hai! Shabaash! Aapne Day 1 se Day 15 poora kar liya!',
            hindiVoice:
              'विकल्प सी, इकसठवाँ संशोधन बिल्कुल सही उत्तर है! शाबाश, आपने पंद्रह दिन का पूरा कोर्स पूरा कर लिया!',
            englishVoice:
              'Option C, 61st Amendment is right! Well done — you finished all 15 days and are ready to pass on Day 16!',
            visualCue: { equation: 'Day 15 Complete!', stepHighlight: 3 },
          },
          {
            stageLabel: 'Trap Check',
            headline: '61st (Voting) vs 73rd (Panchayat) vs 86th (Education)',
            boardLines: [
              '61st (1988) → Voting age 21 to 18 years',
              '73rd (1992) → Panchayati Raj (Part IX)',
              '86th (2002) → Free Education (Article 21A)',
            ],
            highlightPill: 'Option (C) 61st Final',
            hinglishVoice:
              'Exam mein 61 aur 86 mein confuse mat hona: 61st vote dene ki umar 18 ke liye hai, aur 86th shiksha ke adhikar ke liye!',
            hindiVoice:
              'परीक्षा में इकसठवें और छियासीवें में भ्रमित न हों: इकसठवाँ मतदान की आयु अठारह करने के लिए है, और छियासीवाँ शिक्षा के अधिकार के लिए!',
            englishVoice:
              'Never confuse 61st with 86th in the exam: 61st lowered the voting age to 18, while 86th added Right to Education!',
            visualCue: { equation: '61st = Vote 18 | 86th = Edu', stepHighlight: 4 },
          },
        ],
      },
    ],
  },
];
