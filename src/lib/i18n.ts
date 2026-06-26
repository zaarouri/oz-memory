export type Locale = "ar" | "fr";

export const translations = {
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عن الفضاء",
      facilities: "المرافق",
      goals: "الأهداف",
      gallery: "معرض الصور",
      links: "روابط",
      contact: "تواصل",
    },
    hero: {
      subtitle: "مدينة الشهداء · وادي زم",
      cta: "اكتشف الفضاء",
      ctaSecondary: "برامج الزيارة",
    },
    about: {
      label: "عن الفضاء",
      title: "ذاكرة وطنية حية",
      p1: "يُعد فضاء الذاكرة التاريخية للمقاومة والتحرير بوادي زم من أبرز المؤسسات المتحفية والثقافية بمدينة الشهداء، والذي تُشرف عليه المندوبية السامية لقدماء المقاومين وأعضاء جيش التحرير.",
      p2: "يهدف الفضاء إلى صيانة الذاكرة الوطنية، وتخليد ملاحم الكفاح الوطني ضد الاستعمار، وترسيخ قيم المواطنة لدى الأجيال الصاعدة.",
      stats: [
        { value: "2", label: "طوابق" },
        { value: "4", label: "فضاءات" },
        { value: "1955", label: "ذاكرة المقاومة" },
      ],
    },
    facilities: {
      label: "محتويات ومرافق الفضاء",
      title: "رحلة عبر طابقي الذاكرة",
      description:
        "يتوزع الفضاء على طابقين، يجمع بين عرض التاريخ وحيويته المعاصرة — ذاكرة حية تتفاعل مع احتياجات الناس اليومية.",
      floors: [
        {
          id: "first",
          level: "1",
          title: "الطابق الأول",
          subtitle: "التكوين والمعرفة",
          image: "/images/piece6.jpg",
          spaces: [
            {
              icon: "media",
              title: "قاعة الإعلاميات",
              description:
                "فضاء مخصص للدورات التكوينية المتنوعة. لا تقتصر هذه الدورات على موضوع المقاومة فحسب، بل تمتد لتشمل التنمية، الترشيد، والإعلاميات، وتُقدَّم للعموم بالمجان — مما يجعل الفضاء «ذاكرة حية» تتفاعل مع احتياجات الناس اليومية.",
              tags: ["تكوين", "مجاني", "إعلاميات"],
            },
            {
              icon: "library",
              title: "المكتبة",
              description:
                "الركن الهادئ الذي يعرض مؤلفات مرجعية، من بينها إصدارات توثّق لتاريخ المقاومة. وجود الكتاب هنا يمنح الزائر فرصة للتعمق في الأحداث التي يراها مجسّدة في المعروضات.",
              tags: ["مراجع", "تاريخ", "بحث"],
            },
          ],
        },
        {
          id: "second",
          level: "2",
          title: "الطابق الثاني",
          subtitle: "الصورة والنقاش",
          image: "/images/piece3.jpg",
          spaces: [
            {
              icon: "cinema",
              title: "قاعة عرض الأفلام الوثائقية",
              description:
                "فضاء مخصص لتطويع التكنولوجيا الحديثة في تقريب التاريخ، حيث يُعرض أفلام سينمائية ووثائقية توثّق للأحداث الوطنية — مما يكسر جمود القطع المتحفية ويجعل التاريخ أكثر حيوية وقرباً للجيل المعاصر.",
              tags: ["وثائقي", "سينما", "تكنولوجيا"],
            },
            {
              icon: "conference",
              title: "قاعة المؤتمرات",
              description:
                "فضاء تفاعلي واسع يُستخدم لاحتضان الندوات واللقاءات الفكرية التي تناقش قضايا الذاكرة الوطنية — مما يعزز دور المؤسسة كمركز مستدام للبحث والنقاش المستمر، وليس مجرد مكان جامد للعرض.",
              tags: ["ندوات", "نقاش", "ذاكرة"],
            },
          ],
        },
      ],
    },
    goals: {
      label: "الأهداف والأنشطة",
      title: "رسالة تربوية وثقافية",
      items: [
        {
          icon: "radiate",
          title: "إشعاع الذاكرة",
          description:
            "يستضيف الفضاء بصفة دورية ندوات علمية وأياماً دراسية تُسلط الضوء على تاريخ المنطقة ومسار جيش التحرير.",
        },
        {
          icon: "citizenship",
          title: "التربية على المواطنة",
          description:
            "ينظم الفضاء لقاءات وأنشطة موجهة للشباب والتلاميذ لتعريفهم بتضحيات أجدادهم.",
        },
        {
          icon: "honor",
          title: "الاحتفاء بالرموز",
          description:
            "يشهد الفضاء تكريمات مستمرة لقدماء المقاومين وأبنائهم عرفاناً بما قدموه للوطن.",
        },
      ],
    },
    links: {
      label: "روابط ومصادر",
      title: "المزيد من الأنشطة والفعاليات",
      description:
        "المزيد من الأنشطة والفعاليات المرتبطة بالفضاء متاحة من خلال الروابط التالية:",
      items: [
        {
          title: "ديوان العرب",
          description: "استعراض مسيرة المقاومة عبر تغطية إعلامية.",
          href: "https://www.alarab.co.uk",
        },
        {
          title: "جريدة أرض بلادي",
          description: "متابعة النقاشات حول أبعاد الذاكرة.",
          href: "https://www.ardbiladi.ma",
        },
        {
          title: "Le 360 Arabe",
          description: "تفاصيل الأنشطة الثقافية التي ينظمها الفضاء.",
          href: "https://ar.le360.ma",
        },
      ],
    },
    gallery: {
      label: "معرض الصور",
      title: "لحظات من الذاكرة",
    },
    contact: {
      label: "تواصل معنا",
      title: "هل ترغب في معرفة المزيد؟",
      description:
        "للاستفسار عن تاريخ المقاومة بوادي زم (مثل أحداث 1955) أو أوقات العمل وبرامج الزيارة الخاصة بالفضاء، تواصل معنا.",
      location: "وادي زم، مدينة الشهداء، المغرب",
      hours: "أوقات الزيارة: من الإثنين إلى الجمعة · 9:00 – 16:30",
      phone: "+212 5XX-XXXXXX",
      email: "contact@memoire-ouedzem.ma",
    },
    footer: {
      rights: "جميع الحقوق محفوظة",
      org: "فضاء الذاكرة التاريخية للمقاومة والتحرير بوادي زم",
      follow: "تابعونا",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      facilities: "Installations",
      goals: "Objectifs",
      gallery: "Galerie",
      links: "Liens",
      contact: "Contact",
    },
    hero: {
      subtitle: "Ville des Martyrs · Oued Zem",
      cta: "Découvrir l'espace",
      ctaSecondary: "Programmes de visite",
    },
    about: {
      label: "À propos",
      title: "Une mémoire nationale vivante",
      p1: "L'Espace de la Mémoire Historique de la Résistance et de la Libération à Oued Zem compte parmi les principales institutions muséales et culturelles de la Ville des Martyrs, placé sous la tutelle de la Délégation Supérieure des Anciens Résistants et des Membres de l'Armée de Libération.",
      p2: "Cet espace vise à préserver la mémoire nationale, immortaliser les épopées de la lutte anticoloniale et ancrer les valeurs de citoyenneté auprès des générations futures.",
      stats: [
        { value: "2", label: "Étages" },
        { value: "4", label: "Espaces" },
        { value: "1955", label: "Mémoire de la Résistance" },
      ],
    },
    facilities: {
      label: "Contenus et installations",
      title: "Un parcours à travers deux étages de mémoire",
      description:
        "L'espace s'étend sur deux niveaux, alliant exposition historique et vitalité contemporaine — une mémoire vivante au service des besoins quotidiens.",
      floors: [
        {
          id: "first",
          level: "1",
          title: "Premier étage",
          subtitle: "Formation et savoir",
          image: "/images/piece6.jpg",
          spaces: [
            {
              icon: "media",
              title: "Salle des médias",
              description:
                "Un espace dédié aux formations variées. Celles-ci ne se limitent pas à la Résistance, mais couvrent aussi le développement, la rationalisation et les médias — offertes gratuitement au public, faisant de l'espace une « mémoire vivante » en interaction avec les besoins du quotidien.",
              tags: ["Formation", "Gratuit", "Médias"],
            },
            {
              icon: "library",
              title: "Bibliothèque",
              description:
                "Le coin paisible qui expose des ouvrages de référence, dont des publications documentant l'histoire de la Résistance. La présence du livre permet au visiteur d'approfondir les événements matérialisés dans les expositions.",
              tags: ["Références", "Histoire", "Recherche"],
            },
          ],
        },
        {
          id: "second",
          level: "2",
          title: "Deuxième étage",
          subtitle: "Image et débat",
          image: "/images/piece3.jpg",
          spaces: [
            {
              icon: "cinema",
              title: "Salle de projection documentaire",
              description:
                "Un espace dédié à l'usage des technologies modernes pour rapprocher l'histoire, où sont projetés des films cinématographiques et documentaires sur les événements nationaux — brisant la rigidité des pièces muséales et rendant l'histoire plus vivante pour la génération contemporaine.",
              tags: ["Documentaire", "Cinéma", "Technologie"],
            },
            {
              icon: "conference",
              title: "Salle de conférences",
              description:
                "Un vaste espace interactif accueillant colloques et rencontres intellectuelles sur la mémoire nationale — renforçant le rôle de l'institution comme centre durable de recherche et de débat continu, et non comme simple lieu d'exposition statique.",
              tags: ["Colloques", "Débat", "Mémoire"],
            },
          ],
        },
      ],
    },
    goals: {
      label: "Objectifs et activités",
      title: "Une mission éducative et culturelle",
      items: [
        {
          icon: "radiate",
          title: "Rayonnement de la mémoire",
          description:
            "L'espace accueille régulièrement des colloques scientifiques et des journées d'étude sur l'histoire de la région et le parcours de l'Armée de Libération.",
        },
        {
          icon: "citizenship",
          title: "Éducation à la citoyenneté",
          description:
            "L'espace organise des rencontres et activités destinées aux jeunes et aux élèves pour leur faire connaître les sacrifices de leurs aïeux.",
        },
        {
          icon: "honor",
          title: "Célébration des symboles",
          description:
            "L'espace accueille des hommages continus aux anciens résistants et à leurs descendants en reconnaissance de leur contribution à la patrie.",
        },
      ],
    },
    links: {
      label: "Liens et ressources",
      title: "Activités et événements connexes",
      description:
        "Davantage d'activités et d'événements liés à l'espace sont disponibles via les liens suivants :",
      items: [
        {
          title: "Diwan Al Arab",
          description: "Parcours de la Résistance à travers la couverture médiatique.",
          href: "https://www.alarab.co.uk",
        },
        {
          title: "Journal Ardh Biladi",
          description: "Suivre les débats sur les dimensions de la mémoire.",
          href: "https://www.ardbiladi.ma",
        },
        {
          title: "Le 360 Arabe",
          description: "Détails des activités culturelles organisées par l'espace.",
          href: "https://ar.le360.ma",
        },
      ],
    },
    gallery: {
      label: "Galerie photo",
      title: "Instants de mémoire",
    },
    contact: {
      label: "Contactez-nous",
      title: "Souhaitez-vous en savoir plus ?",
      description:
        "Pour en savoir plus sur l'histoire de la Résistance à Oued Zem (comme les événements de 1955) ou pour vous renseigner sur les horaires et les programmes de visite, contactez-nous.",
      location: "Oued Zem, Ville des Martyrs, Maroc",
      hours: "Horaires de visite : du lundi au vendredi · 9h00 – 16h30",
      phone: "+212 5XX-XXXXXX",
      email: "contact@memoire-ouedzem.ma",
    },
    footer: {
      rights: "Tous droits réservés",
      org: "Espace de la Mémoire Historique de la Résistance et de la Libération à Oued Zem",
      follow: "Suivez-nous",
    },
  },
} as const;

