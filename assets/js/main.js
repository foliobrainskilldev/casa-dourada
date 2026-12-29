/* ==========================================================================
   Casa Dourada — Interatividade & Movimento Editorial (inspirado em Ever)
   Preloader suave, menu overlay em ecrã inteiro, hero sticky com citação
   scrubbed no scroll, hotspots 01–06, diretório sticky com troca de imagem,
   FAQ em acordeão, galeria lightbox e marcações em tempo real.
   ========================================================================== */

(function () {
  "use strict";

  const SERVICES = {
    "trancas-penteados": {
      name: "Tranças e Penteados",
      pillar: "Cabelo e Penteados",
      duration: "150 a 240 min",
      price: "2 800 MT",
      description: "Box braids finas, tranças knotless, cornrows geométricas e apanhados de cerimónia com proteção da raiz."
    },
    "corte-hidratacao": {
      name: "Corte e Hidratação Capilar",
      pillar: "Cabelo e Penteados",
      duration: "90 min",
      price: "1 900 MT",
      description: "Corte de precisão, nutrição térmica com óleos botânicos africanos e definição natural ou polida."
    },
    "coloracao-mechas": {
      name: "Coloração e Mechas Luminosas",
      pillar: "Cabelo e Penteados",
      duration: "150 min",
      price: "3 600 MT",
      description: "Balayage em mel e caramelo, cobertura uniforme de raiz e banho de brilho dourado protetor."
    },
    "escova-definicao": {
      name: "Escova Modelada e Definição",
      pillar: "Cabelo e Penteados",
      duration: "60 min",
      price: "1 200 MT",
      description: "Escova polida resistente à humidade, silk press suave ou definição de cachos com difusor."
    },
    "tratamento-facial": {
      name: "Tratamento Facial Luminoso",
      pillar: "Rosto, Olhar e Bem-Estar",
      duration: "75 min",
      price: "2 400 MT",
      description: "Limpeza suave, esfoliação enzimática, máscara iluminadora e drenagem linfática facial."
    },
    "sobrancelhas-pestanas": {
      name: "Design de Sobrancelhas e Pestanas",
      pillar: "Rosto, Olhar e Bem-Estar",
      duration: "45 min",
      price: "1 100 MT",
      description: "Modelagem precisa respeitando a simetria natural, henna suave opcional e lifting de pestanas."
    },
    "massagem-couro-cabeludo": {
      name: "Massagem de Couro Cabeludo",
      pillar: "Rosto, Olhar e Bem-Estar",
      duration: "60 min",
      price: "1 800 MT",
      description: "Ritual head spa calmante com óleos mornos de marula e alecrim, vapor aromático e drenagem cervical."
    },
    "depilacao-cera": {
      name: "Depilação com Cera Morna",
      pillar: "Rosto, Olhar e Bem-Estar",
      duration: "45 min",
      price: "1 300 MT",
      description: "Cera hipoalergénica de baixa temperatura com mel e camomila para rosto ou zonas corporais."
    },
    "manicure-pedicure": {
      name: "Manicure e Pedicure Dourada",
      pillar: "Mãos, Pés e Maquilhagem",
      duration: "90 min",
      price: "1 500 MT",
      description: "Cuidado rigoroso de cutículas, esmaltação em gel de brilho espelhado e manteiga de karité morna."
    },
    "maquilhagem-eventos": {
      name: "Maquilhagem para Eventos",
      pillar: "Mãos, Pés e Maquilhagem",
      duration: "75 min",
      price: "3 200 MT",
      description: "Acabamento luminoso e fiel ao tom natural da pele para casamentos, lobolo, formaturas e galas."
    }
  };

  /* ------------------------------------------------------------------------
     Preloader editorial rápido (apenas na primeira vista da sessão)
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("everPreloader");
  if (preloader) {
    const finishPreloader = function () {
      window.setTimeout(function () {
        preloader.classList.add("is-done");
      }, 650);
    };
    if (document.readyState === "complete") {
      finishPreloader();
    } else {
      window.addEventListener("load", finishPreloader, { once: true });
      window.setTimeout(function () {
        preloader.classList.add("is-done");
      }, 1500);
    }
  }

  /* ------------------------------------------------------------------------
     Menu Overlay em Ecrã Inteiro (Dourado & Branco)
     ------------------------------------------------------------------------ */
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const menuOverlay = document.getElementById("menuOverlay");

  function setMenuOpen(isOpen) {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle("is-open", isOpen);
    menuOverlay.setAttribute("aria-hidden", String(!isOpen));
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen && menuCloseBtn) {
      menuCloseBtn.focus();
    } else if (!isOpen && menuOpenBtn) {
      menuOpenBtn.focus();
    }
  }

  if (menuOpenBtn && menuOverlay) {
    menuOpenBtn.addEventListener("click", function () {
      setMenuOpen(true);
    });
  }
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", function () {
      setMenuOpen(false);
    });
  }
  if (menuOverlay) {
    menuOverlay.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuOverlay.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuOverlay.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Progresso de leitura + Hero Sticky Scroll-Scrubbed + Cabeçalho Adaptativo
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const heroScroll = document.getElementById("heroEverScroll");
  const glowCurtain = document.getElementById("glowCurtain");

  function onScrollUpdate() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress && maxScroll > 0) {
      scrollProgress.style.width = Math.min(100, Math.max(0, (y / maxScroll) * 100)) + "%";
    }

    if (heroScroll && siteHeader) {
      const heroEnd = heroScroll.offsetHeight - window.innerHeight * 0.2;
      const isOverHero = y < heroEnd - 80;
      siteHeader.classList.toggle("is-transparent", isOverHero);
      siteHeader.classList.toggle("is-scrolled", !isOverHero);

      const progress = Math.min(1, Math.max(0, y / Math.max(1, heroScroll.offsetHeight - window.innerHeight)));
      const headOpacity = Math.max(0, 1 - progress * 2.1);
      const quoteOpacity = Math.min(1, Math.max(0, (progress - 0.34) * 2.2));
      heroScroll.style.setProperty("--hero-scale", (1.03 + progress * 0.06).toFixed(3));
      heroScroll.style.setProperty("--hero-fade", (0.42 + progress * 0.36).toFixed(3));
      heroScroll.style.setProperty("--hero-headline-opacity", headOpacity.toFixed(3));
      heroScroll.style.setProperty("--hero-headline-y", (-progress * 42).toFixed(1) + "px");
      heroScroll.style.setProperty("--hero-quote-opacity", quoteOpacity.toFixed(3));
      heroScroll.style.setProperty("--hero-quote-y", ((1 - quoteOpacity) * 26).toFixed(1) + "px");
    } else if (siteHeader) {
      siteHeader.classList.remove("is-transparent");
      siteHeader.classList.toggle("is-scrolled", y > 24);
    }

    if (glowCurtain) {
      const rect = glowCurtain.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, 1 - rect.top / window.innerHeight));
      glowCurtain.style.setProperty("--glow-scale", (1.08 - ratio * 0.07).toFixed(3));
    }
  }

  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* ------------------------------------------------------------------------
     Reveal suave + Blur-to-Sharp (inspirado em ever.co.id)
     ------------------------------------------------------------------------ */
  const animatedEls = document.querySelectorAll(".reveal, .blur-reveal");

  if (animatedEls.length > 0) {
    function revealVisible() {
      const limit = window.innerHeight * 1.12;
      animatedEls.forEach(function (el) {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
      );

      animatedEls.forEach(function (el) {
        observer.observe(el);
      });
      revealVisible();
      window.addEventListener("load", revealVisible, { once: true });
    } else {
      animatedEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Hotspots Interativos 01–06 (inspirado no diagrama de Ever)
     ------------------------------------------------------------------------ */
  const HOTSPOTS = [
    {
      code: "01 · Cabelo",
      title: "Tranças e Penteados",
      image: "assets/images/service-braids.jpg",
      alt: "Tranças knotless elegantes com anéis dourados sutis",
      desc: "Box braids finas, tranças knotless leves e penteados de cerimónia criados sem tensão excessiva para valorizar a saúde dos seus fios.",
      links: [
        { label: "Tranças e Penteados", href: "servicos.html#trancas-penteados" },
        { label: "Escova e Definição", href: "servicos.html#escova-definicao" }
      ]
    },
    {
      code: "02 · Cor e Tratamento",
      title: "Luz e Nutrição Capilar",
      image: "assets/images/service-color.jpg",
      alt: "Ondas suaves com mechas quentes em tom mel dourado",
      desc: "Coloração em mel e caramelo, corte de precisão e infusões térmicas com óleos botânicos africanos de marula e baobá.",
      links: [
        { label: "Coloração e Mechas", href: "servicos.html#coloracao-mechas" },
        { label: "Corte e Hidratação", href: "servicos.html#corte-hidratacao" }
      ]
    },
    {
      code: "03 · Rosto",
      title: "Facial Luminoso",
      image: "assets/images/service-facial.jpg",
      alt: "Tratamento facial luminoso em cabine branca",
      desc: "Limpeza botânica delicada, esfoliação enzimática, máscara antioxidante e drenagem linfática pensadas para o clima costeiro de Maputo.",
      links: [
        { label: "Tratamento Facial", href: "servicos.html#tratamento-facial" }
      ]
    },
    {
      code: "04 · Olhar",
      title: "Sobrancelhas e Pestanas",
      image: "assets/images/service-brows.jpg",
      alt: "Sobrancelhas modeladas e pestanas curvadas com naturalidade",
      desc: "Modelagem arquitetónica suave, henna natural opcional e lifting delicado de pestanas para um olhar descansado e harmonioso.",
      links: [
        { label: "Design de Sobrancelhas", href: "servicos.html#sobrancelhas-pestanas" }
      ]
    },
    {
      code: "05 · Bem-Estar",
      title: "Head Spa e Corpo",
      image: "assets/images/service-scalp-spa.jpg",
      alt: "Massagem relaxante no couro cabeludo junto a tigela dourada",
      desc: "Massagem craniana com óleo morno de marula sob vapor aromático e depilação delicada com cera hipoalergénica de mel e camomila.",
      links: [
        { label: "Massagem Craniana", href: "servicos.html#massagem-couro-cabeludo" },
        { label: "Depilação com Cera", href: "servicos.html#depilacao-cera" }
      ]
    },
    {
      code: "06 · Acabamento",
      title: "Unhas e Maquilhagem",
      image: "assets/images/service-nails.jpg",
      alt: "Unhas marfim com delicadas pontas douradas sobre seda branca",
      desc: "Manicure e pedicure em tons marfim e dourado, além de maquilhagem luminosa e duradoura para casamentos, lobolo e eventos formais.",
      links: [
        { label: "Manicure e Pedicure", href: "servicos.html#manicure-pedicure" },
        { label: "Maquilhagem para Eventos", href: "servicos.html#maquilhagem-eventos" }
      ]
    }
  ];

  const hotspotPins = document.querySelectorAll(".hotspot-pin[data-spot]");
  if (hotspotPins.length > 0) {
    const hsMainImg = document.getElementById("hotspotMainImg");
    const hsThumb = document.getElementById("hotspotThumb");
    const hsCode = document.getElementById("hotspotCode");
    const hsTitle = document.getElementById("hotspotTitle");
    const hsDesc = document.getElementById("hotspotDesc");
    const hsLinks = document.getElementById("hotspotLinks");

    function activateHotspot(index) {
      const data = HOTSPOTS[index];
      if (!data) return;

      hotspotPins.forEach(function (pin, i) {
        const active = i === index;
        pin.classList.toggle("is-active", active);
        pin.setAttribute("aria-pressed", String(active));
      });

      if (hsMainImg) {
        hsMainImg.style.opacity = "0.25";
        window.setTimeout(function () {
          hsMainImg.src = data.image;
          hsMainImg.alt = data.alt;
          hsMainImg.style.opacity = "1";
        }, 160);
      }
      if (hsThumb) {
        hsThumb.src = data.image;
        hsThumb.alt = data.alt;
      }
      if (hsCode) hsCode.textContent = data.code;
      if (hsTitle) hsTitle.textContent = data.title;
      if (hsDesc) hsDesc.textContent = data.desc;
      if (hsLinks) {
        hsLinks.innerHTML = "";
        data.links.forEach(function (item, idx) {
          const a = document.createElement("a");
          a.href = item.href;
          a.textContent = item.label;
          hsLinks.appendChild(a);
          if (idx < data.links.length - 1) {
            const sep = document.createElement("span");
            sep.className = "hotspot-pipe";
            sep.textContent = "|";
            sep.setAttribute("aria-hidden", "true");
            hsLinks.appendChild(sep);
          }
        });
      }
    }

    hotspotPins.forEach(function (pin) {
      pin.addEventListener("click", function () {
        activateHotspot(Number(pin.getAttribute("data-spot")));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Página Serviços: Diretório Sticky 50/50 + Filtros (inspirado em Ever)
     ------------------------------------------------------------------------ */
  const dirItems = document.querySelectorAll(".ever-dir-item[data-pillar]");
  const previewImg = document.getElementById("everPreviewImg");
  const previewTitle = document.getElementById("everPreviewTitle");
  const previewPrice = document.getElementById("everPreviewPrice");
  const serviceFilterBtns = document.querySelectorAll("[data-service-filter]");

  if (dirItems.length > 0) {
    function updateStickyPreview(item) {
      if (!item) return;
      dirItems.forEach(function (el) {
        el.classList.toggle("is-active", el === item);
      });
      if (previewImg && item.dataset.image) {
        previewImg.style.opacity = "0.4";
        window.setTimeout(function () {
          previewImg.src = item.dataset.image;
          previewImg.alt = item.dataset.title || "";
          previewImg.style.opacity = "1";
        }, 120);
      }
      if (previewTitle && item.dataset.title) previewTitle.textContent = item.dataset.title;
      if (previewPrice && item.dataset.price) previewPrice.textContent = item.dataset.price;
    }

    dirItems.forEach(function (item) {
      item.addEventListener("mouseenter", function () {
        updateStickyPreview(item);
      });
      item.addEventListener("focusin", function () {
        updateStickyPreview(item);
      });
    });

    if (serviceFilterBtns.length > 0) {
      function applyFilter(pillar) {
        serviceFilterBtns.forEach(function (btn) {
          const active = btn.getAttribute("data-service-filter") === pillar;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-selected", String(active));
        });
        let firstVisible = null;
        dirItems.forEach(function (item) {
          const show = pillar === "todos" || item.getAttribute("data-pillar") === pillar;
          item.classList.toggle("is-hidden", !show);
          if (show && !firstVisible) firstVisible = item;
        });
        if (firstVisible) updateStickyPreview(firstVisible);
      }

      serviceFilterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyFilter(btn.getAttribute("data-service-filter"));
        });
      });

      const params = new URLSearchParams(window.location.search);
      const pilarParam = params.get("pilar");
      if (pilarParam && ["cabelo", "rosto", "acabamento"].indexOf(pilarParam) !== -1) {
        applyFilter(pilarParam);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Acordeão FAQ Minimalista (zero ícones)
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", function () {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-trigger");
        const otherPanel = other.querySelector(".faq-panel");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.style.maxHeight = null;
      });
      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ------------------------------------------------------------------------
     Galeria: filtros textuais e visualizador Lightbox sem ícones
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach(function (other) {
          const active = other === btn;
          other.classList.toggle("active", active);
          other.setAttribute("aria-selected", String(active));
        });
        galleryItems.forEach(function (item) {
          const cat = item.getAttribute("data-category");
          const visible = filter === "todos" || cat === filter;
          item.classList.toggle("is-hidden", !visible);
          if (visible) item.classList.add("is-visible");
        });
      });
    });
  }

  if (lightbox && galleryItems.length > 0) {
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    let activeList = [];
    let currentIndex = 0;
    let lastFocused = null;

    function pad(num) {
      return num < 10 ? "0" + num : String(num);
    }

    function renderLightbox() {
      const item = activeList[currentIndex];
      if (!item) return;
      const img = item.querySelector("img");
      lightboxImage.src = img.getAttribute("src");
      lightboxImage.alt = img.getAttribute("alt");
      lightboxTitle.textContent = item.getAttribute("data-title") || "";
      lightboxCaption.textContent = item.getAttribute("data-caption") || "";
      lightboxCounter.textContent = pad(currentIndex + 1) + " / " + pad(activeList.length);
    }

    function openLightbox(clicked) {
      lastFocused = clicked;
      activeList = galleryItems.filter(function (el) {
        return !el.classList.contains("is-hidden");
      });
      currentIndex = Math.max(0, activeList.indexOf(clicked));
      renderLightbox();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    }

    galleryItems.forEach(function (item) {
      item.addEventListener("click", function () { openLightbox(item); });
    });
    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () {
      currentIndex = (currentIndex - 1 + activeList.length) % activeList.length;
      renderLightbox();
    });
    nextBtn.addEventListener("click", function () {
      currentIndex = (currentIndex + 1) % activeList.length;
      renderLightbox();
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + activeList.length) % activeList.length;
        renderLightbox();
      }
      if (event.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % activeList.length;
        renderLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Marcações: 10 serviços, pré-seleção por URL e resumo em tempo real
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {
    const STORAGE_KEY = "casa_dourada_ultima_marcacao";
    const serviceSelect = document.getElementById("serviceSelect");
    const specialistSelect = document.getElementById("specialistSelect");
    const bookingDate = document.getElementById("bookingDate");
    const bookingTime = document.getElementById("bookingTime");
    const clientName = document.getElementById("clientName");
    const clientPhone = document.getElementById("clientPhone");
    const clientEmail = document.getElementById("clientEmail");
    const clientNotes = document.getElementById("clientNotes");

    const summaryServiceName = document.getElementById("summaryServiceName");
    const summaryServiceDesc = document.getElementById("summaryServiceDesc");
    const summaryPillar = document.getElementById("summaryPillar");
    const summaryDuration = document.getElementById("summaryDuration");
    const summarySpecialist = document.getElementById("summarySpecialist");
    const summaryDate = document.getElementById("summaryDate");
    const summaryTime = document.getElementById("summaryTime");
    const summaryPrice = document.getElementById("summaryPrice");

    const confirmationBanner = document.getElementById("confirmationBanner");
    const confirmationDetails = document.getElementById("confirmationDetails");
    const newBookingBtn = document.getElementById("newBookingBtn");
    const clearBookingBtn = document.getElementById("clearBookingBtn");

    const dateError = document.getElementById("dateError");
    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const emailError = document.getElementById("emailError");

    const today = new Date();
    bookingDate.min =
      today.getFullYear() +
      "-" +
      String(today.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(today.getDate()).padStart(2, "0");

    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("servico");
    if (serviceParam && SERVICES[serviceParam]) {
      serviceSelect.value = serviceParam;
    }
    const specialistParam = params.get("especialista");
    if (specialistParam) {
      Array.from(specialistSelect.options).forEach(function (opt) {
        if (opt.value === specialistParam) specialistSelect.value = specialistParam;
      });
    }

    function formatDisplayDate(iso) {
      if (!iso) return "Por selecionar";
      const p = iso.split("-");
      return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
    }

    function updateSummary() {
      const info = SERVICES[serviceSelect.value] || SERVICES["trancas-penteados"];
      summaryServiceName.textContent = info.name;
      summaryServiceDesc.textContent = info.description;
      if (summaryPillar) summaryPillar.textContent = info.pillar;
      summaryDuration.textContent = info.duration;
      summaryPrice.textContent = info.price;
      summarySpecialist.textContent = specialistSelect.value;
      summaryDate.textContent = formatDisplayDate(bookingDate.value);
      summaryTime.textContent = bookingTime.value;
    }

    function showConfirmation(record) {
      confirmationDetails.textContent =
        "Obrigado, " +
        record.name +
        ". Registámos o seu pedido para " +
        record.serviceName +
        " (" +
        record.price +
        ") no dia " +
        formatDisplayDate(record.date) +
        " às " +
        record.time +
        " com " +
        record.specialist +
        ". Referência: " +
        record.reference +
        ". A nossa equipa entrará em contacto através do número " +
        record.phone +
        ".";
      confirmationBanner.classList.add("is-visible");
    }

    [serviceSelect, specialistSelect, bookingDate, bookingTime].forEach(function (field) {
      field.addEventListener("change", updateSummary);
      field.addEventListener("input", updateSummary);
    });

    updateSummary();

    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY);
      if (savedRaw) {
        const saved = JSON.parse(savedRaw);
        if (saved && saved.reference) showConfirmation(saved);
      }
    } catch (err) {
      // Ignorar
    }

    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      dateError.textContent = "";
      nameError.textContent = "";
      phoneError.textContent = "";
      emailError.textContent = "";

      let valid = true;
      if (!bookingDate.value) {
        dateError.textContent = "Por favor, selecione uma data.";
        valid = false;
      }
      const trimmedName = clientName.value.trim();
      if (trimmedName.length < 3) {
        nameError.textContent = "Por favor, indique o seu nome completo.";
        valid = false;
      }
      if (clientPhone.value.replace(/\D/g, "").length < 9) {
        phoneError.textContent = "Por favor, indique um número de telefone válido.";
        valid = false;
      }
      const trimmedEmail = clientEmail.value.trim();
      if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        emailError.textContent = "Por favor, indique um correio eletrónico válido.";
        valid = false;
      }
      if (!valid) return;

      const info = SERVICES[serviceSelect.value];
      const record = {
        reference: "CD-" + String(Date.now()).slice(-5),
        serviceKey: serviceSelect.value,
        serviceName: info.name,
        price: info.price,
        specialist: specialistSelect.value,
        date: bookingDate.value,
        time: bookingTime.value,
        name: trimmedName,
        phone: clientPhone.value.trim(),
        email: trimmedEmail,
        notes: clientNotes.value.trim()
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch (err) {
        // Ignorar
      }

      showConfirmation(record);
      confirmationBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (newBookingBtn) {
      newBookingBtn.addEventListener("click", function () {
        bookingForm.reset();
        updateSummary();
        clientName.focus();
      });
    }
    if (clearBookingBtn) {
      clearBookingBtn.addEventListener("click", function () {
        try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
        confirmationBanner.classList.remove("is-visible");
        confirmationDetails.textContent = "";
      });
    }
  }

  /* ------------------------------------------------------------------------
     Formulário rápido na página inicial (encaminha para marcacoes.html)
     ------------------------------------------------------------------------ */
  const quickForm = document.getElementById("quickBookingForm");
  if (quickForm) {
    quickForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const srv = document.getElementById("quickService");
      const query = srv && srv.value ? "?servico=" + encodeURIComponent(srv.value) : "";
      window.location.href = "marcacoes.html" + query;
    });
  }
})();
