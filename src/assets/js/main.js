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
      heroBadge: 'استشارات قانونية · دبي، الإمارات العربية المتحدة',
      heroTagline: 'حقوقكم. رسالتنا.',
      heroSubtitle: 'استشارات واضحة وعملية في القانون الإماراتي للأفراد والعائلات والشركات. نقدم استشاراتنا بالإنجليزية والعربية والمالايالامية والهندية لعملائنا في دبي والشارقة وعجمان ورأس الخيمة.',
      statGoogle: 'تقييم العملاء على Google', statEmirates: '٤ إمارات', statLanguages: '٤ لغات', statClients: 'أفراد وشركات',
      servicesKicker: 'مجالات الممارسة', servicesHeading: 'خدمات قانونية في مختلف مجالات القانون الإماراتي',
      servicesSub: 'نقدم المشورة في المسائل المدنية والتجارية والجزائية والأحوال الشخصية. اختر مجالاً لمعرفة كيف يمكننا مساعدتك وأكثر الأسئلة شيوعاً.',
      servicesReview: 'اطلب مراجعة قضيتك',
      approachKicker: 'نهجنا', approachHeading: 'كيف نعمل معك',
      approachSub: 'القضايا القانونية مرهقة بما يكفي دون تعقيد غير ضروري. نحرص على أن تكون كل مرحلة واضحة وموثقة ومستندة إلى القانون الإماراتي الساري.',
      urgentBadge: 'مساعدة قانونية عاجلة', urgentHeading: 'هل تواجه قضية شرطة أو حظر سفر أو شيكاً مرتجعاً؟',
      urgentSub: 'القضايا العاجلة تتطلب تصرفاً سريعاً ومدروساً. تواصل مع فريقنا عبر واتساب لمعرفة وضع قضيتك والخطوات الفورية الواجب اتخاذها.',
      urgentCta: 'مساعدة عاجلة عبر واتساب',
      reviewsKicker: 'آراء العملاء', reviewsHeading: 'تقييم ٤٫٨ من ٥ من عملائنا على Google', reviewsCta: 'اقرأ تقييماتنا على Google',
      updatesKicker: 'التحديثات القانونية', updatesHeading: 'المستجدات القانونية في دولة الإمارات',
      updatesSub: 'ملخصات موجزة للتعديلات التشريعية التي تهم الأفراد والشركات. معلومات عامة، ويُرجى طلب المشورة بشأن ظروفك الخاصة.',
      faqKicker: 'أسئلة شائعة', faqHeading: 'الأسئلة المتكررة',
      bookKicker: 'خطوات بسيطة', bookHeading: 'احجز استشارة في ٣ خطوات', bookWhatsapp: 'احجز عبر واتساب', bookEmail: 'راسل فريقنا',
      locKicker: 'زوروا مكتبنا', locHeading: 'مكتب دبي', mapsCta: 'افتح في خرائط Google',
      footerTagline: 'حقوقكم. رسالتنا. استشارات قانونية للأفراد والعائلات والشركات في دبي والشارقة وعجمان ورأس الخيمة.',
      footerPages: 'الصفحات', footerContact: 'اللغات والتواصل',
      learnMore: 'اعرف المزيد', backServices: 'كل مجالات الممارسة', svcHowHelp: 'كيف نساعدك', svcFaq: 'أسئلة شائعة',
      svcCtaHeading: 'ناقش قضيتك بلغتك',
      disclaimer: 'محتوى هذا الموقع معلومات عامة ولا يُعد استشارة قانونية.',
      reviewsSub: 'نشكر الأفراد والشركات الذين شاركوا تجربتهم في العمل معنا. تُنشر تقييماتهم كما هي على صفحتنا في Google.',
      updatesReviewed: 'آخر مراجعة',
      faqSub: 'إجابات عن أكثر الأسئلة التي يطرحها العملاء قبل الاستشارة الأولى.',
    },
    ml: {
      hoursShort: 'തിങ്കൾ–വ്യാഴം 10–5 · ശനി 10–1',
      servingShort: 'ദുബായ്, ഷാർജ, അജ്മാൻ, റാസൽഖൈമ',
      navHome: 'ഹോം', navAbout: 'ഞങ്ങളെക്കുറിച്ച്', navServices: 'സേവനങ്ങൾ', navUpdates: 'നിയമ വാർത്തകൾ', navContact: 'ബന്ധപ്പെടുക',
      ctaBook: 'കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക', ctaWhatsapp: 'വാട്സ്ആപ്പ് ചെയ്യുക', ctaCall: 'വിളിക്കുക',
      heroBadge: 'നിയമ കൺസൾട്ടൻസി · ദുബായ്, യു.എ.ഇ',
      heroTagline: 'നിങ്ങളുടെ അവകാശങ്ങൾ. ഞങ്ങളുടെ ദൗത്യം.',
      heroSubtitle: 'വ്യക്തികൾക്കും കുടുംബങ്ങൾക്കും സ്ഥാപനങ്ങൾക്കും യു.എ.ഇ നിയമത്തിൽ വ്യക്തവും പ്രായോഗികവുമായ ഉപദേശം. ദുബായ്, ഷാർജ, അജ്മാൻ, റാസൽഖൈമ എന്നിവിടങ്ങളിലെ ക്ലയന്റുകൾക്ക് ഇംഗ്ലീഷ്, അറബിക്, മലയാളം, ഹിന്ദി ഭാഷകളിൽ കൺസൾട്ടേഷൻ.',
      statGoogle: 'Google ക്ലയന്റ് റേറ്റിംഗ്', statEmirates: '4 എമിറേറ്റുകൾ', statLanguages: '4 ഭാഷകൾ', statClients: 'വ്യക്തികളും സ്ഥാപനങ്ങളും',
      servicesKicker: 'നിയമ സേവനങ്ങൾ', servicesHeading: 'യു.എ.ഇ നിയമത്തിലെ സമഗ്ര നിയമ സേവനങ്ങൾ',
      servicesSub: 'സിവിൽ, വാണിജ്യ, ക്രിമിനൽ, വ്യക്തിഗത നിയമ വിഷയങ്ങളിൽ ഞങ്ങൾ ഉപദേശം നൽകുന്നു. ഞങ്ങൾക്ക് എങ്ങനെ സഹായിക്കാനാകുമെന്ന് അറിയാൻ ഒരു മേഖല തിരഞ്ഞെടുക്കുക.',
      servicesReview: 'കേസ് പരിശോധന അഭ്യർത്ഥിക്കുക',
      approachKicker: 'ഞങ്ങളുടെ സമീപനം', approachHeading: 'ഞങ്ങൾ നിങ്ങളോടൊപ്പം എങ്ങനെ പ്രവർത്തിക്കുന്നു',
      approachSub: 'നിയമപ്രശ്നങ്ങൾ തന്നെ ഭാരമുള്ളതാണ്. ഓരോ ഘട്ടവും വ്യക്തവും രേഖപ്പെടുത്തിയതും നിലവിലുള്ള യു.എ.ഇ നിയമത്തിൽ അധിഷ്ഠിതവുമാക്കാൻ ഞങ്ങൾ ശ്രദ്ധിക്കുന്നു.',
      urgentBadge: 'അടിയന്തര നിയമ സഹായം', urgentHeading: 'പോലീസ് കേസ്, യാത്രാ വിലക്ക്, ചെക്ക് ബൗൺസ് പ്രശ്നങ്ങളുണ്ടോ?',
      urgentSub: 'സമയബന്ധിതമായ കാര്യങ്ങൾക്ക് വേഗത്തിലും ശ്രദ്ധയോടെയുമുള്ള നടപടി ആവശ്യമാണ്. നിങ്ങളുടെ കേസിന്റെ നിലയും ഉടനടി സ്വീകരിക്കേണ്ട നടപടികളും അറിയാൻ വാട്സ്ആപ്പിൽ ഞങ്ങളെ ബന്ധപ്പെടുക.',
      urgentCta: 'അടിയന്തര വാട്സ്ആപ്പ് സഹായം',
      reviewsKicker: 'ക്ലയന്റ് അഭിപ്രായങ്ങൾ', reviewsHeading: 'Google-ൽ ഞങ്ങളുടെ ക്ലയന്റുകൾ നൽകിയ റേറ്റിംഗ് 5-ൽ 4.8', reviewsCta: 'Google റിവ്യൂകൾ വായിക്കുക',
      updatesKicker: 'നിയമ വാർത്തകൾ', updatesHeading: 'യു.എ.ഇ നിയമത്തിലെ പുതിയ മാറ്റങ്ങൾ',
      updatesSub: 'വ്യക്തികളെയും സ്ഥാപനങ്ങളെയും ബാധിക്കുന്ന നിയമനിർമ്മാണ മാറ്റങ്ങളുടെ സംക്ഷിപ്ത വിവരണം. പൊതുവിവരം മാത്രം; നിങ്ങളുടെ സാഹചര്യത്തിന് ഉപദേശം തേടുക.',
      faqKicker: 'സാധാരണ ചോദ്യങ്ങൾ', faqHeading: 'പതിവ് ചോദ്യങ്ങൾ',
      bookKicker: 'ലളിതമായ പ്രക്രിയ', bookHeading: '3 ഘട്ടങ്ങളിൽ കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക', bookWhatsapp: 'വാട്സ്ആപ്പ് വഴി ബുക്ക് ചെയ്യുക', bookEmail: 'ഇമെയിൽ അയയ്ക്കുക',
      locKicker: 'ഞങ്ങളുടെ ഓഫീസ് സന്ദർശിക്കുക', locHeading: 'ദുബായ് ഓഫീസ്', mapsCta: 'Google Maps-ൽ തുറക്കുക',
      footerTagline: 'നിങ്ങളുടെ അവകാശങ്ങൾ. ഞങ്ങളുടെ ദൗത്യം. ദുബായ്, ഷാർജ, അജ്മാൻ, റാസൽഖൈമ എന്നിവിടങ്ങളിലെ വ്യക്തികൾക്കും കുടുംബങ്ങൾക്കും സ്ഥാപനങ്ങൾക്കും നിയമോപദേശം.',
      footerPages: 'പേജുകൾ', footerContact: 'ഭാഷകളും ബന്ധപ്പെടലും',
      learnMore: 'കൂടുതൽ അറിയുക', backServices: 'എല്ലാ സേവനങ്ങളും', svcHowHelp: 'ഞങ്ങൾ എങ്ങനെ സഹായിക്കുന്നു', svcFaq: 'സാധാരണ ചോദ്യങ്ങൾ',
      svcCtaHeading: 'നിങ്ങളുടെ ഭാഷയിൽ കേസ് ചർച്ച ചെയ്യുക',
      disclaimer: 'ഈ വെബ്സൈറ്റിലെ ഉള്ളടക്കം പൊതുവിവരം മാത്രമാണ്, നിയമോപദേശമല്ല.',
      reviewsSub: 'ഞങ്ങളോടൊപ്പമുള്ള അനുഭവം പങ്കുവെച്ച എല്ലാവർക്കും നന്ദി. അവരുടെ റിവ്യൂകൾ മാറ്റങ്ങളില്ലാതെ ഞങ്ങളുടെ Google പ്രൊഫൈലിൽ ലഭ്യമാണ്.',
      updatesReviewed: 'അവസാനം പരിശോധിച്ചത്',
      faqSub: 'ആദ്യ കൺസൾട്ടേഷന് മുമ്പ് ക്ലയന്റുകൾ സാധാരണ ചോദിക്കുന്ന ചോദ്യങ്ങൾക്കുള്ള ഉത്തരങ്ങൾ.',
    },
    hi: {
      hoursShort: 'सोम–गुरु 10–5 · शनि 10–1',
      servingShort: 'दुबई, शारजाह, अजमान और रास अल खैमाह',
      navHome: 'होम', navAbout: 'हमारे बारे में', navServices: 'सेवाएं', navUpdates: 'कानूनी अपडेट', navContact: 'संपर्क करें',
      ctaBook: 'परामर्श बुक करें', ctaWhatsapp: 'व्हाट्सएप करें', ctaCall: 'कॉल करें',
      heroBadge: 'कानूनी परामर्श · दुबई, संयुक्त अरब अमीरात',
      heroTagline: 'आपके अधिकार। हमारा मिशन।',
      heroSubtitle: 'व्यक्तियों, परिवारों और व्यवसायों के लिए यूएई कानून पर स्पष्ट और व्यावहारिक सलाह। दुबई, शारजाह, अजमान और रास अल खैमाह के ग्राहकों के लिए अंग्रेज़ी, अरबी, मलयालम और हिंदी में परामर्श।',
      statGoogle: 'Google क्लाइंट रेटिंग', statEmirates: '4 अमीरात', statLanguages: '4 भाषाएं', statClients: 'व्यक्ति और कंपनियां',
      servicesKicker: 'कानूनी सेवाएं', servicesHeading: 'यूएई कानून के सभी प्रमुख क्षेत्रों में कानूनी सेवाएं',
      servicesSub: 'हम दीवानी, वाणिज्यिक, आपराधिक और व्यक्तिगत मामलों में सलाह देते हैं। हम कैसे सहायता कर सकते हैं, यह जानने के लिए कोई क्षेत्र चुनें।',
      servicesReview: 'केस समीक्षा का अनुरोध करें',
      approachKicker: 'हमारा तरीका', approachHeading: 'हम आपके साथ कैसे काम करते हैं',
      approachSub: 'कानूनी मामले वैसे ही कठिन होते हैं। हम हर चरण को स्पष्ट, दस्तावेज़ित और वर्तमान यूएई कानून पर आधारित रखते हैं।',
      urgentBadge: 'तत्काल कानूनी सहायता', urgentHeading: 'पुलिस केस, यात्रा प्रतिबंध या चेक बाउंस का सामना कर रहे हैं?',
      urgentSub: 'समय-संवेदनशील मामलों में तुरंत और सोच-समझकर कार्रवाई ज़रूरी है। अपने मामले की स्थिति और तत्काल कदम जानने के लिए व्हाट्सएप पर हमारी टीम से संपर्क करें।',
      urgentCta: 'तत्काल व्हाट्सएप सहायता',
      reviewsKicker: 'क्लाइंट फ़ीडबैक', reviewsHeading: 'Google पर हमारे ग्राहकों द्वारा 5 में से 4.8 रेटिंग', reviewsCta: 'हमारी Google समीक्षाएं पढ़ें',
      updatesKicker: 'कानूनी अपडेट', updatesHeading: 'यूएई कानून में हाल के बदलाव',
      updatesSub: 'व्यक्तियों और व्यवसायों को प्रभावित करने वाले विधायी बदलावों का संक्षिप्त विवरण। यह सामान्य जानकारी है; अपनी स्थिति के लिए सलाह लें।',
      faqKicker: 'आम सवाल', faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      bookKicker: 'आसान प्रक्रिया', bookHeading: '3 चरणों में परामर्श बुक करें', bookWhatsapp: 'व्हाट्सएप से बुक करें', bookEmail: 'हमें ईमेल करें',
      locKicker: 'हमारे कार्यालय आएं', locHeading: 'दुबई कार्यालय', mapsCta: 'Google Maps में खोलें',
      footerTagline: 'आपके अधिकार। हमारा मिशन। दुबई, शारजाह, अजमान और रास अल खैमाह में व्यक्तियों, परिवारों और व्यवसायों के लिए कानूनी परामर्श।',
      footerPages: 'पेज', footerContact: 'भाषाएं और संपर्क',
      learnMore: 'और जानें', backServices: 'सभी सेवाएं', svcHowHelp: 'हम कैसे मदद करते हैं', svcFaq: 'आम सवाल',
      svcCtaHeading: 'अपनी भाषा में अपने मामले पर चर्चा करें',
      disclaimer: 'इस वेबसाइट की सामग्री सामान्य जानकारी है और कानूनी सलाह नहीं है।',
      reviewsSub: 'हम उन सभी के आभारी हैं जिन्होंने हमारे साथ अपना अनुभव साझा किया। उनकी समीक्षाएं बिना किसी बदलाव के हमारी Google प्रोफ़ाइल पर उपलब्ध हैं।',
      updatesReviewed: 'अंतिम समीक्षा',
      faqSub: 'पहले परामर्श से पहले ग्राहकों द्वारा अक्सर पूछे जाने वाले प्रश्नों के उत्तर।',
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
