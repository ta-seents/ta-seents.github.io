/**
 * Creates the bilingual (English / Bangla) survey "Acceptance or Rejection" as a Google Form.
 *
 * HOW TO USE
 * 1. Go to https://script.google.com and click "New project".
 * 2. Delete the default code, paste this whole file, and click Save.
 * 3. Choose the function "createSurveyForm" in the toolbar and click Run.
 * 4. Approve the permission prompt (it only needs to create a Form in your Drive).
 * 5. Open View > Logs (or Execution log) to get the edit link, or find the form in Google Drive.
 *
 * Questions are optional by default. Set REQUIRED = true below to make every question required.
 * To build the general version (no teacher questions), set INCLUDE_TEACHER_MODULE = false.
 */
const REQUIRED = false;
const INCLUDE_TEACHER_MODULE = true;

const FORM_TITLE = 'Acceptance or Rejection \u2013 Survey Questionnaire / \u099c\u09b0\u09bf\u09aa \u09aa\u09cd\u09b0\u09b6\u09cd\u09a8\u09ae\u09be\u09b2\u09be';
const FORM_DESC =
  'Reaction of Bangladeshi Tertiary-Level English Literature Teachers towards Homosexuality\n' +
  '\u09b8\u09ae\u0995\u09be\u09ae\u09bf\u09a4\u09be\u09b0 \u09aa\u09cd\u09b0\u09a4\u09bf \u09ac\u09be\u0982\u09b2\u09be\u09a6\u09c7\u09b6\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09b6\u09bf\u0995\u09cd\u09b7\u09be \u09b8\u09cd\u09a4\u09b0\u09c7\u09b0 \u0987\u0982\u09b0\u09c7\u099c\u09bf \u09b8\u09be\u09b9\u09bf\u09a4\u09cd\u09af\u09c7\u09b0 \u09b6\u09bf\u0995\u09cd\u09b7\u0995\u09a6\u09c7\u09b0 \u09aa\u09cd\u09b0\u09a4\u09bf\u0995\u09cd\u09b0\u09bf\u09af\u09bc\u09be';

