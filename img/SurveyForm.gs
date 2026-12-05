/**
 * Google Apps Script – builds the bilingual (English / Bangla) survey as a Google Form.
 *
 * Reaction of Bangladeshi Tertiary-Level English Literature Teachers towards Homosexuality
 *
 * HOW TO USE
 *  1. Go to https://script.google.com  ->  New project.
 *  2. Delete the sample code, paste this whole file, and click Save.
 *  3. Select the function  createSurveyForm  and click Run.
 *  4. Approve the permission prompt (it needs to create a Google Form in your Drive).
 *  5. Open View -> Logs (or the Execution log) to get the edit link of the new form.
 *     The form is also in your Google Drive under the title set in CONFIG.FORM_TITLE.
 *  The run takes about 1-2 minutes because the form has ~110 questions. Run it only once,
 *  otherwise you will get duplicate forms.
 *
 * DESIGN NOTES
 *  - There are NO grid questions. Every row of the original tables (Q8-16, Q21-23, Q25-41,
 *    Q45-50, Q52-59, Q84-94, Q98-103) is its own multiple-choice question with the same
 *    answer scale, so each question gets full width.
 *  - Every question and answer is bilingual: "English / Bangla".
 *  - "Other: ____" entries are turned into Google Forms' built-in "Other" option.
 *    (Google fixes that option's label to "Other" in the form's language.)
 *  - "Select all that apply" questions (Q43, Q104) are checkboxes; all the rest are
 *    single-choice. The 7 open-ended items (Q74-76, Q106-109) are paragraph text.
 *  - Required: all closed questions, except the optional/conditional ones
 *    (Q43, Q44, Q81 - only for people who answered "Yes" earlier; Q71-73 - optional by design).
 *    Open-ended questions are optional.
 *  - Each of the 19 sections is its own page. Set INCLUDE_TEACHER_MODULE to false to build
 *    the general version without Part B (Sections 13-19, Q77-Q109).
 */

const CONFIG = {
  FORM_TITLE: "Reaction of Bangladeshi Tertiary-Level English Literature Teachers towards Homosexuality / সমকামিতার প্রতি বাংলাদেশের উচ্চশিক্ষা স্তরের ইংরেজি সাহিত্যের শিক্ষকদের প্রতিক্রিয়া",
  FORM_DESCRIPTION: 'Survey Questionnaire / জরিপ প্রশ্নমালা\n\nPlease choose the answer that best reflects your view. / আপনার মতামত সবচেয়ে ভালোভাবে প্রকাশ করে এমন উত্তরটি বেছে নিন।',
  CONFIRMATION_MESSAGE: 'Thank you for your response. / আপনার উত্তরের জন্য ধন্যবাদ।',
  INCLUDE_TEACHER_MODULE: true,   // false = general version (Sections 1-12 only)
  SHOW_PROGRESS_BAR: true
};

// Answer scales reused across many questions: [English, Bangla]
const SCALES = {
  YES_NO: [["Yes", "হ্যাঁ"], ["No", "না"]],
  TRUE_FALSE_NOTSURE: [["True", "সত্য"], ["False", "মিথ্যা"], ["Not sure", "নিশ্চিত নই"]],
  FREQUENCY: [["Never", "কখনোই না"], ["Rarely", "কদাচিৎ"], ["Sometimes", "মাঝে মাঝে"], ["Often", "প্রায়ই"], ["Very often", "খুব প্রায়ই"]],
  AGREEMENT: [["Strongly disagree", "দৃঢ়ভাবে অসম্মত"], ["Disagree", "অসম্মত"], ["Neutral", "নিরপেক্ষ"], ["Agree", "সম্মত"], ["Strongly agree", "দৃঢ়ভাবে সম্মত"]],
  COMFORT: [["Very uncomfortable", "অত্যন্ত অস্বস্তিকর"], ["Uncomfortable", "অস্বস্তিকর"], ["Neutral", "নিরপেক্ষ"], ["Comfortable", "স্বস্তিকর"], ["Very comfortable", "অত্যন্ত স্বস্তিকর"]],
  WILLINGNESS: [["Definitely not", "অবশ্যই না"], ["Probably not", "সম্ভবত না"], ["Unsure", "অনিশ্চিত"], ["Probably yes", "সম্ভবত হ্যাঁ"], ["Definitely yes", "অবশ্যই হ্যাঁ"]],
  YES_NO_NOTSURE_PNS: [["Yes", "হ্যাঁ"], ["No", "না"], ["Not sure", "নিশ্চিত নই"], ["Prefer not to say", "বলতে চাই না"]],
  YES_NO_PNS: [["Yes", "হ্যাঁ"], ["No", "না"], ["Prefer not to say", "বলতে চাই না"]]
};

