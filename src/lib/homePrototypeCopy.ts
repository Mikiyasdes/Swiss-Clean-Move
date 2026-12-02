export type SupportedLocale = 'de' | 'fr' | 'en' | 'it';

export type CalcCategoryId =
  | 'reinigung'
  | 'umzug'
  | 'kombi'
  | 'entsorgung'
  | 'hauswartung'
  | 'haushalt';

export type WizardServiceId =
  | 'combo'
  | 'cleaning'
  | 'moving'
  | 'disposal'
  | 'facility'
  | 'household';

export interface CalcCategoryCopy {
  tabLabel: string;
  s1Title: string;
  s1Ticks: string[];
  s2Title: string;
  s2Ticks: string[];
  opt1Label: string;
  opt2Label: string;
  unitLabel: string;
}

export interface HomePrototypeCopy {
  hero: {
    topBadge: string;
    title: string;
    sealLines: [string, string, string];
    subtitle: string;
    wizardTitle: string;
    wizardTimeBadge: string;
    wizardCards: Array<{
      id: WizardServiceId;
      title: string;
      badge: string;
      desc: string;
      featured?: boolean;
    }>;
    trustHeadline: string;
    trustCheck1: string;
    trustCheck2: string;
    trustCheck3: string;
    whatsappQuick: string;
    ratingCount: string;
    locationLabel: string;
  };
  trustStrip: Array<{
    title: string;
    desc: string;
  }>;
  reviews: {
    verifiedBadge: string;
    countNote: string;
    subtitle: string;
    writeReviewBtn: string;
    verifiedCustomer: string;
    recentVerifiedCustomer: string;
    cardTags: [string, string, string];
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      cleaning: string;
      moving: string;
      facility: string;
    };
    cards: Array<{
      id: WizardServiceId;
      category: 'cleaning' | 'moving' | 'facility';
      badge: string;
      title: string;
      desc: string;
      bullets: [string, string, string];
      btnText: string;
      featured?: boolean;
      featuredRibbon?: string;
      seoSlug: string;
      seoLinkText: string;
    }>;
    individualCta: {
      title: string;
      desc: string;
      btnText: string;
      subLinkText: string;
    };
  };
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    typeLabel: string;
    categories: Record<CalcCategoryId, CalcCategoryCopy>;
    rightBadge: string;
    check1: string;
    check2: string;
    check3: string;
    ctaBtn: string;
    roomUnit: string;
    sqmUnit: string;
    cubicUnit: string;
    unitsLabel: string;
    perMonthSuffix: string;
    hoursUnit: string;
    groundFloor: string;
    floorSuffix: string;
    monthSuffix: string;
    visitSuffix: string;
    freqLabels: Record<number, string>;
    notes: {
      reinigung: string;
      umzug: string;
      kombiPrefix: string;
      entsorgung: string;
      hauswartung: string;
      haushaltRatePrefix: string;
      haushaltRateSuffix: string;
    };
  };
  regions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    cards: Array<{
      queryCity: string;
      name: string;
      desc: string;
      highlight?: boolean;
    }>;
    fallbackPrefix: string;
    fallbackLink: string;
  };
  bottomBanner: {
    badge: string;
    title: string;
    subtitle: string;
    calcBtn: string;
    contactBtn: string;
  };
  liveToast: {
    dismissLabel: string;
    items: Array<{
      time: string;
      city: string;
      msg: string;
    }>;
  };
}