const DATA = [
 {
  "t": "banner",
  "e": "PART A  |  GENERAL SECTIONS (all respondents)",
  "b": "অংশ ক  |  সাধারণ বিভাগ (সকল উত্তরদাতা)"
 },
 {
  "t": "section",
  "num": 1,
  "title": "Background Information || পটভূমির তথ্য",
  "note": ""
 },
 {
  "t": "q",
  "n": 1,
  "text": "What is your academic discipline? || আপনার শিক্ষাগত বিষয় (বিভাগ) কোনটি?",
  "hint": "",
  "opts": [
   "Arts and humanities || কলা ও মানবিক",
   "Social sciences || সামাজিক বিজ্ঞান",
   "Business || ব্যবসায় শিক্ষা",
   "Science || বিজ্ঞান",
   "Engineering and technology || প্রকৌশল ও প্রযুক্তি",
   "Medicine and health sciences || চিকিৎসা ও স্বাস্থ্য বিজ্ঞান",
   "Law || আইন",
   "Education || শিক্ষা",
   "Madrasah || মাদ্রাসা",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 2,
  "text": "Where did you live while studying? || পড়াশোনার সময় আপনি কোথায় থাকতেন?",
  "hint": "",
  "opts": [
   "With family || পরিবারের সঙ্গে",
   "University hall or hostel || বিশ্ববিদ্যালয়ের হল বা হোস্টেলে",
   "Shared accommodation || ভাগাভাগির বাসায় (মেস/শেয়ার্ড)",
   "Alone || একা",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 3,
  "text": "What is your religion? || আপনার ধর্ম কী?",
  "hint": "",
  "opts": [
   "Islam || ইসলাম",
   "Hinduism || হিন্দুধর্ম",
   "Buddhism || বৌদ্ধধর্ম",
   "Christianity || খ্রিস্টধর্ম",
   "Other: __________ || অন্যান্য: __________",
   "No religion || ধর্মহীন",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "q",
  "n": 4,
  "text": "How would you describe your family’s socioeconomic background? || আপনার পরিবারের আর্থ-সামাজিক পটভূমি কেমন বলে বর্ণনা করবেন?",
  "hint": "",
  "opts": [
   "Lower income || নিম্ন আয়",
   "Lower-middle income || নিম্ন-মধ্যম আয়",
   "Middle income || মধ্যম আয়",
   "Upper-middle income || উচ্চ-মধ্যম আয়",
   "Higher income || উচ্চ আয়",
   "Not sure || নিশ্চিত নই",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "section",
  "num": 2,
  "title": "Understanding and Knowledge || ধারণা ও জ্ঞান",
  "note": ""
 },
 {
  "t": "q",
  "n": 5,
  "text": "Before this survey, have you heard the term “homosexuality”? || এই জরিপের আগে আপনি কি “সমকামিতা” শব্দটি শুনেছেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না"
  ]
 },
 {
  "t": "q",
  "n": 6,
  "text": "How would you describe your current knowledge of homosexuality? || সমকামিতা সম্পর্কে আপনার বর্তমান জ্ঞানকে আপনি কীভাবে বর্ণনা করবেন?",
  "hint": "",
  "opts": [
   "Very limited || অত্যন্ত সীমিত",
   "Limited || সীমিত",
   "Moderate || মাঝারি",
   "Good || ভালো",
   "Very good || খুব ভালো"
  ]
 },
 {
  "t": "q",
  "n": 7,
  "text": "Which of the following best describes homosexuality? || নিচের কোনটি সমকামিতাকে সবচেয়ে ভালোভাবে বর্ণনা করে?",
  "hint": "",
  "opts": [
   "Sexual or romantic attraction to people of the same sex || একই লিঙ্গের মানুষের প্রতি যৌন বা রোমান্টিক আকর্ষণ",
   "A temporary lifestyle choice || সাময়িক জীবনধারার পছন্দ",
   "A mental illness || মানসিক রোগ",
   "A criminal behavior || অপরাধমূলক আচরণ",
   "I am not sure || আমি নিশ্চিত নই",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "grid",
  "prompt": "Please mark each statement as True, False, or Not sure. || প্রতিটি বিবৃতিকে সত্য, মিথ্যা বা নিশ্চিত নই হিসেবে চিহ্নিত করুন।",
  "start": 8,
  "rows": [
   "Homosexuality and transgender identity refer to the same thing. || সমকামিতা ও ট্রান্সজেন্ডার পরিচয় একই জিনিসকে বোঝায়।",
   "A person’s sexual orientation and gender identity are the same concept. || একজন ব্যক্তির যৌন অভিমুখিতা ও জেন্ডার পরিচয় একই ধারণা।",
   "Homosexuality is a sexual orientation. || সমকামিতা একটি যৌন অভিমুখিতা।",
   "Homosexuality can be changed through pressure, punishment, or counseling intended to change orientation. || চাপ, শাস্তি বা অভিমুখিতা বদলানোর উদ্দেশ্যে কাউন্সেলিংয়ের মাধ্যমে সমকামিতা বদলানো যায়।",
   "Homosexual people can have healthy and committed romantic relationships. || সমকামী মানুষ সুস্থ ও প্রতিশ্রুতিবদ্ধ রোমান্টিক সম্পর্কে থাকতে পারেন।",
   "Homosexuality is classified as a mental illness by current major medical and psychological organizations. || বর্তমানে প্রধান চিকিৎসা ও মনস্তাত্ত্বিক সংস্থাগুলো সমকামিতাকে মানসিক রোগ হিসেবে শ্রেণিবদ্ধ করে।",
   "Homosexuality is the result of poor parenting. || সমকামিতা খারাপ লালন-পালনের ফল।",
   "Homosexuality is a contagious condition. || সমকামিতা একটি সংক্রামক অবস্থা।",
   "Homosexual people can be good parents. || সমকামী মানুষ ভালো অভিভাবক হতে পারেন।"
  ],
  "cols": [
   "True || সত্য",
   "False || মিথ্যা",
   "Not sure || নিশ্চিত নই"
  ]
 },
 {
  "t": "q",
  "n": 17,
  "text": "How confident are you in your answers to the previous questions? || পূর্ববর্তী প্রশ্নগুলোর উত্তরে আপনি কতটা আত্মবিশ্বাসী?",
  "hint": "",
  "opts": [
   "Not at all confident || মোটেও আত্মবিশ্বাসী নই",
   "Slightly confident || সামান্য আত্মবিশ্বাসী",
   "Moderately confident || মোটামুটি আত্মবিশ্বাসী",
   "Very confident || অত্যন্ত আত্মবিশ্বাসী",
   "Extremely confident || পুরোপুরি আত্মবিশ্বাসী"
  ]
 },
 {
  "t": "section",
  "num": 3,
  "title": "Sources of Information || তথ্যের উৎস",
  "note": ""
 },
 {
  "t": "q",
  "n": 18,
  "text": "Where did you first learn about homosexuality? || সমকামিতা সম্পর্কে আপনি প্রথম কোথা থেকে জেনেছেন?",
  "hint": "",
  "opts": [
   "Family || পরিবার",
   "Friends || বন্ধুবান্ধব",
   "University or school || বিশ্ববিদ্যালয় বা স্কুল",
   "Religious teaching || ধর্মীয় শিক্ষা",
   "Television or films || টেলিভিশন বা চলচ্চিত্র",
   "Pornography || পর্নোগ্রাফি",
   "Newspapers or books || সংবাদপত্র বা বই",
   "Social media || সামাজিক যোগাযোগমাধ্যম",
   "Online news or websites || অনলাইন সংবাদ বা ওয়েবসাইট",
   "Personal experience || ব্যক্তিগত অভিজ্ঞতা",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 19,
  "text": "Which source currently influences your views on homosexuality the most? || বর্তমানে কোন উৎস সমকামিতা সম্পর্কে আপনার মতামতকে সবচেয়ে বেশি প্রভাবিত করে?",
  "hint": "",
  "opts": [
   "Family || পরিবার",
   "Friends || বন্ধুবান্ধব",
   "Religious teachings || ধর্মীয় শিক্ষা",
   "Teachers or university || শিক্ষক বা বিশ্ববিদ্যালয়",
   "Social media || সামাজিক যোগাযোগমাধ্যম",
   "News media || সংবাদমাধ্যম",
   "Films or television || চলচ্চিত্র বা টেলিভিশন",
   "Personal experience || ব্যক্তিগত অভিজ্ঞতা",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 20,
  "text": "How accurate do you consider information about homosexuality received from social media? || সামাজিক যোগাযোগমাধ্যম থেকে পাওয়া সমকামিতা বিষয়ক তথ্য আপনার কাছে কতটা সঠিক মনে হয়?",
  "hint": "",
  "opts": [
   "Very inaccurate || অত্যন্ত ভুল",
   "Inaccurate || ভুল",
   "Neither accurate nor inaccurate || সঠিকও নয়, ভুলও নয়",
   "Accurate || সঠিক",
   "Very accurate || অত্যন্ত সঠিক",
   "Not sure || নিশ্চিত নই"
  ]
 },
 {
  "t": "grid",
  "prompt": "How often do you experience each of the following? || নিচের বিষয়গুলোর মুখোমুখি আপনি কত ঘন ঘন হন?",
  "start": 21,
  "rows": [
   "How often do you encounter discussions about homosexuality online? || অনলাইনে সমকামিতা নিয়ে আলোচনার মুখোমুখি আপনি কত ঘন ঘন হন?",
   "How often do you encounter negative or insulting content about homosexual people online? || অনলাইনে সমকামী মানুষ সম্পর্কে নেতিবাচক বা অপমানজনক কনটেন্টের মুখোমুখি আপনি কত ঘন ঘন হন?",
   "How often do you encounter positive or supportive content about homosexual people online? || অনলাইনে সমকামী মানুষ সম্পর্কে ইতিবাচক বা সহায়ক কনটেন্টের মুখোমুখি আপনি কত ঘন ঘন হন?"
  ],
  "cols": [
   "Never || কখনোই না",
   "Rarely || কদাচিৎ",
   "Sometimes || মাঝে মাঝে",
   "Often || প্রায়ই",
   "Very often || খুব প্রায়ই"
  ]
 },
 {
  "t": "q",
  "n": 24,
  "text": "Have you ever watched a film, television program, documentary, or online video featuring homosexual characters or people? || আপনি কি কখনো সমকামী চরিত্র বা মানুষ সম্পর্কিত কোনো চলচ্চিত্র, টেলিভিশন অনুষ্ঠান, প্রামাণ্যচিত্র বা অনলাইন ভিডিও দেখেছেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না",
   "Not sure / do not remember || নিশ্চিত নই / মনে নেই"
  ]
 },
 {
  "t": "section",
  "num": 4,
  "title": "Attitudes and Beliefs || দৃষ্টিভঙ্গি ও বিশ্বাস",
  "note": ""
 },
 {
  "t": "grid",
  "prompt": "To what extent do you agree or disagree with each statement? || প্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?",
  "start": 25,
  "rows": [
   "Homosexual people deserve the same respect as everyone else. || সমকামী মানুষ অন্য সবার মতোই সমান সম্মান পাওয়ার যোগ্য।",
   "Homosexual people should be treated equally in universities. || বিশ্ববিদ্যালয়ে সমকামী মানুষের সঙ্গে সমান আচরণ করা উচিত।",
   "Homosexual people should have the same legal rights as other citizens. || অন্য নাগরিকদের মতো সমকামী মানুষেরও একই আইনি অধিকার থাকা উচিত।",
   "Homosexual people should be able to live openly if they choose. || সমকামী মানুষ চাইলে খোলাখুলিভাবে জীবনযাপন করতে পারা উচিত।",
   "Homosexuality is morally wrong. || সমকামিতা নৈতিকভাবে অন্যায়।",
   "Homosexual people can contribute positively to society. || সমকামী মানুষ সমাজে ইতিবাচক অবদান রাখতে পারেন।",
   "I feel uncomfortable when I see two people of the same sex showing romantic affection. || একই লিঙ্গের দুজন মানুষকে রোমান্টিক ভালোবাসা প্রকাশ করতে দেখলে আমি অস্বস্তি বোধ করি।",
   "I feel uncomfortable discussing homosexuality. || সমকামিতা নিয়ে আলোচনা করতে আমি অস্বস্তি বোধ করি।",
   "I would feel embarrassed if someone close to me were homosexual. || আমার কাছের কেউ সমকামী হলে আমি লজ্জিত বোধ করব।",
   "I would feel sympathy for a homosexual person facing discrimination. || বৈষম্যের শিকার সমকামী মানুষের প্রতি আমি সহানুভূতি বোধ করব।",
   "I believe homosexual people are often unfairly judged. || আমি মনে করি সমকামী মানুষ প্রায়ই অন্যায়ভাবে বিচারের শিকার হন।",
   "Universities should protect students from harassment based on sexual orientation. || যৌন অভিমুখিতার কারণে হয়রানি থেকে শিক্ষার্থীদের সুরক্ষা দেওয়া বিশ্ববিদ্যালয়ের উচিত।",
   "Society should become more accepting of homosexuality. || সমাজের উচিত সমকামিতার প্রতি আরও গ্রহণশীল হওয়া।",
   "Acceptance of homosexuality would threaten Bangladeshi culture. || সমকামিতা গ্রহণ করলে বাংলাদেশি সংস্কৃতি হুমকির মুখে পড়বে।",
   "Acceptance of homosexuality would weaken family values. || সমকামিতা গ্রহণ করলে পারিবারিক মূল্যবোধ দুর্বল হবে।",
   "Homosexuality should be discussed in university education in a factual and respectful way. || বিশ্ববিদ্যালয়ের শিক্ষায় সমকামিতা নিয়ে তথ্যভিত্তিক ও শ্রদ্ধাশীলভাবে আলোচনা করা উচিত।",
   "People can disagree with homosexuality while still treating homosexual people respectfully. || সমকামিতার সঙ্গে দ্বিমত পোষণ করেও মানুষ সমকামী মানুষের সঙ্গে শ্রদ্ধাশীল আচরণ করতে পারে।"
  ],
  "cols": [
   "Strongly disagree || দৃঢ়ভাবে অসম্মত",
   "Disagree || অসম্মত",
   "Neutral || নিরপেক্ষ",
   "Agree || সম্মত",
   "Strongly agree || দৃঢ়ভাবে সম্মত"
  ]
 },
 {
  "t": "section",
  "num": 5,
  "title": "Personal Contact and Social Distance || ব্যক্তিগত যোগাযোগ ও সামাজিক দূরত্ব",
  "note": ""
 },
 {
  "t": "q",
  "n": 42,
  "text": "Do you personally know anyone whom you believe to be homosexual? || আপনি কি ব্যক্তিগতভাবে এমন কাউকে চেনেন যাকে আপনি সমকামী বলে মনে করেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না"
  ]
 },
 {
  "t": "q",
  "n": 43,
  "text": "What is your relationship with that person? || সেই ব্যক্তির সঙ্গে আপনার সম্পর্ক কী?",
  "hint": "Answer only if you chose “Yes” in the previous question. Select all that apply. || শুধু আগের প্রশ্নে “হ্যাঁ” বেছে থাকলে উত্তর দিন। প্রযোজ্য সবগুলো নির্বাচন করুন।",
  "opts": [
   "Family member || পরিবারের সদস্য",
   "Close friend || ঘনিষ্ঠ বন্ধু",
   "Classmate || সহপাঠী",
   "University colleague || বিশ্ববিদ্যালয়ের সহকর্মী",
   "Teacher || শিক্ষক",
   "Neighbor || প্রতিবেশী",
   "Work colleague || কর্মক্ষেত্রের সহকর্মী",
   "Online contact || অনলাইন পরিচিত",
   "Other: __________ || অন্যান্য: __________",
   "Not applicable || প্রযোজ্য নয়"
  ]
 },
 {
  "t": "q",
  "n": 44,
  "text": "How close are you to this person? || এই ব্যক্তির সঙ্গে আপনি কতটা ঘনিষ্ঠ?",
  "hint": "",
  "opts": [
   "Not close at all || মোটেও ঘনিষ্ঠ নই",
   "Slightly close || সামান্য ঘনিষ্ঠ",
   "Moderately close || মোটামুটি ঘনিষ্ঠ",
   "Very close || অত্যন্ত ঘনিষ্ঠ",
   "Extremely close || অতি ঘনিষ্ঠ",
   "Not applicable || প্রযোজ্য নয়"
  ]
 },
 {
  "t": "grid",
  "prompt": "How comfortable would you feel in each of the following situations? || নিচের প্রতিটি পরিস্থিতিতে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
  "start": 45,
  "rows": [
   "How comfortable would you feel if a homosexual person were your classmate? || কোনো সমকামী ব্যক্তি আপনার সহপাঠী হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
   "How comfortable would you feel if a homosexual person were your roommate? || কোনো সমকামী ব্যক্তি আপনার রুমমেট হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
   "How comfortable would you feel if a homosexual person were your close friend? || কোনো সমকামী ব্যক্তি আপনার ঘনিষ্ঠ বন্ধু হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
   "How comfortable would you feel if a homosexual person were your teacher? || কোনো সমকামী ব্যক্তি আপনার শিক্ষক হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?"
  ],
  "cols": [
   "Very uncomfortable || অত্যন্ত অস্বস্তিকর",
   "Uncomfortable || অস্বস্তিকর",
   "Neutral || নিরপেক্ষ",
   "Comfortable || স্বস্তিকর",
   "Very comfortable || অত্যন্ত স্বস্তিকর"
  ]
 },
 {
  "t": "grid",
  "prompt": "How willing would you be to do each of the following? || নিচের প্রতিটি কাজ করতে আপনি কতটা ইচ্ছুক হবেন?",
  "start": 49,
  "rows": [
   "Would you be willing to work on a group assignment with a homosexual student? || আপনি কি কোনো সমকামী শিক্ষার্থীর সঙ্গে দলগত অ্যাসাইনমেন্টে কাজ করতে ইচ্ছুক হবেন?",
   "Would you invite a homosexual friend to a family event? || আপনি কি কোনো সমকামী বন্ধুকে পারিবারিক অনুষ্ঠানে আমন্ত্রণ জানাবেন?"
  ],
  "cols": [
   "Definitely not || অবশ্যই না",
   "Probably not || সম্ভবত না",
   "Unsure || অনিশ্চিত",
   "Probably yes || সম্ভবত হ্যাঁ",
   "Definitely yes || অবশ্যই হ্যাঁ"
  ]
 },
 {
  "t": "q",
  "n": 51,
  "text": "If a close friend told you they were homosexual, how would you most likely respond? || কোনো ঘনিষ্ঠ বন্ধু আপনাকে জানালে যে তিনি সমকামী, আপনি সম্ভবত কীভাবে প্রতিক্রিয়া জানাবেন?",
  "hint": "",
  "opts": [
   "End the friendship || বন্ধুত্ব শেষ করে দেব",
   "Avoid discussing it || বিষয়টি নিয়ে আলোচনা এড়িয়ে যাব",
   "Feel uncomfortable but remain supportive || অস্বস্তি বোধ করব, কিন্তু পাশে থাকব",
   "Ask questions to understand them better || তাঁকে ভালোভাবে বোঝার জন্য প্রশ্ন করব",
   "Offer emotional support || মানসিক সমর্থন দেব",
   "Encourage them to change || বদলানোর জন্য উৎসাহিত করব",
   "I am not sure || আমি নিশ্চিত নই",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "section",
  "num": 6,
  "title": "Family, Social, Religious, and Cultural Influence || পারিবারিক, সামাজিক, ধর্মীয় ও সাংস্কৃতিক প্রভাব",
  "note": ""
 },
 {
  "t": "grid",
  "prompt": "To what extent do you agree or disagree with each statement? || প্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?",
  "start": 52,
  "rows": [
   "My family believes that homosexuality is unacceptable. || আমার পরিবার মনে করে সমকামিতা অগ্রহণযোগ্য।",
   "People in my community would reject a person who openly identified as homosexual. || আমার সম্প্রদায়ের মানুষ প্রকাশ্যে নিজেকে সমকামী হিসেবে পরিচয় দেওয়া ব্যক্তিকে প্রত্যাখ্যান করবে।",
   "I would worry about being judged if I openly expressed support for homosexual people. || সমকামী মানুষের প্রতি প্রকাশ্যে সমর্থন জানালে অন্যরা আমাকে বিচার করবে, এ নিয়ে আমি দুশ্চিন্তায় থাকতাম।",
   "I feel pressure from others to hold negative views about homosexuality. || সমকামিতা সম্পর্কে নেতিবাচক মত পোষণ করতে আমি অন্যদের কাছ থেকে চাপ অনুভব করি।",
   "A person can be religious and supportive of homosexual people. || একজন মানুষ ধার্মিক হয়েও সমকামী মানুষের প্রতি সহায়ক হতে পারেন।",
   "Respecting homosexual people conflicts with my religious beliefs. || সমকামী মানুষকে সম্মান করা আমার ধর্মীয় বিশ্বাসের সঙ্গে সাংঘর্ষিক।",
   "Cultural traditions should change when they contribute to discrimination. || সাংস্কৃতিক ঐতিহ্য বৈষম্যে ভূমিকা রাখলে তা বদলানো উচিত।",
   "Religious disagreement should not justify violence or harassment against homosexual people. || ধর্মীয় মতভেদ সমকামী মানুষের বিরুদ্ধে সহিংসতা বা হয়রানির যুক্তি হতে পারে না।"
  ],
  "cols": [
   "Strongly disagree || দৃঢ়ভাবে অসম্মত",
   "Disagree || অসম্মত",
   "Neutral || নিরপেক্ষ",
   "Agree || সম্মত",
   "Strongly agree || দৃঢ়ভাবে সম্মত"
  ]
 },
 {
  "t": "q",
  "n": 60,
  "text": "How strongly do your religious beliefs influence your views on homosexuality? || আপনার ধর্মীয় বিশ্বাস সমকামিতা সম্পর্কে আপনার মতামতকে কতটা প্রভাবিত করে?",
  "hint": "",
  "opts": [
   "Not at all || মোটেও না",
   "Slightly || সামান্য",
   "Moderately || মোটামুটি",
   "Strongly || প্রবলভাবে",
   "Very strongly || অত্যন্ত প্রবলভাবে",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "section",
  "num": 7,
  "title": "University Environment || বিশ্ববিদ্যালয়ের পরিবেশ",
  "note": ""
 },
 {
  "t": "q",
  "n": 61,
  "text": "How often do students at your university or institute make jokes or insulting comments about homosexual people? || আপনার বিশ্ববিদ্যালয় বা প্রতিষ্ঠানের শিক্ষার্থীরা সমকামী মানুষ সম্পর্কে কত ঘন ঘন ঠাট্টা বা অপমানজনক মন্তব্য করে?",
  "hint": "",
  "opts": [
   "Never || কখনোই না",
   "Rarely || কদাচিৎ",
   "Sometimes || মাঝে মাঝে",
   "Often || প্রায়ই",
   "Very often || খুব প্রায়ই",
   "Not sure || নিশ্চিত নই"
  ]
 },
 {
  "t": "q",
  "n": 62,
  "text": "How safe would a homosexual student feel expressing their identity at your university? || আপনার বিশ্ববিদ্যালয়ে একজন সমকামী শিক্ষার্থী নিজের পরিচয় প্রকাশ করতে কতটা নিরাপদ বোধ করবেন?",
  "hint": "",
  "opts": [
   "Very unsafe || অত্যন্ত অনিরাপদ",
   "Unsafe || অনিরাপদ",
   "Neither safe nor unsafe || নিরাপদও নয়, অনিরাপদও নয়",
   "Safe || নিরাপদ",
   "Very safe || অত্যন্ত নিরাপদ",
   "Not sure || নিশ্চিত নই"
  ]
 },
 {
  "t": "q",
  "n": 63,
  "text": "How supportive would university teachers be toward a student facing discrimination because of sexual orientation? || যৌন অভিমুখিতার কারণে বৈষম্যের শিকার শিক্ষার্থীর প্রতি বিশ্ববিদ্যালয়ের শিক্ষকরা কতটা সহায়ক হবেন?",
  "hint": "",
  "opts": [
   "Very unsupportive || একদমই সহায়ক নন",
   "Unsupportive || সহায়ক নন",
   "Neither supportive nor unsupportive || সহায়কও নন, অসহায়কও নন",
   "Supportive || সহায়ক",
   "Very supportive || অত্যন্ত সহায়ক",
   "Not sure || নিশ্চিত নই"
  ]
 },
 {
  "t": "section",
  "num": 8,
  "title": "Witnessing and Responding to Discrimination || বৈষম্য প্রত্যক্ষ করা ও তার প্রতিক্রিয়া",
  "note": ""
 },
 {
  "t": "q",
  "n": 64,
  "text": "Have you ever witnessed someone being excluded because they were believed to be homosexual? || কাউকে সমকামী বলে সন্দেহ করার কারণে বাদ দেওয়া বা একঘরে করে রাখতে কি আপনি কখনো দেখেছেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না",
   "Not sure || নিশ্চিত নই",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "q",
  "n": 65,
  "text": "Have you ever defended a homosexual person or challenged a homophobic comment? || আপনি কি কখনো কোনো সমকামী ব্যক্তির পক্ষে দাঁড়িয়েছেন বা সমকামিতা-বিদ্বেষী মন্তব্যের প্রতিবাদ করেছেন?",
  "hint": "",
  "opts": [
   "Never || কখনোই না",
   "Once || একবার",
   "A few times || কয়েকবার",
   "Many times || বহুবার",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "section",
  "num": 9,
  "title": "Scenario-Based Questions || পরিস্থিতিভিত্তিক প্রশ্ন",
  "note": ""
 },
 {
  "t": "q",
  "n": 66,
  "text": "If a person (for example, a student, colleague, or friend) privately tells you that they are homosexual and asks you not to tell anyone, how would you initially feel? || কোনো ব্যক্তি (যেমন শিক্ষার্থী, সহকর্মী বা বন্ধু) যদি আপনাকে একান্তে জানান যে তিনি সমকামী এবং কাউকে না বলতে অনুরোধ করেন, তাহলে প্রথমে আপনি কেমন বোধ করবেন?",
  "hint": "",
  "opts": [
   "Very uncomfortable || অত্যন্ত অস্বস্তিকর",
   "Uncomfortable || অস্বস্তিকর",
   "Neutral || নিরপেক্ষ",
   "Comfortable || স্বস্তিকর",
   "Very comfortable || অত্যন্ত স্বস্তিকর"
  ]
 },
 {
  "t": "q",
  "n": 67,
  "text": "In that case, what would you most likely do? || সেক্ষেত্রে আপনি সম্ভবত কী করবেন?",
  "hint": "",
  "opts": [
   "Tell other people || অন্যদের জানাব",
   "Avoid the person || ওই ব্যক্তিকে এড়িয়ে চলব",
   "Tell the person to change || ওই ব্যক্তিকে বদলাতে বলব",
   "Keep the information confidential || তথ্যটি গোপন রাখব",
   "Offer support || সহায়তা দেব",
   "Encourage them to seek help || সাহায্য নিতে উৎসাহিত করব",
   "I am not sure || আমি নিশ্চিত নই",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 68,
  "text": "Would you continue working with this person on academic or administrative assignments? || আপনি কি এই ব্যক্তির সঙ্গে একাডেমিক বা প্রশাসনিক কাজ চালিয়ে যাবেন?",
  "hint": "",
  "opts": [
   "Definitely not || অবশ্যই না",
   "Probably not || সম্ভবত না",
   "Unsure || অনিশ্চিত",
   "Probably yes || সম্ভবত হ্যাঁ",
   "Definitely yes || অবশ্যই হ্যাঁ"
  ]
 },
 {
  "t": "section",
  "num": 10,
  "title": "Overall Attitudes || সামগ্রিক দৃষ্টিভঙ্গি",
  "note": ""
 },
 {
  "t": "q",
  "n": 69,
  "text": "Compared with your views five years ago, your current views are: || পাঁচ বছর আগের মতামতের তুলনায় আপনার বর্তমান মতামত:",
  "hint": "",
  "opts": [
   "Much more negative || অনেক বেশি নেতিবাচক",
   "More negative || আরও নেতিবাচক",
   "Unchanged || অপরিবর্তিত",
   "More positive || আরও ইতিবাচক",
   "Much more positive || অনেক বেশি ইতিবাচক",
   "Not applicable || প্রযোজ্য নয়"
  ]
 },
 {
  "t": "q",
  "n": 70,
  "text": "Would you describe yourself as: || আপনি নিজেকে কীভাবে বর্ণনা করবেন:",
  "hint": "",
  "opts": [
   "Strongly rejecting || দৃঢ়ভাবে প্রত্যাখ্যানকারী",
   "Somewhat rejecting || কিছুটা প্রত্যাখ্যানকারী",
   "Neutral or uncertain || নিরপেক্ষ বা অনিশ্চিত",
   "Somewhat accepting || কিছুটা গ্রহণকারী",
   "Strongly accepting || দৃঢ়ভাবে গ্রহণকারী"
  ]
 },
 {
  "t": "section",
  "num": 11,
  "title": "Optional Personal Sexual Orientation Questions || ঐচ্ছিক ব্যক্তিগত যৌন অভিমুখিতা বিষয়ক প্রশ্ন",
  "note": "These questions are optional. Participants may select “Prefer not to say.” || এই প্রশ্নগুলো ঐচ্ছিক। অংশগ্রহণকারীরা “বলতে চাই না” নির্বাচন করতে পারেন।"
 },
 {
  "t": "q",
  "n": 71,
  "text": "How do you describe your sexual orientation? || আপনি আপনার যৌন অভিমুখিতাকে কীভাবে বর্ণনা করেন?",
  "hint": "",
  "opts": [
   "Heterosexual / straight || বিষমকামী",
   "Homosexual / gay / lesbian || সমকামী / গে / লেসবিয়ান",
   "Bisexual || উভকামী",
   "Queer || কুইয়ার",
   "Asexual || অযৌনকামী (অ্যাসেক্সুয়াল)",
   "Questioning or unsure || প্রশ্নশীল বা অনিশ্চিত",
   "Another identity: __________ || অন্য পরিচয়: __________",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "q",
  "n": 72,
  "text": "How important is your sexual orientation to your personal identity? || আপনার ব্যক্তিগত পরিচয়ের জন্য আপনার যৌন অভিমুখিতা কতটা গুরুত্বপূর্ণ?",
  "hint": "",
  "opts": [
   "Not at all important || মোটেও গুরুত্বপূর্ণ নয়",
   "Slightly important || সামান্য গুরুত্বপূর্ণ",
   "Moderately important || মোটামুটি গুরুত্বপূর্ণ",
   "Very important || অত্যন্ত গুরুত্বপূর্ণ",
   "Extremely important || অতি গুরুত্বপূর্ণ",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "q",
  "n": 73,
  "text": "Have you ever hidden or avoided discussing your sexual orientation because of fear of judgment or harm? || বিচারের শিকার হওয়ার বা ক্ষতির ভয়ে আপনি কি কখনো নিজের যৌন অভিমুখিতা লুকিয়েছেন বা তা নিয়ে আলোচনা এড়িয়ে গেছেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না",
   "Not sure || নিশ্চিত নই",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "section",
  "num": 12,
  "title": "Open-Ended Questions || মুক্ত প্রশ্ন",
  "note": ""
 },
 {
  "t": "q",
  "n": 74,
  "text": "What challenges might a homosexual person face at a university in Bangladesh? || বাংলাদেশের কোনো বিশ্ববিদ্যালয়ে একজন সমকামী ব্যক্তি কী কী চ্যালেঞ্জের মুখোমুখি হতে পারেন?",
  "hint": "",
  "opts": [],
  "open": true
 },
 {
  "t": "q",
  "n": 75,
  "text": "What role do educational institutions currently play regarding homosexuality? || সমকামিতার বিষয়ে শিক্ষাপ্রতিষ্ঠানগুলো বর্তমানে কী ভূমিকা পালন করে?",
  "hint": "",
  "opts": [],
  "open": true
 },
 {
  "t": "q",
  "n": 76,
  "text": "How do families, the government, and civil society currently respond to homosexual people? || পরিবার, সরকার ও সুশীল সমাজ বর্তমানে সমকামী মানুষের প্রতি কীভাবে সাড়া দেয়?",
  "hint": "Note: “Civil society” means non-government groups such as NGOs, community groups, and student organizations. || টীকা: “সুশীল সমাজ” বলতে বেসরকারি সংগঠন (এনজিও), কমিউনিটি গ্রুপ ও শিক্ষার্থী সংগঠনের মতো অ-সরকারি গোষ্ঠীকে বোঝায়।",
  "opts": [],
  "open": true
 },
 {
  "t": "banner",
  "e": "PART B  |  TEACHER MODULE (remove for the general version)",
  "b": "অংশ খ  |  শিক্ষক মডিউল (সাধারণ সংস্করণের জন্য বাদ দিন)"
 },
 {
  "t": "section",
  "num": 13,
  "title": "Teacher Profile || শিক্ষকের প্রোফাইল",
  "note": ""
 },
 {
  "t": "q",
  "n": 77,
  "text": "What is your current academic rank? || আপনার বর্তমান একাডেমিক পদবি কী?",
  "hint": "",
  "opts": [
   "Lecturer || প্রভাষক",
   "Senior Lecturer || সিনিয়র প্রভাষক",
   "Assistant Professor || সহকারী অধ্যাপক",
   "Associate Professor || সহযোগী অধ্যাপক",
   "Professor || অধ্যাপক",
   "Part-time, visiting, or guest teacher || খণ্ডকালীন, ভিজিটিং বা অতিথি শিক্ষক",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 78,
  "text": "What type of institution do you mainly teach at? || আপনি প্রধানত কোন ধরনের প্রতিষ্ঠানে পড়ান?",
  "hint": "",
  "opts": [
   "Public university || সরকারি বিশ্ববিদ্যালয়",
   "Private university || বেসরকারি বিশ্ববিদ্যালয়",
   "College affiliated with the National University || জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত কলেজ",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 79,
  "text": "How many years of teaching experience do you have? || আপনার শিক্ষকতার অভিজ্ঞতা কত বছর?",
  "hint": "",
  "opts": [
   "Under 1 year || ১ বছরের কম",
   "1–3 years || ১–৩ বছর",
   "4–6 years || ৪–৬ বছর",
   "7–10 years || ৭–১০ বছর",
   "11–15 years || ১১–১৫ বছর",
   "16 years or more || ১৬ বছর বা তার বেশি"
  ]
 },
 {
  "t": "section",
  "num": 14,
  "title": "Literature and Teaching Practice || সাহিত্য ও পাঠদান চর্চা",
  "note": ""
 },
 {
  "t": "q",
  "n": 80,
  "text": "Have you ever taught or discussed a literary text containing a same-sex relationship or homosexual theme in class? || আপনি কি কখনো শ্রেণিকক্ষে সমলিঙ্গ সম্পর্ক বা সমকামী বিষয়বস্তু আছে এমন কোনো সাহিত্যকর্ম পড়িয়েছেন বা নিয়ে আলোচনা করেছেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "q",
  "n": 81,
  "text": "How did you most often handle the same-sex relationship topics in class? || শ্রেণিকক্ষে সমলিঙ্গ সম্পর্কের বিষয়গুলো আপনি সাধারণত কীভাবে সামলেছেন?",
  "hint": "Answer only if you chose “Yes” in the previous question. || শুধু আগের প্রশ্নে “হ্যাঁ” বেছে থাকলে উত্তর দিন।",
  "opts": [
   "Discussed it openly as part of the text’s meaning || পাঠ্যের অর্থের অংশ হিসেবে খোলাখুলি আলোচনা করেছি",
   "Mentioned it briefly without detailed discussion || বিস্তারিত আলোচনা ছাড়া সংক্ষেপে উল্লেখ করেছি",
   "Read it in other terms (for example, as friendship or symbolism) || অন্যভাবে ব্যাখ্যা করেছি (যেমন বন্ধুত্ব বা প্রতীক হিসেবে)",
   "Avoided it unless a student raised it || কোনো শিক্ষার্থী না তুললে এড়িয়ে গেছি",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 82,
  "text": "Have you ever skipped, shortened, or replaced a text or passage because of its same-sex theme? || সমলিঙ্গ বিষয়বস্তুর কারণে আপনি কি কখনো কোনো পাঠ্য বা অংশ বাদ দিয়েছেন, ছোট করেছেন বা বদলে দিয়েছেন?",
  "hint": "",
  "opts": [
   "Never || কখনোই না",
   "Once || একবার",
   "A few times || কয়েকবার",
   "Often || প্রায়ই",
   "Not applicable || প্রযোজ্য নয়",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "q",
  "n": 83,
  "text": "Has anyone (for example, a colleague, head of department, administrator, or a student’s parent) ever advised you to avoid certain texts or topics related to homosexuality? || কেউ (যেমন সহকর্মী, বিভাগীয় প্রধান, প্রশাসক বা শিক্ষার্থীর অভিভাবক) কি কখনো আপনাকে সমকামিতা-সংক্রান্ত নির্দিষ্ট পাঠ্য বা বিষয় এড়িয়ে চলার পরামর্শ দিয়েছেন?",
  "hint": "",
  "opts": [
   "Yes || হ্যাঁ",
   "No || না",
   "Prefer not to say || বলতে চাই না"
  ]
 },
 {
  "t": "grid",
  "prompt": "How comfortable would you feel doing each of the following? || নিচের প্রতিটি কাজ করতে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
  "start": 84,
  "rows": [
   "Mentioning an author’s homosexuality in class when it is relevant to the work (for example, Oscar Wilde). || রচনার সঙ্গে প্রাসঙ্গিক হলে শ্রেণিকক্ষে কোনো লেখকের সমকামিতার কথা উল্লেখ করা (যেমন অস্কার ওয়াইল্ড)।",
   "Answering a student’s sincere question about homosexuality. || সমকামিতা সম্পর্কে কোনো শিক্ষার্থীর আন্তরিক প্রশ্নের উত্তর দেওয়া।",
   "Sharing reading materials or videos about homosexuality with students. || সমকামিতা বিষয়ক পাঠসামগ্রী বা ভিডিও শিক্ষার্থীদের সঙ্গে শেয়ার করা।"
  ],
  "cols": [
   "Very uncomfortable || অত্যন্ত অস্বস্তিকর",
   "Uncomfortable || অস্বস্তিকর",
   "Neutral || নিরপেক্ষ",
   "Comfortable || স্বস্তিকর",
   "Very comfortable || অত্যন্ত স্বস্তিকর"
  ]
 },
 {
  "t": "section",
  "num": 15,
  "title": "The Teacher’s Role in the Classroom || শ্রেণিকক্ষে শিক্ষকের ভূমিকা",
  "note": "What a literature teacher should and should not do. Statements are deliberately mixed positive and negative to reduce agreement bias. || একজন সাহিত্য শিক্ষকের কী করা উচিত এবং কী করা উচিত নয়। সম্মতি-পক্ষপাত কমাতে বিবৃতিগুলো ইচ্ছাকৃতভাবে ইতিবাচক ও নেতিবাচক মিশিয়ে দেওয়া হয়েছে।"
 },
 {
  "t": "grid",
  "prompt": "To what extent do you agree or disagree with each statement? || প্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?",
  "start": 87,
  "rows": [
   "Texts with homosexual themes are not suitable for a university literature syllabus. || সমকামী বিষয়বস্তুসম্পন্ন পাঠ্য বিশ্ববিদ্যালয়ের সাহিত্য সিলেবাসের জন্য উপযুক্ত নয়।",
   "I could grade a student’s essay that argues for the rights of homosexual people as fairly as any other essay. || সমকামী মানুষের অধিকারের পক্ষে যুক্তি দেওয়া কোনো শিক্ষার্থীর রচনা আমি অন্য যেকোনো রচনার মতোই নিরপেক্ষভাবে মূল্যায়ন করতে পারব।",
   "A teacher should remain neutral when homosexuality is discussed in class. || শ্রেণিকক্ষে সমকামিতা নিয়ে আলোচনার সময় শিক্ষকের নিরপেক্ষ থাকা উচিত।",
   "Teachers have a responsibility to protect students who are mocked or harassed because of their real or presumed sexual orientation. || প্রকৃত বা অনুমিত যৌন অভিমুখিতার কারণে উপহাস বা হয়রানির শিকার শিক্ষার্থীদের সুরক্ষা দেওয়া শিক্ষকদের দায়িত্ব।",
   "A person’s sexual orientation should not affect whether they can be hired as a university teacher. || কাউকে বিশ্ববিদ্যালয়ের শিক্ষক হিসেবে নিয়োগ দেওয়া যাবে কি না, তাতে তাঁর যৌন অভিমুখিতার কোনো প্রভাব থাকা উচিত নয়।",
   "Teachers should be protected from punishment when they teach academically relevant texts that contain homosexual themes. || একাডেমিকভাবে প্রাসঙ্গিক, সমকামী বিষয়বস্তু আছে এমন পাঠ্য পড়ানোর কারণে শিক্ষকদের শাস্তি থেকে সুরক্ষা দেওয়া উচিত।",
   "A teacher who personally opposes homosexuality can still teach texts with homosexual themes fairly. || যে শিক্ষক ব্যক্তিগতভাবে সমকামিতার বিরোধী, তিনিও সমকামী বিষয়বস্তুসম্পন্ন পাঠ্য নিরপেক্ষভাবে পড়াতে পারেন।",
   "Teaching a text with homosexual themes amounts to promoting homosexuality. || সমকামী বিষয়বস্তুসম্পন্ন কোনো পাঠ্য পড়ানো মানে সমকামিতাকে প্রচার করা।"
  ],
  "cols": [
   "Strongly disagree || দৃঢ়ভাবে অসম্মত",
   "Disagree || অসম্মত",
   "Neutral || নিরপেক্ষ",
   "Agree || সম্মত",
   "Strongly agree || দৃঢ়ভাবে সম্মত"
  ]
 },
 {
  "t": "section",
  "num": 16,
  "title": "Teacher Scenarios || শিক্ষকদের জন্য পরিস্থিতি",
  "note": "Each question asks what you would most likely do. Please choose one response. || প্রতিটি প্রশ্নে আপনি সম্ভবত কী করবেন তা জানতে চাওয়া হয়েছে। অনুগ্রহ করে একটি উত্তর বেছে নিন।"
 },
 {
  "t": "q",
  "n": 95,
  "text": "During a break, you overhear several students mocking a classmate whom they believe to be homosexual. What would you most likely do? || বিরতির সময় আপনি শুনতে পেলেন কয়েকজন শিক্ষার্থী এমন এক সহপাঠীকে উপহাস করছে যাকে তারা সমকামী বলে মনে করে। আপনি সম্ভবত কী করবেন?",
  "hint": "",
  "opts": [
   "Intervene immediately and ask them to stop || সঙ্গে সঙ্গে হস্তক্ষেপ করে থামতে বলব",
   "Speak privately to the students afterwards || পরে শিক্ষার্থীদের সঙ্গে একান্তে কথা বলব",
   "Check privately on the student who was mocked || যাকে উপহাস করা হয়েছে তার খোঁজ একান্তে নেব",
   "Report the incident to the department or the administration || ঘটনাটি বিভাগ বা প্রশাসনকে জানাব",
   "Do nothing; it is not my responsibility || কিছু করব না; এটা আমার দায়িত্ব নয়",
   "I am not sure || আমি নিশ্চিত নই",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 96,
  "text": "A final-year student asks you to supervise a dissertation on homosexual themes in a prescribed literary text. What would you most likely do? || একজন শেষ বর্ষের শিক্ষার্থী নির্ধারিত কোনো সাহিত্যকর্মে সমকামী বিষয়বস্তু নিয়ে অভিসন্দর্ভ (থিসিস) তত্ত্বাবধান করতে আপনাকে অনুরোধ করেছে। আপনি সম্ভবত কী করবেন?",
  "hint": "",
  "opts": [
   "Accept and supervise without reservation || দ্বিধা ছাড়াই গ্রহণ করে তত্ত্বাবধান করব",
   "Accept, but suggest a narrower or less controversial angle || গ্রহণ করব, তবে আরও সংকীর্ণ বা কম বিতর্কিত দৃষ্টিকোণ বেছে নিতে পরামর্শ দেব",
   "Accept only after consulting the head of department || বিভাগীয় প্রধানের সঙ্গে পরামর্শের পরেই গ্রহণ করব",
   "Refer the student to another teacher || শিক্ষার্থীকে অন্য শিক্ষকের কাছে পাঠাব",
   "Discourage the student from choosing this topic || এই বিষয় বেছে নিতে শিক্ষার্থীকে নিরুৎসাহিত করব",
   "Refuse to supervise it || তত্ত্বাবধান করতে অস্বীকার করব",
   "I am not sure || আমি নিশ্চিত নই",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 97,
  "text": "A student asks you, “What is your personal opinion about homosexuality?” What would you most likely do? || একজন শিক্ষার্থী আপনাকে জিজ্ঞেস করল, “সমকামিতা সম্পর্কে আপনার ব্যক্তিগত মত কী?” আপনি সম্ভবত কী করবেন?",
  "hint": "",
  "opts": [
   "Share my personal view openly || নিজের ব্যক্তিগত মত খোলাখুলি জানাব",
   "Give a balanced overview without revealing my own view || নিজের মত না জানিয়ে একটি ভারসাম্যপূর্ণ সারসংক্ষেপ দেব",
   "Redirect the discussion to the text or the course aims || আলোচনাকে পাঠ্য বা কোর্সের লক্ষ্যের দিকে ঘুরিয়ে দেব",
   "Say that this is not an appropriate topic for the classroom || বলব এটি শ্রেণিকক্ষের উপযুক্ত বিষয় নয়",
   "I am not sure || আমি নিশ্চিত নই",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "section",
  "num": 17,
  "title": "Colleagues and Institutional Climate || সহকর্মী ও প্রাতিষ্ঠানিক পরিবেশ",
  "note": "Social distance in professional roles, the climate at your own institution, and awareness of the legal position. || পেশাগত ভূমিকায় সামাজিক দূরত্ব, আপনার নিজের প্রতিষ্ঠানের পরিবেশ এবং আইনি অবস্থান সম্পর্কে সচেতনতা।"
 },
 {
  "t": "grid",
  "prompt": "How comfortable would you feel in each of the following situations? || নিচের প্রতিটি পরিস্থিতিতে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
  "start": 98,
  "rows": [
   "How comfortable would you feel if a homosexual person were your head of department? || কোনো সমকামী ব্যক্তি আপনার বিভাগীয় প্রধান হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?",
   "How comfortable would you feel if a homosexual person were the teacher of your child or a child in your family? || কোনো সমকামী ব্যক্তি আপনার সন্তানের বা পরিবারের কোনো শিশুর শিক্ষক হলে আপনি কতটা স্বাচ্ছন্দ্য বোধ করবেন?"
  ],
  "cols": [
   "Very uncomfortable || অত্যন্ত অস্বস্তিকর",
   "Uncomfortable || অস্বস্তিকর",
   "Neutral || নিরপেক্ষ",
   "Comfortable || স্বস্তিকর",
   "Very comfortable || অত্যন্ত স্বস্তিকর"
  ]
 },
 {
  "t": "grid",
  "prompt": "To what extent do you agree or disagree with each statement? || প্রতিটি বিবৃতির সঙ্গে আপনি কতটা একমত বা দ্বিমত?",
  "start": 100,
  "rows": [
   "Senior colleagues in my department would support teaching texts with homosexual themes. || আমার বিভাগের জ্যেষ্ঠ সহকর্মীরা সমকামী বিষয়বস্তুসম্পন্ন পাঠ্য পড়ানোকে সমর্থন করবেন।",
   "Most teachers in my department would feel uncomfortable discussing homosexuality in class. || আমার বিভাগের বেশিরভাগ শিক্ষক শ্রেণিকক্ষে সমকামিতা নিয়ে আলোচনা করতে অস্বস্তি বোধ করবেন।",
   "Most students at my institution would object if a text with homosexual themes were taught. || সমকামী বিষয়বস্তুসম্পন্ন কোনো পাঠ্য পড়ানো হলে আমার প্রতিষ্ঠানের বেশিরভাগ শিক্ষার্থী আপত্তি জানাবে।",
   "Consensual same-sex sexual acts between adults should remain a criminal offence in Bangladesh. || বাংলাদেশে প্রাপ্তবয়স্কদের মধ্যে পারস্পরিক সম্মতিতে সমলিঙ্গের যৌন সম্পর্ক ফৌজদারি অপরাধ হিসেবেই বহাল থাকা উচিত।"
  ],
  "cols": [
   "Strongly disagree || দৃঢ়ভাবে অসম্মত",
   "Disagree || অসম্মত",
   "Neutral || নিরপেক্ষ",
   "Agree || সম্মত",
   "Strongly agree || দৃঢ়ভাবে সম্মত"
  ]
 },
 {
  "t": "section",
  "num": 18,
  "title": "Awareness and Training || সচেতনতা ও প্রশিক্ষণ",
  "note": "Which awareness-raising routes you consider acceptable, and whether you would take part in training. || সচেতনতা বৃদ্ধির কোন উপায়গুলোকে আপনি গ্রহণযোগ্য মনে করেন এবং আপনি প্রশিক্ষণে অংশ নেবেন কি না।"
 },
 {
  "t": "q",
  "n": 104,
  "text": "Which of the following, if any, would be appropriate ways of raising awareness about homosexuality at universities? || বিশ্ববিদ্যালয়ে সমকামিতা সম্পর্কে সচেতনতা বাড়ানোর জন্য নিচের কোন উপায়গুলো (যদি থাকে) উপযুক্ত হবে?",
  "hint": "Select all that apply. || প্রযোজ্য সবগুলো নির্বাচন করুন।",
  "opts": [
   "Discussion within relevant courses (for example, literature, sociology, or law) || প্রাসঙ্গিক কোর্সের মধ্যে আলোচনা (যেমন সাহিত্য, সমাজবিজ্ঞান বা আইন)",
   "Seminars or workshops for teachers || শিক্ষকদের জন্য সেমিনার বা কর্মশালা",
   "Seminars or workshops for students || শিক্ষার্থীদের জন্য সেমিনার বা কর্মশালা",
   "Guest lectures by doctors, psychologists, or human-rights experts || চিকিৎসক, মনোবিজ্ঞানী বা মানবাধিকার বিশেষজ্ঞদের অতিথি বক্তৃতা",
   "Printed or online information materials || ছাপানো বা অনলাইন তথ্যসামগ্রী",
   "Student clubs or societies || শিক্ষার্থী ক্লাব বা সংগঠন",
   "None; I do not think awareness-raising on this topic is appropriate at universities || কোনোটিই নয়; আমি মনে করি বিশ্ববিদ্যালয়ে এ বিষয়ে সচেতনতা বাড়ানো উপযুক্ত নয়",
   "Other: __________ || অন্যান্য: __________"
  ]
 },
 {
  "t": "q",
  "n": 105,
  "text": "Would you attend a workshop on handling sensitive topics, including sexual orientation, in literature classes? || সাহিত্য ক্লাসে যৌন অভিমুখিতাসহ সংবেদনশীল বিষয় সামলানোর ওপর কোনো কর্মশালায় আপনি কি অংশ নেবেন?",
  "hint": "",
  "opts": [
   "Definitely not || অবশ্যই না",
   "Probably not || সম্ভবত না",
   "Unsure || অনিশ্চিত",
   "Probably yes || সম্ভবত হ্যাঁ",
   "Definitely yes || অবশ্যই হ্যাঁ"
  ]
 },
 {
  "t": "section",
  "num": 19,
  "title": "Open-Ended Questions for Teachers || শিক্ষকদের জন্য মুক্ত প্রশ্ন",
  "note": ""
 },
 {
  "t": "q",
  "n": 106,
  "text": "How do you see a person who opposes homosexuality? || যে ব্যক্তি সমকামিতার বিরোধিতা করেন, তাঁকে আপনি কীভাবে দেখেন?",
  "hint": "",
  "opts": [],
  "open": true
 },
 {
  "t": "q",
  "n": 107,
  "text": "How do students usually react when a literary text deals with homosexuality? || কোনো সাহিত্যকর্মে সমকামিতার প্রসঙ্গ এলে শিক্ষার্থীরা সাধারণত কীভাবে প্রতিক্রিয়া দেখায়?",
  "hint": "",
  "opts": [],
  "open": true
 },
 {
  "t": "q",
  "n": 108,
  "text": "What advice would you give a new literature teacher about handling texts or discussions involving homosexuality in Bangladesh? || বাংলাদেশে সমকামিতা-সংক্রান্ত পাঠ্য বা আলোচনা সামলানোর বিষয়ে একজন নতুন সাহিত্য শিক্ষককে আপনি কী পরামর্শ দেবেন?",
  "hint": "",
  "opts": [],
  "open": true
 },
 {
  "t": "q",
  "n": 109,
  "text": "Is there anything else you would like to share? || আপনি আর কিছু জানাতে চান কি?",
  "hint": "",
  "opts": [],
  "open": true
 }
];

function pair_(s) { const p = String(s).split(' || '); return { en: p[0], bn: p[1] || '' }; }
function both_(s, sep) { const p = pair_(s); return p.bn ? p.en + sep + p.bn : p.en; }
function isOther_(s) { const e = pair_(s).en; return e.indexOf('Other:') === 0 || e.indexOf('Another identity:') === 0; }

function createSurveyForm() {
  const form = FormApp.create(FORM_TITLE);
  form.setDescription(FORM_DESC);
  form.setProgressBar(true);
  form.setCollectEmail(false);

  let first = true;
  let banner = '';
  let skipping = false;

  DATA.forEach(function (d) {
    if (d.t === 'banner') {
      banner = d.e + '\n' + d.b;
      skipping = !INCLUDE_TEACHER_MODULE && d.e.indexOf('PART B') === 0;
      return;
    }
    if (skipping) return;

    if (d.t === 'section') {
      const tp = pair_(d.title);
      const title = 'Section ' + d.num + ' | ' + tp.en + '\n\u09ac\u09bf\u09ad\u09be\u0997 ' + d.num + ' | ' + tp.bn;
      const desc = (banner ? banner + '\n\n' : '') + (d.note ? both_(d.note, '\n') : '');
      const item = first ? form.addSectionHeaderItem() : form.addPageBreakItem();
      item.setTitle(title);
      if (desc) item.setHelpText(desc);
      first = false;
      banner = '';
      return;
    }

    if (d.t === 'grid') {
      const item = form.addGridItem();
      item.setTitle(both_(d.prompt, '\n'));
      item.setRows(d.rows.map(function (r, i) { return 'Q' + (d.start + i) + '. ' + both_(r, ' / '); }));
      item.setColumns(d.cols.map(function (c) { return both_(c, ' / '); }));
      item.setRequired(REQUIRED);
      return;
    }

    // d.t === 'q'
    const title = 'Q' + d.n + '. ' + both_(d.text, '\n');
    const help = d.hint ? both_(d.hint, '\n') : '';
    const multi = d.hint && d.hint.indexOf('Select all that apply') !== -1;
    let item;
    if (d.open) {
      item = form.addParagraphTextItem();
      item.setTitle(title);
    } else {
      const other = d.opts.some(isOther_);
      const vals = d.opts.filter(function (o) { return !isOther_(o); }).map(function (o) { return both_(o, ' / '); });
      if (multi) {
        item = form.addCheckboxItem();
        item.setTitle(title);
        item.setChoiceValues(vals);
      } else {
        item = form.addMultipleChoiceItem();
        item.setTitle(title);
        item.setChoiceValues(vals);
      }
      if (other) item.showOtherOption(true);
    }
    if (help) item.setHelpText(help);
    item.setRequired(REQUIRED);
  });

  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Share with respondents: ' + form.getPublishedUrl());
}
