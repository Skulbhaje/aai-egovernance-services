"use strict";

// Site-wide settings. Keep the WhatsApp number in international format, without +.
const SITE_CONFIG = {
  "whatsappNumber": "919359514196",
  "email": "AEGSSERVICES@GMAIL.COM",
  "languageStorageKey": "aaisaheb-language",
  "slideIntervalMs": 5500
};

// Translation pairs are [Marathi, English].
const dictionary = {
  "skip": [
    "मुख्य मजकुराकडे जा",
    "Skip to main content"
  ],
  "area": [
    "आळंदी देवाची, पुणे • महाराष्ट्र",
    "Alandi Devachi, Pune • Maharashtra"
  ],
  "tagline": [
    "आपली पूर्तता, आमचे ध्येय",
    "Your fulfillment, our goal"
  ],
  "helpline": [
    "सेवा व चौकशी",
    "Service enquiries"
  ],
  "menu": [
    "मेनू",
    "Menu"
  ],
  "home": [
    "मुख्यपृष्ठ",
    "Home"
  ],
  "services": [
    "आमच्या सेवा",
    "Our services"
  ],
  "documents": [
    "कागदपत्रे",
    "Documents"
  ],
  "about": [
    "आमच्याबद्दल",
    "About us"
  ],
  "contact": [
    "संपर्क",
    "Contact"
  ],
  "enquire": [
    "ऑनलाइन चौकशी",
    "Online enquiry"
  ],
  "heroEyebrow": [
    "नागरिक व व्यवसाय सेवा सहाय्य केंद्र",
    "Citizen & business service assistance"
  ],
  "heroTitle": [
    "आपल्या डिजिटल सेवांसाठी एक विश्वासार्ह ठिकाण",
    "Your digital services, all in one place"
  ],
  "heroDesc": [
    "नोंदणीकृत भाडेकरार, शॉप ॲक्ट, उद्यम नोंदणी, FSSAI अन्न परवाना आणि डिजिटल सेवांसाठी सहाय्य. आळंदी, पुणे येथे आपली सेवा सुरू करा.",
    "Get guided assistance with registered rent agreements, Shop Act, Udyam registration, FSSAI food licenses and digital services. Start your service in Alandi, Pune."
  ],
  "explore": [
    "सर्व सेवा पहा",
    "Explore services"
  ],
  "enquireNow": [
    "चौकशी करा",
    "Make an enquiry"
  ],
  "heroMeta": [
    "मराठी व इंग्रजीत सहाय्य",
    "Marathi & English support"
  ],
  "heroMeta2": [
    "कागदपत्रांसाठी मार्गदर्शन",
    "Document guidance"
  ],
  "popular": [
    "प्रमुख सेवा",
    "Prime services"
  ],
  "popularSub": [
    "आमच्या विशेष सेवा पहा",
    "Explore our featured services"
  ],
  "allServices": [
    "सर्व सेवा आणि माहिती पहा",
    "View all services and information"
  ],
  "notice": [
    "महत्त्वाची सूचना",
    "Important notice"
  ],
  "noticeText": [
    "आम्ही स्वतंत्र अर्ज व दस्तऐवज सहाय्य केंद्र आहोत. हे अधिकृत सरकारी संकेतस्थळ नाही.",
    "We are an independent application and document assistance centre, not an official government website."
  ],
  "serviceEyebrow": [
    "सेवा निर्देशिका",
    "Service directory"
  ],
  "serviceTitle": [
    "आमच्या सेवा",
    "Our services"
  ],
  "serviceDesc": [
    "नागरिकांच्या वैयक्तिक गरजांपासून व्यवसाय नोंदणीपर्यंत, योग्य सेवा शोधा.",
    "Find assistance for personal documents, rental agreements and business registrations."
  ],
  "helpChoosing": [
    "सेवा निवडण्यास मदत हवी?",
    "Need help choosing a service?"
  ],
  "searchPlaceholder": [
    "सेवा शोधा...",
    "Search services…"
  ],
  "empty": [
    "कोणतीही सेवा आढळली नाही. दुसरा शब्द वापरून पहा.",
    "No matching services. Try a different search."
  ],
  "filterAll": [
    "सर्व सेवा",
    "All"
  ],
  "filterPersonal": [
    "नागरिक सेवा",
    "Citizen services"
  ],
  "filterBusiness": [
    "व्यवसाय सेवा",
    "Business services"
  ],
  "filterRental": [
    "भाडेकरार",
    "Rent agreement"
  ],
  "filterFinance": [
    "आर्थिक सेवा",
    "Financial services"
  ],
  "details": [
    "तपशील पहा",
    "View details"
  ],
  "enquireSmall": [
    "चौकशी",
    "Enquire"
  ],
  "docEyebrow": [
    "अर्ज तयारी",
    "Application preparation"
  ],
  "docTitle": [
    "आवश्यक कागदपत्रे",
    "Required documents"
  ],
  "docDesc": [
    "तुमच्या निवडलेल्या सेवेप्रमाणे कागदपत्रांची प्राथमिक यादी तपासा.",
    "Check a preliminary document list for your selected service."
  ],
  "selectDoc": [
    "सेवा निवडा",
    "Select a service"
  ],
  "docNote": [
    "ही प्राथमिक माहिती आहे. अंतिम यादी व शुल्क सेवेनुसार आणि अधिकृत नियमांनुसार बदलू शकतात.",
    "This is preliminary guidance. The final documents and fees depend on your application and applicable rules."
  ],
  "requestGuidance": [
    "या सेवेसाठी चौकशी करा",
    "Enquire about this service"
  ],
  "process": [
    "सेवा कशी मिळवायची?",
    "How to get started"
  ],
  "step1": [
    "सेवा निवडा",
    "Choose a service"
  ],
  "step1desc": [
    "आपल्याला आवश्यक असलेली सेवा शोधा.",
    "Find the service you need."
  ],
  "step2": [
    "चौकशी पाठवा",
    "Send an enquiry"
  ],
  "step2desc": [
    "WhatsApp वर आपल्या गरजा कळवा.",
    "Tell us your requirements on WhatsApp."
  ],
  "step3": [
    "मार्गदर्शन मिळवा",
    "Get guidance"
  ],
  "step3desc": [
    "कागदपत्रे, शुल्क आणि पुढील प्रक्रिया समजून घ्या.",
    "Confirm the documents, fees and next steps."
  ],
  "aboutTitle": [
    "आपली पूर्तता, आमचे ध्येय",
    "Your fulfillment, our goal"
  ],
  "aboutDesc": [
    "AAISAHEB e-Governance Services ही आळंदी, पुणे येथील अर्ज, नोंदणी व कागदपत्रांसाठी सहाय्य करणारी संस्था आहे. नागरिक आणि लघु व्यवसायांना विविध डिजिटल प्रक्रिया समजून घेण्यास व पूर्ण करण्यास आम्ही मार्गदर्शन करतो.",
    "AAISAHEB e-Governance Services is an application, registration and documentation assistance centre based in Alandi, Pune. We help citizens and small businesses understand and navigate a range of digital processes."
  ],
  "ap1": [
    "वैयक्तिक आणि व्यावसायिक सेवा",
    "Personal and business services"
  ],
  "ap2": [
    "अर्ज व कागदपत्रांचे मार्गदर्शन",
    "Application and document guidance"
  ],
  "ap3": [
    "स्थानिक संपर्क व सहाय्य",
    "Local contact and support"
  ],
  "listing": [
    "व्यवसायाची ऑनलाइन माहिती:",
    "Online business information:"
  ],
  "directConnect": [
    "थेट संपर्क",
    "Direct contact"
  ],
  "enquiryTitle": [
    "ऑनलाइन चौकशी करा",
    "Send an online enquiry"
  ],
  "enquiryDesc": [
    "तुम्हाला हवी असलेली सेवा आणि संपर्क माहिती भरा. तुमचा संदेश WhatsApp वर तयार होईल आणि तुम्ही तो थेट आमच्या व्यवसाय क्रमांकावर पाठवू शकता.",
    "Fill in your service and contact details. A message will be prepared in WhatsApp for you to send directly to our business number."
  ],
  "whatsappBusiness": [
    "WhatsApp Business",
    "WhatsApp Business"
  ],
  "privacyTitle": [
    "तुमची गोपनीयता",
    "Your privacy"
  ],
  "privacyDesc": [
    "या फॉर्ममध्ये आधार क्रमांक, पॅन क्रमांक, बँक तपशील, पासवर्ड किंवा OTP लिहू नका.",
    "Do not enter Aadhaar or PAN numbers, bank details, passwords or OTPs in this form."
  ],
  "formTitle": [
    "चौकशी फॉर्म",
    "Enquiry form"
  ],
  "requiredHint": [
    "* आवश्यक माहिती",
    "* Required information"
  ],
  "nameLabel": [
    "पूर्ण नाव *",
    "Full name *"
  ],
  "namePlaceholder": [
    "तुमचे पूर्ण नाव",
    "Your full name"
  ],
  "phoneLabel": [
    "मोबाईल नंबर *",
    "Mobile number *"
  ],
  "phonePlaceholder": [
    "१० अंकी मोबाईल नंबर",
    "10-digit mobile number"
  ],
  "serviceLabel": [
    "आपल्याला कोणती सेवा हवी आहे? *",
    "Which service do you need? *"
  ],
  "messageLabel": [
    "अधिक माहिती (ऐच्छिक)",
    "Additional information (optional)"
  ],
  "messagePlaceholder": [
    "आपल्या चौकशीबद्दल थोडक्यात लिहा...",
    "Briefly describe your enquiry…"
  ],
  "consent": [
    "मी माझ्या चौकशीची माहिती WhatsApp द्वारे AAISAHEB e-Governance Services ला पाठवण्यास सहमत आहे.",
    "I agree to share my enquiry with AAISAHEB e-Governance Services via WhatsApp."
  ],
  "sendWhatsApp": [
    "WhatsApp वर चौकशी पाठवा",
    "Send enquiry via WhatsApp"
  ],
  "sendNote": [
    "WhatsApp उघडल्यानंतर संदेश पाठवण्यासाठी Send दाबा. वेबसाइटवर माहिती साठवली जात नाही.",
    "After WhatsApp opens, press Send to deliver the message. The website does not store your enquiry."
  ],
  "choose": [
    "सेवा निवडा",
    "Select a service"
  ],
  "other": [
    "इतर / सर्वसाधारण चौकशी",
    "Other / general enquiry"
  ],
  "visit": [
    "आमच्याशी संपर्क साधा",
    "Contact us"
  ],
  "contactDesc": [
    "भेटीपूर्वी वेळ आणि कार्यालयाचा अचूक पत्ता WhatsApp वर निश्चित करा.",
    "Confirm the office hours and exact address via WhatsApp before visiting."
  ],
  "location": [
    "स्थान",
    "Location"
  ],
  "address": [
    "आळंदी देवाची, पुणे, महाराष्ट्र – ४१२१०५",
    "Alandi Devachi, Pune, Maharashtra – 412105"
  ],
  "mobile": [
    "मोबाईल / WhatsApp",
    "Mobile / WhatsApp"
  ],
  "hours": [
    "कार्यालयीन वेळ",
    "Office hours"
  ],
  "hoursValue": [
    "भेटीपूर्वी संपर्क साधा.",
    "Please contact us before visiting."
  ],
  "directions": [
    "Google Maps मध्ये दिशानिर्देश",
    "Open directions in Google Maps"
  ],
  "mapCaption": [
    "आळंदी, पुणे • Google Maps वरील व्यवसायाचे स्थान",
    "Alandi, Pune • Business location on Google Maps"
  ],
  "faqTitle": [
    "वारंवार विचारले जाणारे प्रश्न",
    "Frequently asked questions"
  ],
  "faqDesc": [
    "सेवा सुरू करण्यापूर्वी जाणून घ्या.",
    "Useful information before starting your service."
  ],
  "footerPlace": [
    "आळंदी, पुणे, महाराष्ट्र, भारत",
    "Alandi, Pune, Maharashtra, India"
  ],
  "quickLinks": [
    "उपयुक्त दुवे",
    "Useful links"
  ],
  "privacyPolicy": [
    "गोपनीयता सूचना",
    "Privacy notice"
  ],
  "footerDisclaimer": [
    "स्वतंत्र सेवा सहाय्य केंद्र • अधिकृत सरकारी पोर्टल नाही",
    "Independent assistance centre • Not an official government portal"
  ],
  "chat": [
    "WhatsApp करा",
    "Chat on WhatsApp"
  ],
  "close": [
    "बंद करा",
    "Close"
  ],
  "privacyFull": [
    "वेबसाइट तुमच्या चौकशीची माहिती सर्व्हरवर साठवत नाही. फॉर्म सबमिट केल्यावर माहिती तुमच्या डिव्हाइसवरून WhatsApp मध्ये तयार होणाऱ्या संदेशात जाते. तुम्ही Send दाबल्यानंतरच संदेश पाठवला जातो. WhatsApp आणि Google Maps त्यांच्या स्वतःच्या गोपनीयता अटींनुसार काम करतात. संवेदनशील ओळख क्रमांक किंवा OTP शेअर करू नका.",
    "The website does not store your enquiry on a server. When you submit, details from your device are placed in a prefilled WhatsApp message. The message is delivered only when you press Send. WhatsApp and Google Maps operate under their own privacy terms. Do not share sensitive identification numbers or OTPs."
  ],
  "invalidPhone": [
    "कृपया वैध १० अंकी भारतीय मोबाईल नंबर लिहा.",
    "Please enter a valid 10-digit Indian mobile number."
  ],
  "invalidName": [
    "कृपया तुमचे पूर्ण नाव लिहा.",
    "Please enter your full name."
  ],
  "formReady": [
    "संदेश तयार आहे. WhatsApp मध्ये Send दाबा.",
    "Message prepared. Press Send in WhatsApp."
  ],
  "preliminary": [
    "प्राथमिक कागदपत्रे",
    "Preliminary documents"
  ],
  "rentCount": [
    "नोंदणीकृत भाडेकरार पूर्ण",
    "Registered rent agreements completed"
  ],
  "udyamCount": [
    "उद्यम नोंदणी पूर्ण",
    "Udyam registrations completed"
  ],
  "countNote": [
    "संस्थेने दिलेल्या माहितीनुसार",
    "Figures reported by the business"
  ],
  "slidePrev": [
    "मागील सेवा",
    "Previous service"
  ],
  "slideNext": [
    "पुढील सेवा",
    "Next service"
  ],
  "slidePause": [
    "स्लाइड थांबवा",
    "Pause slideshow"
  ],
  "slidePlay": [
    "स्लाइड सुरू करा",
    "Play slideshow"
  ],
  "feedback": [
    "अभिप्राय",
    "Feedback"
  ],
  "feedbackTitle": [
    "तुमचा अनुभव आम्हाला सांगा",
    "Tell us about your experience"
  ],
  "feedbackDesc": [
    "तुमचा अभिप्राय आमच्या सेवा सुधारण्यासाठी उपयुक्त आहे.",
    "Your feedback helps us improve our services."
  ],
  "googleReview": [
    "Google वर समीक्षा लिहा",
    "Write a Google review"
  ],
  "googleReviewDesc": [
    "Google Maps वर आपल्या अनुभवाबद्दल प्रामाणिक अभिप्राय द्या. समीक्षा सार्वजनिक असते.",
    "Share an honest review of your experience on Google Maps. Reviews are public."
  ],
  "reviewButton": [
    "Google Review लिहा",
    "Write a Google review"
  ],
  "viewReviews": [
    "Google वरील समीक्षा पहा",
    "Read Google reviews"
  ],
  "privateFeedback": [
    "खाजगी अभिप्राय",
    "Private feedback"
  ],
  "privateFeedbackDesc": [
    "आपला अभिप्राय थेट WhatsApp वर पाठवा.",
    "Share your feedback privately via WhatsApp."
  ],
  "rateExperience": [
    "तुमचा अनुभव कसा होता? *",
    "How was your experience? *"
  ],
  "feedbackName": [
    "नाव (ऐच्छिक)",
    "Name (optional)"
  ],
  "feedbackMsg": [
    "अभिप्राय (ऐच्छिक)",
    "Feedback (optional)"
  ],
  "feedbackPlaceholder": [
    "तुमचा अनुभव लिहा...",
    "Tell us about your experience…"
  ],
  "feedbackConsent": [
    "मी माझा अभिप्राय WhatsApp द्वारे पाठवण्यास सहमत आहे.",
    "I agree to share my feedback via WhatsApp."
  ],
  "feedbackSend": [
    "WhatsApp वर अभिप्राय पाठवा",
    "Send feedback via WhatsApp"
  ],
  "emailLabel": [
    "ईमेल",
    "Email"
  ]
};

