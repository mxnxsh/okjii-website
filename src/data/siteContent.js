import interiorLivingImg from '../assets/images/interior-living.jpg';
import interiorKitchenImg from '../assets/images/interior-kitchen.jpg';
import interiorBedroomImg from '../assets/images/interior-bedroom.jpg';
import interiorRenovationImg from '../assets/images/interior-renovation.jpg';
import serviceElectricianImg from '../assets/images/service-electrician.jpg';
import serviceCarpenterImg from '../assets/images/service-carpenter.jpg';
import servicePlumbingImg from '../assets/images/service-plumbing.jpg';
import servicePainterImg from '../assets/images/service-painter.jpg';
import serviceAcImg from '../assets/images/service-ac.jpg';
import serviceCleaningImg from '../assets/images/service-cleaning.jpg';

export const BRAND_INFO = {
  name: 'OKJI HomeServices',
  shortName: 'OKJI',
  taglineEn: 'Your Home, Our Responsibility!',
  taglineHi: 'आपका घर, हमारी ज़िम्मेदारी!',
  businessTypeEn: 'Interior Design & Execution, and Complete Home Services',
  businessTypeHi: 'इंटीरियर डिज़ाइन व निष्पादन, और संपूर्ण होम सर्विसेज़',
  locationEn: 'Mumbai, Maharashtra, India',
  locationHi: 'मुंबई, महाराष्ट्र, भारत',
  website: 'www.okjii.com',
  websiteUrl: 'https://okjii.com',
  email: 'support@okjii.com',
  phone: '+91 99679 83790',
  phoneRaw: '919967983790',
  whatsappBotPhone: '+91 84549 82994',
  whatsappBotRaw: '918454982994',
  visitingFee: '₹99',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.okji.client',
  appStoreUrl: 'https://apps.apple.com/in/app/okji-home-services',
  partnerPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.okji.partner',
  instagramUrl: 'https://www.instagram.com/okjihomeservices',
  facebookUrl: 'https://www.facebook.com/okjihomeservices',
  workingHoursEn: 'Mon – Sun • 9:00 AM – 6:00 PM IST',
  workingHoursHi: 'सोमवार – रविवार • सुबह 9:00 – शाम 6:00 बजे',
  addressEn:
    'OKJI HomeServices Studio & Operations Hub, Andheri – Goregaon Link Road, Mumbai, Maharashtra – 400102',
  addressHi:
    'OKJI होम सर्विसेज़ स्टूडियो एवं ऑपरेशंस हब, अंधेरी – गोरेगांव लिंक रोड, मुंबई, महाराष्ट्र – 400102',
  serviceableAreasEn: [
    'Andheri West & East',
    'Bandra & Khar',
    'Juhu & Versova',
    'Powai & Chandivali',
    'Goregaon & Malad',
    'Kandivali & Borivali',
    'Worli & Lower Parel',
    'Dadar & Prabhadevi',
    'BKC & Santacruz',
    'Mulund & Ghatkopar',
    'Thane West',
    'Navi Mumbai',
  ],
};

export const INTERIOR_SHOWCASE = {
  en: [
    {
      id: 'living',
      label: 'Luxury Living & Lounge',
      title: 'Bespoke Mumbai Living Spaces',
      metric: '45-Day Turnkey Delivery',
      desc: 'Italian marble accent walls, concealed warm cove lighting, customveneered TV consoles, and acoustic space optimization crafted for Mumbai apartments.',
      image: interiorLivingImg,
      specs: ['3D Photorealistic Renders', 'Zero-Dust Execution', '10-Year Woodwork Warranty'],
    },
    {
      id: 'kitchen',
      label: 'Modular Kitchens',
      title: 'Ergonomic German-Hardware Kitchens',
      metric: 'BWP Marine Ply + Hettich/Hafele',
      desc: 'High-gloss acrylic, PU, or fluted glass parallel & L-shaped modular kitchens engineered for heavy Indian cooking, moisture resistance, and maximum storage.',
      image: interiorKitchenImg,
      specs: ['Soft-Close Tandem Drawers', 'Quartz Countertops', 'Chimney & Hob Integration'],
    },
    {
      id: 'bedroom',
      label: 'Master Suites & Wardrobes',
      title: 'Floor-to-Ceiling Wardrobe Systems',
      metric: 'Custom Space Engineering',
      desc: 'Sliding tinted-glass wardrobes, upholstered hydraulic beds, integrated dressing vanities, and calming ambient lighting tailored to your lifestyle.',
      image: interiorBedroomImg,
      specs: ['Sensor Wardrobe Lighting', 'Loft Storage Optimization', 'Premium Fabric Headboards'],
    },
    {
      id: 'renovation',
      label: 'Full-Home Civil & Remodeling',
      title: 'End-to-End Apartment Transformation',
      metric: 'Single-Point Accountability',
      desc: 'Complete civil structural changes, bathroom luxury remodeling, concealed Finolex/Polycab rewiring, gypsum false ceilings, and royal waterproofing.',
      image: interiorRenovationImg,
      specs: ['Dedicated Site Engineer', 'Society NOC Assistance', 'Milestone-Based Billing'],
    },
  ],
  hi: [
    {
      id: 'living',
      label: 'लक्ज़री लिविंग रूम',
      title: 'आधुनिक मुंबई लिविंग स्पेस डिज़ाइन',
      metric: '45-दिन में संपूर्ण हैंडओवर',
      desc: 'डिज़ाइनर वॉल पैनलिंग, कोव लाइटिंग, कस्टम टीवी यूनिट और मुंबई के अपार्टमेंट्स के लिए स्पेस-सेविंग लक्ज़री इंटीरियर।',
      image: interiorLivingImg,
      specs: ['3D डिज़ाइन प्रीव्यू', 'अनुभवी कारीगर टीम', '10-वर्ष तक वारंटी'],
    },
    {
      id: 'kitchen',
      label: 'मॉड्यूलर किचन',
      title: 'मज़बूत और स्टाइलिश मॉड्यूलर किचन',
      metric: 'BWP मरीन प्लाई + प्रीमियम हार्डवेयर',
      desc: 'भारतीय रसोई की ज़रूरतों के अनुसार वॉटरप्रूफ मरीन प्लाई, सॉफ्ट-क्लोज़ ड्रॉअर और अधिक स्टोरेज वाले आधुनिक किचन।',
      image: interiorKitchenImg,
      specs: ['सॉफ्ट-क्लोज़ टैंडम सिस्टम', 'क्वार्ट्ज़ प्लेटफॉर्म', 'चिमनी व हॉब फिटिंग'],
    },
    {
      id: 'bedroom',
      label: 'मास्टर बेडरूम और वार्डरोब',
      title: 'फ्लोर-टू-सीलिंग स्लाइडिंग वार्डरोब',
      metric: 'कस्टम स्टोरेज डिज़ाइन',
      desc: 'स्लाइडिंग ग्लास वार्डरोब, हाइड्रोलिक स्टोरेज बेड, ड्रेसिंग यूनिट और सुकूनभरी लाइटिंग का बेहतरीन संगम।',
      image: interiorBedroomImg,
      specs: ['सेंसर LED वार्डरोब लाइट्स', 'लॉफ्ट स्टोरेज सुविधा', 'प्रीमियम फिनिश'],
    },
    {
      id: 'renovation',
      label: 'संपूर्ण होम रेनोवेशन',
      title: 'पुराने घर का संपूर्ण कायाकल्प',
      metric: 'सिंगल-पॉइंट ज़िम्मेदारी',
      desc: 'सिविल बदलाव, बाथरूम रीमॉडलिंग, कंसील्ड वायरिंग, जिप्सम फॉल्स सीलिंग और रॉयल पेंटिंग का संपूर्ण समाधान।',
      image: interiorRenovationImg,
      specs: ['समर्पित साइट सुपरवाइज़र', 'सोसाइटी NOC सहायता', 'चरणबद्ध पारदर्शी भुगतान'],
    },
  ],
};