export type TranslationKey = (typeof translations)[Locale];

export const galleryImages = [
  { src: "/images/logo-title.png", alt: "Logo" },
  { src: "/images/piece1.jpeg", alt: "Photo 1" },
  { src: "/images/piece2.jpg", alt: "Photo 2" },
  { src: "/images/piece3.jpg", alt: "Photo 3" },
  { src: "/images/piece4.jpg", alt: "Photo 4" },
  { src: "/images/piece5.jpg", alt: "Photo 5" },
  { src: "/images/piece6.jpg", alt: "Photo 6" },
  { src: "/images/piece7.jpg", alt: "Photo 7" },
  { src: "/images/piece8.jpg", alt: "Photo 8" },
  { src: "/images/piece9.jpg", alt: "Photo 9" },
  { src: "/images/activity1.jpeg", alt: "Activity 1" },
  { src: "/images/activity2.jpeg", alt: "Activity 2" },
  { src: "/images/activity3.jpeg", alt: "Activity 3" },
  { src: "/images/activity4.jpeg", alt: "Activity 4" },
];

export const socialLinks = {
  facebook: "https://www.facebook.com",
  instagram: "https://www.instagram.com",
};

export const navItems = [
  { id: "home", href: "#home" },
  { id: "about", href: "#about" },
  { id: "facilities", href: "#facilities" },
  { id: "goals", href: "#goals" },
  { id: "gallery", href: "#gallery" },
  { id: "links", href: "#links" },
  { id: "contact", href: "#contact" },
] as const;