// Service directory: unique id, category, display icon, bilingual display text and document checklist.
// The first five entries are the featured services shown in the home page carousel.
const services = [
  {
    "id": "rent",
    "cat": "rental",
    "icon": "⌂",
    "name": [
      "नोंदणीकृत भाडेकरार",
      "Registered Rent Agreement"
    ],
    "desc": [
      "लीव्ह अँड लायसन्स करार व संबंधित नोंदणी प्रक्रियेसाठी सहाय्य.",
      "Assistance with leave and licence agreements and registration."
    ],
    "docs": [
      [
        "मालक व भाडेकरू यांचा ओळख पुरावा",
        "Identity proof of owner and tenant"
      ],
      [
        "मालमत्तेचे तपशील व पत्ता",
        "Property details and address"
      ],
      [
        "कराराचा कालावधी, भाडे आणि अनामत रक्कम",
        "Term, rent and deposit details"
      ]
    ],
    "keywords": "rent agreement leave licence license rental भाडेकरार करार"
  },
  {
    "id": "shop",
    "cat": "business",
    "icon": "▦",
    "name": [
      "शॉप ॲक्ट / दुकान परवाना",
      "Shop Act Assistance"
    ],
    "desc": [
      "दुकान व व्यावसायिक आस्थापनांसाठी नोंदणी प्रक्रियेत सहाय्य.",
      "Assistance with shop and establishment registration."
    ],
    "docs": [
      [
        "मालकाचा ओळख पुरावा",
        "Owner's identity proof"
      ],
      [
        "दुकानाचा पत्ता व मालकी / भाडे पुरावा",
        "Premises address and ownership / tenancy proof"
      ],
      [
        "व्यवसाय आणि कर्मचारी तपशील",
        "Business and employee details"
      ]
    ],
    "keywords": "shop act firm shop license दुकान परवाना"
  },
  {
    "id": "udyam",
    "cat": "business",
    "icon": "▥",
    "name": [
      "उद्यम / MSME नोंदणी",
      "Udyam / MSME Registration"
    ],
    "desc": [
      "लघु उद्योग व व्यवसायांसाठी उद्यम नोंदणी प्रक्रियेचे मार्गदर्शन.",
      "Udyam registration guidance for micro, small and medium enterprises."
    ],
    "docs": [
      [
        "मालक किंवा अधिकृत प्रतिनिधीचे ओळख तपशील",
        "Owner or authorised representative details"
      ],
      [
        "व्यवसायाचे नाव, पत्ता आणि उपक्रम",
        "Business name, address and activity"
      ],
      [
        "PAN / GST तपशील (लागू असल्यास)",
        "PAN / GST details, if applicable"
      ]
    ],
    "keywords": "msme udyam उद्योग उद्यम"
  },
  {
    "id": "fssai",
    "cat": "business",
    "icon": "♧",
    "name": [
      "FSSAI अन्न परवाना",
      "FSSAI Food License"
    ],
    "desc": [
      "अन्न व्यवसायासाठी नोंदणी व परवाना अर्जाचे मार्गदर्शन.",
      "Guidance on food business registration and license applications."
    ],
    "docs": [
      [
        "अर्जदाराचा ओळख पुरावा",
        "Applicant identity proof"
      ],
      [
        "अन्न व्यवसायाचा पत्ता आणि प्रकार",
        "Food business address and type"
      ],
      [
        "व्यवसायाशी संबंधित आवश्यक पुरावे",
        "Applicable business supporting documents"
      ]
    ],
    "keywords": "fssai food licence license अन्न"
  },
  {
    "id": "digital",
    "cat": "personal",
    "icon": "▤",
    "name": [
      "डिजिटल सेवा",
      "Digital Services"
    ],
    "desc": [
      "ऑनलाइन अर्ज, नोंदणी व डिजिटल कागदपत्र प्रक्रियेसाठी सामान्य सहाय्य.",
      "General assistance with online applications, registrations and digital document processes."
    ],
    "docs": [
      [
        "आपल्याला आवश्यक असलेल्या सेवेची माहिती",
        "Details of the service you require"
      ],
      [
        "लागू असल्यास ओळख व पत्त्याचा पुरावा",
        "Proof of identity and address, where applicable"
      ],
      [
        "संबंधित अर्जासाठी आवश्यक कागदपत्रे",
        "Documents relevant to the application"
      ]
    ],
    "keywords": "digital online form registration डिजिटल सेवा ऑनलाइन अर्ज"
  },
  {
    "id": "pan",
    "cat": "personal",
    "icon": "ID",
    "name": [
      "पॅन कार्ड सेवा",
      "PAN Card Services"
    ],
    "desc": [
      "नवीन पॅन, दुरुस्ती आणि पॅन–आधार लिंकिंग सहाय्य.",
      "Assistance with new PAN, corrections and PAN–Aadhaar linking."
    ],
    "docs": [
      [
        "ओळख व पत्त्याचा पुरावा",
        "Proof of identity and address"
      ],
      [
        "जन्मतारखेचा पुरावा (लागू असल्यास)",
        "Proof of date of birth (if applicable)"
      ],
      [
        "दुरुस्तीसाठी विद्यमान पॅन तपशील",
        "Existing PAN details for corrections"
      ]
    ],
    "keywords": "pan card pancard पॅन आधार linking"
  },
  {
    "id": "aadhaar",
    "cat": "personal",
    "icon": "◎",
    "name": [
      "आधार संबंधित सहाय्य",
      "Aadhaar Assistance"
    ],
    "desc": [
      "आधार अद्ययावत करण्याच्या प्रक्रियेबद्दल मार्गदर्शन व अधिकृत केंद्राची माहिती.",
      "Guidance on Aadhaar updates and authorised centres."
    ],
    "docs": [
      [
        "विद्यमान आधारची माहिती (असल्यास)",
        "Existing Aadhaar details (if available)"
      ],
      [
        "अद्ययावत माहितीसाठी योग्य पुरावे",
        "Relevant supporting documents for the update"
      ],
      [
        "लागू असल्यास अधिकृत केंद्रात प्रत्यक्ष भेट",
        "Visit to an authorised centre if required"
      ]
    ],
    "keywords": "aadhar aadhaar आधार uidai"
  },
  {
    "id": "passport",
    "cat": "personal",
    "icon": "▣",
    "name": [
      "पासपोर्ट सेवा",
      "Passport Assistance"
    ],
    "desc": [
      "नवीन पासपोर्ट अर्ज, नूतनीकरण आणि अपॉइंटमेंट मार्गदर्शन.",
      "Guidance with new passport applications, renewals and appointments."
    ],
    "docs": [
      [
        "पत्त्याचा पुरावा",
        "Proof of address"
      ],
      [
        "जन्मतारखेचा पुरावा (लागू असल्यास)",
        "Proof of date of birth (if applicable)"
      ],
      [
        "नूतनीकरणासाठी जुना पासपोर्ट",
        "Previous passport for renewals"
      ]
    ],
    "keywords": "passport पासपोर्ट"
  },
  {
    "id": "gst",
    "cat": "business",
    "icon": "%",
    "name": [
      "GST नोंदणी सेवा",
      "GST Registration Assistance"
    ],
    "desc": [
      "व्यवसायाच्या जीएसटी नोंदणी प्रक्रियेसाठी कागदपत्र व अर्ज सहाय्य.",
      "Document and application guidance for GST registration."
    ],
    "docs": [
      [
        "व्यवसाय व नोंदणी प्रकाराची माहिती",
        "Business and registration type details"
      ],
      [
        "PAN व अधिकृत प्रतिनिधीचे तपशील",
        "PAN and authorised representative details"
      ],
      [
        "व्यवसाय पत्ता व लागू पुरावे",
        "Business address and applicable supporting proof"
      ]
    ],
    "keywords": "gst tax जीएसटी कर"
  },
  {
    "id": "itr",
    "cat": "finance",
    "icon": "₹",
    "name": [
      "आयकर विवरणपत्र (ITR)",
      "Income Tax Return (ITR)"
    ],
    "desc": [
      "आयकर विवरणपत्रासाठी आवश्यक माहिती व अर्ज तयारीत सहाय्य.",
      "Assistance preparing information for income tax returns."
    ],
    "docs": [
      [
        "उत्पन्नाशी संबंधित कागदपत्रे",
        "Income-related documents"
      ],
      [
        "फॉर्म १६ (लागू असल्यास)",
        "Form 16, if applicable"
      ],
      [
        "कर संबंधित विवरणपत्रे व पुरावे",
        "Applicable tax statements and evidence"
      ]
    ],
    "keywords": "itr income tax आयकर"
  },
  {
    "id": "epf",
    "cat": "personal",
    "icon": "▤",
    "name": [
      "EPF / PF सेवा",
      "EPF / PF Assistance"
    ],
    "desc": [
      "UAN, KYC, PF खाते व संबंधित अर्ज प्रक्रियेसाठी मार्गदर्शन.",
      "Guidance on UAN, KYC, PF account and related applications."
    ],
    "docs": [
      [
        "UAN व रोजगाराशी संबंधित माहिती",
        "UAN and employment information"
      ],
      [
        "ओळख व खाते तपशील (लागू असल्यास)",
        "Applicable identity and account information"
      ],
      [
        "संबंधित अर्जासाठी आवश्यक पुरावे",
        "Relevant supporting documents for the request"
      ]
    ],
    "keywords": "epf pf pension uan provident पीएफ निवृत्तीवेतन"
  },
  {
    "id": "insurance",
    "cat": "finance",
    "icon": "◇",
    "name": [
      "विमा सेवा सहाय्य",
      "Insurance Assistance"
    ],
    "desc": [
      "विमा पर्याय आणि अर्जासाठी प्राथमिक कागदपत्र मार्गदर्शन.",
      "Initial document and application guidance for insurance options."
    ],
    "docs": [
      [
        "विमा प्रकार व आवश्यकतेची माहिती",
        "Insurance type and requirement"
      ],
      [
        "ओळख आणि पत्त्याचा पुरावा",
        "Proof of identity and address"
      ],
      [
        "विमा प्रदात्याचे लागू कागदपत्र",
        "Provider-specific requirements"
      ]
    ],
    "keywords": "insurance विमा"
  },
  {
    "id": "loan",
    "cat": "finance",
    "icon": "₹",
    "name": [
      "कर्ज अर्ज सहाय्य",
      "Loan Application Assistance"
    ],
    "desc": [
      "कर्ज अर्जाच्या कागदपत्रांबद्दल माहिती व प्रक्रिया मार्गदर्शन.",
      "Guidance on documents and the loan application process."
    ],
    "docs": [
      [
        "ओळख आणि पत्त्याचा पुरावा",
        "Proof of identity and address"
      ],
      [
        "उत्पन्नाशी संबंधित कागदपत्रे",
        "Income-related documents"
      ],
      [
        "कर्जदात्याचे लागू आवश्यक पुरावे",
        "Applicable lender requirements"
      ]
    ],
    "keywords": "loan finance personal कर्ज"
  }
];