export const SITE_CONTENT = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      interior: 'Interiors',
      app: 'Mobile App',
      about: 'About',
      howItWorks: 'Process',
      policies: 'Policies',
      faqs: 'FAQs',
      contact: 'Contact',
      bookNow: 'WhatsApp AI Bot',
      langSwitch: 'हिंदी',
    },
    hero: {
      badge: 'MUMBAI’S NEXT-GEN HOME & INTERIOR ECOSYSTEM',
      headlinePart1: 'Your Home,',
      headlineAccent: 'Our Responsibility.',
      subheadline:
        'Welcome to OKJI HomeServices — your trusted partner for precision home maintenance, bespoke interior execution, and instant on-demand repairs across Mumbai.',
      description:
        'We believe every home deserves architectural-grade workmanship, background-verified professionals, and radical price transparency. From a 60-minute electrical fix to a 45-day turnkey apartment transformation.',
      primaryCta: 'Explore Services',
      whatsappCta: 'Book via WhatsApp AI',
      appCta: 'Download Client App',
      stats: [
        { value: '₹99', label: 'Flat Visiting Fee' },
        { value: '100%', label: 'KYC Verified Pros' },
        { value: '4-Digit', label: 'OTP Security Start' },
        { value: '4.9 ★', label: 'Mumbai Homeowner Rating' },
      ],
      quickCardTitle: 'Instant Slot Dispatcher',
      quickCardSub: 'Select a category & Mumbai pincode to launch instant booking.',
      quickSelectLabel: 'Service or Interior Requirement',
      quickPincodeLabel: 'Mumbai Service Pincode',
      quickPincodePlaceholder: 'e.g. 400102, 400050, 400076',
      quickButton: 'Launch Instant Booking',
    },
    highlights: {
      sectionTag: 'THE OKJI STANDARD',
      title: 'Engineered for Trust. Crafted for Perfection.',
      subtitle:
        'Why thousands of discerning families across Mumbai choose OKJI HomeServices over unorganized local contractors.',
      items: [
        {
          title: 'Professional Home Services',
          desc: 'One unified platform for daily repairs, deep sanitization, and luxury interior design & execution.',
          badge: 'All-in-One Ecosystem',
        },
        {
          title: 'Experienced & KYC Workforce',
          desc: 'Every technician undergoes Aadhaar, PAN, criminal background, and trade-skill verification.',
          badge: '100% Background Checked',
        },
        {
          title: 'Radical Price Transparency',
          desc: 'Standardized rate cards with a ₹99 visiting charge. Zero hidden fees or surprise markups.',
          badge: 'Upfront Quotes',
        },
        {
          title: 'On-Time Project Completion',
          desc: '2-hour arrival windows (9 AM – 6 PM) for repairs and strict milestone schedules for interiors.',
          badge: 'Punctuality Guaranteed',
        },
        {
          title: '100% Customer Satisfaction',
          desc: '4-digit OTP start/closure protocol, instant PDF GST/Bill Receipts, and post-service warranty.',
          badge: 'OTP Protected',
        },
      ],
    },
    services: {
      sectionTag: 'CURATED SERVICE SUITE',
      title: 'Precision Home Services & Turnkey Interiors',
      subtitle:
        'Every category is backed by specialized tools, genuine spare parts, and trained Mumbai professionals.',
      bookBtn: 'Book Now',
      startingAt: 'Starts at',
      items: [
        {
          id: 'electrician',
          name: 'Electrician',
          price: '₹149',
          tag: '60-Min Response',
          accent: 'from-amber-500/20 to-orange-600/5',
          image: serviceElectricianImg,
          desc: 'Switchboard upgrades, ceiling fan & chandelier installation, MCB/RCCB tripping diagnostics, inverter wiring, and concealed apartment rewiring.',
          features: [
            'Smart switchboard, dimmer & socket repair',
            'Ceiling fan, exhaust & chandelier mounting',
            'MCB distribution box & earthing fault fix',
            'Complete home electrical load & safety audit',
          ],
        },
        {
          id: 'carpenter',
          name: 'Carpenter',
          price: '₹199',
          tag: 'Precision Woodwork',
          accent: 'from-orange-500/20 to-amber-700/5',
          image: serviceCarpenterImg,
          desc: 'Main door lock & hydraulic closer fitting, modular wardrobe sliding channel repair, bed assembly, and custom veneer/laminate carpentry.',
          features: [
            'Smart digital lock, mortise handle & hinge fix',
            'Sliding wardrobe roller & drawer channel repair',
            'Modular bed, sofa & dining table assembly',
            'Custom shelving, partition & wood polishing',
          ],
        },
        {
          id: 'plumbing',
          name: 'Plumbing',
          price: '₹149',
          tag: 'Zero-Leak Guarantee',
          accent: 'from-sky-500/20 to-blue-600/5',
          image: servicePlumbingImg,
          desc: 'Concealed diverter & mixer repair, high-pressure drain unclogging, western commode & washbasin fitting, and pipeline leak detection.',
          features: [
            'Tap, rain-shower & wall-mixer cartridge fix',
            'Kitchen sink & bathroom choke-up clearance',
            'Flush tank, health faucet & geyser piping',
            'Overhead tank & pressure pump installation',
          ],
        },
        {
          id: 'painter',
          name: 'Painter & Waterproofing',
          price: '₹499',
          tag: 'Laser Measurement',
          accent: 'from-violet-500/20 to-purple-600/5',
          image: servicePainterImg,
          desc: 'Dust-free mechanized wall painting, monsoon dampness waterproofing, Italian stucco/royal texture walls, and PU wood/metal finishes.',
          features: [
            '1BHK / 2BHK / 3BHK luxury emulsion repainting',
            'Chemical damp-proof & seepage treatment',
            'Designer accent walls, textures & wallpapers',
            'Complete furniture masking & post-paint cleanup',
          ],
        },
        {
          id: 'ac-service',
          name: 'AC Service & Repair',
          price: '₹399',
          tag: 'Foam-Jet Tech',
          accent: 'from-teal-500/20 to-emerald-600/5',
          image: serviceAcImg,
          desc: 'High-pressure jacket foam-jet servicing, R32/R410A gas charging, PCB circuit repair, condenser coil wash, and split/window AC installation.',
          features: [
            'Spill-proof jacket foam-jet deep AC wash',
            'Refrigerant gas refilling with nitrogen test',
            'Water leakage, ice formation & noise fix',
            'Copper piping, core cutting & AC uninstallation',
          ],
        },
        {
          id: 'deep-cleaning',
          name: 'Deep Cleaning',
          price: '₹599',
          tag: 'Hospital-Grade Safe',
          accent: 'from-pink-500/20 to-rose-600/5',
          image: serviceCleaningImg,
          desc: 'Single-disc machine floor scrubbing, bathroom hard-water descaling, kitchen degreasing, and wet-injection sofa & mattress shampooing.',
          features: [
            'Full occupied or move-in apartment deep clean',
            'Bathroom tile, grout & glass descaling',
            'Kitchen chimney, hob & cabinet degreasing',
            'Sofa, carpet & mattress steam sanitization',
          ],
        },
      ],
    },
    appDownload: {
      sectionTag: 'OKJI MOBILE EXPERIENCE',
      title: 'Your Entire Home. In Your Pocket.',
      subtitle:
        'Download the official OKJI Customer App on Google Play Store and Apple App Store for 30-second slot booking, live partner tracking, 4-digit OTP safety, and instant PDF Bill Receipts.',
      features: [
        {
          title: 'Real-Time Slot & Partner Tracking',
          desc: 'Pick your exact 2-hour window and track your assigned professional live.',
        },
        {
          title: '4-Digit OTP Security Protocol',
          desc: 'Work starts and finishes only when you share your secure OTP.',
        },
        {
          title: 'Instant PDF Bill Receipt & Invoice',
          desc: 'Preview and download your official invoice anytime with 1 tap.',
        },
        {
          title: 'Cashfree UPI, Cards & NetBanking',
          desc: '100% encrypted, seamless digital checkout with instant confirmation.',
        },
      ],
      playStoreTop: 'GET IT ON',
      playStoreBottom: 'Google Play',
      appStoreTop: 'Download on the',
      appStoreBottom: 'App Store',
      qrLabel: 'Scan to Download OKJI App',
      qrSub: 'Available for Android & iOS devices across Mumbai',
    },
    about: {
      sectionTag: 'OUR STORY & ETHOS',
      title: 'Redefining Home Improvement & Interior Execution in Mumbai',
      p1: 'OKJI HomeServices is dedicated to providing reliable and professional home improvement, interior design & execution, and maintenance solutions across Mumbai.',
      p2: 'Our mission is to make home services accessible, transparent and hassle-free. We focus on quality, customer satisfaction, timely execution and professional workmanship — bridging the gap between homeowners and verified master craftsmen.',
      visionTitle: 'Our Vision',
      visionText:
        'To become a trusted name in the home services and interior execution industry through quality, innovation and customer satisfaction.',
      missionTitle: 'Our Mission',
      missionText:
        'To provide dependable home solutions while maintaining transparency, affordability and high service standards.',
      pillars: [
        'Complete Interior Design & Turnkey Execution in Mumbai',
        'OTP-Protected Service Start & Background-Verified Partners',
        'Instant Digital PDF Invoices & Cashfree UPI/Card Payments',
        'Dedicated Customer & Partner Apps + 24×7 WhatsApp AI Assistant',
      ],
    },
    howItWorks: {
      sectionTag: 'SEAMLESS WORKFLOW',
      title: 'How OKJI Works in 4 Effortless Steps',
      subtitle:
        'Book via the OKJI Mobile App, this website, or our multilingual WhatsApp AI Voice & Chat Assistant.',
      steps: [
        {
          step: '01',
          title: 'Choose Service or Consultation',
          desc: 'Select Electrician, Plumber, Carpenter, Painter, AC Service, Deep Cleaning, or Interior Design with upfront pricing.',
        },
        {
          step: '02',
          title: 'Select Mumbai Address & Time Slot',
          desc: 'Pick a convenient 2-hour window between 9:00 AM and 6:00 PM and confirm via UPI/Card.',
        },
        {
          step: '03',
          title: 'Verified Partner Arrives (OTP Start)',
          desc: 'Your KYC-verified specialist arrives on time. Share your 4-digit Start OTP to initiate work.',
        },
        {
          step: '04',
          title: 'Quality Check & Warranty Support',
          desc: 'Inspect the finished work, confirm completion, and enjoy dependable post-service warranty coverage.',
        },
      ],
    },
    faqs: {
      sectionTag: 'KNOWLEDGE BASE',
      title: 'Frequently Asked Questions',
      subtitle: 'Clear answers on pricing, Mumbai coverage, interior execution, and warranties.',
      items: [
        {
          q: 'Which areas in Mumbai does OKJI HomeServices cover?',
          a: 'We serve all major neighbourhoods across Mumbai, Thane, and Navi Mumbai — including Andheri, Bandra, Juhu, Goregaon, Malad, Kandivali, Borivali, Powai, Dadar, Worli, Lower Parel, BKC, Kurla, and Mulund.',
        },
        {
          q: 'How are service charges communicated?',
          a: 'Our visiting fee (₹99) and standard service rates are displayed upfront before booking. If any additional work or spare parts outside the agreed scope are required, our technician gets your explicit approval before proceeding.',
        },
        {
          q: 'Can I book directly on WhatsApp using voice notes in Hindi or Hinglish?',
          a: 'Yes! Our WhatsApp AI Booking Assistant understands English, Hindi, and Hinglish text as well as voice notes — allowing you to discover services, pick slots, and receive payment links directly inside WhatsApp.',
        },
        {
          q: 'How does OKJI verify its technicians and carpenters?',
          a: 'Every partner completes a mandatory 5-step onboarding process including Aadhaar, PAN, address verification, bank KYC, and trade skill evaluation.',
        },
        {
          q: 'Do you undertake complete turnkey home interior projects in Mumbai?',
          a: 'Yes! Our Interior Design & Execution division handles 2D/3D design, modular kitchens, wardrobes, false ceilings, electrical/plumbing remodeling, and civil renovation with milestone-tracked delivery.',
        },
        {
          q: 'Where can I download my official Bill Receipt / Invoice?',
          a: 'You can preview and download your PDF Bill Receipt directly from the Order Details screen in the OKJI Customer App, or receive it automatically via Email and WhatsApp.',
        },
      ],
    },
    careers: {
      sectionTag: 'PARTNER & CAREERS',
      title: 'Build the Future of Home Services With Us',
      subtitle:
        'Join Mumbai’s fastest-growing network of verified service professionals, interior designers, and operations leaders.',
      partnerTitle: 'Join as a Verified Service Partner',
      partnerDesc:
        'Are you a skilled Electrician, Plumber, Carpenter, Painter, AC Technician, or Cleaning Expert in Mumbai? Download the OKJI Partner App, complete your 5-step KYC, and start receiving high-intent bookings in your chosen pincodes.',
      partnerPerks: [
        'Select your preferred Mumbai serviceable pincodes',
        '1-Tap Online / Offline availability control',
        'Transparent lead packages & fast bank payouts',
      ],
      corpTitle: 'Interior Design & Corporate Careers',
      corpDesc:
        'We are hiring Senior Interior Designers, 3D Visualizers, Site Civil Engineers, and Customer Experience Specialists in Mumbai.',
      applyBtn: 'Apply / Register via WhatsApp',
    },
    contact: {
      sectionTag: 'GET IN TOUCH',
      title: 'Let’s Elevate Your Home in Mumbai',
      subtitle:
        'Speak with our Mumbai concierge team for instant repairs, turnkey interior consultations, or partner inquiries.',
      formTitle: 'Request a Callback or Quote',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '+91 10-digit mobile number',
      serviceLabel: 'Select Service / Interior Scope',
      messageLabel: 'Location & Requirement Details',
      messagePlaceholder: 'Mention your Mumbai locality (e.g. Andheri West) and requirement...',
      submitBtn: 'Send Request on WhatsApp',
      submittedNote: 'Opens directly in WhatsApp for priority response from our Mumbai desk.',
    },
    policies: {
      terms: {
        slug: 'terms-and-conditions',
        title: 'Terms & Conditions',
        subtitle:
          'Terms of Service governing home services, interior execution, and digital platform usage at OKJI HomeServices.',
        lastUpdated: 'Effective & Last Updated: December 2026',
        intro:
          'Welcome to OKJI HomeServices (www.okjii.com). By using our website, mobile applications (OKJI Customer App & OKJI Partner App), or WhatsApp AI booking assistant, you agree to these Terms of Service:',
        points: [
          'Customers must provide accurate contact details and complete Mumbai service addresses.',
          'All services and time slots are subject to availability of verified professionals in your pincode.',
          'Service charges and visiting fees will be communicated transparently before work begins.',
          'Any additional work, materials, or spare parts outside the agreed scope will be charged separately after customer approval.',
          'Customers must ensure proper and safe access to the work location, water, and electricity.',
          'The company is not responsible for delays caused by circumstances beyond its reasonable control (traffic, severe weather, society restrictions, or force majeure).',
          'Any changes to the agreed project or interior scope must be approved by both parties.',
          'Payments must be made according to the agreed payment schedule via official OKJI payment channels.',
          'Customers must inspect the completed work upon completion and report any concerns promptly.',
          'OKJI HomeServices reserves the right to update these terms when necessary in compliance with Indian law.',
        ],
        extraSections: [
          {
            heading: 'OTP Security & Job Verification',
            body: 'Every booking is protected by a 4-digit OTP sent to your registered mobile number and WhatsApp. Sharing the Start OTP authorizes the partner to begin work.',
          },
          {
            heading: 'Governing Law & Mumbai Jurisdiction',
            body: 'These terms are governed by the laws of India (Indian Contract Act, 1872 & Consumer Protection Act, 2019). Any disputes are subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.',
          },
        ],
      },
      privacy: {
        slug: 'privacy-policy',
        title: 'Privacy Policy',
        subtitle: 'How OKJI HomeServices collects, uses, encrypts, and protects your personal information.',
        lastUpdated: 'Effective & Last Updated: December 2026',
        intro:
          'OKJI HomeServices respects the privacy of its customers and partners in compliance with the Information Technology Act, 2000 and the Digital Personal Data Protection (DPDP) Act, 2023.',
        sections: [
          {
            heading: '1. Information We Collect',
            items: [
              'Customer name and profile details',
              'Mobile number (for OTP login and service updates)',
              'Email address (for official PDF Bill Receipts)',
              'Service address, landmark, pincode, and GPS coordinates',
              'Project requirements, booking history, and WhatsApp chat/voice inputs',
              'Payment transaction identifiers (processed via Cashfree Payment Gateway)',
            ],
          },
          {
            heading: '2. How We Use Your Information',
            items: [
              'To provide and schedule requested home maintenance and interior services.',
              'To communicate regarding bookings, partner assignment, and OTP verification.',
              'To provide project updates and digital PDF invoices.',
              'To improve our service quality, safety, and AI booking assistant.',
              'To resolve customer complaints and honour service warranties.',
            ],
          },
          {
            heading: '3. Information Protection & Sharing',
            body: "We do not sell customers' personal information to third parties. Customer information may be shared only with the assigned, KYC-verified service partner when necessary to fulfil a service, or to comply with legal requirements.",
          },
          {
            heading: '4. Data Retention & Grievance Contact',
            body: 'To request data access, correction, or account deletion, contact our Grievance Officer at support@okjii.com or +91 99679 83790.',
          },
        ],
      },
      refund: {
        slug: 'refund-policy',
        title: 'Cancellation & Refund Policy',
        subtitle: 'Transparent rules for booking cancellations, rescheduling, and refunds.',
        lastUpdated: 'Effective & Last Updated: December 2026',
        intro:
          'OKJI HomeServices follows a fair and transparent cancellation and refund policy for all bookings and interior projects:',
        points: [
          'Customers may request cancellation before the service begins via the OKJI App, WhatsApp Bot, or customer support.',
          'Cancellation charges, if applicable, will depend on the work already completed and partner travel/expenses incurred.',
          'Advance payments for materials already purchased or procured for a project may be non-refundable where applicable.',
          'Refund requests will be reviewed on a case-by-case basis by our support team.',
          'Approved refunds will be processed through the original/agreed payment method within 5–7 business days.',
          'Customised or made-to-order interior products and modular furniture may not qualify for cancellation or refund once production has started.',
        ],
      },
      warranty: {
        slug: 'warranty-policy',
        title: 'Warranty & Service Policy',
        subtitle: 'Service guarantees and workmanship warranty terms.',
        lastUpdated: 'Effective & Last Updated: December 2026',
        intro:
          'OKJI HomeServices is committed to high service standards and dependable post-service support:',
        points: [
          'Workmanship warranty, if applicable, will be communicated before project commencement.',
          'Warranty does not automatically cover damage caused by misuse, negligence, voltage fluctuations, water seepage, or unauthorised modifications.',
          "Manufacturer warranties on appliances, hardware, paints, and materials will follow the respective manufacturer's terms.",
          'Customers must report defects within the applicable warranty period along with the official OKJI Bill Receipt.',
          'Warranty coverage will be strictly limited to the agreed scope of work.',
        ],
      },
      disclaimer: {
        slug: 'disclaimer',
        title: 'Legal Disclaimer',
        subtitle: 'Legal limitations and platform disclosures for OKJI HomeServices.',
        lastUpdated: 'Effective & Last Updated: December 2026',
        intro:
          'Please read this disclaimer carefully before booking services or interior execution projects on www.okjii.com:',
        points: [
          'Indicative prices shown on the website are starting base rates; final estimates depend on on-site inspection and scope.',
          'Customers are advised to make all payments only through official OKJI payment links or the mobile app to avail warranty protection.',
          'OKJI HomeServices is not liable for pre-existing concealed structural, plumbing, or wiring defects discovered during execution.',
          'Note: All legal policies are governed by applicable Indian consumer, privacy, and contract laws.',
        ],
      },
    },
  },
  hi: {
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      interior: 'इंटीरियर',
      app: 'मोबाइल ऐप',
      about: 'हमारे बारे में',
      howItWorks: 'प्रक्रिया',
      policies: 'नीतियां',
      faqs: 'प्रश्नोत्तर',
      contact: 'संपर्क',
      bookNow: 'WhatsApp AI बॉट',
      langSwitch: 'English',
    },
    hero: {
      badge: 'मुंबई का नंबर #1 होम सर्विसेज़ और इंटीरियर प्लेटफ़ॉर्म',
      headlinePart1: 'आपका घर,',
      headlineAccent: 'हमारी ज़िम्मेदारी!',
      subheadline:
        'OKJI HomeServices में आपका स्वागत है — मुंबई में होम इम्प्रूवमेंट, लक्ज़री इंटीरियर डिज़ाइन और भरोसेमंद मेंटेनेंस सेवाओं का विश्वसनीय नाम।',
      description:
        'हम मानते हैं कि हर घर को बेहतरीन कारीगरी, सत्यापित प्रोफेशनल्स और पारदर्शी कीमतों का लाभ मिलना चाहिए। छोटे रिपेयर से लेकर संपूर्ण होम इंटीरियर प्रोजेक्ट्स तक, हम हर कदम पर आपके साथ हैं।',
      primaryCta: 'सभी सेवाएं देखें',
      whatsappCta: 'WhatsApp AI पर बुक करें',
      appCta: 'ऐप डाउनलोड करें',
      stats: [
        { value: '₹99', label: 'विज़िटिंग शुल्क' },
        { value: '100%', label: 'KYC सत्यापित कारीगर' },
        { value: '4-अंक', label: 'OTP सुरक्षा प्रणाली' },
        { value: '4.9 ★', label: 'मुंबई ग्राहक रेटिंग' },
      ],
      quickCardTitle: 'तुरंत स्लॉट बुक करें',
      quickCardSub: 'अपनी आवश्यक सेवा और मुंबई पिनकोड चुनकर तुरंत बुकिंग शुरू करें।',
      quickSelectLabel: 'सेवा या इंटीरियर आवश्यकता चुनें',
      quickPincodeLabel: 'आपका मुंबई पिनकोड',
      quickPincodePlaceholder: 'उदा. 400102, 400050, 400076',
      quickButton: 'WhatsApp पर तुरंत बुक करें',
    },
    highlights: {
      sectionTag: 'हमारी विशेषताएं',
      title: 'विश्वास, पारदर्शिता और श्रेष्ठ कारीगरी',
      subtitle:
        'मुंबई के हज़ारों परिवार अपने घर की देखभाल और इंटीरियर के लिए OKJI HomeServices को क्यों चुनते हैं:',
      items: [
        {
          title: 'प्रोफेशनल होम सर्विसेज़',
          desc: 'घर की मरम्मत, डीप क्लीनिंग और संपूर्ण इंटीरियर डिज़ाइन की सुविधाएं एक ही प्लेटफ़ॉर्म पर।',
          badge: 'संपूर्ण समाधान',
        },
        {
          title: 'अनुभवी और सत्यापित कारीगर',
          desc: 'प्रत्येक इलेक्ट्रीशियन, प्लंबर, कारपेंटर और पेंटर का आधार/पैन और कौशल सत्यापन।',
          badge: '100% KYC सत्यापित',
        },
        {
          title: 'किफायती और पारदर्शी मूल्य',
          desc: 'मात्र ₹99 विज़िटिंग चार्ज और काम शुरू होने से पहले स्पष्ट रेट कार्ड।',
          badge: 'कोई छुपा शुल्क नहीं',
        },
        {
          title: 'समय पर कार्य पूर्ण',
          desc: 'सुबह 9 से शाम 6 बजे के 2-घंटे के स्लॉट और समयबद्ध इंटीरियर डिलीवरी।',
          badge: 'समय की पाबंदी',
        },
        {
          title: '100% ग्राहक संतुष्टि',
          desc: '4-अंकों के OTP से सुरक्षित शुरुआत, तुरंत डिजिटल PDF बिल रसीद और वारंटी सपोर्ट।',
          badge: 'OTP सुरक्षित',
        },
      ],
    },
    services: {
      sectionTag: 'हमारी प्रमुख सेवाएं',
      title: 'संपूर्ण होम सर्विसेज़ और टर्नकी इंटीरियर्स',
      subtitle:
        'मुंबई के प्रशिक्षित विशेषज्ञों और आधुनिक उपकरणों के साथ हर घरेलू समस्या का तुरंत समाधान।',
      bookBtn: 'बुक करें',
      startingAt: 'शुरुआती शुल्क',
      items: [
        {
          id: 'electrician',
          name: 'इलेक्ट्रीशियन (Electrician)',
          price: '₹149',
          tag: '60-मिनट में उपलब्ध',
          accent: 'from-amber-500/20 to-orange-600/5',
          image: serviceElectricianImg,
          desc: 'स्विचबोर्ड रिपेयर, सीलिंग फैन व झूमर फिटिंग, MCB फॉल्ट सुधार, इन्वर्टर वायरिंग और पूर्ण फ्लैट री-वायरिंग।',
          features: [
            'स्विचबोर्ड, सॉकेट और डिमर रिपेयर',
            'सीलिंग फैन, एग्जॉस्ट और लाइट इंस्टॉलेशन',
            'MCB बॉक्स, अर्थिंग और शॉर्ट-सर्किट सुधार',
            'घर की संपूर्ण इलेक्ट्रिकल सेफ्टी जांच',
          ],
        },
        {
          id: 'carpenter',
          name: 'कारपेंटर (Carpenter)',
          price: '₹199',
          tag: 'कुशल लकड़ी कार्य',
          accent: 'from-orange-500/20 to-amber-700/5',
          image: serviceCarpenterImg,
          desc: 'दरवाज़ा लॉक व क्लोज़र फिटिंग, स्लाइडिंग वार्डरोब रिपेयर, बेड असेंबली और कस्टम मॉड्यूलर फर्नीचर निर्माण।',
          features: [
            'डिजिटल व मुख्य डोर लॉक, हैंडल और कब्ज़ा फिटिंग',
            'स्लाइडिंग वार्डरोब रोलर और ड्रॉअर चैनल सुधार',
            'मॉड्यूलर बेड, सोफा और डाइनिंग असेंबली',
            'नया फर्नीचर, पार्टीशन और पॉलिशिंग कार्य',
          ],
        },
        {
          id: 'plumbing',
          name: 'प्लंबिंग (Plumbing)',
          price: '₹149',
          tag: 'लीकेज समाधान',
          accent: 'from-sky-500/20 to-blue-600/5',
          image: servicePlumbingImg,
          desc: 'नल व मिक्सर रिपेयर, ड्रेनेज ब्लॉकेज सफाई, कमोड व वॉशबेसिन इंस्टॉलेशन और पाइपलाइन लीकेज सुधार।',
          features: [
            'नल, शावर और वॉल-मिक्सर रिपेयर व बदलाव',
            'किचन सिंक और बाथरूम चोक-अप की सफाई',
            'फ्लश टैंक, जेट स्प्रे और गीज़र पाइप फिटिंग',
            'वाटर टैंक और प्रेशर पंप इंस्टॉलेशन',
          ],
        },
        {
          id: 'painter',
          name: 'पेंटर और वॉटरप्रूफिंग',
          price: '₹499',
          tag: 'लेज़र मेज़रमेंट',
          accent: 'from-violet-500/20 to-purple-600/5',
          image: servicePainterImg,
          desc: 'डस्ट-फ्री होम पेंटिंग, मानसून सीलन वॉटरप्रूफिंग, रॉयल टेक्सचर डिज़ाइन और वुड/मेटल पॉलिश।',
          features: [
            '1BHK / 2BHK / 3BHK लक्ज़री इमल्शन पेंटिंग',
            'दीवारों की सीलन और केमिकल वॉटरप्रूफिंग',
            'डिज़ाइनर टेक्सचर वॉल और वॉलपेपर इंस्टॉलेशन',
            'फर्नीचर कवरिंग और पेंट के बाद संपूर्ण सफाई',
          ],
        },
        {
          id: 'ac-service',
          name: 'एसी सर्विस और रिपेयर',
          price: '₹399',
          tag: 'फोम-जेट तकनीक',
          accent: 'from-teal-500/20 to-emerald-600/5',
          image: serviceAcImg,
          desc: 'स्प्लिट और विंडो एसी फोम-जेट सर्विसिंग, गैस रिफिलिंग, PCB रिपेयर और सुरक्षित एसी इंस्टॉलेशन।',
          features: [
            'जैकेट फोम-जेट डीप एसी वॉश (स्प्लिट व विंडो)',
            'नाइट्रोजन टेस्ट के साथ एसी गैस रिफिलिंग',
            'कम कूलिंग, पानी टपकने व आवाज़ की मरम्मत',
            'कॉपर पाइपिंग और एसी इंस्टॉलेशन / अनइंस्टॉलेशन',
          ],
        },
        {
          id: 'deep-cleaning',
          name: 'डीप क्लीनिंग (Deep Cleaning)',
          price: '₹599',
          tag: 'इको-सेफ क्लीनिंग',
          accent: 'from-pink-500/20 to-rose-600/5',
          image: serviceCleaningImg,
          desc: 'मशीन द्वारा फुल होम डीप क्लीनिंग, बाथरूम डीस्केलिंग, किचन ग्रीस सफाई और सोफा शैम्पूइंग।',
          features: [
            'संपूर्ण घर (1BHK–4BHK) की डीप क्लीनिंग',
            'बाथरूम टाइल और हार्ड-वाटर दागों की सफाई',
            'किचन चिमनी, हॉब और कैबिनेट डीग्रीसिंग',
            'सोफा, गद्दे और कारपेट वैक्यूम व शैम्पू क्लीनिंग',
          ],
        },
      ],
    },
    appDownload: {
      sectionTag: 'OKJI मोबाइल ऐप अनुभव',
      title: 'अब आपके घर की हर सेवा, आपकी जेब में।',
      subtitle:
        'Google Play Store और Apple App Store से आधिकारिक OKJI Customer App डाउनलोड करें — 30 सेकंड में बुकिंग, लाइव पार्टनर ट्रैकिंग, 4-अंकों का OTP और तुरंत PDF बिल रसीद।',
      features: [
        {
          title: 'तुरंत स्लॉट बुकिंग और लाइव ट्रैकिंग',
          desc: 'अपना पसंदीदा 2-घंटे का स्लॉट चुनें और अपने पार्टनर का लाइव स्टेटस देखें।',
        },
        {
          title: '4-अंकों का OTP सुरक्षा कवच',
          desc: 'आपकी अनुमति और OTP के बिना कोई भी कार्य शुरू या समाप्त नहीं होता।',
        },
        {
          title: '1-टैप में PDF बिल रसीद डाउनलोड',
          desc: 'ऐप के अंदर कभी भी अपना आधिकारिक बिल देखें और PDF डाउनलोड करें।',
        },
        {
          title: 'सुरक्षित UPI, कार्ड और नेटबैंकिंग',
          desc: 'Cashfree गेटवे के साथ 100% सुरक्षित और तेज़ डिजिटल पेमेंट।',
        },
      ],
      playStoreTop: 'डाउनलोड करें',
      playStoreBottom: 'Google Play',
      appStoreTop: 'डाउनलोड करें',
      appStoreBottom: 'App Store',
      qrLabel: 'ऐप डाउनलोड करने के लिए स्कैन करें',
      qrSub: 'Android और iOS दोनों फोन के लिए उपलब्ध',
    },
    about: {
      sectionTag: 'हमारी पहचान और उद्देश्य',
      title: 'मुंबई में होम सर्विसेज़ और इंटीरियर का नया मानक',
      p1: 'OKJI HomeServices मुंबई में विश्वसनीय और प्रोफेशनल होम इम्प्रूवमेंट, इंटीरियर डिज़ाइन व निष्पादन, तथा मेंटेनेंस सॉल्यूशंस प्रदान करने के लिए समर्पित है।',
      p2: 'हमारा मिशन घरेलू सेवाओं को हर परिवार के लिए सुलभ, पारदर्शी और परेशानी-मुक्त बनाना है। हम गुणवत्ता, ग्राहक संतुष्टि, समय पर निष्पादन और श्रेष्ठ कारीगरी पर विशेष ध्यान देते हैं।',
      visionTitle: 'हमारा विज़न (Our Vision)',
      visionText:
        'गुणवत्ता, नवाचार और ग्राहक संतुष्टि के माध्यम से होम सर्विसेज़ और इंटीरियर इंडस्ट्री में सबसे भरोसेमंद नाम बनना।',
      missionTitle: 'हमारा मिशन (Our Mission)',
      missionText:
        'पारदर्शिता, किफायती मूल्य और उच्च सेवा मानकों को बनाए रखते हुए भरोसेमंद घरेलू समाधान प्रदान करना।',
      pillars: [
        'मुंबई में संपूर्ण इंटीरियर डिज़ाइन और टर्नकी निष्पादन',
        'OTP-सुरक्षित सर्विस और सत्यापित पार्टनर्स',
        'तुरंत डिजिटल PDF बिल रसीद और सुरक्षित ऑनलाइन पेमेंट',
        'कस्टमर व पार्टनर मोबाइल ऐप + 24×7 WhatsApp AI बुकिंग असिस्टेंट',
      ],
    },
    howItWorks: {
      sectionTag: 'सरल बुकिंग प्रक्रिया',
      title: '4 आसान चरणों में घर बैठे सर्विस पाएं',
      subtitle:
        'OKJI मोबाइल ऐप, वेबसाइट या हमारे 24×7 WhatsApp AI असिस्टेंट से मिनटों में बुकिंग करें।',
      steps: [
        {
          step: '01',
          title: 'अपनी आवश्यक सेवा चुनें',
          desc: 'इलेक्ट्रीशियन, प्लंबर, कारपेंटर, पेंटर, एसी सर्विस, डीप क्लीनिंग या इंटीरियर कंसल्टेशन चुनें।',
        },
        {
          step: '02',
          title: 'मुंबई पता और स्लॉट चुनें',
          desc: 'सुबह 9 बजे से शाम 6 बजे के बीच अपना पसंदीदा 2-घंटे का स्लॉट चुनें।',
        },
        {
          step: '03',
          title: 'सत्यापित पार्टनर का आगमन (OTP)',
          desc: 'हमारे KYC-सत्यापित एक्सपर्ट आपके घर पहुंचते हैं। 4-अंकों का OTP देकर कार्य शुरू कराएं।',
        },
        {
          step: '04',
          title: 'कार्य जांच और वारंटी सपोर्ट',
          desc: 'पूर्ण किए गए काम की जांच करें और हमारी भरोसेमंद पोस्ट-सर्विस वारंटी का लाभ उठाएं।',
        },
      ],
    },
    faqs: {
      sectionTag: 'सामान्य प्रश्न (FAQs)',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      subtitle: 'बुकिंग, शुल्क, वारंटी और मुंबई कवरेज से जुड़े आपके सभी सवालों के जवाब।',
      items: [
        {
          q: 'OKJI HomeServices मुंबई में किन-किन इलाकों में उपलब्ध है?',
          a: 'हम अंधेरी, बांद्रा, जुहू, गोरेगांव, मलाड, कांदिवली, बोरीवली, पवई, दादर, वर्ली, लोअर परेल, कुर्ला, मुलुंड सहित पूरे मुंबई, ठाणे और नवी मुंबई में सेवाएं देते हैं।',
        },
        {
          q: 'सर्विस चार्ज और विज़िटिंग फीस की जानकारी कैसे मिलती है?',
          a: 'हमारा विज़िटिंग शुल्क (₹99) और सर्विस रेट बुकिंग से पहले स्पष्ट रूप से दिखाए जाते हैं। किसी भी अतिरिक्त कार्य या पार्ट्स के लिए पहले आपकी सहमति ली जाती है।',
        },
        {
          q: 'क्या मैं WhatsApp पर वॉयस नोट भेजकर भी बुकिंग कर सकता हूँ?',
          a: 'जी हाँ! हमारा WhatsApp AI बॉट हिंदी, अंग्रेज़ी और हिंग्लिश टेक्स्ट के साथ-साथ वॉयस नोट्स भी समझता है।',
        },
        {
          q: 'क्या सभी कारीगरों का पुलिस और KYC वेरिफिकेशन होता है?',
          a: 'हाँ, प्रत्येक पार्टनर का आधार, पैन, पता और बैंक KYC सत्यापन अनिवार्य रूप से किया जाता है।',
        },
        {
          q: 'क्या आप पूरे घर का टर्नकी इंटीरियर काम भी करते हैं?',
          a: 'हाँ, हम 2D/3D डिज़ाइन, मॉड्यूलर किचन, वार्डरोब, फॉल्स सीलिंग और संपूर्ण होम रेनोवेशन समयबद्ध तरीके से पूरा करते हैं।',
        },
        {
          q: 'मुझे मेरी बुकिंग की बिल रसीद कहाँ मिलेगी?',
          a: 'आप OKJI Customer App में तुरंत PDF बिल रसीद देख और डाउनलोड कर सकते हैं, तथा ईमेल पर भी प्राप्त कर सकते हैं।',
        },
      ],
    },
    careers: {
      sectionTag: 'करियर और पार्टनर नेटवर्क',
      title: 'OKJI HomeServices के साथ जुड़ें और आगे बढ़ें',
      subtitle:
        'मुंबई के सबसे तेज़ी से बढ़ते होम सर्विसेज़ और इंटीरियर नेटवर्क का हिस्सा बनें।',
      partnerTitle: 'सर्विस पार्टनर के रूप में जुड़ें',
      partnerDesc:
        'क्या आप मुंबई में एक कुशल इलेक्ट्रीशियन, प्लंबर, कारपेंटर, पेंटर, एसी तकनीशियन या क्लीनिंग एक्सपर्ट हैं? OKJI Partner App से जुड़ें और अपने पिनकोड में नियमित काम पाएं।',
      partnerPerks: [
        'अपने पसंदीदा मुंबई पिनकोड खुद चुनें',
        '1-टैप में ऑनलाइन / ऑफलाइन सुविधा',
        'पारदर्शी पैकेज और सीधा बैंक भुगतान',
      ],
      corpTitle: 'इंटीरियर डिज़ाइन और कॉर्पोरेट करियर',
      corpDesc:
        'हमें मुंबई में इंटीरियर डिज़ाइनर, 3D विज़ुअलाइज़र, साइट इंजीनियर और कस्टमर सपोर्ट एग्जीक्यूटिव्स की आवश्यकता है।',
      applyBtn: 'WhatsApp पर आवेदन करें',
    },
    contact: {
      sectionTag: 'संपर्क करें (CONTACT US)',
      title: 'आपके घर को बेहतर बनाने में हमें खुशी होगी!',
      subtitle:
        'सर्विस बुकिंग, इंटीरियर परामर्श या सहायता के लिए हमारी मुंबई टीम से अभी जुड़ें।',
      formTitle: 'कॉलबैक या कोटेशन का अनुरोध करें',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'अपना नाम लिखें',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: '10-अंकों का मोबाइल नंबर',
      serviceLabel: 'आवश्यक सेवा चुनें',
      messageLabel: 'एरिया और कार्य का विवरण',
      messagePlaceholder: 'अपना मुंबई एरिया और आवश्यकता लिखें...',
      submitBtn: 'WhatsApp पर अनुरोध भेजें',
      submittedNote: 'त्वरित सहायता के लिए यह संदेश सीधे हमारे आधिकारिक WhatsApp पर खुलेगा।',
    },
    policies: {
      terms: {
        slug: 'terms-and-conditions',
        title: 'नियम एवं शर्तें (Terms & Conditions)',
        subtitle: 'OKJI HomeServices पर सेवा बुकिंग और इंटीरियर प्रोजेक्ट्स की शर्तें।',
        lastUpdated: 'अंतिम अपडेट: दिसंबर 2026',
        intro:
          'OKJI HomeServices (www.okjii.com) की वेबसाइट, मोबाइल ऐप्स और WhatsApp बुकिंग सेवा का उपयोग करने पर आप निम्नलिखित सेवा शर्तों से सहमत होते हैं:',
        points: [
          'ग्राहकों को सटीक संपर्क विवरण और सेवा का सही पता प्रदान करना आवश्यक है।',
          'सभी सेवाएं आपके क्षेत्र में सत्यापित प्रोफेशनल्स की उपलब्धता के अधीन हैं।',
          'कार्य शुरू होने से पहले सेवा शुल्क (Service Charges) की जानकारी स्पष्ट रूप से दी जाएगी।',
          'तय कार्यक्षेत्र (agreed scope) के बाहर किसी भी अतिरिक्त कार्य या सामग्री के लिए अलग से शुल्क लिया जाएगा।',
          'ग्राहकों को कार्यस्थल तक उचित और सुरक्षित पहुंच सुनिश्चित करनी होगी।',
          'कंपनी के उचित नियंत्रण से परे परिस्थितियों के कारण होने वाली देरी के लिए कंपनी उत्तरदायी नहीं होगी।',
          'तय प्रोजेक्ट स्कोप में किसी भी बदलाव के लिए दोनों पक्षों की सहमति आवश्यक होगी।',
          'भुगतान तय भुगतान अनुसूची (agreed payment schedule) के अनुसार किया जाना चाहिए।',
          'ग्राहकों को कार्य पूर्ण होने पर तुरंत जांच करनी चाहिए और किसी भी समस्या की सूचना तुरंत देनी चाहिए।',
          'OKJI HomeServices आवश्यकतानुसार इन नियमों और शर्तों को अपडेट करने का अधिकार सुरक्षित रखती है।',
        ],
        extraSections: [
          {
            heading: 'OTP सत्यापन और सुरक्षा',
            body: 'ग्राहक सुरक्षा के लिए कार्य शुरू करने और समाप्त करने पर 4-अंकों का OTP भेजा जाता है।',
          },
          {
            heading: 'न्यायक्षेत्र (Mumbai Jurisdiction)',
            body: 'ये शर्तें भारतीय कानूनों के अधीन हैं और किसी भी विवाद का न्यायक्षेत्र मुंबई, महाराष्ट्र के न्यायालय होंगे।',
          },
        ],
      },
      privacy: {
        slug: 'privacy-policy',
        title: 'गोपनीयता नीति (Privacy Policy)',
        subtitle: 'OKJI HomeServices आपकी व्यक्तिगत जानकारी को कैसे सुरक्षित रखती है।',
        lastUpdated: 'अंतिम अपडेट: दिसंबर 2026',
        intro: 'OKJI HomeServices अपने ग्राहकों की गोपनीयता का पूरा सम्मान करती है।',
        sections: [
          {
            heading: '1. हम कौन सी जानकारी एकत्र करते हैं',
            items: [
              'ग्राहक का नाम',
              'मोबाइल नंबर',
              'ईमेल पता',
              'सेवा का पता (Service address) और पिनकोड',
              'प्रोजेक्ट व सर्विस आवश्यकताएं',
              'भुगतान संबंधी जानकारी',
            ],
          },
          {
            heading: '2. हम आपकी जानकारी का उपयोग कैसे करते हैं',
            items: [
              'अनुरोधित सेवाएं प्रदान करने के लिए।',
              'बुकिंग से संबंधित संवाद के लिए।',
              'प्रोजेक्ट अपडेट और डिजिटल बिल रसीद प्रदान करने के लिए।',
              'हमारी सेवाओं को बेहतर बनाने के लिए।',
              'ग्राहक शिकायतों के समाधान के लिए।',
            ],
          },
          {
            heading: '3. जानकारी की सुरक्षा',
            body: 'हम ग्राहकों की व्यक्तिगत जानकारी किसी तीसरे पक्ष को नहीं बेचते हैं। सेवा को पूरा करने या कानूनी आवश्यकताओं के पालन हेतु आवश्यक होने पर ही संबंधित सर्विस प्रोवाइडर के साथ जानकारी साझा की जाती है।',
          },
          {
            heading: '4. शिकायत निवारण अधिकारी',
            body: 'डेटा या गोपनीयता से संबंधित किसी भी अनुरोध के लिए support@okjii.com या +91 99679 83790 पर संपर्क करें।',
          },
        ],
      },
      refund: {
        slug: 'refund-policy',
        title: 'रद्दीकरण और रिफंड नीति (Cancellation & Refund Policy)',
        subtitle: 'बुकिंग कैंसिलेशन और रिफंड से जुड़े स्पष्ट नियम।',
        lastUpdated: 'अंतिम अपडेट: दिसंबर 2026',
        intro: 'OKJI HomeServices में हम पारदर्शी रद्दीकरण और रिफंड प्रक्रिया का पालन करते हैं:',
        points: [
          'ग्राहक सेवा शुरू होने से पहले बुकिंग रद्द करने का अनुरोध कर सकते हैं।',
          'रद्दीकरण शुल्क (यदि लागू हो) पहले से किए गए कार्य और हुए खर्चों पर निर्भर करेगा।',
          'पहले से खरीदी गई सामग्री के लिए दिया गया अग्रिम भुगतान नॉन-रिफंडेबल हो सकता है।',
          'रिफंड अनुरोधों की समीक्षा प्रत्येक मामले के आधार पर की जाएगी।',
          'स्वीकृत रिफंड तय भुगतान माध्यम से 5–7 कार्य दिवसों में प्रोसेस किया जाएगा।',
          'कस्टमाइज़्ड या ऑर्डर पर बनने वाले उत्पादों का निर्माण शुरू होने के बाद वे रिफंड के पात्र नहीं होंगे।',
        ],
      },
      warranty: {
        slug: 'warranty-policy',
        title: 'वारंटी और सेवा नीति (Warranty & Service Policy)',
        subtitle: 'हमारी कारीगरी और पोस्ट-सर्विस वारंटी की शर्तें।',
        lastUpdated: 'अंतिम अपडेट: दिसंबर 2026',
        intro: 'OKJI HomeServices अपने सत्यापित प्रोफेशनल्स द्वारा किए गए कार्य की गुणवत्ता के लिए प्रतिबद्ध है:',
        points: [
          'कारीगरी वारंटी (Workmanship warranty), यदि लागू हो, तो प्रोजेक्ट शुरू होने से पहले सूचित की जाएगी।',
          'दुरुपयोग, लापरवाही या अनधिकृत बदलावों के कारण होने वाले नुकसान पर वारंटी लागू नहीं होगी।',
          'निर्माता वारंटी संबंधित कंपनी के नियमों के अनुसार होगी।',
          'ग्राहकों को लागू वारंटी अवधि के भीतर किसी भी समस्या की सूचना बिल रसीद के साथ देनी होगी।',
          'वारंटी कवरेज केवल तय किए गए कार्यक्षेत्र तक सीमित रहेगा।',
        ],
      },
      disclaimer: {
        slug: 'disclaimer',
        title: 'कानूनी अस्वीकरण (Disclaimer)',
        subtitle: 'OKJI HomeServices की सेवाओं से संबंधित कानूनी सीमाएं।',
        lastUpdated: 'अंतिम अपडेट: दिसंबर 2026',
        intro: 'www.okjii.com और हमारे ऐप्स पर दी गई जानकारी सामान्य सूचना और सेवा बुकिंग के उद्देश्य से है:',
        points: [
          'इंटीरियर डिज़ाइन या बड़ी मरम्मत की अंतिम लागत साइट निरीक्षण और चुनी गई सामग्री पर निर्भर करती है।',
          'ग्राहकों से अनुरोध है कि वे आधिकारिक OKJI बिल के बाहर कोई भी नकद लेनदेन न करें।',
          'पुरानी संरचनात्मक खामियों से होने वाले अप्रत्यक्ष नुकसान के लिए कंपनी उत्तरदायी नहीं होगी।',
          'नोट: ये नीतियां लागू भारतीय उपभोक्ता, गोपनीयता और अनुबंध कानूनों के अनुसार समय-समय पर अपडेट की जा सकती हैं।',
        ],
      },
    },
  },
};