// The questionnaire. type: section | header | mc (single choice) | cb (checkboxes) | text (paragraph)
const SURVEY = [
  { type: 'section', num: 1, title: "Section 1 | Background Information\nবিভাগ 1 | পটভূমির তথ্য", help: "PART A | GENERAL SECTIONS\nঅংশ ক | সাধারণ বিভাগ" },
  { type: "mc", n: 1, en: "What is your academic discipline?", bn: "আপনার শিক্ষাগত বিষয় (বিভাগ) কোনটি?", choices: [["Arts and humanities", "কলা ও মানবিক"], ["Social sciences", "সামাজিক বিজ্ঞান"], ["Business", "ব্যবসায় শিক্ষা"], ["Science", "বিজ্ঞান"], ["Engineering and technology", "প্রকৌশল ও প্রযুক্তি"], ["Medicine and health sciences", "চিকিৎসা ও স্বাস্থ্য বিজ্ঞান"], ["Law", "আইন"], ["Education", "শিক্ষা"], ["Madrasah", "মাদ্রাসা"]], other: true },
  { type: "mc", n: 2, en: "Where did you live while studying?", bn: "পড়াশোনার সময় আপনি কোথায় থাকতেন?", choices: [["With family", "পরিবারের সঙ্গে"], ["University hall or hostel", "বিশ্ববিদ্যালয়ের হল বা হোস্টেলে"], ["Shared accommodation", "ভাগাভাগির বাসায় (মেস/শেয়ার্ড)"], ["Alone", "একা"]], other: true },
  { type: "mc", n: 3, en: "What is your religion?", bn: "আপনার ধর্ম কী?", choices: [["Islam", "ইসলাম"], ["Hinduism", "হিন্দুধর্ম"], ["Buddhism", "বৌদ্ধধর্ম"], ["Christianity", "খ্রিস্টধর্ম"], ["No religion", "ধর্মহীন"], ["Prefer not to say", "বলতে চাই না"]], other: true },
  { type: "mc", n: 4, en: "How would you describe your family’s socioeconomic background?", bn: "আপনার পরিবারের আর্থ-সামাজিক পটভূমি কেমন বলে বর্ণনা করবেন?", choices: [["Lower income", "নিম্ন আয়"], ["Lower-middle income", "নিম্ন-মধ্যম আয়"], ["Middle income", "মধ্যম আয়"], ["Upper-middle income", "উচ্চ-মধ্যম আয়"], ["Higher income", "উচ্চ আয়"], ["Not sure", "নিশ্চিত নই"], ["Prefer not to say", "বলতে চাই না"]] },
  { type: 'section', num: 2, title: "Section 2 | Understanding and Knowledge\nবিভাগ 2 | ধারণা ও জ্ঞান", help: "" },
  { type: "mc", n: 5, en: "Before this survey, have you heard the term “homosexuality”?", bn: "এই জরিপের আগে আপনি কি “সমকামিতা” শব্দটি শুনেছেন?", choices: SCALES.YES_NO },
  { type: "mc", n: 6, en: "How would you describe your current knowledge of homosexuality?", bn: "সমকামিতা সম্পর্কে আপনার বর্তমান জ্ঞানকে আপনি কীভাবে বর্ণনা করবেন?", choices: [["Very limited", "অত্যন্ত সীমিত"], ["Limited", "সীমিত"], ["Moderate", "মাঝারি"], ["Good", "ভালো"], ["Very good", "খুব ভালো"]] },
  { type: "mc", n: 7, en: "Which of the following best describes homosexuality?", bn: "নিচের কোনটি সমকামিতাকে সবচেয়ে ভালোভাবে বর্ণনা করে?", choices: [["Sexual or romantic attraction to people of the same sex", "একই লিঙ্গের মানুষের প্রতি যৌন বা রোমান্টিক আকর্ষণ"], ["A temporary lifestyle choice", "সাময়িক জীবনধারার পছন্দ"], ["A mental illness", "মানসিক রোগ"], ["A criminal behavior", "অপরাধমূলক আচরণ"], ["I am not sure", "আমি নিশ্চিত নই"]], other: true },
  { type: 'header', title: "Please mark each statement as True, False, or Not sure.\nপ্রতিটি বিবৃতিকে সত্য, মিথ্যা বা নিশ্চিত নই হিসেবে চিহ্নিত করুন।" },
  { type: "mc", n: 8, en: "Homosexuality and transgender identity refer to the same thing.", bn: "সমকামিতা ও ট্রান্সজেন্ডার পরিচয় একই জিনিসকে বোঝায়।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 9, en: "A person’s sexual orientation and gender identity are the same concept.", bn: "একজন ব্যক্তির যৌন অভিমুখিতা ও জেন্ডার পরিচয় একই ধারণা।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 10, en: "Homosexuality is a sexual orientation.", bn: "সমকামিতা একটি যৌন অভিমুখিতা।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 11, en: "Homosexuality can be changed through pressure, punishment, or counseling intended to change orientation.", bn: "চাপ, শাস্তি বা অভিমুখিতা বদলানোর উদ্দেশ্যে কাউন্সেলিংয়ের মাধ্যমে সমকামিতা বদলানো যায়।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 12, en: "Homosexual people can have healthy and committed romantic relationships.", bn: "সমকামী মানুষ সুস্থ ও প্রতিশ্রুতিবদ্ধ রোমান্টিক সম্পর্কে থাকতে পারেন।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 13, en: "Homosexuality is classified as a mental illness by current major medical and psychological organizations.", bn: "বর্তমানে প্রধান চিকিৎসা ও মনস্তাত্ত্বিক সংস্থাগুলো সমকামিতাকে মানসিক রোগ হিসেবে শ্রেণিবদ্ধ করে।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 14, en: "Homosexuality is the result of poor parenting.", bn: "সমকামিতা খারাপ লালন-পালনের ফল।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 15, en: "Homosexuality is a contagious condition.", bn: "সমকামিতা একটি সংক্রামক অবস্থা।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 16, en: "Homosexual people can be good parents.", bn: "সমকামী মানুষ ভালো অভিভাবক হতে পারেন।", choices: SCALES.TRUE_FALSE_NOTSURE },
  { type: "mc", n: 17, en: "How confident are you in your answers to the previous questions?", bn: "পূর্ববর্তী প্রশ্নগুলোর উত্তরে আপনি কতটা আত্মবিশ্বাসী?", choices: [["Not at all confident", "মোটেও আত্মবিশ্বাসী নই"], ["Slightly confident", "সামান্য আত্মবিশ্বাসী"], ["Moderately confident", "মোটামুটি আত্মবিশ্বাসী"], ["Very confident", "অত্যন্ত আত্মবিশ্বাসী"], ["Extremely confident", "পুরোপুরি আত্মবিশ্বাসী"]] },
  { type: 'section', num: 3, title: "Section 3 | Sources of Information\nবিভাগ 3 | তথ্যের উৎস", help: "" },
  { type: "mc", n: 18, en: "Where did you first learn about homosexuality?", bn: "সমকামিতা সম্পর্কে আপনি প্রথম কোথা থেকে জেনেছেন?", choices: [["Family", "পরিবার"], ["Friends", "বন্ধুবান্ধব"], ["University or school", "বিশ্ববিদ্যালয় বা স্কুল"], ["Religious teaching", "ধর্মীয় শিক্ষা"], ["Television or films", "টেলিভিশন বা চলচ্চিত্র"], ["Pornography", "পর্নোগ্রাফি"], ["Newspapers or books", "সংবাদপত্র বা বই"], ["Social media", "সামাজিক যোগাযোগমাধ্যম"], ["Online news or websites", "অনলাইন সংবাদ বা ওয়েবসাইট"], ["Personal experience", "ব্যক্তিগত অভিজ্ঞতা"]], other: true },
  { type: "mc", n: 19, en: "Which source currently influences your views on homosexuality the most?", bn: "বর্তমানে কোন উৎস সমকামিতা সম্পর্কে আপনার মতামতকে সবচেয়ে বেশি প্রভাবিত করে?", choices: [["Family", "পরিবার"], ["Friends", "বন্ধুবান্ধব"], ["Religious teachings", "ধর্মীয় শিক্ষা"], ["Teachers or university", "শিক্ষক বা বিশ্ববিদ্যালয়"], ["Social media", "সামাজিক যোগাযোগমাধ্যম"], ["News media", "সংবাদমাধ্যম"], ["Films or television", "চলচ্চিত্র বা টেলিভিশন"], ["Personal experience", "ব্যক্তিগত অভিজ্ঞতা"]], other: true },
  { type: "mc", n: 20, en: "How accurate do you consider information about homosexuality received from social media?", bn: "সামাজিক যোগাযোগমাধ্যম থেকে পাওয়া সমকামিতা বিষয়ক তথ্য আপনার কাছে কতটা সঠিক মনে হয়?", choices: [["Very inaccurate", "অত্যন্ত ভুল"], ["Inaccurate", "ভুল"], ["Neither accurate nor inaccurate", "সঠিকও নয়, ভুলও নয়"], ["Accurate", "সঠিক"], ["Very accurate", "অত্যন্ত সঠিক"], ["Not sure", "নিশ্চিত নই"]] },
  { type: 'header', title: "How often do you experience each of the following?\nনিচের বিষয়গুলোর মুখোমুখি আপনি কত ঘন ঘন হন?" },
  { type: "mc", n: 21, en: "How often do you encounter discussions about homosexuality online?", bn: "অনলাইনে সমকামিতা নিয়ে আলোচনার মুখোমুখি আপনি কত ঘন ঘন হন?", choices: SCALES.FREQUENCY },
  { type: "mc", n: 22, en: "How often do you encounter negative or insulting content about homosexual people online?", bn: "অনলাইনে সমকামী মানুষ সম্পর্কে নেতিবাচক বা অপমানজনক কনটেন্টের মুখোমুখি আপনি কত ঘন ঘন হন?", choices: SCALES.FREQUENCY },
  { type: "mc", n: 23, en: "How often do you encounter positive or supportive content about homosexual people online?", bn: "অনলাইনে সমকামী মানুষ সম্পর্কে ইতিবাচক বা সহায়ক কনটেন্টের মুখোমুখি আপনি কত ঘন ঘন হন?", choices: SCALES.FREQUENCY },
  { type: "mc", n: 24, en: "Have you ever watched a film, television program, documentary, or online video featuring homosexual characters or people?", bn: "আপনি কি কখনো সমকামী চরিত্র বা মানুষ সম্পর্কিত কোনো চলচ্চিত্র, টেলিভিশন অনুষ্ঠান, প্রামাণ্যচিত্র বা অনলাইন ভিডিও দেখেছেন?", choices: [["Yes", "হ্যাঁ"], ["No", "না"], ["Not sure / do not remember", "নিশ্চিত নই / মনে নেই"]] },
  { type: 'section', num: 4, title: "Section 4 | Attitudes and Beliefs\nবিভাগ 4 | দৃষ্টিভঙ্গি ও বিশ্বাস", help: "" },
  { type: 'header', title: "To what extent do you agree or disagree with each statement?\nপ্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?" },
  { type: "mc", n: 25, en: "Homosexual people deserve the same respect as everyone else.", bn: "সমকামী মানুষ অন্য সবার মতোই সমান সম্মান পাওয়ার যোগ্য।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 26, en: "Homosexual people should be treated equally in universities.", bn: "বিশ্ববিদ্যালয়ে সমকামী মানুষের সঙ্গে সমান আচরণ করা উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 27, en: "Homosexual people should have the same legal rights as other citizens.", bn: "অন্য নাগরিকদের মতো সমকামী মানুষেরও একই আইনি অধিকার থাকা উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 28, en: "Homosexual people should be able to live openly if they choose.", bn: "সমকামী মানুষ চাইলে খোলাখুলিভাবে জীবনযাপন করতে পারা উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 29, en: "Homosexuality is morally wrong.", bn: "সমকামিতা নৈতিকভাবে অন্যায়।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 30, en: "Homosexual people can contribute positively to society.", bn: "সমকামী মানুষ সমাজে ইতিবাচক অবদান রাখতে পারেন।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 31, en: "I feel uncomfortable when I see two people of the same sex showing romantic affection.", bn: "একই লিঙ্গের দুজন মানুষকে রোমান্টিক ভালোবাসা প্রকাশ করতে দেখলে আমি অস্বস্তি বোধ করি।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 32, en: "I feel uncomfortable discussing homosexuality.", bn: "সমকামিতা নিয়ে আলোচনা করতে আমি অস্বস্তি বোধ করি।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 33, en: "I would feel embarrassed if someone close to me were homosexual.", bn: "আমার কাছের কেউ সমকামী হলে আমি লজ্জিত বোধ করব।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 34, en: "I would feel sympathy for a homosexual person facing discrimination.", bn: "বৈষম্যের শিকার সমকামী মানুষের প্রতি আমি সহানুভূতি বোধ করব।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 35, en: "I believe homosexual people are often unfairly judged.", bn: "আমি মনে করি সমকামী মানুষ প্রায়ই অন্যায়ভাবে বিচারের শিকার হন।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 36, en: "Universities should protect students from harassment based on sexual orientation.", bn: "যৌন অভিমুখিতার কারণে হয়রানি থেকে শিক্ষার্থীদের সুরক্ষা দেওয়া বিশ্ববিদ্যালয়ের উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 37, en: "Society should become more accepting of homosexuality.", bn: "সমাজের উচিত সমকামিতার প্রতি আরও গ্রহণশীল হওয়া।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 38, en: "Acceptance of homosexuality would threaten Bangladeshi culture.", bn: "সমকামিতা গ্রহণ করলে বাংলাদেশি সংস্কৃতি হুমকির মুখে পড়বে।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 39, en: "Acceptance of homosexuality would weaken family values.", bn: "সমকামিতা গ্রহণ করলে পারিবারিক মূল্যবোধ দুর্বল হবে।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 40, en: "Homosexuality should be discussed in university education in a factual and respectful way.", bn: "বিশ্ববিদ্যালয়ের শিক্ষায় সমকামিতা নিয়ে তথ্যভিত্তিক ও শ্রদ্ধাশীলভাবে আলোচনা করা উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 41, en: "People can disagree with homosexuality while still treating homosexual people respectfully.", bn: "সমকামিতার সঙ্গে দ্বিমত পোষণ করেও মানুষ সমকামী মানুষের সঙ্গে শ্রদ্ধাশীল আচরণ করতে পারে।", choices: SCALES.AGREEMENT },
  { type: 'section', num: 5, title: "Section 5 | Personal Contact and Social Distance\nবিভাগ 5 | ব্যক্তিগত যোগাযোগ ও সামাজিক দূরত্ব", help: "" },
  { type: "mc", n: 42, en: "Do you personally know anyone whom you believe to be homosexual?", bn: "আপনি কি ব্যক্তিগতভাবে এমন কাউকে চেনেন যাকে আপনি সমকামী বলে মনে করেন?", choices: SCALES.YES_NO },
  { type: "cb", n: 43, en: "What is your relationship with that person?", bn: "সেই ব্যক্তির সঙ্গে আপনার সম্পর্ক কী?", choices: [["Family member", "পরিবারের সদস্য"], ["Close friend", "ঘনিষ্ঠ বন্ধু"], ["Classmate", "সহপাঠী"], ["University colleague", "বিশ্ববিদ্যালয়ের সহকর্মী"], ["Teacher", "শিক্ষক"], ["Neighbor", "প্রতিবেশী"], ["Work colleague", "কর্মক্ষেত্রের সহকর্মী"], ["Online contact", "অনলাইন পরিচিত"], ["Not applicable", "প্রযোজ্য নয়"]], other: true, required: false, help: "Answer only if you chose “Yes” in the previous question. Select all that apply.\nশুধু আগের প্রশ্নে “হ্যাঁ” বেছে থাকলে উত্তর দিন। প্রযোজ্য সবগুলো নির্বাচন করুন।" },
  { type: "mc", n: 44, en: "How close are you to this person?", bn: "এই ব্যক্তির সঙ্গে আপনি কতটা ঘনিষ্ঠ?", choices: [["Not close at all", "মোটেও ঘনিষ্ঠ নই"], ["Slightly close", "সামান্য ঘনিষ্ঠ"], ["Moderately close", "মোটামুটি ঘনিষ্ঠ"], ["Very close", "অত্যন্ত ঘনিষ্ঠ"], ["Extremely close", "অতি ঘনিষ্ঠ"], ["Not applicable", "প্রযোজ্য নয়"]], required: false },
  { type: 'header', title: "How comfortable would you feel in each of the following situations?\nনিচের প্রতিটি পরিস্থিতিতে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?" },
  { type: "mc", n: 45, en: "How comfortable would you feel if a homosexual person were your classmate?", bn: "কোনো সমকামী ব্যক্তি আপনার সহপাঠী হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?", choices: SCALES.COMFORT },
  { type: "mc", n: 46, en: "How comfortable would you feel if a homosexual person were your roommate?", bn: "কোনো সমকামী ব্যক্তি আপনার রুমমেট হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?", choices: SCALES.COMFORT },
  { type: "mc", n: 47, en: "How comfortable would you feel if a homosexual person were your close friend?", bn: "কোনো সমকামী ব্যক্তি আপনার ঘনিষ্ঠ বন্ধু হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?", choices: SCALES.COMFORT },
  { type: "mc", n: 48, en: "How comfortable would you feel if a homosexual person were your teacher?", bn: "কোনো সমকামী ব্যক্তি আপনার শিক্ষক হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?", choices: SCALES.COMFORT },
  { type: 'header', title: "How willing would you be to do each of the following?\nনিচের প্রতিটি কাজ করতে আপনি কতটা ইচ্ছুক হবেন?" },
  { type: "mc", n: 49, en: "Would you be willing to work on a group assignment with a homosexual student?", bn: "আপনি কি কোনো সমকামী শিক্ষার্থীর সঙ্গে দলগত অ্যাসাইনমেন্টে কাজ করতে ইচ্ছুক হবেন?", choices: SCALES.WILLINGNESS },
  { type: "mc", n: 50, en: "Would you invite a homosexual friend to a family event?", bn: "আপনি কি কোনো সমকামী বন্ধুকে পারিবারিক অনুষ্ঠানে আমন্ত্রণ জানাবেন?", choices: SCALES.WILLINGNESS },
  { type: "mc", n: 51, en: "If a close friend told you they were homosexual, how would you most likely respond?", bn: "কোনো ঘনিষ্ঠ বন্ধু আপনাকে জানালে যে তিনি সমকামী, আপনি সম্ভবত কীভাবে প্রতিক্রিয়া জানাবেন?", choices: [["End the friendship", "বন্ধুত্ব শেষ করে দেব"], ["Avoid discussing it", "বিষয়টি নিয়ে আলোচনা এড়িয়ে যাব"], ["Feel uncomfortable but remain supportive", "অস্বস্তি বোধ করব, কিন্তু পাশে থাকব"], ["Ask questions to understand them better", "তাঁকে ভালোভাবে বোঝার জন্য প্রশ্ন করব"], ["Offer emotional support", "মানসিক সমর্থন দেব"], ["Encourage them to change", "বদলানোর জন্য উৎসাহিত করব"], ["I am not sure", "আমি নিশ্চিত নই"]], other: true },
  { type: 'section', num: 6, title: "Section 6 | Family, Social, Religious, and Cultural Influence\nবিভাগ 6 | পারিবারিক, সামাজিক, ধর্মীয় ও সাংস্কৃতিক প্রভাব", help: "" },
  { type: 'header', title: "To what extent do you agree or disagree with each statement?\nপ্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?" },
  { type: "mc", n: 52, en: "My family believes that homosexuality is unacceptable.", bn: "আমার পরিবার মনে করে সমকামিতা অগ্রহণযোগ্য।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 53, en: "People in my community would reject a person who openly identified as homosexual.", bn: "আমার সম্প্রদায়ের মানুষ প্রকাশ্যে নিজেকে সমকামী হিসেবে পরিচয় দেওয়া ব্যক্তিকে প্রত্যাখ্যান করবে।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 54, en: "I would worry about being judged if I openly expressed support for homosexual people.", bn: "সমকামী মানুষের প্রতি প্রকাশ্যে সমর্থন জানালে অন্যরা আমাকে বিচার করবে, এ নিয়ে আমি দুশ্চিন্তায় থাকতাম।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 55, en: "I feel pressure from others to hold negative views about homosexuality.", bn: "সমকামিতা সম্পর্কে নেতিবাচক মত পোষণ করতে আমি অন্যদের কাছ থেকে চাপ অনুভব করি।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 56, en: "A person can be religious and supportive of homosexual people.", bn: "একজন মানুষ ধার্মিক হয়েও সমকামী মানুষের প্রতি সহায়ক হতে পারেন।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 57, en: "Respecting homosexual people conflicts with my religious beliefs.", bn: "সমকামী মানুষকে সম্মান করা আমার ধর্মীয় বিশ্বাসের সঙ্গে সাংঘর্ষিক।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 58, en: "Cultural traditions should change when they contribute to discrimination.", bn: "সাংস্কৃতিক ঐতিহ্য বৈষম্যে ভূমিকা রাখলে তা বদলানো উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 59, en: "Religious disagreement should not justify violence or harassment against homosexual people.", bn: "ধর্মীয় মতভেদ সমকামী মানুষের বিরুদ্ধে সহিংসতা বা হয়রানির যুক্তি হতে পারে না।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 60, en: "How strongly do your religious beliefs influence your views on homosexuality?", bn: "আপনার ধর্মীয় বিশ্বাস সমকামিতা সম্পর্কে আপনার মতামতকে কতটা প্রভাবিত করে?", choices: [["Not at all", "মোটেও না"], ["Slightly", "সামান্য"], ["Moderately", "মোটামুটি"], ["Strongly", "প্রবলভাবে"], ["Very strongly", "অত্যন্ত প্রবলভাবে"], ["Prefer not to say", "বলতে চাই না"]] },
  { type: 'section', num: 7, title: "Section 7 | University Environment\nবিভাগ 7 | বিশ্ববিদ্যালয়ের পরিবেশ", help: "" },
  { type: "mc", n: 61, en: "How often do students at your university or institute make jokes or insulting comments about homosexual people?", bn: "আপনার বিশ্ববিদ্যালয় বা প্রতিষ্ঠানের শিক্ষার্থীরা সমকামী মানুষ সম্পর্কে কত ঘন ঘন ঠাট্টা বা অপমানজনক মন্তব্য করে?", choices: [["Never", "কখনোই না"], ["Rarely", "কদাচিৎ"], ["Sometimes", "মাঝে মাঝে"], ["Often", "প্রায়ই"], ["Very often", "খুব প্রায়ই"], ["Not sure", "নিশ্চিত নই"]] },
  { type: "mc", n: 62, en: "How safe would a homosexual student feel expressing their identity at your university?", bn: "আপনার বিশ্ববিদ্যালয়ে একজন সমকামী শিক্ষার্থী নিজের পরিচয় প্রকাশ করতে কতটা নিরাপদ বোধ করবেন?", choices: [["Very unsafe", "অত্যন্ত অনিরাপদ"], ["Unsafe", "অনিরাপদ"], ["Neither safe nor unsafe", "নিরাপদও নয়, অনিরাপদও নয়"], ["Safe", "নিরাপদ"], ["Very safe", "অত্যন্ত নিরাপদ"], ["Not sure", "নিশ্চিত নই"]] },
  { type: "mc", n: 63, en: "How supportive would university teachers be toward a student facing discrimination because of sexual orientation?", bn: "যৌন অভিমুখিতার কারণে বৈষম্যের শিকার শিক্ষার্থীর প্রতি বিশ্ববিদ্যালয়ের শিক্ষকরা কতটা সহায়ক হবেন?", choices: [["Very unsupportive", "একদমই সহায়ক নন"], ["Unsupportive", "সহায়ক নন"], ["Neither supportive nor unsupportive", "সহায়কও নন, অসহায়কও নন"], ["Supportive", "সহায়ক"], ["Very supportive", "অত্যন্ত সহায়ক"], ["Not sure", "নিশ্চিত নই"]] },
  { type: 'section', num: 8, title: "Section 8 | Witnessing and Responding to Discrimination\nবিভাগ 8 | বৈষম্য প্রত্যক্ষ করা ও তার প্রতিক্রিয়া", help: "" },
  { type: "mc", n: 64, en: "Have you ever witnessed someone being excluded because they were believed to be homosexual?", bn: "কাউকে সমকামী বলে সন্দেহ করার কারণে বাদ দেওয়া বা একঘরে করে রাখতে কি আপনি কখনো দেখেছেন?", choices: SCALES.YES_NO_NOTSURE_PNS },
  { type: "mc", n: 65, en: "Have you ever defended a homosexual person or challenged a homophobic comment?", bn: "আপনি কি কখনো কোনো সমকামী ব্যক্তির পক্ষে দাঁড়িয়েছেন বা সমকামিতা-বিদ্বেষী মন্তব্যের প্রতিবাদ করেছেন?", choices: [["Never", "কখনোই না"], ["Once", "একবার"], ["A few times", "কয়েকবার"], ["Many times", "বহুবার"], ["Prefer not to say", "বলতে চাই না"]] },
  { type: 'section', num: 9, title: "Section 9 | Scenario-Based Questions\nবিভাগ 9 | পরিস্থিতিভিত্তিক প্রশ্ন", help: "" },
  { type: "mc", n: 66, en: "If a person (for example, a student, colleague, or friend) privately tells you that they are homosexual and asks you not to tell anyone, how would you initially feel?", bn: "কোনো ব্যক্তি (যেমন শিক্ষার্থী, সহকর্মী বা বন্ধু) যদি আপনাকে একান্তে জানান যে তিনি সমকামী এবং কাউকে না বলতে অনুরোধ করেন, তাহলে প্রথমে আপনি কেমন বোধ করবেন?", choices: SCALES.COMFORT },
  { type: "mc", n: 67, en: "In that case, what would you most likely do?", bn: "সেক্ষেত্রে আপনি সম্ভবত কী করবেন?", choices: [["Tell other people", "অন্যদের জানাব"], ["Avoid the person", "ওই ব্যক্তিকে এড়িয়ে চলব"], ["Tell the person to change", "ওই ব্যক্তিকে বদলাতে বলব"], ["Keep the information confidential", "তথ্যটি গোপন রাখব"], ["Offer support", "সহায়তা দেব"], ["Encourage them to seek help", "সাহায্য নিতে উৎসাহিত করব"], ["I am not sure", "আমি নিশ্চিত নই"]], other: true },
  { type: "mc", n: 68, en: "Would you continue working with this person on academic or administrative assignments?", bn: "আপনি কি এই ব্যক্তির সঙ্গে একাডেমিক বা প্রশাসনিক কাজ চালিয়ে যাবেন?", choices: SCALES.WILLINGNESS },
  { type: 'section', num: 10, title: "Section 10 | Overall Attitudes\nবিভাগ 10 | সামগ্রিক দৃষ্টিভঙ্গি", help: "" },
  { type: "mc", n: 69, en: "Compared with your views five years ago, your current views are:", bn: "পাঁচ বছর আগের মতামতের তুলনায় আপনার বর্তমান মতামত:", choices: [["Much more negative", "অনেক বেশি নেতিবাচক"], ["More negative", "আরও নেতিবাচক"], ["Unchanged", "অপরিবর্তিত"], ["More positive", "আরও ইতিবাচক"], ["Much more positive", "অনেক বেশি ইতিবাচক"], ["Not applicable", "প্রযোজ্য নয়"]] },
  { type: "mc", n: 70, en: "Would you describe yourself as:", bn: "আপনি নিজেকে কীভাবে বর্ণনা করবেন:", choices: [["Strongly rejecting", "দৃঢ়ভাবে প্রত্যাখ্যানকারী"], ["Somewhat rejecting", "কিছুটা প্রত্যাখ্যানকারী"], ["Neutral or uncertain", "নিরপেক্ষ বা অনিশ্চিত"], ["Somewhat accepting", "কিছুটা গ্রহণকারী"], ["Strongly accepting", "দৃঢ়ভাবে গ্রহণকারী"]] },
  { type: 'section', num: 11, title: "Section 11 | Optional Personal Sexual Orientation Questions\nবিভাগ 11 | ঐচ্ছিক ব্যক্তিগত যৌন অভিমুখিতা বিষয়ক প্রশ্ন", help: "These questions are optional. Participants may select “Prefer not to say.”\nএই প্রশ্নগুলো ঐচ্ছিক। অংশগ্রহণকারীরা “বলতে চাই না” নির্বাচন করতে পারেন।" },
  { type: "mc", n: 71, en: "How do you describe your sexual orientation?", bn: "আপনি আপনার যৌন অভিমুখিতাকে কীভাবে বর্ণনা করেন?", choices: [["Heterosexual / straight", "বিষমকামী"], ["Homosexual / gay / lesbian", "সমকামী / গে / লেসবিয়ান"], ["Bisexual", "উভকামী"], ["Queer", "কুইয়ার"], ["Asexual", "অযৌনকামী (অ্যাসেক্সুয়াল)"], ["Questioning or unsure", "প্রশ্নশীল বা অনিশ্চিত"], ["Prefer not to say", "বলতে চাই না"]], other: true, required: false },
  { type: "mc", n: 72, en: "How important is your sexual orientation to your personal identity?", bn: "আপনার ব্যক্তিগত পরিচয়ের জন্য আপনার যৌন অভিমুখিতা কতটা গুরুত্বপূর্ণ?", choices: [["Not at all important", "মোটেও গুরুত্বপূর্ণ নয়"], ["Slightly important", "সামান্য গুরুত্বপূর্ণ"], ["Moderately important", "মোটামুটি গুরুত্বপূর্ণ"], ["Very important", "অত্যন্ত গুরুত্বপূর্ণ"], ["Extremely important", "অতি গুরুত্বপূর্ণ"], ["Prefer not to say", "বলতে চাই না"]], required: false },
  { type: "mc", n: 73, en: "Have you ever hidden or avoided discussing your sexual orientation because of fear of judgment or harm?", bn: "বিচারের শিকার হওয়ার বা ক্ষতির ভয়ে আপনি কি কখনো নিজের যৌন অভিমুখিতা লুকিয়েছেন বা তা নিয়ে আলোচনা এড়িয়ে গেছেন?", choices: SCALES.YES_NO_NOTSURE_PNS, required: false },
  { type: 'section', num: 12, title: "Section 12 | Open-Ended Questions\nবিভাগ 12 | মুক্ত প্রশ্ন", help: "" },
  { type: 'text', n: 74, en: "What challenges might a homosexual person face at a university in Bangladesh?", bn: "বাংলাদেশের কোনো বিশ্ববিদ্যালয়ে একজন সমকামী ব্যক্তি কী কী চ্যালেঞ্জের মুখোমুখি হতে পারেন?" },
  { type: 'text', n: 75, en: "What role do educational institutions currently play regarding homosexuality?", bn: "সমকামিতার বিষয়ে শিক্ষাপ্রতিষ্ঠানগুলো বর্তমানে কী ভূমিকা পালন করে?" },
  { type: 'text', n: 76, en: "How do families, the government, and civil society currently respond to homosexual people?", bn: "পরিবার, সরকার ও সুশীল সমাজ বর্তমানে সমকামী মানুষের প্রতি কীভাবে সাড়া দেয়?", help: "Note: “Civil society” means non-government groups such as NGOs, community groups, and student organizations.\nটীকা: “সুশীল সমাজ” বলতে বেসরকারি সংগঠন (এনজিও), কমিউনিটি গ্রুপ ও শিক্ষার্থী সংগঠনের মতো অ-সরকারি গোষ্ঠীকে বোঝায়।" },
  { type: 'section', num: 13, title: "Section 13 | Teacher Profile\nবিভাগ 13 | শিক্ষকের প্রোফাইল", help: "PART B | TEACHER MODULE\nঅংশ খ | শিক্ষক মডিউল" },
  { type: "mc", n: 77, en: "What is your current academic rank?", bn: "আপনার বর্তমান একাডেমিক পদবি কী?", choices: [["Lecturer", "প্রভাষক"], ["Senior Lecturer", "সিনিয়র প্রভাষক"], ["Assistant Professor", "সহকারী অধ্যাপক"], ["Associate Professor", "সহযোগী অধ্যাপক"], ["Professor", "অধ্যাপক"], ["Part-time, visiting, or guest teacher", "খণ্ডকালীন, ভিজিটিং বা অতিথি শিক্ষক"]], other: true },
  { type: "mc", n: 78, en: "What type of institution do you mainly teach at?", bn: "আপনি প্রধানত কোন ধরনের প্রতিষ্ঠানে পড়ান?", choices: [["Public university", "সরকারি বিশ্ববিদ্যালয়"], ["Private university", "বেসরকারি বিশ্ববিদ্যালয়"], ["College affiliated with the National University", "জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত কলেজ"]], other: true },
  { type: "mc", n: 79, en: "How many years of teaching experience do you have?", bn: "আপনার শিক্ষকতার অভিজ্ঞতা কত বছর?", choices: [["Under 1 year", "১ বছরের কম"], ["1–3 years", "১–৩ বছর"], ["4–6 years", "৪–৬ বছর"], ["7–10 years", "৭–১০ বছর"], ["11–15 years", "১১–১৫ বছর"], ["16 years or more", "১৬ বছর বা তার বেশি"]] },
  { type: 'section', num: 14, title: "Section 14 | Literature and Teaching Practice\nবিভাগ 14 | সাহিত্য ও পাঠদান চর্চা", help: "" },
  { type: "mc", n: 80, en: "Have you ever taught or discussed a literary text containing a same-sex relationship or homosexual theme in class?", bn: "আপনি কি কখনো শ্রেণিকক্ষে সমলিঙ্গ সম্পর্ক বা সমকামী বিষয়বস্তু আছে এমন কোনো সাহিত্যকর্ম পড়িয়েছেন বা নিয়ে আলোচনা করেছেন?", choices: SCALES.YES_NO_PNS },
  { type: "mc", n: 81, en: "How did you most often handle the same-sex relationship topics in class?", bn: "শ্রেণিকক্ষে সমলিঙ্গ সম্পর্কের বিষয়গুলো আপনি সাধারণত কীভাবে সামলেছেন?", choices: [["Discussed it openly as part of the text’s meaning", "পাঠ্যের অর্থের অংশ হিসেবে খোলাখুলি আলোচনা করেছি"], ["Mentioned it briefly without detailed discussion", "বিস্তারিত আলোচনা ছাড়া সংক্ষেপে উল্লেখ করেছি"], ["Read it in other terms (for example, as friendship or symbolism)", "অন্যভাবে ব্যাখ্যা করেছি (যেমন বন্ধুত্ব বা প্রতীক হিসেবে)"], ["Avoided it unless a student raised it", "কোনো শিক্ষার্থী না তুললে এড়িয়ে গেছি"]], other: true, required: false, help: "Answer only if you chose “Yes” in the previous question.\nশুধু আগের প্রশ্নে “হ্যাঁ” বেছে থাকলে উত্তর দিন।" },
  { type: "mc", n: 82, en: "Have you ever skipped, shortened, or replaced a text or passage because of its same-sex theme?", bn: "সমলিঙ্গ বিষয়বস্তুর কারণে আপনি কি কখনো কোনো পাঠ্য বা অংশ বাদ দিয়েছেন, ছোট করেছেন বা বদলে দিয়েছেন?", choices: [["Never", "কখনোই না"], ["Once", "একবার"], ["A few times", "কয়েকবার"], ["Often", "প্রায়ই"], ["Not applicable", "প্রযোজ্য নয়"], ["Prefer not to say", "বলতে চাই না"]] },
  { type: "mc", n: 83, en: "Has anyone (for example, a colleague, head of department, administrator, or a student’s parent) ever advised you to avoid certain texts or topics related to homosexuality?", bn: "কেউ (যেমন সহকর্মী, বিভাগীয় প্রধান, প্রশাসক বা শিক্ষার্থীর অভিভাবক) কি কখনো আপনাকে সমকামিতা-সংক্রান্ত নির্দিষ্ট পাঠ্য বা বিষয় এড়িয়ে চলার পরামর্শ দিয়েছেন?", choices: SCALES.YES_NO_PNS },
  { type: 'header', title: "How comfortable would you feel doing each of the following?\nনিচের প্রতিটি কাজ করতে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?" },
  { type: "mc", n: 84, en: "Mentioning an author’s homosexuality in class when it is relevant to the work (for example, Oscar Wilde).", bn: "রচনার সঙ্গে প্রাসঙ্গিক হলে শ্রেণিকক্ষে কোনো লেখকের সমকামিতার কথা উল্লেখ করা (যেমন অস্কার ওয়াইল্ড)।", choices: SCALES.COMFORT },
  { type: "mc", n: 85, en: "Answering a student’s sincere question about homosexuality.", bn: "সমকামিতা সম্পর্কে কোনো শিক্ষার্থীর আন্তরিক প্রশ্নের উত্তর দেওয়া।", choices: SCALES.COMFORT },
  { type: "mc", n: 86, en: "Sharing reading materials or videos about homosexuality with students.", bn: "সমকামিতা বিষয়ক পাঠসামগ্রী বা ভিডিও শিক্ষার্থীদের সঙ্গে শেয়ার করা।", choices: SCALES.COMFORT },
  { type: 'section', num: 15, title: "Section 15 | The Teacher’s Role in the Classroom\nবিভাগ 15 | শ্রেণিকক্ষে শিক্ষকের ভূমিকা", help: "What a literature teacher should and should not do. Statements are deliberately mixed positive and negative to reduce agreement bias.\nএকজন সাহিত্য শিক্ষকের কী করা উচিত এবং কী করা উচিত নয়। সম্মতি-পক্ষপাত কমাতে বিবৃতিগুলো ইচ্ছাকৃতভাবে ইতিবাচক ও নেতিবাচক মিশিয়ে দেওয়া হয়েছে।" },
  { type: 'header', title: "To what extent do you agree or disagree with each statement?\nপ্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?" },
  { type: "mc", n: 87, en: "Texts with homosexual themes are not suitable for a university literature syllabus.", bn: "সমকামী বিষয়বস্তুসম্পন্ন পাঠ্য বিশ্ববিদ্যালয়ের সাহিত্য সিলেবাসের জন্য উপযুক্ত নয়।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 88, en: "I could grade a student’s essay that argues for the rights of homosexual people as fairly as any other essay.", bn: "সমকামী মানুষের অধিকারের পক্ষে যুক্তি দেওয়া কোনো শিক্ষার্থীর রচনা আমি অন্য যেকোনো রচনার মতোই নিরপেক্ষভাবে মূল্যায়ন করতে পারব।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 89, en: "A teacher should remain neutral when homosexuality is discussed in class.", bn: "শ্রেণিকক্ষে সমকামিতা নিয়ে আলোচনার সময় শিক্ষকের নিরপেক্ষ থাকা উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 90, en: "Teachers have a responsibility to protect students who are mocked or harassed because of their real or presumed sexual orientation.", bn: "প্রকৃত বা অনুমিত যৌন অভিমুখিতার কারণে উপহাস বা হয়রানির শিকার শিক্ষার্থীদের সুরক্ষা দেওয়া শিক্ষকদের দায়িত্ব।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 91, en: "A person’s sexual orientation should not affect whether they can be hired as a university teacher.", bn: "কাউকে বিশ্ববিদ্যালয়ের শিক্ষক হিসেবে নিয়োগ দেওয়া যাবে কি না, তাতে তাঁর যৌন অভিমুখিতার কোনো প্রভাব থাকা উচিত নয়।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 92, en: "Teachers should be protected from punishment when they teach academically relevant texts that contain homosexual themes.", bn: "একাডেমিকভাবে প্রাসঙ্গিক, সমকামী বিষয়বস্তু আছে এমন পাঠ্য পড়ানোর কারণে শিক্ষকদের শাস্তি থেকে সুরক্ষা দেওয়া উচিত।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 93, en: "A teacher who personally opposes homosexuality can still teach texts with homosexual themes fairly.", bn: "যে শিক্ষক ব্যক্তিগতভাবে সমকামিতার বিরোধী, তিনিও সমকামী বিষয়বস্তুসম্পন্ন পাঠ্য নিরপেক্ষভাবে পড়াতে পারেন।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 94, en: "Teaching a text with homosexual themes amounts to promoting homosexuality.", bn: "সমকামী বিষয়বস্তুসম্পন্ন কোনো পাঠ্য পড়ানো মানে সমকামিতাকে প্রচার করা।", choices: SCALES.AGREEMENT },
  { type: 'section', num: 16, title: "Section 16 | Teacher Scenarios\nবিভাগ 16 | শিক্ষকদের জন্য পরিস্থিতি", help: "Each question asks what you would most likely do. Please choose one response.\nপ্রতিটি প্রশ্নে আপনি সম্ভবত কী করবেন তা জানতে চাওয়া হয়েছে। অনুগ্রহ করে একটি উত্তর বেছে নিন।" },
  { type: "mc", n: 95, en: "During a break, you overhear several students mocking a classmate whom they believe to be homosexual. What would you most likely do?", bn: "বিরতির সময় আপনি শুনতে পেলেন কয়েকজন শিক্ষার্থী এমন এক সহপাঠীকে উপহাস করছে যাকে তারা সমকামী বলে মনে করে। আপনি সম্ভবত কী করবেন?", choices: [["Intervene immediately and ask them to stop", "সঙ্গে সঙ্গে হস্তক্ষেপ করে থামতে বলব"], ["Speak privately to the students afterwards", "পরে শিক্ষার্থীদের সঙ্গে একান্তে কথা বলব"], ["Check privately on the student who was mocked", "যাকে উপহাস করা হয়েছে তার খোঁজ একান্তে নেব"], ["Report the incident to the department or the administration", "ঘটনাটি বিভাগ বা প্রশাসনকে জানাব"], ["Do nothing; it is not my responsibility", "কিছু করব না; এটা আমার দায়িত্ব নয়"], ["I am not sure", "আমি নিশ্চিত নই"]], other: true },
  { type: "mc", n: 96, en: "A final-year student asks you to supervise a dissertation on homosexual themes in a prescribed literary text. What would you most likely do?", bn: "একজন শেষ বর্ষের শিক্ষার্থী নির্ধারিত কোনো সাহিত্যকর্মে সমকামী বিষয়বস্তু নিয়ে অভিসন্দর্ভ (থিসিস) তত্ত্বাবধান করতে আপনাকে অনুরোধ করেছে। আপনি সম্ভবত কী করবেন?", choices: [["Accept and supervise without reservation", "দ্বিধা ছাড়াই গ্রহণ করে তত্ত্বাবধান করব"], ["Accept, but suggest a narrower or less controversial angle", "গ্রহণ করব, তবে আরও সংকীর্ণ বা কম বিতর্কিত দৃষ্টিকোণ বেছে নিতে পরামর্শ দেব"], ["Accept only after consulting the head of department", "বিভাগীয় প্রধানের সঙ্গে পরামর্শের পরেই গ্রহণ করব"], ["Refer the student to another teacher", "শিক্ষার্থীকে অন্য শিক্ষকের কাছে পাঠাব"], ["Discourage the student from choosing this topic", "এই বিষয় বেছে নিতে শিক্ষার্থীকে নিরুৎসাহিত করব"], ["Refuse to supervise it", "তত্ত্বাবধান করতে অস্বীকার করব"], ["I am not sure", "আমি নিশ্চিত নই"]], other: true },
  { type: "mc", n: 97, en: "A student asks you, “What is your personal opinion about homosexuality?” What would you most likely do?", bn: "একজন শিক্ষার্থী আপনাকে জিজ্ঞেস করল, “সমকামিতা সম্পর্কে আপনার ব্যক্তিগত মত কী?” আপনি সম্ভবত কী করবেন?", choices: [["Share my personal view openly", "নিজের ব্যক্তিগত মত খোলাখুলি জানাব"], ["Give a balanced overview without revealing my own view", "নিজের মত না জানিয়ে একটি ভারসাম্যপূর্ণ সারসংক্ষেপ দেব"], ["Redirect the discussion to the text or the course aims", "আলোচনাকে পাঠ্য বা কোর্সের লক্ষ্যের দিকে ঘুরিয়ে দেব"], ["Say that this is not an appropriate topic for the classroom", "বলব এটি শ্রেণিকক্ষের উপযুক্ত বিষয় নয়"], ["I am not sure", "আমি নিশ্চিত নই"]], other: true },
  { type: 'section', num: 17, title: "Section 17 | Colleagues and Institutional Climate\nবিভাগ 17 | সহকর্মী ও প্রাতিষ্ঠানিক পরিবেশ", help: "Social distance in professional roles, the climate at your own institution, and awareness of the legal position.\nপেশাগত ভূমিকায় সামাজিক দূরত্ব, আপনার নিজের প্রতিষ্ঠানের পরিবেশ এবং আইনি অবস্থান সম্পর্কে সচেতনতা।" },
  { type: 'header', title: "How comfortable would you feel in each of the following situations?\nনিচের প্রতিটি পরিস্থিতিতে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?" },
  { type: "mc", n: 98, en: "How comfortable would you feel if a homosexual person were your head of department?", bn: "কোনো সমকামী ব্যক্তি আপনার বিভাগীয় প্রধান হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?", choices: SCALES.COMFORT },
  { type: "mc", n: 99, en: "How comfortable would you feel if a homosexual person were the teacher of your child or a child in your family?", bn: "কোনো সমকামী ব্যক্তি আপনার সন্তানের বা পরিবারের কোনো শিশুর শিক্ষক হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?", choices: SCALES.COMFORT },
  { type: 'header', title: "To what extent do you agree or disagree with each statement?\nপ্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?" },
  { type: "mc", n: 100, en: "Senior colleagues in my department would support teaching texts with homosexual themes.", bn: "আমার বিভাগের জ্যেষ্ঠ সহকর্মীরা সমকামী বিষয়বস্তুসম্পন্ন পাঠ্য পড়ানোকে সমর্থন করবেন।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 101, en: "Most teachers in my department would feel uncomfortable discussing homosexuality in class.", bn: "আমার বিভাগের বেশিরভাগ শিক্ষক শ্রেণিকক্ষে সমকামিতা নিয়ে আলোচনা করতে অস্বস্তি বোধ করবেন।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 102, en: "Most students at my institution would object if a text with homosexual themes were taught.", bn: "সমকামী বিষয়বস্তুসম্পন্ন কোনো পাঠ্য পড়ানো হলে আমার প্রতিষ্ঠানের বেশিরভাগ শিক্ষার্থী আপত্তি জানাবে।", choices: SCALES.AGREEMENT },
  { type: "mc", n: 103, en: "Consensual same-sex sexual acts between adults should remain a criminal offence in Bangladesh.", bn: "বাংলাদেশে প্রাপ্তবয়স্কদের মধ্যে পারস্পরিক সম্মতিতে সমলিঙ্গের যৌন সম্পর্ক ফৌজদারি অপরাধ হিসেবেই বহাল থাকা উচিত।", choices: SCALES.AGREEMENT },
  { type: 'section', num: 18, title: "Section 18 | Awareness and Training\nবিভাগ 18 | সচেতনতা ও প্রশিক্ষণ", help: "Which awareness-raising routes you consider acceptable, and whether you would take part in training.\nসচেতনতা বৃদ্ধির কোন উপায়গুলোকে আপনি গ্রহণযোগ্য মনে করেন এবং আপনি প্রশিক্ষণে অংশ নেবেন কি না।" },
  { type: "cb", n: 104, en: "Which of the following, if any, would be appropriate ways of raising awareness about homosexuality at universities?", bn: "বিশ্ববিদ্যালয়ে সমকামিতা সম্পর্কে সচেতনতা বাড়ানোর জন্য নিচের কোন উপায়গুলো (যদি থাকে) উপযুক্ত হবে?", choices: [["Discussion within relevant courses (for example, literature, sociology, or law)", "প্রাসঙ্গিক কোর্সের মধ্যে আলোচনা (যেমন সাহিত্য, সমাজবিজ্ঞান বা আইন)"], ["Seminars or workshops for teachers", "শিক্ষকদের জন্য সেমিনার বা কর্মশালা"], ["Seminars or workshops for students", "শিক্ষার্থীদের জন্য সেমিনার বা কর্মশালা"], ["Guest lectures by doctors, psychologists, or human-rights experts", "চিকিৎসক, মনোবিজ্ঞানী বা মানবাধিকার বিশেষজ্ঞদের অতিথি বক্তৃতা"], ["Printed or online information materials", "ছাপানো বা অনলাইন তথ্যসামগ্রী"], ["Student clubs or societies", "শিক্ষার্থী ক্লাব বা সংগঠন"], ["None; I do not think awareness-raising on this topic is appropriate at universities", "কোনোটিই নয়; আমি মনে করি বিশ্ববিদ্যালয়ে এ বিষয়ে সচেতনতা বাড়ানো উপযুক্ত নয়"]], other: true, help: "Select all that apply.\nপ্রযোজ্য সবগুলো নির্বাচন করুন।" },
  { type: "mc", n: 105, en: "Would you attend a workshop on handling sensitive topics, including sexual orientation, in literature classes?", bn: "সাহিত্য ক্লাসে যৌন অভিমুখিতাসহ সংবেদনশীল বিষয় সামলানোর ওপর কোনো কর্মশালায় আপনি কি অংশ নেবেন?", choices: SCALES.WILLINGNESS },
  { type: 'section', num: 19, title: "Section 19 | Open-Ended Questions for Teachers\nবিভাগ 19 | শিক্ষকদের জন্য মুক্ত প্রশ্ন", help: "" },
  { type: 'text', n: 106, en: "How do you see a person who opposes homosexuality?", bn: "যে ব্যক্তি সমকামিতার বিরোধিতা করেন, তাঁকে আপনি কীভাবে দেখেন?" },
  { type: 'text', n: 107, en: "How do students usually react when a literary text deals with homosexuality?", bn: "কোনো সাহিত্যকর্মে সমকামিতার প্রসঙ্গ এলে শিক্ষার্থীরা সাধারণত কীভাবে প্রতিক্রিয়া দেখায়?" },
  { type: 'text', n: 108, en: "What advice would you give a new literature teacher about handling texts or discussions involving homosexuality in Bangladesh?", bn: "বাংলাদেশে সমকামিতা-সংক্রান্ত পাঠ্য বা আলোচনা সামলানোর বিষয়ে একজন নতুন সাহিত্য শিক্ষককে আপনি কী পরামর্শ দেবেন?" },
  { type: 'text', n: 109, en: "Is there anything else you would like to share?", bn: "আপনি আর কিছু জানাতে চান কি?" }
];

function createSurveyForm() {
  const form = FormApp.create(CONFIG.FORM_TITLE);
  form.setDescription(CONFIG.FORM_DESCRIPTION)
      .setConfirmationMessage(CONFIG.CONFIRMATION_MESSAGE)
      .setProgressBar(CONFIG.SHOW_PROGRESS_BAR)
      .setCollectEmail(false);

  let inTeacherModule = false;
  let firstSection = true;
  let count = 0;

  SURVEY.forEach(function (entry) {
    if (entry.type === 'section') {
      inTeacherModule = entry.num >= 13;
      if (inTeacherModule && !CONFIG.INCLUDE_TEACHER_MODULE) return;
      if (firstSection) {
        // The first section lives on the form's opening page, so use a header, not a page break.
        form.addSectionHeaderItem().setTitle(entry.title).setHelpText(entry.help || '');
        firstSection = false;
      } else {
        form.addPageBreakItem().setTitle(entry.title).setHelpText(entry.help || '');
      }
      return;
    }
    if (inTeacherModule && !CONFIG.INCLUDE_TEACHER_MODULE) return;

    if (entry.type === 'header') {
      form.addSectionHeaderItem().setTitle(entry.title);
      return;
    }

    const title = 'Q' + entry.n + '. ' + entry.en + '\n' + entry.bn;
    const required = entry.required !== false;
    let item;

    if (entry.type === 'text') {
      item = form.addParagraphTextItem();
      item.setTitle(title).setRequired(false);
    } else {
      item = entry.type === 'cb' ? form.addCheckboxItem() : form.addMultipleChoiceItem();
      item.setTitle(title).setRequired(required);
      item.setChoices(entry.choices.map(function (c) {
        return item.createChoice(c[0] + ' / ' + c[1]);
      }));
      if (entry.other) item.showOtherOption(true);
    }
    if (entry.help) item.setHelpText(entry.help);
    count++;
  });

  Logger.log('Questions created: ' + count);
  Logger.log('Edit the form:    ' + form.getEditUrl());
  Logger.log('Share with people: ' + form.getPublishedUrl());
}