// Change this list to reorder the homepage slideshow.
const primeIds = [
  "rent",
  "shop",
  "udyam",
  "fssai",
  "digital"
];

// Each FAQ contains a translated question and answer.
const faq = [
  [
    [
      "ही सरकारी वेबसाइट आहे का?",
      "Is this an official government website?"
    ],
    [
      "नाही. AAISAHEB e-Governance Services हे स्वतंत्र अर्ज व कागदपत्र सहाय्य केंद्र आहे. प्रमाणपत्रे, परवाने आणि अर्जांचा अंतिम निर्णय संबंधित प्राधिकरणाचा असतो.",
      "No. AAISAHEB e-Governance Services is an independent assistance centre. Final decisions on certificates, licenses and applications rest with the relevant authority."
    ]
  ],
  [
    [
      "सेवेचे शुल्क किती आहे?",
      "What are the service charges?"
    ],
    [
      "शुल्क सेवा, आवश्यक कागदपत्रे व अधिकृत शुल्कानुसार बदलू शकते. सेवा सुरू करण्यापूर्वी एकूण शुल्काची माहिती आमच्याकडून घ्या.",
      "Charges vary by service, documents and official fees. Ask us to confirm the total amount before starting."
    ]
  ],
  [
    [
      "सेवा पूर्ण होण्यासाठी किती वेळ लागतो?",
      "How long will a service take?"
    ],
    [
      "कालावधी अर्जाचा प्रकार, कागदपत्रे आणि संबंधित कार्यालयाच्या प्रक्रियेवर अवलंबून असतो. चौकशी करताना अपेक्षित कालावधी विचारा.",
      "Timing depends on the request, document readiness and the relevant authority. Ask about the expected timeline when you enquire."
    ]
  ],
  [
    [
      "ऑनलाइन चौकशी कशी पाठवायची?",
      "How do I send an online enquiry?"
    ],
    [
      "फॉर्म भरा आणि WhatsApp बटण दाबा. तयार झालेला संदेश तपासा व WhatsApp मध्ये Send करा.",
      "Fill the form and tap the WhatsApp button. Review the prepared message and press Send in WhatsApp."
    ]
  ]
];
