export type Lang = 'en' | 'ar';
export type RoomId = 'living' | 'suite' | 'courtyard';

type Room = { name: string; desc: string; alt: string };

export type Dict = {
  skipToContent: string;
  skipToEnquiry: string;
  nav: { arrival: string; residence: string; courtyard: string; enquire: string };
  navLabel: string;
  langSwitch: string;
  langSwitchLabel: string;
  motionOff: string;
  motionOn: string;
  brandSub: string;
  hero: { eyebrow: string; title: string; line: string; scrollHint: string };
  beats: [string, string];
  skipIntro: string;
  introProgress: string;
  videoLoading: string;
  videoAlt: string;
  reveal: { eyebrow: string; title: string; body: string };
  reduced: { note: string; play: string; hide: string; filmLabel: string; aerialAlt: string; entranceAlt: string };
  explorer: {
    eyebrow: string;
    title: string;
    body: string;
    cutawayAlt: string;
    listLabel: string;
    hotspotHint: string;
  };
  rooms: Record<RoomId, Room>;
  conceptBadge: string;
  close: string;
  previous: string;
  next: string;
  courtyard: { eyebrow: string; title: string; body: string; panLabel: string };
  architecture: {
    eyebrow: string;
    title: string;
    exteriorCaption: string;
    exteriorAlt: string;
    entranceCaption: string;
    entranceAlt: string;
  };
  enquiry: {
    eyebrow: string;
    title: string;
    demoBanner: string;
    sunsetAlt: string;
    name: string;
    email: string;
    phone: string;
    interest: string;
    interests: [string, string, string];
    message: string;
    consent: string;
    submit: string;
    required: string;
    success: (name: string) => string;
    reset: string;
    errName: string;
    errEmail: string;
    errConsent: string;
    errSummary: string;
  };
  footer: { disclaimer: string; rights: string; backToTop: string };
};

