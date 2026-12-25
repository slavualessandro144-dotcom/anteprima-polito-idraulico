(function () {
  const ICONS = {
    droplet: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    flame: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    wrench: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    wind: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>',
    zap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    cpu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
  };

  const FAQ_BY_CATEGORY = {
    idraulico: [
      {
        q: "Operate solo nel comune della sede o in tutta la provincia di Brescia?",
        a: "Operiamo sia nel comune di riferimento sia nei comuni limitrofi e in tutta l'area bresciana, in base al tipo di intervento richiesto."
      },
      {
        q: "Posso richiedere un preventivo prima di confermare il lavoro?",
        a: "Certamente. Dopo una breve descrizione telefonica o un sopralluogo forniamo sempre un preventivo chiaro e trasparente prima di procedere."
      },
      {
        q: "Intervenite anche per piccole riparazioni domestiche?",
        a: "Sì, dalla sostituzione di un rubinetto o una perdita sotto il lavello fino alla sostituzione della caldaia o al rifacimento completo del bagno."
      }
    ],
    elettricista: [
      {
        q: "Rilasciate la Dichiarazione di Conformità (DiCo) per gli impianti?",
        a: "Sì, tutti i nuovi impianti e gli adeguamenti eseguiti a norma di legge (DM 37/08) sono accompagnati dalla relativa certificazione tecnica."
      },
      {
        q: "Intervenite anche se scatta il salvavita o per guasti improvvisi?",
        a: "Sì, eseguiamo ricerca guasti rapida su linee in dispersione, cortocircuiti, quadri elettrici e malfunzionamenti domestici o aziendali."
      },
      {
        q: "Lavorate sia per privati sia per aziende e negozi?",
        a: "Sì, realizziamo e manteniamo impianti elettrici civili, commerciali e industriali in tutta Brescia e provincia."
      }
    ]
  };

  const params = new URLSearchParams(window.location.search);
  const aziendaId = params.get("azienda");
  const isCleanMode = params.get("demo") === "0";

  // Consente anche override rapido via parametri URL (?nome=...&cat=...)
  let azienda = (window.AZIENDE || []).find((a) => a.id === aziendaId) || window.AZIENDE[0];

  if (params.get("nome")) {
    const customCat = params.get("cat") === "elettricista" ? "elettricista" : "idraulico";
    const baseTemplate = window.AZIENDE.find((a) => a.categoria === customCat) || window.AZIENDE[0];
    const telRaw = params.get("tel") || "+39 030 000000";
    const telClean = telRaw.replace(/\D/g, "");
    azienda = {
      ...baseTemplate,
      nome: params.get("nome"),
      nomeBreve: params.get("nome"),
      citta: params.get("citta") || "Brescia",
      zona: (params.get("citta") || "Brescia") + " e provincia",
      indirizzo: params.get("indirizzo") || (params.get("citta") || "Brescia") + " (BS)",
      telefono: telRaw,
      telefonoPulito: telClean.startsWith("39") ? telClean : "39" + telClean,
      haCellulare: /^(\+?39)?\s*3/.test(telRaw.trim())
    };
  }

  if (isCleanMode) {
    const ribbon = document.getElementById("demoRibbon");
    if (ribbon) ribbon.style.display = "none";
  }

  // Tema colore in base alla categoria
  if (azienda.categoria === "elettricista") {
    document.body.classList.add("theme-elettricista");
  }

  document.title = `${azienda.nome} | ${azienda.etichettaCategoria} a ${azienda.citta}`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("ribbonNome", azienda.nome);
  setText("headerNome", azienda.nomeBreve);
  setText("headerCategoria", `${azienda.etichettaCategoria} · ${azienda.citta}`);
  setText("heroZona", `Operativi a ${azienda.zona}`);
  setText("heroTitolo", azienda.nome);
  setText("heroSlogan", azienda.slogan);
  setText("heroPhoneText", azienda.telefono);
  setText("serviziTitolo", `${azienda.etichettaCategoria} su misura`);
  setText("aziendaDescrizione", azienda.descrizione);
  setText("pillarCitta", azienda.citta);
  setText("contactNome", azienda.nome);
  setText("contactIndirizzo", azienda.indirizzo);
  setText("contactZona", azienda.zona);
  setText("footerNome", azienda.nome);
  setText("footerIndirizzo", azienda.indirizzo);

  const brandIcon = document.getElementById("brandIcon");
  if (brandIcon) {
    brandIcon.innerHTML = azienda.categoria === "elettricista" ? ICONS.zap : ICONS.droplet;
  }

  // Link telefono
  const telHref = `tel:+${azienda.telefonoPulito}`;
  ["headerCallBtn", "heroCallBtn", "contactCallBtn", "mobileCallBtn", "contactPhoneLink"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = telHref;
  });

  const phoneDisplay = azienda.telefonoSecondario
    ? `${azienda.telefono} / ${azienda.telefonoSecondario}`
    : azienda.telefono;
  setText("contactPhoneLink", phoneDisplay);

  // WhatsApp solo se cellulare
  const waText = encodeURIComponent(
    `Buongiorno ${azienda.nomeBreve}, vi contatto dal vostro sito web per richiedere informazioni su un intervento in zona ${azienda.citta}.`
  );
  const waHref = `https://wa.me/${azienda.telefonoPulito}?text=${waText}`;

  if (azienda.haCellulare) {
    ["heroWaBtn", "contactWaBtn", "mobileWaBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.href = waHref;
        el.style.display = "inline-flex";
      }
    });
  }

  // Popola select interventi e griglia servizi
  const select = document.getElementById("tipoIntervento");
  const grid = document.getElementById("servicesGrid");
  if (select && grid) {
    azienda.servizi.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.titolo;
      opt.textContent = s.titolo;
      select.appendChild(opt);

      const card = document.createElement("article");
      card.className = "service-card";
      card.innerHTML = `
        <div class="service-icon">${ICONS[s.icona] || ICONS.wrench}</div>
        <h3>${s.titolo}</h3>
        <p>${s.desc}</p>
      `;
      grid.appendChild(card);
    });
  }

  // Popola FAQ
  const faqList = document.getElementById("faqList");
  if (faqList) {
    const items = FAQ_BY_CATEGORY[azienda.categoria] || FAQ_BY_CATEGORY.idraulico;
    items.forEach((item, idx) => {
      const details = document.createElement("details");
      details.className = "faq-item";
      if (idx === 0) details.open = true;
      details.innerHTML = `
        <summary>${item.q}</summary>
        <div class="faq-answer">${item.a}</div>
      `;
      faqList.appendChild(details);
    });
  }

  // Mappa Google Maps basata sull'indirizzo reale
  const mapIframe = document.getElementById("mapIframe");
  if (mapIframe) {
    const mapQuery = encodeURIComponent(`${azienda.indirizzo}`);
    mapIframe.src = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  }

  // Gestione form preventivo interattivo
  const form = document.getElementById("quoteForm");
  const feedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("quoteSubmitBtn");

  if (submitBtn && azienda.haCellulare) {
    submitBtn.textContent = "Invia richiesta su WhatsApp";
    submitBtn.className = "btn btn-whatsapp";
  }

  if (form && feedback) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const tipo = document.getElementById("tipoIntervento").value;
      const urgenza = document.getElementById("urgenza").value;
      const comune = document.getElementById("comuneCliente").value.trim();
      const note = document.getElementById("noteCliente").value.trim();

      const msg = `Buongiorno ${azienda.nomeBreve}, vorrei richiedere un preventivo:\n• Intervento: ${tipo}\n• Tempistica: ${urgenza}\n• Comune: ${comune}${note ? `\n• Dettagli: ${note}` : ""}`;

      if (azienda.haCellulare) {
        const url = `https://wa.me/${azienda.telefonoPulito}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank", "noopener");
        feedback.style.display = "block";
        feedback.innerHTML = `<strong>Perfetto!</strong> Si è aperta la chat WhatsApp con il messaggio già pronto per <strong>${azienda.nomeBreve}</strong>.`;
      } else {
        feedback.style.display = "block";
        feedback.innerHTML = `<strong>Richiesta pronta!</strong> Per una risposta immediata chiama il numero <a href="${telHref}" style="color:#166534;font-weight:700;">${azienda.telefono}</a> e comunica: <em>${tipo} (${urgenza}) a ${comune}</em>.`;
      }
    });
  }
})();
