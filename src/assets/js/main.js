/* Al Hulool: language switcher (EN / AR RTL / ML / HI) and mobile menu.
   Any element with data-i18n="key" is translated. English is the HTML default.
   Translations should be checked by a native speaker before launch. */
(function () {
  var T = {
    ar: {
      hoursShort: 'الإثنين–الخميس ١٠ ص–٥ م · السبت ١٠ ص–١ م',
      servingShort: 'نخدم دبي والشارقة وعجمان ورأس الخيمة',
      navHome: 'الرئيسية', navAbout: 'من نحن', navServices: 'الخدمات', navUpdates: 'التحديثات القانونية', navContact: 'اتصل بنا',
      ctaBook: 'احجز استشارة', ctaWhatsapp: 'تواصل عبر واتساب', ctaCall: 'اتصل بنا',
      heroBadge: 'استشارات قانونية في الإمارات · للأفراد والشركات',
      heroTagline: 'حقوقكم. رسالتنا.',
      heroSubtitle: 'تحدثوا معنا بالإنجليزية أو العربية أو المالايالامية أو الهندية. استشارات قانونية واضحة وموثوقة للأفراد والشركات في دبي والشارقة وعجمان ورأس الخيمة.',
      statGoogle: 'تقييم العملاء على Google', statEmirates: '٤ إمارات', statLanguages: '٤ لغات', statClients: 'أفراد وشركات',
      servicesKicker: 'مجالات الممارسة', servicesHeading: 'خدمات قانونية شاملة في الإمارات',
      servicesSub: 'اختر أي مجال لمعرفة كيف نساعدك، والأسئلة الشائعة، وكيفية حجز استشارة مخصصة.',
      servicesReview: 'اطلب مراجعة قضيتك',
      approachKicker: 'نهجنا', approachHeading: 'كيف نعمل معك',
      approachSub: 'القضايا القانونية مرهقة بما يكفي دون مصطلحات معقدة. نحرص على أن تكون كل مرحلة واضحة ومباشرة ومستندة إلى القانون الإماراتي.',
      urgentBadge: 'مساعدة قانونية عاجلة', urgentHeading: 'هل تواجه قضية شرطة أو حظر سفر أو شيكاً مرتجعاً؟',
      urgentSub: 'القضايا العاجلة تتطلب تصرفاً فورياً وهادئاً. راسل فريقنا مباشرة عبر واتساب للاستفسار عن وضعك أو ترتيب التمثيل أو طلب استشارة عاجلة.',
      urgentCta: 'مساعدة عاجلة عبر واتساب',
      reviewsKicker: 'آراء العملاء', reviewsHeading: 'تقييم ٤٫٨ على Google', reviewsCta: 'اقرأ تقييماتنا على Google',
      updatesKicker: 'التحديثات القانونية', updatesHeading: 'تغييرات قانونية تهمك',
      updatesSub: 'ملخصات مبسطة لتغييرات مهمة في القانون الإماراتي. معلومات عامة وليست استشارة قانونية.',
      faqKicker: 'أسئلة شائعة', faqHeading: 'الأسئلة المتكررة',
      bookKicker: 'خطوات بسيطة', bookHeading: 'احجز استشارة في ٣ خطوات', bookWhatsapp: 'احجز عبر واتساب', bookEmail: 'راسل فريقنا',
      locKicker: 'زوروا مكتبنا', locHeading: 'مكتب دبي', mapsCta: 'افتح في خرائط Google',
      footerTagline: 'حقوقكم. رسالتنا. استشارات قانونية متعددة اللغات للأفراد والشركات في دبي والشارقة وعجمان ورأس الخيمة.',
      footerPages: 'الصفحات', footerContact: 'اللغات والتواصل',
      learnMore: 'اعرف المزيد', backServices: 'كل مجالات الممارسة', svcHowHelp: 'كيف نساعدك', svcFaq: 'أسئلة شائعة',
      svcCtaHeading: 'ناقش قضيتك بلغتك',
      disclaimer: 'المعلومات الواردة في هذا الموقع عامة وليست استشارة قانونية.',
    },
    ml: {
      hoursShort: 'തിങ്കൾ–വ്യാഴം 10–5 · ശനി 10–1',
      servingShort: 'ദുബായ്, ഷാർജ, അജ്മാൻ, റാസൽഖൈമ',
      navHome: 'ഹോം', navAbout: 'ഞങ്ങളെക്കുറിച്ച്', navServices: 'സേവനങ്ങൾ', navUpdates: 'നിയമ വാർത്തകൾ', navContact: 'ബന്ധപ്പെടുക',
      ctaBook: 'കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക', ctaWhatsapp: 'വാട്സ്ആപ്പ് ചെയ്യുക', ctaCall: 'വിളിക്കുക',
      heroBadge: 'യു.എ.ഇ നിയമോപദേശം · വ്യക്തികൾക്കും കമ്പനികൾക്കും',
      heroTagline: 'നിങ്ങളുടെ അവകാശങ്ങൾ. ഞങ്ങളുടെ ദൗത്യം.',
      heroSubtitle: 'ഇംഗ്ലീഷ്, അറബിക്, മലയാളം അല്ലെങ്കിൽ ഹിന്ദിയിൽ ഞങ്ങളോട് സംസാരിക്കുക. ദുബായ്, ഷാർജ, അജ്മാൻ, റാസൽഖൈമ എന്നിവിടങ്ങളിൽ വ്യക്തികൾക്കും കമ്പനികൾക്കും വ്യക്തവും വിശ്വസനീയവുമായ നിയമോപദേശം.',
      statGoogle: 'Google ക്ലയന്റ് റേറ്റിംഗ്', statEmirates: '4 എമിറേറ്റുകൾ', statLanguages: '4 ഭാഷകൾ', statClients: 'വ്യക്തികളും കമ്പനികളും',
      servicesKicker: 'നിയമ സേവനങ്ങൾ', servicesHeading: 'സമഗ്രമായ യു.എ.ഇ നിയമ സേവനങ്ങൾ',
      servicesSub: 'ഞങ്ങൾ എങ്ങനെ സഹായിക്കുന്നു, സാധാരണ ചോദ്യങ്ങൾ, കൺസൾട്ടേഷൻ ബുക്കിംഗ് എന്നിവ അറിയാൻ ഒരു മേഖല തിരഞ്ഞെടുക്കുക.',
      servicesReview: 'കേസ് പരിശോധന അഭ്യർത്ഥിക്കുക',
      approachKicker: 'ഞങ്ങളുടെ സമീപനം', approachHeading: 'ഞങ്ങൾ നിങ്ങളോടൊപ്പം എങ്ങനെ പ്രവർത്തിക്കുന്നു',
      approachSub: 'നിയമപ്രശ്നങ്ങൾ തന്നെ സമ്മർദ്ദമാണ്. ഓരോ ഘട്ടവും വ്യക്തവും നേരിട്ടുള്ളതും യു.എ.ഇ നിയമത്തിൽ അധിഷ്ഠിതവുമാക്കാൻ ഞങ്ങൾ ശ്രദ്ധിക്കുന്നു.',
      urgentBadge: 'അടിയന്തര നിയമ സഹായം', urgentHeading: 'പോലീസ് കേസ്, യാത്രാ വിലക്ക്, ചെക്ക് ബൗൺസ് പ്രശ്നങ്ങളുണ്ടോ?',
      urgentSub: 'സമയബന്ധിതമായ കാര്യങ്ങൾക്ക് ഉടനടി നടപടി ആവശ്യമാണ്. സ്ഥിതി പരിശോധിക്കാനോ പ്രതിനിധീകരണം ക്രമീകരിക്കാനോ അടിയന്തര കൺസൾട്ടേഷനോ വാട്സ്ആപ്പിൽ ഞങ്ങളെ ബന്ധപ്പെടുക.',
      urgentCta: 'അടിയന്തര വാട്സ്ആപ്പ് സഹായം',
      reviewsKicker: 'ക്ലയന്റ് അഭിപ്രായങ്ങൾ', reviewsHeading: 'Google-ൽ 4.8 റേറ്റിംഗ്', reviewsCta: 'Google-ൽ റിവ്യൂകൾ വായിക്കുക',
      updatesKicker: 'നിയമ വാർത്തകൾ', updatesHeading: 'നിങ്ങളെ ബാധിക്കുന്ന നിയമ മാറ്റങ്ങൾ',
      updatesSub: 'യു.എ.ഇ നിയമത്തിലെ പ്രധാന മാറ്റങ്ങളുടെ ലളിതമായ സംഗ്രഹം. പൊതുവിവരം മാത്രം, നിയമോപദേശമല്ല.',
      faqKicker: 'സാധാരണ ചോദ്യങ്ങൾ', faqHeading: 'പതിവ് ചോദ്യങ്ങൾ',
      bookKicker: 'ലളിതമായ പ്രക്രിയ', bookHeading: '3 ഘട്ടങ്ങളിൽ കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക', bookWhatsapp: 'വാട്സ്ആപ്പ് വഴി ബുക്ക് ചെയ്യുക', bookEmail: 'ഇമെയിൽ അയയ്ക്കുക',
      locKicker: 'ഞങ്ങളുടെ ഓഫീസ് സന്ദർശിക്കുക', locHeading: 'ദുബായ് ഓഫീസ്', mapsCta: 'Google Maps-ൽ തുറക്കുക',
      footerTagline: 'നിങ്ങളുടെ അവകാശങ്ങൾ. ഞങ്ങളുടെ ദൗത്യം. ദുബായ്, ഷാർജ, അജ്മാൻ, റാസൽഖൈമ എന്നിവിടങ്ങളിൽ ബഹുഭാഷാ നിയമോപദേശം.',
      footerPages: 'പേജുകൾ', footerContact: 'ഭാഷകളും ബന്ധപ്പെടലും',
      learnMore: 'കൂടുതൽ അറിയുക', backServices: 'എല്ലാ സേവനങ്ങളും', svcHowHelp: 'ഞങ്ങൾ എങ്ങനെ സഹായിക്കുന്നു', svcFaq: 'സാധാരണ ചോദ്യങ്ങൾ',
      svcCtaHeading: 'നിങ്ങളുടെ ഭാഷയിൽ കേസ് ചർച്ച ചെയ്യുക',
      disclaimer: 'ഈ വെബ്സൈറ്റിലെ വിവരങ്ങൾ പൊതുവായതാണ്, നിയമോപദേശമല്ല.',
    },
    hi: {
      hoursShort: 'सोम–गुरु 10–5 · शनि 10–1',
      servingShort: 'दुबई, शारजाह, अजमान और रास अल खैमाह',
      navHome: 'होम', navAbout: 'हमारे बारे में', navServices: 'सेवाएं', navUpdates: 'कानूनी अपडेट', navContact: 'संपर्क करें',
      ctaBook: 'परामर्श बुक करें', ctaWhatsapp: 'व्हाट्सएप करें', ctaCall: 'कॉल करें',
      heroBadge: 'यूएई कानूनी परामर्श · व्यक्ति और कंपनियां',
      heroTagline: 'आपके अधिकार। हमारा मिशन।',
      heroSubtitle: 'हमसे अंग्रेज़ी, अरबी, मलयालम या हिंदी में बात करें। दुबई, शारजाह, अजमान और रास अल खैमाह में व्यक्तियों और कंपनियों के लिए स्पष्ट और भरोसेमंद कानूनी मार्गदर्शन।',
      statGoogle: 'Google क्लाइंट रेटिंग', statEmirates: '4 अमीरात', statLanguages: '4 भाषाएं', statClients: 'व्यक्ति और कंपनियां',
      servicesKicker: 'कानूनी सेवाएं', servicesHeading: 'यूएई में व्यापक कानूनी सेवाएं',
      servicesSub: 'हम कैसे मदद करते हैं, आम सवाल और परामर्श बुक करने का तरीका जानने के लिए कोई भी क्षेत्र चुनें।',
      servicesReview: 'केस समीक्षा का अनुरोध करें',
      approachKicker: 'हमारा तरीका', approachHeading: 'हम आपके साथ कैसे काम करते हैं',
      approachSub: 'कानूनी मामले वैसे ही तनावपूर्ण होते हैं। हम हर चरण को स्पष्ट, सीधा और यूएई कानून पर आधारित रखते हैं।',
      urgentBadge: 'तत्काल कानूनी सहायता', urgentHeading: 'पुलिस केस, यात्रा प्रतिबंध या चेक बाउंस का सामना कर रहे हैं?',
      urgentSub: 'समय-संवेदनशील मामलों में तुरंत और शांत कार्रवाई ज़रूरी है। स्थिति जानने, प्रतिनिधित्व की व्यवस्था या तत्काल परामर्श के लिए हमें सीधे व्हाट्सएप करें।',
      urgentCta: 'तत्काल व्हाट्सएप सहायता',
      reviewsKicker: 'क्लाइंट फ़ीडबैक', reviewsHeading: 'Google पर 4.8 रेटिंग', reviewsCta: 'Google पर हमारी समीक्षाएं पढ़ें',
      updatesKicker: 'कानूनी अपडेट', updatesHeading: 'आपको प्रभावित करने वाले कानूनी बदलाव',
      updatesSub: 'यूएई कानून में महत्वपूर्ण बदलावों का सरल सारांश। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',
      faqKicker: 'आम सवाल', faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      bookKicker: 'आसान प्रक्रिया', bookHeading: '3 चरणों में परामर्श बुक करें', bookWhatsapp: 'व्हाट्सएप से बुक करें', bookEmail: 'हमें ईमेल करें',
      locKicker: 'हमारे कार्यालय आएं', locHeading: 'दुबई कार्यालय', mapsCta: 'Google Maps में खोलें',
      footerTagline: 'आपके अधिकार। हमारा मिशन। दुबई, शारजाह, अजमान और रास अल खैमाह में व्यक्तियों और कंपनियों के लिए बहुभाषी कानूनी परामर्श।',
      footerPages: 'पेज', footerContact: 'भाषाएं और संपर्क',
      learnMore: 'और जानें', backServices: 'सभी सेवाएं', svcHowHelp: 'हम कैसे मदद करते हैं', svcFaq: 'आम सवाल',
      svcCtaHeading: 'अपनी भाषा में अपने मामले पर चर्चा करें',
      disclaimer: 'इस वेबसाइट की जानकारी सामान्य है और कानूनी सलाह नहीं है।',
    },
  };
  var DIR = { en: 'ltr', ar: 'rtl', ml: 'ltr', hi: 'ltr' };

  // Capture the English text once so we can switch back.
  var nodes = document.querySelectorAll('[data-i18n]');
  nodes.forEach(function (el) { el.setAttribute('data-i18n-en', el.textContent); });

  function setLanguage(lang) {
    if (!DIR[lang]) lang = 'en';
    var t = T[lang] || {};
    document.documentElement.lang = lang;
    document.documentElement.dir = DIR[lang];
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t[key] || el.getAttribute('data-i18n-en');
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var on = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('bg-gold', on);
      btn.classList.toggle('text-obsidian', on);
      btn.classList.toggle('text-dark-on-surface-variant', !on);
    });
    try { localStorage.setItem('hulool-lang', lang); } catch (e) { /* storage blocked */ }
  }

  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () { setLanguage(btn.getAttribute('data-lang-btn')); });
  });

  var saved = 'en';
  try { saved = localStorage.getItem('hulool-lang') || 'en'; } catch (e) { /* ignore */ }
  setLanguage(saved);

  // Mobile menu
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.querySelector('.material-symbols-outlined').textContent = open ? 'close' : 'menu';
    };
    toggle.addEventListener('click', function () { setOpen(menu.classList.contains('hidden')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