export const dict: Record<Lang, Dict> = {
  en: {
    skipToContent: 'Skip to main content',
    skipToEnquiry: 'Skip to enquiry form',
    nav: { arrival: 'Arrival', residence: 'Residence', courtyard: 'Courtyard', enquire: 'Enquire' },
    navLabel: 'Primary',
    langSwitch: 'العربية',
    langSwitchLabel: 'Switch to Arabic',
    motionOff: 'Reduce motion',
    motionOn: 'Enable motion',
    brandSub: 'Riyadh Private Residences',
    hero: {
      eyebrow: 'Riyadh · Private Residences',
      title: 'QASR',
      line: 'An arrival, composed in stone, palm and light.',
      scrollHint: 'Scroll to arrive',
    },
    beats: [
      'Through the palms, the residence comes into view.',
      'At the threshold, carved screens filter the evening light.',
    ],
    skipIntro: 'Skip intro',
    introProgress: 'Opening sequence progress',
    videoLoading: 'Preparing the arrival film…',
    videoAlt: 'Aerial approach over a palm-lined Riyadh estate at dusk, descending to the residence entrance.',
    reveal: {
      eyebrow: 'Concept cutaway',
      title: 'Step inside',
      body: 'An artistic illustration of the residence, opened to reveal its atmosphere.',
    },
    reduced: {
      note: 'Motion is reduced. The arrival film plays only if you choose to start it.',
      play: 'Watch the arrival film',
      hide: 'Hide the film',
      filmLabel: 'Arrival film (no sound)',
      aerialAlt: 'Aerial view of a palm-lined estate at sunset with the Riyadh skyline beyond.',
      entranceAlt: 'The residence entrance at dusk, with tall carved screens and a glowing chandelier.',
    },
    explorer: {
      eyebrow: 'The residence',
      title: 'Explore the spaces',
      body:
        'Select a space to view its concept imagery. The cutaway is an artistic illustration intended to convey atmosphere — it is not a floor plan, and it is not a measured or real-time 3D model.',
      cutawayAlt:
        'Conceptual cutaway illustration of the villa at dusk, showing interior living spaces, a bedroom, terraces and a pool.',
      listLabel: 'Spaces',
      hotspotHint: 'Open',
    },
    rooms: {
      living: {
        name: 'Living room',
        desc:
          'A double-height salon beneath a crystal chandelier, framed by carved screens and views to the garden.',
        alt: 'Concept image of a double-height living room with cream sofas, a crystal chandelier and tall patterned screens.',
      },
      suite: {
        name: 'Primary suite',
        desc: 'A calm retreat in warm neutrals, opening through tall glazing to palms and the evening sky.',
        alt: 'Concept image of a bedroom suite in warm neutral tones with tall windows overlooking palms at sunset.',
      },
      courtyard: {
        name: 'Courtyard',
        desc: 'Still water, palms and lantern-lit terraces gather in the evening light.',
        alt: 'Concept image of a courtyard pool with a palm in a central planter and lit terraces at dusk.',
      },
    },
    conceptBadge: 'Concept imagery',
    close: 'Close',
    previous: 'Previous space',
    next: 'Next space',
    courtyard: {
      eyebrow: 'Courtyard',
      title: 'Evening by the water',
      body: 'Scroll to wander across the courtyard.',
      panLabel: 'Courtyard concept image',
    },
    architecture: {
      eyebrow: 'Architecture',
      title: 'Stone, screen and shade',
      exteriorCaption: 'Exterior — concept',
      exteriorAlt: 'Concept image of the villa exterior at sunset with palms, a pool and the Riyadh skyline.',
      entranceCaption: 'Entrance — concept',
      entranceAlt: 'Concept image of the entrance with tall patterned screens, a chandelier and a reflecting pool.',
    },
    enquiry: {
      eyebrow: 'Private enquiries',
      title: 'Begin a conversation',
      demoBanner: 'Demonstration form — nothing you enter is sent or stored.',
      sunsetAlt: '',
      name: 'Full name',
      email: 'Email',
      phone: 'Phone (optional)',
      interest: 'Interest',
      interests: ['Private viewing', 'Brochure request', 'General enquiry'],
      message: 'Message (optional)',
      consent: 'I understand this is a demonstration form and my details will not be sent.',
      submit: 'Send enquiry (demo)',
      required: 'required',
      success: (n) => `Thank you, ${n}. This is a demonstration — your details were not sent anywhere.`,
      reset: 'Start again',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errConsent: 'Please confirm you understand this is a demonstration form.',
      errSummary: 'Please correct the highlighted fields.',
    },
    footer: {
      disclaimer:
        'All imagery and film are conceptual and for illustration only. The cutaway is an artistic visualisation, not a geometrically verified model or floor plan.',
      rights: 'QASR — concept website',
      backToTop: 'Back to top',
    },
  },

  ar: {
    skipToContent: 'تخطَّ إلى المحتوى الرئيسي',
    skipToEnquiry: 'تخطَّ إلى نموذج الاستفسار',
    nav: { arrival: 'الوصول', residence: 'المسكن', courtyard: 'الفناء', enquire: 'استفسر' },
    navLabel: 'التنقل الرئيسي',
    langSwitch: 'English',
    langSwitchLabel: 'التبديل إلى الإنجليزية',
    motionOff: 'تقليل الحركة',
    motionOn: 'تفعيل الحركة',
    brandSub: 'مساكن خاصة في الرياض',
    hero: {
      eyebrow: 'الرياض · مساكن خاصة',
      title: 'قصر',
      line: 'وصول يتشكّل من الحجر والنخيل والضوء.',
      scrollHint: 'مرِّر للوصول',
    },
    beats: ['من بين النخيل، يتجلّى المسكن أمامك.', 'عند العتبة، تنساب أضواء المساء عبر المشربيات المنحوتة.'],
    skipIntro: 'تخطَّ المقدمة',
    introProgress: 'تقدّم المشهد الافتتاحي',
    videoLoading: 'جارٍ تجهيز فيلم الوصول…',
    videoAlt: 'اقتراب جوي فوق حيّ سكني تحفّه أشجار النخيل في الرياض عند الغروب، وصولًا إلى مدخل المسكن.',
    reveal: {
      eyebrow: 'مقطع تصوّري',
      title: 'تفضّل بالدخول',
      body: 'رسم فني للمسكن، مفتوح ليكشف أجواءه الداخلية.',
    },
    reduced: {
      note: 'تم تقليل الحركة. لن يُعرض فيلم الوصول إلا إذا اخترت تشغيله.',
      play: 'شاهد فيلم الوصول',
      hide: 'إخفاء الفيلم',
      filmLabel: 'فيلم الوصول (بدون صوت)',
      aerialAlt: 'منظر جوي لحيّ سكني تحفّه أشجار النخيل عند الغروب، وتبدو خلفه أفق مدينة الرياض.',
      entranceAlt: 'مدخل المسكن عند الغسق، بمشربيات منحوتة عالية وثريا مضيئة.',
    },
    explorer: {
      eyebrow: 'المسكن',
      title: 'استكشف المساحات',
      body:
        'اختر مساحة لعرض صورها التصوّرية. هذا المقطع رسم فني يهدف إلى إيصال الأجواء، وليس مخططًا للطوابق، ولا نموذجًا ثلاثي الأبعاد مقيسًا أو تفاعليًا.',
      cutawayAlt: 'رسم تصوّري مقطعي للفيلا عند الغسق، يُظهر مساحات المعيشة وغرفة نوم وشرفات ومسبحًا.',
      listLabel: 'المساحات',
      hotspotHint: 'عرض',
    },
    rooms: {
      living: {
        name: 'غرفة المعيشة',
        desc: 'صالة بارتفاع مزدوج تحت ثريا كريستالية، تحيط بها مشربيات منحوتة وإطلالات على الحديقة.',
        alt: 'صورة تصوّرية لغرفة معيشة بارتفاع مزدوج مع أرائك بلون كريمي وثريا كريستالية ومشربيات عالية.',
      },
      suite: {
        name: 'الجناح الرئيسي',
        desc: 'ملاذ هادئ بألوان دافئة محايدة، ينفتح عبر واجهات زجاجية عالية على النخيل وسماء المساء.',
        alt: 'صورة تصوّرية لجناح نوم بألوان دافئة محايدة ونوافذ عالية تطل على النخيل عند الغروب.',
      },
      courtyard: {
        name: 'الفناء',
        desc: 'ماء ساكن ونخيل وشرفات مضاءة بالفوانيس في ضوء المساء.',
        alt: 'صورة تصوّرية لمسبح في الفناء تتوسطه نخلة، وشرفات مضاءة عند الغسق.',
      },
    },
    conceptBadge: 'صور تصوّرية',
    close: 'إغلاق',
    previous: 'المساحة السابقة',
    next: 'المساحة التالية',
    courtyard: {
      eyebrow: 'الفناء',
      title: 'مساءٌ عند الماء',
      body: 'مرِّر للتجوّل في أرجاء الفناء.',
      panLabel: 'صورة تصوّرية للفناء',
    },
    architecture: {
      eyebrow: 'العمارة',
      title: 'حجر ومشربية وظل',
      exteriorCaption: 'الواجهة الخارجية — تصوّر',
      exteriorAlt: 'صورة تصوّرية للواجهة الخارجية للفيلا عند الغروب مع النخيل والمسبح وأفق الرياض.',
      entranceCaption: 'المدخل — تصوّر',
      entranceAlt: 'صورة تصوّرية للمدخل بمشربيات عالية وثريا وحوض ماء عاكس.',
    },
    enquiry: {
      eyebrow: 'استفسارات خاصة',
      title: 'لنبدأ الحديث',
      demoBanner: 'نموذج تجريبي — لا يتم إرسال أو حفظ أي بيانات تُدخلها.',
      sunsetAlt: '',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الجوال (اختياري)',
      interest: 'مجال الاهتمام',
      interests: ['معاينة خاصة', 'طلب كتيّب تعريفي', 'استفسار عام'],
      message: 'رسالتك (اختياري)',
      consent: 'أدرك أن هذا نموذج تجريبي وأن بياناتي لن تُرسل.',
      submit: 'إرسال الاستفسار (تجريبي)',
      required: 'مطلوب',
      success: (n) => `شكرًا لك، ${n}. هذا نموذج تجريبي، ولم تُرسل بياناتك إلى أي جهة.`,
      reset: 'البدء من جديد',
      errName: 'يرجى إدخال اسمك.',
      errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errConsent: 'يرجى تأكيد أنك تدرك أن هذا نموذج تجريبي.',
      errSummary: 'يرجى تصحيح الحقول المشار إليها.',
    },
    footer: {
      disclaimer:
        'جميع الصور والأفلام تصوّرية ولأغراض التوضيح فقط. المقطع الداخلي تصوّر فني، وليس نموذجًا موثّقًا هندسيًا ولا مخططًا للطوابق.',
      rights: 'قصر — موقع تصوّري',
      backToTop: 'العودة إلى الأعلى',
    },
  },
};