export const HOME_PROTOTYPE_COPY: Record<SupportedLocale, HomePrototypeCopy> = {
  de: {
    hero: {
      topBadge: 'Offizieller Schweizer Fachbetrieb • Kostenlos & Unverbindlich',
      title: 'Professionelle Reinigung, Umzüge, Transporte & Hauswartung',
      sealLines: ['GEPRÜFTE', 'SCHWEIZER', 'QUALITÄT'],
      subtitle:
        'Zuverlässig aus einer Hand mit garantierter Qualitätsarbeit. Wählen Sie Ihre gewünschte Leistung und fordern Sie Ihre unverbindliche Offerte an.',
      wizardTitle: 'SERVICE WÄHLEN',
      wizardTimeBadge: 'In 60 Sek. zum Festpreis',
      wizardCards: [
        {
          id: 'combo',
          title: 'Kombi-Angebot',
          badge: '-25% Bestseller',
          desc: 'Umzug & Reinigung perfekt koordiniert',
          featured: true,
        },
        {
          id: 'cleaning',
          title: 'Umzugsreinigung',
          badge: 'Qualität',
          desc: 'Gründliche Ausführung & sorgfältige Übergabe',
        },
        {
          id: 'moving',
          title: 'Umzug & Transport',
          badge: 'Versichert',
          desc: 'Privat-, Firmen- & Spezialtransporte',
        },
        {
          id: 'disposal',
          title: 'Räumung & Entsorgung',
          badge: 'Umweltgerecht',
          desc: 'Wohnungsräumung, Keller & Sperrgut',
        },
        {
          id: 'facility',
          title: 'Hauswartung',
          badge: 'Liegenschaften',
          desc: 'Liegenschaftsunterhalt & Betreuung',
        },
        {
          id: 'household',
          title: 'Haushaltshilfe',
          badge: 'Diskret',
          desc: 'Regelmässige private Reinigung & Hilfe',
        },
      ],
      trustHeadline:
        'Erhalten Sie kostenlos & unverbindlich massgeschneiderte Offerten von geprüften Schweizer Fachkräften aus Ihrer Region.',
      trustCheck1: 'Kostenlos & unverbindlich',
      trustCheck2: 'Garantierte Arbeitsqualität',
      trustCheck3: 'Geprüfte Fachfirmen',
      whatsappQuick: 'Schnellanfrage via WhatsApp',
      ratingCount: 'Google Bewertungen',
      locationLabel: 'Biel/Bienne & ganze Schweiz',
    },
    trustStrip: [
      { title: 'Garantierte Arbeitsqualität', desc: 'Sorgfältige & fachgerechte Ausführung vor Ort' },
      { title: 'Klare Fixpreis-Angebote', desc: 'Transparente Preise ohne Überraschungen' },
      { title: 'Schweizweit flexibel', desc: 'Schnelle Termine in 16 Kantonen' },
      { title: 'Voll versichert', desc: 'Schweizer Betriebshaftpflicht & Schutz' },
    ],
    reviews: {
      verifiedBadge: 'Verifiziert',
      countNote: 'echte Kundenbewertungen auf Google',
      subtitle: 'Offizielles Google Unternehmensprofil von SwissCleanMove (Biel/Bienne)',
      writeReviewBtn: 'Bewertung auf Google schreiben',
      verifiedCustomer: 'Verifizierter Kunde',
      recentVerifiedCustomer: 'Vor kurzem · Verifizierter Kunde',
      cardTags: ['Sorgfältige Wohnungsübergabe', 'Einwandfreie Ausführung', 'Umzugsreinigung Tadellos'],
    },
    catalog: {
      eyebrow: 'Offizieller Leistungskatalog',
      title: 'Wofür benötigen Sie eine Offerte?',
      subtitle: 'Klicken Sie direkt auf eine Dienstleistung, um zum passenden Offert-Formular zu gelangen.',
      tabs: {
        all: 'Alle Dienstleistungen (6)',
        cleaning: 'Reinigung & Abgabe (2)',
        moving: 'Umzug & Kombi (2)',
        facility: 'Liegenschaft & Entsorgung (2)',
      },
      cards: [
        {
          id: 'cleaning',
          category: 'cleaning',
          badge: 'Sorgfältige Arbeit',
          title: 'Reinigung',
          desc: 'Umzugsreinigung & Endreinigung für Wohnungen & Häuser mit persönlicher Übergabebegleitung vor Ort.',
          bullets: [
            'Begleitung bei der Wohnungsübergabe',
            'Gründliche Ausführung mit Qualitätsversprechen',
            'Küche, Sanitär, Fenster & Lamellen',
          ],
          btnText: 'Reinigungsofferte anfordern',
          seoSlug: 'reinigungsfirma-biel-bienne',
          seoLinkText: 'Mehr erfahren über Reinigungsfirma Biel/Bienne',
        },
        {
          id: 'moving',
          category: 'moving',
          badge: 'Sicher & Pünktlich',
          title: 'Umzug & Transport',
          desc: 'Professionelle Privatumzüge, Firmenumzüge und Möbeltransporte in Biel/Bienne und der gesamten Schweiz.',
          bullets: [
            '2 bis 4 Mann Umzugsteams mit LKW',
            'De-/Montage von Schränken & Betten',
            'Schweizer Transportversicherung inklusive',
          ],
          btnText: 'Umzugsofferte anfordern',
          seoSlug: 'umzugsfirma-biel-bienne',
          seoLinkText: 'Mehr erfahren über Umzugsfirma Biel/Bienne',
        },
        {
          id: 'combo',
          category: 'moving',
          badge: 'Kombi-Ersparnis',
          title: 'Kombi (Umzug & Reinigung)',
          desc: 'Umzug und Endreinigung in geprüfter Qualität perfekt aufeinander abgestimmt – stressfrei aus einer Hand.',
          bullets: [
            'Bis zu 25% Kombi-Ersparnis',
            'Nahtloser Übergang von Auszug zu Abgabe',
            'Garantierte Qualität bei jedem Schritt',
          ],
          btnText: 'Kombi-Offerte anfordern',
          featured: true,
          featuredRibbon: 'Bestseller -25%',
          seoSlug: 'free-offer',
          seoLinkText: 'Kombi-Angebot & Vorteile ansehen',
        },
        {
          id: 'disposal',
          category: 'facility',
          badge: 'Umweltgerecht',
          title: 'Entsorgung & Räumung',
          desc: 'Fachgerechte Möbelentsorgung, Sperrgut, Keller-, Estrich- und Wohnungsräumungen mit besenreiner Übergabe.',
          bullets: [
            'Entsorgung nach Schweizer Umweltnormen',
            'Besenreine Räumung von Kellern & Dachböden',
            'Faire Verrechnung nach m³ oder Festpreis',
          ],
          btnText: 'Entsorgung anfragen',
          seoSlug: 'entsorgung-biel-bienne',
          seoLinkText: 'Mehr erfahren über Entsorgung Biel/Bienne',
        },
        {
          id: 'facility',
          category: 'facility',
          badge: 'Liegenschaftsservice',
          title: 'Hauswartung & Gebäudeunterhalt',
          desc: 'Zuverlässige Liegenschaftsbetreuung, regelmässige Treppenhausreinigung und technischer Unterhalt für Immobilien.',
          bullets: [
            'Regelmässige Treppenhausreinigung',
            'Technischer Unterhalt & Pikett-Service',
            'Gartenpflege & Umgebungsarbeiten',
          ],
          btnText: 'Hauswartung anfragen',
          seoSlug: 'hauswartung-biel-bienne',
          seoLinkText: 'Mehr erfahren über Hauswartung Biel/Bienne',
        },
        {
          id: 'household',
          category: 'cleaning',
          badge: 'Privathaushalte',
          title: 'Haushaltshilfe',
          desc: 'Regelmässige Wohnungsreinigung, Bügelservice und Unterstützung im Alltag mit festen, vertrauenswürdigen Fachkräften.',
          bullets: [
            'Wöchentlicher oder 14-täglicher Rhythmus',
            'Vertrauensvolle, feste Reinigungskraft',
            'Vollständig legal & versichert',
          ],
          btnText: 'Haushaltshilfe anfragen',
          seoSlug: 'unterhaltsreinigung-biel-bienne',
          seoLinkText: 'Mehr erfahren über Unterhaltsreinigung Biel/Bienne',
        },
      ],
      individualCta: {
        title: 'Individuelle Anfrage',
        desc: 'Direkte Nachricht, Spezialwünsche oder persönliche Fragen ohne Formular',
        btnText: 'Kontaktieren',
        subLinkText: 'Persönliche Beratung & Kontakt',
      },
    },
    calculator: {
      eyebrow: 'Sofort-Orientierung',
      title: 'Interaktiver Preis-Rechner für die Schweiz',
      subtitle: 'Ermitteln Sie in wenigen Klicks einen realistischen Richtwert für alle unsere Dienstleistungen.',
      typeLabel: 'Dienstleistungs-Typ:',
      categories: {
        reinigung: {
          tabLabel: 'Umzugsreinigung',
          s1Title: 'Zimmeranzahl:',
          s1Ticks: ['1 Zimmer', '2.5', '3.5', '4.5', '6+ Zimmer'],
          s2Title: 'Wohnfläche (ca. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Lift vorhanden',
          opt2Label: 'Balkon / Keller inkl.',
          unitLabel: 'Geschätzter Richtpreis ab',
        },
        umzug: {
          tabLabel: 'Umzug & Transport',
          s1Title: 'Zimmeranzahl:',
          s1Ticks: ['1 Zimmer', '2.5', '3.5', '4.5', '6+ Zimmer'],
          s2Title: 'Wohnfläche (ca. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Lift vorhanden',
          opt2Label: 'Möbelmontage / -demontage',
          unitLabel: 'Geschätzter Richtpreis ab',
        },
        kombi: {
          tabLabel: 'Kombi (Rabatt)',
          s1Title: 'Zimmeranzahl:',
          s1Ticks: ['1 Zimmer', '2.5', '3.5', '4.5', '6+ Zimmer'],
          s2Title: 'Wohnfläche (ca. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Lift vorhanden',
          opt2Label: 'Balkon / Keller inkl.',
          unitLabel: 'Geschätzter Kombi-Preis ab',
        },
        entsorgung: {
          tabLabel: 'Entsorgung & Räumung',
          s1Title: 'Entsorgungsvolumen (ca. m³):',
          s1Ticks: ['1 m³', '5 m³', '10 m³', '15 m³', '20 m³'],
          s2Title: 'Stockwerk / Etage:',
          s2Ticks: ['EG', '1. OG', '2. OG', '4. OG', '6. OG'],
          opt1Label: 'Lift vorhanden',
          opt2Label: 'Besenreine Übergabe',
          unitLabel: 'Geschätzter Richtpreis ab',
        },
        hauswartung: {
          tabLabel: 'Hauswartung',
          s1Title: 'Wohneinheiten / Parteien:',
          s1Ticks: ['2 Einh.', '6 Einh.', '12 Einh.', '18 Einh.', '24 Einh.'],
          s2Title: 'Einsätze pro Monat:',
          s2Ticks: ['1x', '2x', '4x (wöch.)', '6x', '8x'],
          opt1Label: 'Garten- & Aussenpflege',
          opt2Label: 'Winterdienst & Pikett',
          unitLabel: 'Geschätzte Monatspauschale ab',
        },
        haushalt: {
          tabLabel: 'Haushaltshilfe',
          s1Title: 'Einsatzdauer (Stunden):',
          s1Ticks: ['3 Std.', '4.5 Std.', '6 Std.', '7 Std.', '8 Std.'],
          s2Title: 'Rhythmus pro Monat:',
          s2Ticks: ['1x (einmalig)', '2x (14-tägl.)', '3x', '4x (wöch.)'],
          opt1Label: 'Inkl. Fenster / Geräte (+1 Std.)',
          opt2Label: 'Mit Bügelservice (+1 Std.)',
          unitLabel: 'Geschätzter Einsatzpreis ab',
        },
      },
      rightBadge: 'Unverbindlicher Schweizer Richtwert',
      check1: 'Kostenlose Vorab-Besichtigung auf Wunsch',
      check2: 'Keine versteckten Anfahrtskosten',
      check3: 'Verbindliches Fixpreis-Angebot in 24h',
      ctaBtn: 'DIESEN RICHTPREIS ALS OFFERTE SICHERN',
      roomUnit: 'Zimmer',
      sqmUnit: 'm²',
      cubicUnit: 'm³',
      unitsLabel: 'Einheiten',
      perMonthSuffix: 'x / Monat',
      hoursUnit: 'Std.',
      groundFloor: 'Parterre (EG)',
      floorSuffix: '. OG',
      monthSuffix: ' / Mt.',
      visitSuffix: ' / Einsatz',
      freqLabels: {
        1: 'Einmalig',
        2: 'Alle 2 Wochen',
        3: '3x pro Monat',
        4: 'Wöchentlich',
      },
      notes: {
        reinigung: 'Inkl. gründlicher Übergabe-Reinigung & Qualitätsversprechen',
        umzug: 'Inkl. Team, LKW & Transportversicherung',
        kombiPrefix: 'Kombi-Vorteil: Sie sparen ca. CHF ',
        entsorgung: 'Inkl. Transport, Recycling & Werkhofgebühren',
        hauswartung: 'Treppenhaus, Technik & regelmässiger Gebäudeunterhalt',
        haushaltRatePrefix: 'Ansatz: CHF ',
        haushaltRateSuffix: '.–/Std. · Legal & versichert',
      },
    },
    regions: {
      eyebrow: 'Lokale Teams',
      title: 'In 16 Schweizer Kantonen & Regionen aktiv',
      subtitle: 'Finden Sie direkt Ihren regionalen Ansprechpartner für Umzug und Reinigung.',
      searchPlaceholder: 'Kanton oder Stadt suchen (z.B. Bern, Zürich, Basel, Lyss...)',
      cards: [
        { queryCity: '2504 Biel/Bienne', name: 'Biel/Bienne & Seeland', desc: 'Hauptstandort · Biel, Nidau, Lyss, Brügg', highlight: true },
        { queryCity: '3000 Bern', name: 'Kanton Bern', desc: 'Bern, Thun, Burgdorf, Langenthal' },
        { queryCity: '8000 Zürich', name: 'Kanton Zürich', desc: 'Zürich, Winterthur, Uster, Dietikon' },
        { queryCity: '4000 Basel', name: 'Kanton Basel', desc: 'Basel-Stadt, Allschwil, Riehen, Binningen' },
        { queryCity: '5000 Aarau', name: 'Kanton Aargau', desc: 'Aarau, Baden, Wettingen, Brugg' },
        { queryCity: '4500 Solothurn', name: 'Kanton Solothurn', desc: 'Solothurn, Olten, Grenchen, Zuchwil' },
        { queryCity: '6000 Luzern', name: 'Kanton Luzern', desc: 'Luzern, Emmen, Kriens, Horw' },
        { queryCity: '6300 Zug', name: 'Kanton Zug', desc: 'Zug, Baar, Cham, Hünenberg' },
      ],
      fallbackPrefix: 'Ihre Region nicht dabei? Wir sind in der gesamten Schweiz für Sie unterwegs.',
      fallbackLink: 'Telefonisch anfragen: +41 78 215 80 30',
    },
    bottomBanner: {
      badge: 'Schnell & Flexibel verfügbar',
      title: 'Bereit für einen entspannten Umzug ohne Sorgen?',
      subtitle: 'Fordern Sie jetzt Ihre kostenlose Offerte an oder rufen Sie uns direkt an. Unser Team in Biel/Bienne freut sich darauf, Ihnen zu helfen!',
      calcBtn: 'Kostenlose Offerte berechnen',
      contactBtn: 'Kontaktieren',
    },
    liveToast: {
      dismissLabel: 'Hinweis schliessen',
      items: [
        { time: 'Vor 3 Minuten', city: 'Biel/Bienne (BE)', msg: 'Neue Kombi-Offerte (Umzug & Reinigung) angefragt' },
        { time: 'Vor 9 Minuten', city: 'Bern (BE)', msg: 'Offerte für Umzugsreinigung in Top-Qualität angefragt' },
        { time: 'Vor 16 Minuten', city: 'Solothurn (SO)', msg: 'Privatumzug (4.5 Zimmer) Offerte angefordert' },
        { time: 'Vor 24 Minuten', city: 'Nidau (BE)', msg: 'Endreinigung mit Übergabebegleitung angefragt' },
        { time: 'Vor 35 Minuten', city: 'Zürich (ZH)', msg: 'Kombi-Angebot (Umzug & Reinigung) angefordert' },
        { time: 'Vor 48 Minuten', city: 'Lyss (BE)', msg: 'Entsorgung & Räumung (Keller & Möbel) angefragt' },
        { time: 'Vor 57 Minuten', city: 'Aarberg (BE)', msg: 'Endreinigung mit Qualitätsversprechen angefragt' },
      ],
    },
  },
  fr: {
    hero: {
      topBadge: 'Entreprise suisse officielle • Gratuit & sans engagement',
      title: 'Nettoyage professionnel, déménagements, transports & conciergerie',
      sealLines: ['QUALITÉ', 'SUISSE', 'CERTIFIÉE'],
      subtitle:
        'Un service fiable tout-en-un avec qualité garantie. Choisissez votre prestation et demandez votre devis sans engagement.',
      wizardTitle: 'CHOISIR UN SERVICE',
      wizardTimeBadge: 'Prix fixe en 60 sec.',
      wizardCards: [
        {
          id: 'combo',
          title: 'Offre Combinée',
          badge: '-25% Best-seller',
          desc: 'Déménagement & nettoyage parfaitement coordonnés',
          featured: true,
        },
        {
          id: 'cleaning',
          title: 'Nettoyage de fin de bail',
          badge: 'Qualité',
          desc: 'Travail approfondi & remise des clés sereine',
        },
        {
          id: 'moving',
          title: 'Déménagement & Transport',
          badge: 'Assuré',
          desc: 'Déménagements privés, entreprises & spéciaux',
        },
        {
          id: 'disposal',
          title: 'Débarras & Élimination',
          badge: 'Écologique',
          desc: 'Appartements, caves & encombrants',
        },
        {
          id: 'facility',
          title: 'Conciergerie',
          badge: 'Immeubles',
          desc: 'Entretien de propriétés & suivi technique',
        },
        {
          id: 'household',
          title: 'Aide ménagère',
          badge: 'Discret',
          desc: 'Nettoyage régulier et soutien à domicile',
        },
      ],
      trustHeadline:
        'Recevez gratuitement et sans engagement des offres sur mesure de professionnels suisses certifiés de votre région.',
      trustCheck1: 'Gratuit & sans engagement',
      trustCheck2: 'Qualité de travail garantie',
      trustCheck3: 'Professionnels vérifiés',
      whatsappQuick: 'Demande rapide via WhatsApp',
      ratingCount: 'avis Google',
      locationLabel: 'Bienne & toute la Suisse',
    },
    trustStrip: [
      { title: 'Qualité de travail garantie', desc: 'Exécution soignée & professionnelle sur place' },
      { title: 'Offres à prix fixe claires', desc: 'Tarifs transparents sans mauvaise surprise' },
      { title: 'Flexible dans toute la Suisse', desc: 'Rendez-vous rapides dans 16 cantons' },
      { title: 'Entièrement assuré', desc: 'Assurance responsabilité civile suisse incluse' },
    ],
    reviews: {
      verifiedBadge: 'Vérifié',
      countNote: 'avis clients authentiques sur Google',
      subtitle: 'Profil d’entreprise Google officiel de SwissCleanMove (Biel/Bienne)',
      writeReviewBtn: 'Rédiger un avis sur Google',
      verifiedCustomer: 'Client vérifié',
      recentVerifiedCustomer: 'Récemment · Client vérifié',
      cardTags: ['Remise des clés soignée', 'Exécution impeccable', 'Nettoyage irréprochable'],
    },
    catalog: {
      eyebrow: 'Catalogue officiel des prestations',
      title: 'Pour quel service souhaitez-vous un devis ?',
      subtitle: 'Cliquez directement sur une prestation pour accéder au formulaire correspondant.',
      tabs: {
        all: 'Toutes les prestations (6)',
        cleaning: 'Nettoyage & Remise (2)',
        moving: 'Déménagement & Duo (2)',
        facility: 'Immeubles & Débarras (2)',
      },
      cards: [
        {
          id: 'cleaning',
          category: 'cleaning',
          badge: 'Travail soigné',
          title: 'Nettoyage',
          desc: 'Nettoyage de déménagement & fin de bail pour appartements et maisons avec accompagnement à la remise.',
          bullets: [
            'Accompagnement lors de l’état des lieux',
            'Exécution approfondie avec promesse qualité',
            'Cuisine, sanitaires, fenêtres & stores',
          ],
          btnText: 'Demander un devis nettoyage',
          seoSlug: 'reinigungsfirma-biel-bienne',
          seoLinkText: 'En savoir plus sur le nettoyage à Bienne',
        },
        {
          id: 'moving',
          category: 'moving',
          badge: 'Sûr & Ponctuel',
          title: 'Déménagement & Transport',
          desc: 'Déménagements privés, transfert d’entreprises et transport de meubles à Bienne et dans toute la Suisse.',
          bullets: [
            'Équipes de 2 à 4 déménageurs avec camion',
            'Démontage & montage des meubles',
            'Assurance transport suisse incluse',
          ],
          btnText: 'Demander un devis déménagement',
          seoSlug: 'umzugsfirma-biel-bienne',
          seoLinkText: 'En savoir plus sur le déménagement à Bienne',
        },
        {
          id: 'combo',
          category: 'moving',
          badge: 'Économie Duo',
          title: 'Offre Duo (Déménagement & Nettoyage)',
          desc: 'Déménagement et nettoyage de fin de bail coordonnés parfaitement – sans stress auprès d’un seul prestataire.',
          bullets: [
            'Jusqu’à 25% d’économie combinée',
            'Transition fluide du départ à la remise',
            'Qualité garantie à chaque étape',
          ],
          btnText: 'Demander l’offre combinée',
          featured: true,
          featuredRibbon: 'Best-seller -25%',
          seoSlug: 'free-offer',
          seoLinkText: 'Voir l’offre combinée & ses avantages',
        },
        {
          id: 'disposal',
          category: 'facility',
          badge: 'Écologique',
          title: 'Débarras & Élimination',
          desc: 'Élimination professionnelle de meubles, encombrants, caves, greniers et logements avec remise balayée.',
          bullets: [
            'Élimination selon les normes suisses',
            'Débarras complet de caves & greniers',
            'Facturation juste au m³ ou au forfait',
          ],
          btnText: 'Demander un débarras',
          seoSlug: 'entsorgung-biel-bienne',
          seoLinkText: 'En savoir plus sur le débarras à Bienne',
        },
        {
          id: 'facility',
          category: 'facility',
          badge: 'Service immeubles',
          title: 'Conciergerie & Entretien',
          desc: 'Gestion d’immeubles fiable, nettoyage régulier des cages d’escalier et maintenance technique.',
          bullets: [
            'Nettoyage régulier des cages d’escalier',
            'Entretien technique & service de piquet',
            'Entretien des jardins & extérieurs',
          ],
          btnText: 'Demander une offre conciergerie',
          seoSlug: 'hauswartung-biel-bienne',
          seoLinkText: 'En savoir plus sur la conciergerie à Bienne',
        },
        {
          id: 'household',
          category: 'cleaning',
          badge: 'Ménages privés',
          title: 'Aide ménagère',
          desc: 'Entretien régulier d’appartement, repassage et aide quotidienne avec du personnel fixe et de confiance.',
          bullets: [
            'Rythme hebdomadaire ou bimensuel',
            'Personnel fixe et de confiance',
            'Entièrement déclaré & assuré',
          ],
          btnText: 'Demander une aide ménagère',
          seoSlug: 'unterhaltsreinigung-biel-bienne',
          seoLinkText: 'En savoir plus sur l’entretien courant à Bienne',
        },
      ],
      individualCta: {
        title: 'Demande personnalisée',
        desc: 'Message direct, souhaits particuliers ou questions personnelles sans formulaire',
        btnText: 'Nous contacter',
        subLinkText: 'Conseil personnalisé & contact',
      },
    },
    calculator: {
      eyebrow: 'Estimation immédiate',
      title: 'Calculateur de prix indicatif pour la Suisse',
      subtitle: 'Estimez en quelques clics un tarif réaliste pour toutes nos prestations.',
      typeLabel: 'Type de service :',
      categories: {
        reinigung: {
          tabLabel: 'Nettoyage fin de bail',
          s1Title: 'Nombre de pièces :',
          s1Ticks: ['1 pièce', '2.5', '3.5', '4.5', '6+ pièces'],
          s2Title: 'Surface (env. m²) :',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Ascenseur disponible',
          opt2Label: 'Balcon / Cave inclus',
          unitLabel: 'Prix indicatif dès',
        },
        umzug: {
          tabLabel: 'Déménagement',
          s1Title: 'Nombre de pièces :',
          s1Ticks: ['1 pièce', '2.5', '3.5', '4.5', '6+ pièces'],
          s2Title: 'Surface (env. m²) :',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Ascenseur disponible',
          opt2Label: 'Montage / démontage meubles',
          unitLabel: 'Prix indicatif dès',
        },
        kombi: {
          tabLabel: 'Duo (Rabais)',
          s1Title: 'Nombre de pièces :',
          s1Ticks: ['1 pièce', '2.5', '3.5', '4.5', '6+ pièces'],
          s2Title: 'Surface (env. m²) :',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Ascenseur disponible',
          opt2Label: 'Balcon / Cave inclus',
          unitLabel: 'Prix Duo dès',
        },
        entsorgung: {
          tabLabel: 'Débarras',
          s1Title: 'Volume à débarrasser (m³) :',
          s1Ticks: ['1 m³', '5 m³', '10 m³', '15 m³', '20 m³'],
          s2Title: 'Étage :',
          s2Ticks: ['RDC', '1er', '2e', '4e', '6e'],
          opt1Label: 'Ascenseur disponible',
          opt2Label: 'Remise balayée',
          unitLabel: 'Prix indicatif dès',
        },
        hauswartung: {
          tabLabel: 'Conciergerie',
          s1Title: 'Unités d’habitation :',
          s1Ticks: ['2 u.', '6 u.', '12 u.', '18 u.', '24 u.'],
          s2Title: 'Passages par mois :',
          s2Ticks: ['1x', '2x', '4x (hebd.)', '6x', '8x'],
          opt1Label: 'Entretien jardin & extérieurs',
          opt2Label: 'Service hivernal & piquet',
          unitLabel: 'Forfait mensuel dès',
        },
        haushalt: {
          tabLabel: 'Aide ménagère',
          s1Title: 'Durée (heures) :',
          s1Ticks: ['3 h', '4.5 h', '6 h', '7 h', '8 h'],
          s2Title: 'Fréquence par mois :',
          s2Ticks: ['1x (ponctuel)', '2x (14 j.)', '3x', '4x (hebd.)'],
          opt1Label: 'Fenêtres / appareils (+1 h)',
          opt2Label: 'Avec repassage (+1 h)',
          unitLabel: 'Tarif par intervention dès',
        },
      },
      rightBadge: 'Valeur indicative suisse sans engagement',
      check1: 'Visite préalable gratuite sur demande',
      check2: 'Aucun frais de déplacement caché',
      check3: 'Offre à prix fixe sous 24h',
      ctaBtn: 'SÉCURISER CETTE ESTIMATION EN DEVIS',
      roomUnit: 'pièces',
      sqmUnit: 'm²',
      cubicUnit: 'm³',
      unitsLabel: 'unités',
      perMonthSuffix: 'x / mois',
      hoursUnit: 'h',
      groundFloor: 'Rez-de-chaussée',
      floorSuffix: 'e étage',
      monthSuffix: ' / mois',
      visitSuffix: ' / visite',
      freqLabels: {
        1: 'Ponctuel',
        2: 'Toutes les 2 semaines',
        3: '3x par mois',
        4: 'Hebdomadaire',
      },
      notes: {
        reinigung: 'Incl. nettoyage de remise approfondi & promesse qualité',
        umzug: 'Incl. équipe, camion & assurance transport',
        kombiPrefix: 'Avantage Duo : vous économisez env. CHF ',
        entsorgung: 'Incl. transport, recyclage & taxes de déchetterie',
        hauswartung: 'Cages d’escalier, technique & entretien régulier',
        haushaltRatePrefix: 'Tarif : CHF ',
        haushaltRateSuffix: '.–/h · Déclaré & assuré',
      },
    },
    regions: {
      eyebrow: 'Équipes locales',
      title: 'Actifs dans 16 cantons et régions de Suisse',
      subtitle: 'Trouvez directement votre interlocuteur régional pour le déménagement et le nettoyage.',
      searchPlaceholder: 'Rechercher un canton ou une ville (ex. Berne, Zurich, Bâle...)',
      cards: [
        { queryCity: '2504 Biel/Bienne', name: 'Biel/Bienne & Seeland', desc: 'Siège principal · Bienne, Nidau, Lyss, Brügg', highlight: true },
        { queryCity: '3000 Bern', name: 'Canton de Berne', desc: 'Berne, Thoune, Berthoud, Langenthal' },
        { queryCity: '8000 Zürich', name: 'Canton de Zurich', desc: 'Zurich, Winterthour, Uster, Dietikon' },
        { queryCity: '4000 Basel', name: 'Canton de Bâle', desc: 'Bâle-Ville, Allschwil, Riehen, Binningen' },
        { queryCity: '5000 Aarau', name: 'Canton d’Argovie', desc: 'Aarau, Baden, Wettingen, Brugg' },
        { queryCity: '4500 Solothurn', name: 'Canton de Soleure', desc: 'Soleure, Olten, Granges, Zuchwil' },
        { queryCity: '6000 Luzern', name: 'Canton de Lucerne', desc: 'Lucerne, Emmen, Kriens, Horw' },
        { queryCity: '6300 Zug', name: 'Canton de Zoug', desc: 'Zoug, Baar, Cham, Hünenberg' },
      ],
      fallbackPrefix: 'Votre région ne figure pas ici ? Nous intervenons partout en Suisse.',
      fallbackLink: 'Appeler : +41 78 215 80 30',
    },
    bottomBanner: {
      badge: 'Disponible rapidement & avec souplesse',
      title: 'Prêt pour un déménagement serein sans souci ?',
      subtitle: 'Demandez dès maintenant votre devis gratuit ou appelez-nous directement. Notre équipe à Bienne se réjouit de vous aider !',
      calcBtn: 'Calculer une offre gratuite',
      contactBtn: 'Nous contacter',
    },
    liveToast: {
      dismissLabel: 'Fermer la notification',
      items: [
        { time: 'Il y a 3 minutes', city: 'Biel/Bienne (BE)', msg: 'Nouvelle offre Duo (Déménagement & Nettoyage) demandée' },
        { time: 'Il y a 9 minutes', city: 'Berne (BE)', msg: 'Devis pour nettoyage de fin de bail demandé' },
        { time: 'Il y a 16 minutes', city: 'Soleure (SO)', msg: 'Devis déménagement privé (4.5 pièces) demandé' },
        { time: 'Il y a 24 minutes', city: 'Nidau (BE)', msg: 'Nettoyage final avec accompagnement demandé' },
        { time: 'Il y a 35 minutes', city: 'Zurich (ZH)', msg: 'Offre combinée (Déménagement & Nettoyage) demandée' },
        { time: 'Il y a 48 minutes', city: 'Lyss (BE)', msg: 'Débarras cave & meubles demandé' },
        { time: 'Il y a 57 minutes', city: 'Aarberg (BE)', msg: 'Nettoyage de fin de bail qualité certifiée demandé' },
      ],
    },
  },
  it: {
    hero: {
      topBadge: 'Azienda svizzera certificata • Gratuito & senza impegno',
      title: 'Pulizie professionali, traslochi, trasporti & portineria',
      sealLines: ['QUALITÀ', 'SVIZZERA', 'CERTIFICATA'],
      subtitle:
        'Affidabilità da un’unica fonte con lavoro di qualità garantito. Scegliete il servizio desiderato e richiedete un preventivo senza impegno.',
      wizardTitle: 'SCEGLI IL SERVIZIO',
      wizardTimeBadge: 'Prezzo fisso in 60 sec.',
      wizardCards: [
        {
          id: 'combo',
          title: 'Offerta Combinata',
          badge: '-25% Bestseller',
          desc: 'Trasloco & pulizia perfettamente coordinati',
          featured: true,
        },
        {
          id: 'cleaning',
          title: 'Pulizia di fine locazione',
          badge: 'Qualità',
          desc: 'Pulizia accurata & consegna senza pensieri',
        },
        {
          id: 'moving',
          title: 'Trasloco & Trasporto',
          badge: 'Assicurato',
          desc: 'Traslochi privati, aziendali & speciali',
        },
        {
          id: 'disposal',
          title: 'Sgombero & Smaltimento',
          badge: 'Ecologico',
          desc: 'Appartamenti, cantine & mobili ingombranti',
        },
        {
          id: 'facility',
          title: 'Portineria',
          badge: 'Immobili',
          desc: 'Manutenzione stabili & cura delle aree comuni',
        },
        {
          id: 'household',
          title: 'Aiuto domestico',
          badge: 'Discreto',
          desc: 'Pulizia regolare privata & assistenza',
        },
      ],
      trustHeadline:
        'Ricevete gratuitamente e senza impegno preventivi su misura da specialisti svizzeri qualificati della vostra regione.',
      trustCheck1: 'Gratuito & senza impegno',
      trustCheck2: 'Qualità del lavoro garantita',
      trustCheck3: 'Professionisti verificati',
      whatsappQuick: 'Richiesta rapida su WhatsApp',
      ratingCount: 'recensioni Google',
      locationLabel: 'Biel/Bienne & tutta la Svizzera',
    },
    trustStrip: [
      { title: 'Qualità garantita', desc: 'Esecuzione accurata e professionale sul posto' },
      { title: 'Prezzi fissi chiari', desc: 'Preventivi trasparenti senza sorprese' },
      { title: 'Flessibili in tutta la Svizzera', desc: 'Appuntamenti rapidi in 16 cantoni' },
      { title: 'Pienamente assicurati', desc: 'Responsabilità civile svizzera inclusa' },
    ],
    reviews: {
      verifiedBadge: 'Verificato',
      countNote: 'recensioni autentiche su Google',
      subtitle: 'Profilo Google aziendale ufficiale di SwissCleanMove (Biel/Bienne)',
      writeReviewBtn: 'Scrivi una recensione su Google',
      verifiedCustomer: 'Cliente verificato',
      recentVerifiedCustomer: 'Di recente · Cliente verificato',
      cardTags: ['Consegna appartamento accurata', 'Esecuzione impeccabile', 'Pulizia di trasloco perfetta'],
    },
    catalog: {
      eyebrow: 'Catalogo ufficiale dei servizi',
      title: 'Per quale servizio desiderate un preventivo?',
      subtitle: 'Cliccate direttamente su un servizio per aprire il modulo di richiesta dedicato.',
      tabs: {
        all: 'Tutti i servizi (6)',
        cleaning: 'Pulizie & Consegna (2)',
        moving: 'Trasloco & Combo (2)',
        facility: 'Immobili & Sgomberi (2)',
      },
      cards: [
        {
          id: 'cleaning',
          category: 'cleaning',
          badge: 'Lavoro accurato',
          title: 'Pulizia',
          desc: 'Pulizia di trasloco e di fine locazione per appartamenti e case con presenza alla consegna.',
          bullets: [
            'Presenza alla consegna dell’appartamento',
            'Esecuzione accurata con promessa di qualità',
            'Cucina, bagni, finestre & lamelle',
          ],
          btnText: 'Richiedi preventivo pulizia',
          seoSlug: 'reinigungsfirma-biel-bienne',
          seoLinkText: 'Scopri di più sulle pulizie a Bienne',
        },
        {
          id: 'moving',
          category: 'moving',
          badge: 'Sicuro & Puntuale',
          title: 'Trasloco & Trasporto',
          desc: 'Traslochi privati, aziendali e trasporto mobili professionali a Biel/Bienne e in tutta la Svizzera.',
          bullets: [
            'Squadre da 2 a 4 traslocatori con furgone',
            'Smontaggio e montaggio di armadi e letti',
            'Assicurazione svizzera sul trasporto inclusa',
          ],
          btnText: 'Richiedi preventivo trasloco',
          seoSlug: 'umzugsfirma-biel-bienne',
          seoLinkText: 'Scopri di più sui traslochi a Bienne',
        },
        {
          id: 'combo',
          category: 'moving',
          badge: 'Risparmio Combo',
          title: 'Combo (Trasloco & Pulizia)',
          desc: 'Trasloco e pulizia finale di alta qualità perfettamente coordinati: zero stress da un unico partner.',
          bullets: [
            'Fino al 25% di risparmio combinato',
            'Passaggio fluido dall’uscita alla consegna',
            'Qualità garantita in ogni fase',
          ],
          btnText: 'Richiedi offerta Combo',
          featured: true,
          featuredRibbon: 'Bestseller -25%',
          seoSlug: 'free-offer',
          seoLinkText: 'Scopri l’offerta combinata & vantaggi',
        },
        {
          id: 'disposal',
          category: 'facility',
          badge: 'Ecologico',
          title: 'Smaltimento & Sgombero',
          desc: 'Smaltimento professionale di mobili, ingombranti, sgomberi di cantine, solai e appartamenti.',
          bullets: [
            'Smaltimento secondo norme ambientali svizzere',
            'Sgombero completo di cantine & solai',
            'Tariffa trasparente al m³ o prezzo fisso',
          ],
          btnText: 'Richiedi sgombero',
          seoSlug: 'entsorgung-biel-bienne',
          seoLinkText: 'Scopri di più su smaltimento a Bienne',
        },
        {
          id: 'facility',
          category: 'facility',
          badge: 'Servizio immobili',
          title: 'Portineria & Manutenzione',
          desc: 'Gestione affidabile di immobili, pulizia regolare vani scale e manutenzione tecnica.',
          bullets: [
            'Pulizia regolare delle scale',
            'Manutenzione tecnica & pronto intervento',
            'Cura del giardino & aree esterne',
          ],
          btnText: 'Richiedi portineria',
          seoSlug: 'hauswartung-biel-bienne',
          seoLinkText: 'Scopri di più sulla portineria a Bienne',
        },
        {
          id: 'household',
          category: 'cleaning',
          badge: 'Economia domestica',
          title: 'Aiuto domestico',
          desc: 'Pulizia regolare dell’abitazione, stireria e supporto quotidiano con personale fisso di fiducia.',
          bullets: [
            'Ritmo settimanale o bisettimanale',
            'Personale fisso di massima fiducia',
            'Completamente in regola & assicurato',
          ],
          btnText: 'Richiedi aiuto domestico',
          seoSlug: 'unterhaltsreinigung-biel-bienne',
          seoLinkText: 'Scopri di più sulle pulizie ordinarie',
        },
      ],
      individualCta: {
        title: 'Richiesta individuale',
        desc: 'Messaggio diretto, richieste speciali o domande personali senza compilare lunghi moduli',
        btnText: 'Contattaci',
        subLinkText: 'Consulenza personale & contatti',
      },
    },
    calculator: {
      eyebrow: 'Orientamento immediato',
      title: 'Calcolatore di prezzo indicativo per la Svizzera',
      subtitle: 'Stimate in pochi clic un valore realistico per tutti i nostri servizi.',
      typeLabel: 'Tipo di servizio:',
      categories: {
        reinigung: {
          tabLabel: 'Pulizia fine locazione',
          s1Title: 'Numero di locali:',
          s1Ticks: ['1 loc.', '2.5', '3.5', '4.5', '6+ loc.'],
          s2Title: 'Superficie (ca. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Ascensore presente',
          opt2Label: 'Balcone / Cantina incl.',
          unitLabel: 'Prezzo indicativo da',
        },
        umzug: {
          tabLabel: 'Trasloco & Trasporto',
          s1Title: 'Numero di locali:',
          s1Ticks: ['1 loc.', '2.5', '3.5', '4.5', '6+ loc.'],
          s2Title: 'Superficie (ca. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Ascensore presente',
          opt2Label: 'Montaggio / smontaggio mobili',
          unitLabel: 'Prezzo indicativo da',
        },
        kombi: {
          tabLabel: 'Combo (Sconto)',
          s1Title: 'Numero di locali:',
          s1Ticks: ['1 loc.', '2.5', '3.5', '4.5', '6+ loc.'],
          s2Title: 'Superficie (ca. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Ascensore presente',
          opt2Label: 'Balcone / Cantina incl.',
          unitLabel: 'Prezzo Combo stimato da',
        },
        entsorgung: {
          tabLabel: 'Smaltimento',
          s1Title: 'Volume stimato (m³):',
          s1Ticks: ['1 m³', '5 m³', '10 m³', '15 m³', '20 m³'],
          s2Title: 'Piano:',
          s2Ticks: ['PT', '1° P.', '2° P.', '4° P.', '6° P.'],
          opt1Label: 'Ascensore presente',
          opt2Label: 'Consegna spazzata',
          unitLabel: 'Prezzo indicativo da',
        },
        hauswartung: {
          tabLabel: 'Portineria',
          s1Title: 'Unità abitative:',
          s1Ticks: ['2 u.', '6 u.', '12 u.', '18 u.', '24 u.'],
          s2Title: 'Interventi al mese:',
          s2Ticks: ['1x', '2x', '4x (sett.)', '6x', '8x'],
          opt1Label: 'Cura giardino & esterni',
          opt2Label: 'Servizio invernale & picchetto',
          unitLabel: 'Forfait mensile da',
        },
        haushalt: {
          tabLabel: 'Aiuto domestico',
          s1Title: 'Durata (ore):',
          s1Ticks: ['3 h', '4.5 h', '6 h', '7 h', '8 h'],
          s2Title: 'Frequenza mensile:',
          s2Ticks: ['1x (una tantum)', '2x (14 gg)', '3x', '4x (sett.)'],
          opt1Label: 'Incl. finestre / elettrodomestici (+1h)',
          opt2Label: 'Con stireria (+1h)',
          unitLabel: 'Prezzo per intervento da',
        },
      },
      rightBadge: 'Stima indicativa svizzera senza impegno',
      check1: 'Sopralluogo gratuito su richiesta',
      check2: 'Nessun costo nascosto di trasferta',
      check3: 'Preventivo vincolante a prezzo fisso in 24h',
      ctaBtn: 'BLOCCA QUESTO PREZZO COME PREVENTIVO',
      roomUnit: 'locali',
      sqmUnit: 'm²',
      cubicUnit: 'm³',
      unitsLabel: 'unità',
      perMonthSuffix: 'x / mese',
      hoursUnit: 'ore',
      groundFloor: 'Piano terra',
      floorSuffix: '° piano',
      monthSuffix: ' / mese',
      visitSuffix: ' / intervento',
      freqLabels: {
        1: 'Una tantum',
        2: 'Ogni 2 settimane',
        3: '3x al mese',
        4: 'Settimanale',
      },
      notes: {
        reinigung: 'Incl. pulizia accurata di consegna & promessa qualità',
        umzug: 'Incl. squadra, furgone & assicurazione trasporto',
        kombiPrefix: 'Vantaggio Combo: risparmi circa CHF ',
        entsorgung: 'Incl. trasporto, riciclaggio & tasse ecocentro',
        hauswartung: 'Scale, tecnica & manutenzione regolare stabili',
        haushaltRatePrefix: 'Tariffa: CHF ',
        haushaltRateSuffix: '.–/ora · Regolare & assicurato',
      },
    },
    regions: {
      eyebrow: 'Team locali',
      title: 'Attivi in 16 cantoni e regioni della Svizzera',
      subtitle: 'Trovate subito il vostro referente regionale per trasloco e pulizie.',
      searchPlaceholder: 'Cerca cantone o città (es. Berna, Zurigo, Basilea...)',
      cards: [
        { queryCity: '2504 Biel/Bienne', name: 'Biel/Bienne & Seeland', desc: 'Sede principale · Bienne, Nidau, Lyss, Brügg', highlight: true },
        { queryCity: '3000 Bern', name: 'Canton Berna', desc: 'Berna, Thun, Burgdorf, Langenthal' },
        { queryCity: '8000 Zürich', name: 'Canton Zurigo', desc: 'Zurigo, Winterthur, Uster, Dietikon' },
        { queryCity: '4000 Basel', name: 'Canton Basilea', desc: 'Basilea Città, Allschwil, Riehen, Binningen' },
        { queryCity: '5000 Aarau', name: 'Canton Argovia', desc: 'Aarau, Baden, Wettingen, Brugg' },
        { queryCity: '4500 Solothurn', name: 'Canton Soletta', desc: 'Soletta, Olten, Grenchen, Zuchwil' },
        { queryCity: '6000 Luzern', name: 'Canton Lucerna', desc: 'Lucerna, Emmen, Kriens, Horw' },
        { queryCity: '6300 Zug', name: 'Canton Zugo', desc: 'Zugo, Baar, Cham, Hünenberg' },
      ],
      fallbackPrefix: 'La tua regione non è elencata? Siamo attivi in tutta la Svizzera.',
      fallbackLink: 'Chiama ora: +41 78 215 80 30',
    },
    bottomBanner: {
      badge: 'Disponibili in modo rapido e flessibile',
      title: 'Pronti per un trasloco rilassato senza preoccupazioni?',
      subtitle: 'Richiedete subito il vostro preventivo gratuito o chiamateci direttamente. Il nostro team di Biel/Bienne vi aiuta volentieri!',
      calcBtn: 'Calcola offerta gratuita',
      contactBtn: 'Contattaci',
    },
    liveToast: {
      dismissLabel: 'Chiudi notifica',
      items: [
        { time: '3 minuti fa', city: 'Biel/Bienne (BE)', msg: 'Nuova offerta Combo (Trasloco & Pulizia) richiesta' },
        { time: '9 minuti fa', city: 'Berna (BE)', msg: 'Preventivo per pulizia di trasloco richiesto' },
        { time: '16 minuti fa', city: 'Soletta (SO)', msg: 'Trasloco privato (4.5 locali) richiesto' },
        { time: '24 minuti fa', city: 'Nidau (BE)', msg: 'Pulizia finale con consegna richiesta' },
        { time: '35 minuti fa', city: 'Zurigo (ZH)', msg: 'Offerta combinata (Trasloco & Pulizia) richiesta' },
        { time: '48 minuti fa', city: 'Lyss (BE)', msg: 'Sgombero cantina e mobili richiesto' },
        { time: '57 minuti fa', city: 'Aarberg (BE)', msg: 'Pulizia finale qualità garantita richiesta' },
      ],
    },
  },
  en: {
    hero: {
      topBadge: 'Certified Swiss Specialist • Free & Non-Binding',
      title: 'Professional Cleaning, Moves, Transport & Facility Maintenance',
      sealLines: ['CERTIFIED', 'SWISS', 'QUALITY'],
      subtitle:
        'Reliable single-source service with guaranteed workmanship. Choose your required service and request your non-binding quote.',
      wizardTitle: 'CHOOSE SERVICE',
      wizardTimeBadge: 'Fixed price in 60 sec.',
      wizardCards: [
        {
          id: 'combo',
          title: 'Combo Package',
          badge: '-25% Bestseller',
          desc: 'Moving & cleaning seamlessly coordinated',
          featured: true,
        },
        {
          id: 'cleaning',
          title: 'End-of-Lease Cleaning',
          badge: 'Quality',
          desc: 'Thorough execution & careful handover',
        },
        {
          id: 'moving',
          title: 'Moving & Transport',
          badge: 'Insured',
          desc: 'Private, commercial & special transports',
        },
        {
          id: 'disposal',
          title: 'Clearance & Disposal',
          badge: 'Eco-friendly',
          desc: 'Apartment clearance, cellars & bulky items',
        },
        {
          id: 'facility',
          title: 'Property Maintenance',
          badge: 'Properties',
          desc: 'Building upkeep & caretaker services',
        },
        {
          id: 'household',
          title: 'Household Help',
          badge: 'Discreet',
          desc: 'Regular private cleaning & home support',
        },
      ],
      trustHeadline:
        'Receive free, non-binding tailored quotes from vetted Swiss specialists in your region.',
      trustCheck1: 'Free & non-binding',
      trustCheck2: 'Guaranteed quality',
      trustCheck3: 'Vetted professionals',
      whatsappQuick: 'Quick inquiry via WhatsApp',
      ratingCount: 'Google Reviews',
      locationLabel: 'Biel/Bienne & all of Switzerland',
    },
    trustStrip: [
      { title: 'Guaranteed Workmanship', desc: 'Thorough & professional execution on site' },
      { title: 'Clear Fixed-Price Offers', desc: 'Transparent rates with zero surprises' },
      { title: 'Flexible Across Switzerland', desc: 'Fast appointments in 16 cantons' },
      { title: 'Fully Insured', desc: 'Swiss commercial liability coverage included' },
    ],
    reviews: {
      verifiedBadge: 'Verified',
      countNote: 'real customer reviews on Google',
      subtitle: 'Official Google Business Profile of SwissCleanMove (Biel/Bienne)',
      writeReviewBtn: 'Write a review on Google',
      verifiedCustomer: 'Verified Customer',
      recentVerifiedCustomer: 'Recently · Verified Customer',
      cardTags: ['Careful key handover', 'Impeccable execution', 'Spotless move-out clean'],
    },
    catalog: {
      eyebrow: 'Official Service Catalog',
      title: 'What do you need a quote for?',
      subtitle: 'Click directly on a service below to jump straight to the tailored quote form.',
      tabs: {
        all: 'All Services (6)',
        cleaning: 'Cleaning & Handover (2)',
        moving: 'Moving & Combo (2)',
        facility: 'Facility & Disposal (2)',
      },
      cards: [
        {
          id: 'cleaning',
          category: 'cleaning',
          badge: 'Thorough Work',
          title: 'Cleaning',
          desc: 'Move-out and final cleaning for apartments & houses with personal handover attendance on site.',
          bullets: [
            'Accompaniment at apartment handover',
            'Thorough clean backed by quality promise',
            'Kitchen, bathrooms, windows & blinds',
          ],
          btnText: 'Request Cleaning Quote',
          seoSlug: 'reinigungsfirma-biel-bienne',
          seoLinkText: 'Read more about Cleaning in Biel/Bienne',
        },
        {
          id: 'moving',
          category: 'moving',
          badge: 'Safe & Punctual',
          title: 'Moving & Transport',
          desc: 'Professional private moves, office relocations, and furniture transport in Biel/Bienne and across Switzerland.',
          bullets: [
            '2 to 4-person moving crews with truck',
            'Disassembly & reassembly of wardrobes & beds',
            'Swiss transport insurance included',
          ],
          btnText: 'Request Moving Quote',
          seoSlug: 'umzugsfirma-biel-bienne',
          seoLinkText: 'Read more about Moving in Biel/Bienne',
        },
        {
          id: 'combo',
          category: 'moving',
          badge: 'Combo Savings',
          title: 'Combo (Moving & Cleaning)',
          desc: 'Moving and certified end-of-lease cleaning perfectly coordinated — stress-free from a single provider.',
          bullets: [
            'Save up to 25% with the combo package',
            'Seamless transition from move-out to handover',
            'Guaranteed quality at every step',
          ],
          btnText: 'Request Combo Quote',
          featured: true,
          featuredRibbon: 'Bestseller -25%',
          seoSlug: 'free-offer',
          seoLinkText: 'Explore Combo Offer & Savings',
        },
        {
          id: 'disposal',
          category: 'facility',
          badge: 'Eco-compliant',
          title: 'Clearance & Disposal',
          desc: 'Proper furniture disposal, bulky waste, cellar, attic, and apartment clearances handed over broom-clean.',
          bullets: [
            'Disposal per Swiss environmental standards',
            'Broom-clean clearance of cellars & attics',
            'Fair billing by m³ or fixed price',
          ],
          btnText: 'Request Disposal Quote',
          seoSlug: 'entsorgung-biel-bienne',
          seoLinkText: 'Read more about Disposal in Biel/Bienne',
        },
        {
          id: 'facility',
          category: 'facility',
          badge: 'Property Care',
          title: 'Facility & Building Maintenance',
          desc: 'Reliable property caretaking, regular stairwell cleaning, and technical building maintenance.',
          bullets: [
            'Regular stairwell & common-area cleaning',
            'Technical upkeep & 24/7 emergency standby',
            'Garden care & outdoor maintenance',
          ],
          btnText: 'Request Facility Quote',
          seoSlug: 'hauswartung-biel-bienne',
          seoLinkText: 'Read more about Facility Maintenance',
        },
        {
          id: 'household',
          category: 'cleaning',
          badge: 'Private Homes',
          title: 'Household Help',
          desc: 'Regular apartment cleaning, ironing service, and everyday support with dedicated, trustworthy staff.',
          bullets: [
            'Weekly or bi-weekly schedule',
            'Consistent, trustworthy cleaner',
            'Fully legal, declared & insured',
          ],
          btnText: 'Request Household Help',
          seoSlug: 'unterhaltsreinigung-biel-bienne',
          seoLinkText: 'Read more about Maintenance Cleaning',
        },
      ],
      individualCta: {
        title: 'Individual Inquiry',
        desc: 'Direct message, custom requests, or personal questions without filling a full form',
        btnText: 'Contact Us',
        subLinkText: 'Personal consultation & contact',
      },
    },
    calculator: {
      eyebrow: 'Instant Estimate',
      title: 'Interactive Swiss Price Calculator',
      subtitle: 'Get a realistic ballpark estimate for all our services in just a few clicks.',
      typeLabel: 'Service Type:',
      categories: {
        reinigung: {
          tabLabel: 'End-of-Lease Clean',
          s1Title: 'Number of Rooms:',
          s1Ticks: ['1 Room', '2.5', '3.5', '4.5', '6+ Rooms'],
          s2Title: 'Living Area (approx. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Elevator available',
          opt2Label: 'Balcony / Cellar incl.',
          unitLabel: 'Estimated price from',
        },
        umzug: {
          tabLabel: 'Moving & Transport',
          s1Title: 'Number of Rooms:',
          s1Ticks: ['1 Room', '2.5', '3.5', '4.5', '6+ Rooms'],
          s2Title: 'Living Area (approx. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Elevator available',
          opt2Label: 'Furniture disassembly / assembly',
          unitLabel: 'Estimated price from',
        },
        kombi: {
          tabLabel: 'Combo (Discount)',
          s1Title: 'Number of Rooms:',
          s1Ticks: ['1 Room', '2.5', '3.5', '4.5', '6+ Rooms'],
          s2Title: 'Living Area (approx. m²):',
          s2Ticks: ['30 m²', '80 m²', '120 m²', '160 m²', '220+ m²'],
          opt1Label: 'Elevator available',
          opt2Label: 'Balcony / Cellar incl.',
          unitLabel: 'Estimated Combo price from',
        },
        entsorgung: {
          tabLabel: 'Disposal & Clearance',
          s1Title: 'Estimated Volume (m³):',
          s1Ticks: ['1 m³', '5 m³', '10 m³', '15 m³', '20 m³'],
          s2Title: 'Floor Level:',
          s2Ticks: ['GF', '1st', '2nd', '4th', '6th'],
          opt1Label: 'Elevator available',
          opt2Label: 'Broom-clean handover',
          unitLabel: 'Estimated price from',
        },
        hauswartung: {
          tabLabel: 'Facility Care',
          s1Title: 'Residential Units:',
          s1Ticks: ['2 units', '6 units', '12 units', '18 units', '24 units'],
          s2Title: 'Visits per Month:',
          s2Ticks: ['1x', '2x', '4x (weekly)', '6x', '8x'],
          opt1Label: 'Garden & outdoor upkeep',
          opt2Label: 'Winter service & standby',
          unitLabel: 'Estimated monthly rate from',
        },
        haushalt: {
          tabLabel: 'Household Help',
          s1Title: 'Duration (Hours):',
          s1Ticks: ['3 hrs', '4.5 hrs', '6 hrs', '7 hrs', '8 hrs'],
          s2Title: 'Frequency per Month:',
          s2Ticks: ['1x (once)', '2x (biweekly)', '3x', '4x (weekly)'],
          opt1Label: 'Incl. windows / appliances (+1 hr)',
          opt2Label: 'With ironing service (+1 hr)',
          unitLabel: 'Estimated per visit from',
        },
      },
      rightBadge: 'Non-binding Swiss guideline estimate',
      check1: 'Free on-site viewing on request',
      check2: 'No hidden travel charges',
      check3: 'Binding fixed-price offer within 24h',
      ctaBtn: 'LOCK IN THIS ESTIMATE AS A QUOTE',
      roomUnit: 'Rooms',
      sqmUnit: 'm²',
      cubicUnit: 'm³',
      unitsLabel: 'Units',
      perMonthSuffix: 'x / month',
      hoursUnit: 'hrs',
      groundFloor: 'Ground floor',
      floorSuffix: 'F',
      monthSuffix: ' / mo.',
      visitSuffix: ' / visit',
      freqLabels: {
        1: 'One-time',
        2: 'Bi-weekly',
        3: '3x per month',
        4: 'Weekly',
      },
      notes: {
        reinigung: 'Incl. thorough handover clean & quality promise',
        umzug: 'Incl. crew, truck & transport insurance',
        kombiPrefix: 'Combo benefit: save approx. CHF ',
        entsorgung: 'Incl. transport, recycling & disposal fees',
        hauswartung: 'Stairwells, building systems & regular upkeep',
        haushaltRatePrefix: 'Rate: CHF ',
        haushaltRateSuffix: '.–/hr · Legal & insured',
      },
    },
    regions: {
      eyebrow: 'Local Teams',
      title: 'Active across 16 Swiss Cantons & Regions',
      subtitle: 'Find your local moving and cleaning contact directly.',
      searchPlaceholder: 'Search canton or city (e.g. Bern, Zurich, Basel, Lyss...)',
      cards: [
        { queryCity: '2504 Biel/Bienne', name: 'Biel/Bienne & Seeland', desc: 'Headquarters · Biel, Nidau, Lyss, Brügg', highlight: true },
        { queryCity: '3000 Bern', name: 'Canton Bern', desc: 'Bern, Thun, Burgdorf, Langenthal' },
        { queryCity: '8000 Zürich', name: 'Canton Zurich', desc: 'Zurich, Winterthur, Uster, Dietikon' },
        { queryCity: '4000 Basel', name: 'Canton Basel', desc: 'Basel-Stadt, Allschwil, Riehen, Binningen' },
        { queryCity: '5000 Aarau', name: 'Canton Aargau', desc: 'Aarau, Baden, Wettingen, Brugg' },
        { queryCity: '4500 Solothurn', name: 'Canton Solothurn', desc: 'Solothurn, Olten, Grenchen, Zuchwil' },
        { queryCity: '6000 Luzern', name: 'Canton Lucerne', desc: 'Lucerne, Emmen, Kriens, Horw' },
        { queryCity: '6300 Zug', name: 'Canton Zug', desc: 'Zug, Baar, Cham, Hünenberg' },
      ],
      fallbackPrefix: 'Region not listed? We operate throughout Switzerland.',
      fallbackLink: 'Call us: +41 78 215 80 30',
    },
    bottomBanner: {
      badge: 'Fast & Flexible Availability',
      title: 'Ready for a relaxed, worry-free move?',
      subtitle: 'Request your free quote now or call us directly. Our team in Biel/Bienne looks forward to helping you!',
      calcBtn: 'Calculate free quote',
      contactBtn: 'Contact Us',
    },
    liveToast: {
      dismissLabel: 'Close notification',
      items: [
        { time: '3 minutes ago', city: 'Biel/Bienne (BE)', msg: 'New Combo Offer (Moving & Cleaning) requested' },
        { time: '9 minutes ago', city: 'Bern (BE)', msg: 'Top-quality move-out cleaning quote requested' },
        { time: '16 minutes ago', city: 'Solothurn (SO)', msg: 'Private move (4.5 rooms) quote requested' },
        { time: '24 minutes ago', city: 'Nidau (BE)', msg: 'End-of-lease clean with handover support requested' },
        { time: '35 minutes ago', city: 'Zurich (ZH)', msg: 'Combo package (Moving & Cleaning) requested' },
        { time: '48 minutes ago', city: 'Lyss (BE)', msg: 'Cellar & furniture disposal clearance requested' },
        { time: '57 minutes ago', city: 'Aarberg (BE)', msg: 'Certified end-of-lease cleaning quote requested' },
      ],
    },
  },
};
