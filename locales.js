// Russian page copy is read from the HTML.
const translations={
  ru:{
    language:'Выбрать язык',
    form:{
      subject:'Заявка на проект — Montana Studio',
      type:'Тип сайта',
      greeting:name=>'Привет, '+name+', что думаешь об этом?',
      empty:'Расскажите немного о проекте перед отправкой.',
      sending:'Отправляем…',shared:'Заявка принята. Ответим на ваш email.',
      fallback:'Отправка не подтверждена. Отправьте письмо на the.montana.studio@gmail.com.',
      copied:'Текст скопирован. Вставьте его в сообщение.',
      manual:'Скопируйте выделенный текст вручную.'
    }
  },
  en:{
    language:'Choose language',
    title:'Montana Studio — Web design and development',
    nav:['Work','Services','Team','How we work'],discuss:'Discuss a project　↓',
    explorer:'A singer in a purple jacket holding a microphone and a man in an ivory suit stand back to back',
    hello:'Hi!',speech:'A website should make you feel something, not just list services. That’s the kind we build.',
    tagline:['Web studio','Web design and development','for businesses'],
    strip:['Web design','Development','Animation','Online stores','UX/UI','Landing pages'],
    work:'Our work',carousel:'Carousel',previous:'Previous project',next:'Next project',
    visit:'Visit website ↗',details:'About the project',
    projects:[
      ['Company website and online store · Montenegro','Visit Pool Life — a villa pool at dusk',
       'Pool Life builds and maintains swimming pools in Montenegro. Pool owners can book a service or browse the catalogue for pumps, filters and pool care products.',
       'The site is available in Montenegrin, English and Russian for local and international customers.'],
      ['Platform for Amazon sellers and Shopify stores','Visit Onlihub — an online store’s warehouse',
       'Onlihub helps Amazon sellers sell excess stock through Shopify stores. Amazon ships the orders directly, so sellers don’t have to move their inventory.',
       'Visitors can estimate storage costs, explore sales examples and choose the right terms for their store.'],
      ['Website for a platform that manages multiple companies','Visit BOSS — a business management platform',
       'BOSS brings key figures from several companies into one dashboard. Managers can compare revenue and expenses, review team tasks and track progress towards goals.',
       'An interactive demo on the homepage introduces the platform. Visitors can then compare plans and start a trial.'],
      ['Website for an AI integration service for 1C and BAS','Visit BAS Bridge — sample prompts for an AI assistant',
       'BAS Bridge connects AI assistants to 1C and BAS databases. The homepage shows how to investigate a drop in revenue, identify overdue payments or calculate how much stock to order.',
       'Visitors can check compatibility, review access settings and book a consultation.'],
      ['News aggregator · Feed, trends and search','Visit Pulse — news feed and top stories',
       'Pulse brings together news from multiple sources. The homepage features the day’s top stories, popular articles and a feed of the latest updates.',
       'Readers can browse topics and subtopics, find a specific story and compare coverage across publications.']
    ],
    services:'Services',
    servicesLead:'Pick what you need and we’ll add it to your enquiry.',
    offers:[
      ['Landing pages','We present your product on one page, show examples, answer questions and guide visitors towards an enquiry.','Discuss a landing page'],
      ['Company websites','We connect your services to past projects and help visitors choose a specialist or request a quote.','Discuss a company website'],
      ['Online stores','We design catalogues, filters and product pages. We test every step from search to checkout.','Discuss an online store']
    ],
    team:'Our team',
    teamLead:'Choose who you’d like to work with on your project. It’s optional: you can send an enquiry without choosing.',
    people:[
      {
        name:'Evgeniy',role:'Business architect',action:'Choose Evgeniy',
        slogan:'Turns thin air into a business.',
        story:'From village boy to aristocrat. In 2021, someone told him he’d live by the sea. Now he’s in Budva. Turns out predictions do come true.',
        expertise:'He’ll help you build your website and the business behind it.'
      },
      {
        name:'Ilya',role:'Master networker',action:'Choose Ilya',
        slogan:'He’ll find a client even in a black hole.',
        story:'Russia. Armenia. Montenegro. While everyone else was finding themselves, Ilya found his people and started a business club.',
        expertise:'He knows how to get your project noticed.'
      },
      {
        name:'Rodion',role:'Systems engineer',action:'Choose Rodion',
        slogan:'Automates everything. Even his own life.',
        story:'He escaped the boredom of Moscow for Montenegro. Found peace. Gave up his smartphone. Now he automates other people’s lives.',
        expertise:'He works through every detail so your systems can run without constant attention.'
      }
    ],
    process:'How we work',
    about:'We’re a web studio. We start by asking what visitors need to do on your site. Then we build a prototype, develop a visual style and use motion to draw attention to what matters.',
    faq:[
      ['What do you need to get started?','Tell us about your business, your audience and what you want the site to achieve. Include links to any brand guidelines, photos or websites you like.'],
      ['How does launch work?','We agree on the structure and design, build the pages and add your content. Before launch, we test the mobile layout, forms and links.']
    ],
    start:'Have a project',partner:'Your project partner',change:'Change',unselect:'Remove partner',
    kind:'What kind of website do you need?',kinds:['Landing page','Company website','Online store','Not sure yet'],
    request:'About the project',hint:'What your company does, what the website is for, links to examples.',contact:'Your email',
    label:'Tell us about your project. We’ll reply by email.',
    send:'Send enquiry →',email:'Open email ↗',copy:'Copy text',top:'Back to top ↑',
    form:{
      subject:'Project enquiry — Montana Studio',
      type:'Website type',
      greeting:name=>'Hi '+name+', what do you think about this?',
      empty:'Tell us a little about the project before sending.',
      sending:'Sending…',shared:'Enquiry accepted. We’ll reply by email.',
      fallback:'Submission unconfirmed. Please email the.montana.studio@gmail.com.',
      copied:'Text copied. Paste it into your message.',
      manual:'Copy the selected text manually.'
    }
  },
  me:{
    language:'Izaberite jezik',
    title:'Montana Studio — Dizajn i izrada sajtova',
    nav:['Radovi','Usluge','Tim','Kako radimo'],discuss:'Pričajmo o projektu　↓',
    explorer:'Pjevačica u ljubičastoj jakni s mikrofonom i muškarac u svijetlom odijelu stoje leđima okrenuti jedno drugom',
    hello:'Ćao!',speech:'Sajt treba da probudi emociju, a ne samo da nabroji usluge. Upravo takve pravimo.',
    tagline:['Veb studio','Dizajn i izrada sajtova','za kompanije'],
    strip:['Veb dizajn','Razvoj','Animacija','Onlajn prodavnice','UX/UI','Odredišne stranice'],
    work:'Naši radovi',carousel:'Karusel',previous:'Prethodni projekat',next:'Sljedeći projekat',
    visit:'Otvori sajt ↗',details:'Više o projektu',
    projects:[
      ['Sajt kompanije i onlajn prodavnica · Crna Gora','Otvori Pool Life — bazen ispred vile u sumrak',
       'Pool Life gradi i održava bazene u Crnoj Gori. Vlasnici bazena mogu da zakažu servis ili u katalogu pronađu pumpu, filter ili sredstvo za održavanje vode.',
       'Za domaće i strane klijente sajt je dostupan na crnogorskom, engleskom i ruskom jeziku.'],
      ['Platforma za prodavce na Amazonu i Shopify prodavnice','Otvori Onlihub — skladište onlajn prodavnice',
       'Onlihub pomaže prodavcima na Amazonu da preko Shopify prodavnica prodaju višak robe. Narudžbine se šalju direktno iz Amazonovog skladišta, pa prodavci ne moraju da premještaju zalihe.',
       'Na sajtu mogu da procijene troškove skladištenja, pogledaju primjere prodaje i odaberu uslove saradnje za svoju prodavnicu.'],
      ['Sajt platforme za upravljanje većim brojem kompanija','Otvori BOSS — platforma za upravljanje kompanijama',
       'BOSS prikazuje podatke iz više kompanija na jednoj kontrolnoj tabli. Rukovodioci mogu da uporede prihode i rashode, provjere zadatke tima i prate ostvarenje ciljeva.',
       'Na početnoj stranici posjetioci mogu da isprobaju funkcije platforme, uporede pakete i započnu probni period.'],
      ['Sajt servisa za povezivanje vještačke inteligencije sa sistemima 1C i BAS','Otvori BAS Bridge — primjeri pitanja za AI asistenta',
       'BAS Bridge povezuje AI asistente sa bazama podataka sistema 1C i BAS. Primjeri na početnoj stranici pokazuju kako otkriti uzrok pada prihoda, pronaći dospjele neplaćene račune ili izračunati količinu robe za nabavku.',
       'Korisnici mogu da provjere kompatibilnost sa svojim sistemom, pregledaju podešavanja pristupa i zakažu konsultacije.'],
      ['Agregator vijesti · Najnovije vijesti, trendovi i pretraga','Otvori Pulse — najnovije vijesti i teme dana',
       'Pulse objedinjuje vijesti iz različitih izvora. Na početnoj stranici su najvažniji događaji dana, popularni tekstovi i najnovije objave.',
       'Čitaoci mogu da odaberu temu ili podtemu, pronađu određenu vijest i uporede kako o njoj izvještavaju različiti mediji.']
    ],
    services:'Usluge',
    servicesLead:'Izaberite šta vam treba i dodaćemo to u upit.',
    offers:[
      ['Odredišne stranice','Predstavljamo proizvod na jednoj stranici. Biramo primjere, odgovaramo na pitanja i vodimo posjetioce do slanja upita.','Razgovarajmo o stranici'],
      ['Sajtovi kompanija','Povezujemo usluge sa realizovanim projektima i pomažemo posjetiocima da izaberu stručnjaka ili zatraže ponudu.','Razgovarajmo o sajtu'],
      ['Onlajn prodavnice','Osmišljavamo katalog, filtere i stranice proizvoda. Provjeravamo svaki korak od pretrage do narudžbine.','Razgovarajmo o prodavnici']
    ],
    team:'Naš tim',
    teamLead:'Izaberite s kim želite da radite na projektu. Nije obavezno: upit možete poslati i bez izbora.',
    people:[
      {
        name:'Jevgenij',role:'Poslovni arhitekta',action:'Izaberite Jevgenija',
        slogan:'Od ničega stvara biznis.',
        story:'Od seoskog momka do aristokrate. Još 2021. su mu prorekli život uz more. Sad je u Budvi. Izgleda da se proročanstva ostvaruju.',
        expertise:'Pomoći će vam da izgradite i sajt i biznis zbog kojeg taj sajt postoji.'
      },
      {
        name:'Ilja',role:'Majstor povezivanja',action:'Izaberite Ilju',
        slogan:'Naći će klijenta čak i u crnoj rupi.',
        story:'Rusija. Jermenija. Crna Gora. Dok su drugi tražili sebe, Ilja je našao svoje ljude i pokrenuo poslovni klub.',
        expertise:'Zna kako da se za vaš projekat čuje.'
      },
      {
        name:'Rodion',role:'Sistemski inženjer',action:'Izaberite Rodiona',
        slogan:'Automatizuje sve. Čak i svoj život.',
        story:'Od moskovske dosade pobjegao je u Crnu Goru. Pronašao je mir. Odrekao se pametnog telefona. A drugima automatizuje život.',
        expertise:'Misli na svaki detalj i pravi sisteme koji rade bez vašeg stalnog nadzora.'
      }
    ],
    process:'Kako radimo',
    about:'Mi smo veb studio. Prvo utvrđujemo šta posjetilac treba da uradi na sajtu. Zatim pravimo prototip, osmišljavamo vizuelni stil i koristimo animaciju da istaknemo ono što je važno.',
    faq:[
      ['Šta je potrebno za početak?','Recite nam nešto o kompaniji, publici i cilju sajta. Ako imate vizuelni identitet, fotografije ili primjere sajtova, dodajte linkove u upit.'],
      ['Kako izgleda pokretanje sajta?','Dogovaramo strukturu i dizajn, pravimo stranice i unosimo sadržaj. Prije objave provjeravamo mobilnu verziju, obrasce i linkove.']
    ],
    start:'Imate projekat',partner:'Vaš partner na projektu',change:'Promijeni',unselect:'Ukloni partnera',
    kind:'Kakav sajt vam treba?',kinds:['Odredišna stranica','Sajt kompanije','Onlajn prodavnica','Još ne znam'],
    request:'O projektu',hint:'Čime se kompanija bavi, čemu sajt služi, linkovi do primjera.',contact:'Vaš email',
    label:'Opišite projekat. Odgovorićemo vam mejlom.',
    send:'Pošalji upit →',email:'Otvori e-poštu ↗',copy:'Kopiraj tekst',top:'Na vrh ↑',
    form:{
      subject:'Upit za projekat — Montana Studio',
      type:'Vrsta sajta',
      greeting:name=>'Ćao, '+({Jevgenij:'Jevgenije',Ilja:'Ilja',Rodion:'Rodione'}[name]||name)+', šta misliš o ovome?',
      empty:'Prije slanja napišite nešto o projektu.',
      sending:'Šaljemo…',shared:'Upit je primljen. Odgovorićemo vam mejlom.',
      fallback:'Slanje nije potvrđeno. Pišite na the.montana.studio@gmail.com.',
      copied:'Tekst je kopiran. Nalijepite ga u poruku.',
      manual:'Ručno kopirajte označeni tekst.'
    }
  },
  de:{
    language:'Sprache wählen',
    title:'Montana Studio — Webdesign und Entwicklung',
    nav:['Projekte','Leistungen','Team','Ablauf'],discuss:'Projekt besprechen　↓',
    explorer:'Eine Sängerin in einer violetten Jacke mit Mikrofon und ein Mann im hellen Anzug stehen Rücken an Rücken',
    hello:'Hallo!',speech:'Eine Website sollte ein Gefühl vermitteln und nicht nur Leistungen aufzählen. Genau solche bauen wir.',
    tagline:['Webstudio','Webdesign und Entwicklung','für Unternehmen'],
    strip:['Webdesign','Entwicklung','Animation','Onlineshops','UX/UI','Landingpages'],
    work:'Unsere Projekte',carousel:'Karussell',previous:'Vorheriges Projekt',next:'Nächstes Projekt',
    visit:'Zur Website ↗',details:'Mehr zum Projekt',
    projects:[
      ['Unternehmenswebsite und Onlineshop · Montenegro','Pool Life öffnen — Pool vor einer Villa in der Abenddämmerung',
       'Pool Life baut und wartet Pools in Montenegro. Poolbesitzer können einen Wartungstermin buchen oder im Katalog nach Pumpen, Filtern und Pflegeprodukten suchen.',
       'Für Kunden aus dem In- und Ausland ist die Website auf Montenegrinisch, Englisch und Russisch verfügbar.'],
      ['Plattform für Amazon-Händler und Shopify-Shops','Onlihub öffnen — Lager eines Onlineshops',
       'Mit Onlihub verkaufen Amazon-Händler überschüssige Ware über Shopify-Shops. Der Versand erfolgt direkt aus dem Amazon-Lager, sodass die Händler ihre Bestände nicht umlagern müssen.',
       'Auf der Website können sie Lagerkosten schätzen, Verkaufsbeispiele ansehen und passende Konditionen für ihren Shop auswählen.'],
      ['Website einer Plattform zur Verwaltung mehrerer Unternehmen','BOSS öffnen — Plattform für Unternehmensführung',
       'BOSS bündelt Kennzahlen mehrerer Unternehmen in einem Dashboard. So können Führungskräfte Einnahmen und Ausgaben vergleichen, Aufgaben im Team prüfen und den Fortschritt bei ihren Zielen verfolgen.',
       'Eine Demo auf der Startseite stellt die Funktionen vor. Anschließend können Interessierte die Tarife vergleichen und eine Testphase starten.'],
      ['Website für die KI-Anbindung an 1C und BAS','BAS Bridge öffnen — Beispielfragen für einen KI-Assistenten',
       'BAS Bridge verbindet KI-Assistenten mit den Datenbanken von 1C und BAS. Die Startseite zeigt, wie man Umsatzrückgänge untersucht, überfällige Zahlungen findet oder Bestellmengen berechnet.',
       'Interessierte können die Kompatibilität mit ihrem System prüfen, sich über Zugriffsrechte informieren und einen Beratungstermin vereinbaren.'],
      ['Nachrichtenportal · Feed, Trends und Suche','Pulse öffnen — Nachrichten und Themen des Tages',
       'Pulse bündelt Nachrichten aus verschiedenen Quellen. Auf der Startseite finden Leser die wichtigsten Ereignisse des Tages, beliebte Artikel und die neuesten Meldungen.',
       'Sie können Themen und Unterthemen auswählen, nach einer bestimmten Nachricht suchen und die Berichterstattung verschiedener Medien vergleichen.']
    ],
    services:'Leistungen',
    servicesLead:'Wählen Sie, was Sie brauchen. Wir übernehmen es in Ihre Anfrage.',
    offers:[
      ['Landingpages','Wir präsentieren Ihr Produkt auf einer Seite, zeigen Beispiele, beantworten Fragen und führen Besucher zur Anfrage.','Landingpage besprechen'],
      ['Firmenwebsites','Wir verknüpfen Ihre Leistungen mit passenden Projekten. So finden Besucher die richtige Ansprechperson oder können ein Angebot anfordern.','Firmenwebsite besprechen'],
      ['Onlineshops','Wir gestalten Katalog, Filter und Produktseiten. Vom ersten Suchbegriff bis zur Bestellung prüfen wir jeden Schritt.','Onlineshop besprechen']
    ],
    team:'Unser Team',
    teamLead:'Wählen Sie, mit wem Sie am Projekt arbeiten möchten. Das ist optional: Sie können Ihre Anfrage auch ohne Auswahl senden.',
    people:[
      {
        name:'Jewgeni',role:'Business-Architekt',action:'Jewgeni wählen',
        slogan:'Macht aus dem Nichts ein Geschäft.',
        story:'Vom Dorfjungen zum Aristokraten. 2021 sagte man ihm ein Leben am Meer voraus. Heute lebt er in Budva. An Prophezeiungen ist wohl doch etwas dran.',
        expertise:'Er hilft Ihnen, Ihre Website und das Unternehmen dahinter aufzubauen.'
      },
      {
        name:'Ilja',role:'Netzwerker',action:'Ilja wählen',
        slogan:'Findet sogar im schwarzen Loch Kunden.',
        story:'Russland. Armenien. Montenegro. Während andere sich selbst suchten, fand Ilja seine Leute und gründete einen Businessclub.',
        expertise:'Er weiß, wie Ihr Projekt ins Gespräch kommt.'
      },
      {
        name:'Rodion',role:'Systemingenieur',action:'Rodion wählen',
        slogan:'Automatisiert alles. Sogar sein eigenes Leben.',
        story:'Aus Langeweile zog er von Moskau nach Montenegro. Er fand Ruhe. Er gab sein Smartphone auf. Heute automatisiert er den Alltag anderer.',
        expertise:'Er denkt an jedes Detail und baut Systeme, die ohne Ihr ständiges Zutun laufen.'
      }
    ],
    process:'Unser Ablauf',
    about:'Wir sind ein Webstudio. Zuerst klären wir, was Besucher auf Ihrer Website tun sollen. Dann erstellen wir einen Prototyp, entwickeln den visuellen Stil und setzen Animationen dort ein, wo sie den Blick auf das Wesentliche lenken.',
    faq:[
      ['Was brauchen Sie für den Start?','Erzählen Sie uns von Ihrem Unternehmen, Ihrer Zielgruppe und dem Ziel der Website. Verlinken Sie gerne Ihr Corporate Design, Fotos oder Websites, die Ihnen gefallen.'],
      ['Wie geht die Website online?','Wir stimmen Struktur und Design mit Ihnen ab, bauen die Seiten und pflegen die Inhalte ein. Vor dem Start prüfen wir die mobile Ansicht, die Formulare und alle Links.']
    ],
    start:'Projekt besprechen',partner:'Ihr Projektpartner',change:'Ändern',unselect:'Partner entfernen',
    kind:'Was für eine Website brauchen Sie?',kinds:['Landingpage','Firmenwebsite','Onlineshop','Weiß ich noch nicht'],
    request:'Über das Projekt',hint:'Was Ihr Unternehmen macht, wofür die Website gedacht ist, Links zu Beispielen.',contact:'Ihre E-Mail-Adresse',
    label:'Beschreiben Sie Ihr Projekt. Wir antworten per E-Mail.',
    send:'Anfrage senden →',email:'E-Mail öffnen ↗',copy:'Text kopieren',top:'Nach oben ↑',
    form:{
      subject:'Projektanfrage — Montana Studio',
      type:'Art der Website',
      greeting:name=>'Hallo '+name+', was hältst du davon?',
      empty:'Beschreiben Sie vor dem Senden kurz Ihr Projekt.',
      sending:'Wird gesendet…',shared:'Anfrage angenommen. Wir antworten per E-Mail.',
      fallback:'Versand nicht bestätigt. Schreiben Sie an the.montana.studio@gmail.com.',
      copied:'Text kopiert. Fügen Sie ihn in Ihre Nachricht ein.',
      manual:'Kopieren Sie den markierten Text manuell.'
    }
  }
}
