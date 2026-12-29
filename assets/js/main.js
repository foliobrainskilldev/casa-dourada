/* ==========================================================================
   Casa Dourada — Interatividade Editorial
   Hero rotativo, barra de progresso, cabeçalho adaptativo, filtros de
   10 serviços, carrossel de testemunhos, FAQ, galeria e marcações.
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
     Barra de progresso dourada e elevação do cabeçalho ao deslocar
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const percent = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = percent + "%";
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 24);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     Menu móvel (botão apenas textual: "Menu" / "Fechar")
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "Fechar" : "Menu";
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Hero Editorial Rotativo (inspirado em Eight Five Zero & Muse)
     ------------------------------------------------------------------------ */
  const heroSlider = document.getElementById("heroSlider");

  if (heroSlider) {
    const heroTextSlides = heroSlider.querySelectorAll(".hero-slide-copy");
    const heroImgSlides = heroSlider.querySelectorAll(".hero-slide-img");
    const heroTabs = heroSlider.querySelectorAll(".hero-tab");
    const slideCount = heroTextSlides.length;
    let currentSlide = 0;
    let heroTimer = null;

    function goToHeroSlide(index) {
      currentSlide = (index + slideCount) % slideCount;

      heroTextSlides.forEach(function (slide, idx) {
        slide.classList.toggle("is-active", idx === currentSlide);
      });
      heroImgSlides.forEach(function (img, idx) {
        img.classList.toggle("is-active", idx === currentSlide);
      });
      heroTabs.forEach(function (tab, idx) {
        const active = idx === currentSlide;
        tab.classList.remove("is-active");
        tab.setAttribute("aria-selected", String(active));
        if (active) {
          // Reinicia suavemente a animação da barra de progresso
          void tab.offsetWidth;
          tab.classList.add("is-active");
        }
      });
    }

    function startHeroAutoplay() {
      stopHeroAutoplay();
      heroTimer = window.setInterval(function () {
        goToHeroSlide(currentSlide + 1);
      }, 6500);
    }

    function stopHeroAutoplay() {
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
    }

    heroTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const target = Number(tab.getAttribute("data-goto"));
        goToHeroSlide(target);
        startHeroAutoplay();
      });
    });

    heroSlider.addEventListener("mouseenter", function () {
      heroSlider.classList.add("is-paused");
      stopHeroAutoplay();
    });

    heroSlider.addEventListener("mouseleave", function () {
      heroSlider.classList.remove("is-paused");
      startHeroAutoplay();
    });

    startHeroAutoplay();
  }

  /* ------------------------------------------------------------------------
     Carrossel de Testemunhos ("Notas de Clientes")
     ------------------------------------------------------------------------ */
  const testimonialCarousel = document.getElementById("testimonialCarousel");

  if (testimonialCarousel) {
    const quoteSlides = testimonialCarousel.querySelectorAll(".testimonial-slide");
    const quotePrev = document.getElementById("quotePrev");
    const quoteNext = document.getElementById("quoteNext");
    const quoteCounter = document.getElementById("quoteCounter");
    let quoteIndex = 0;

    function pad(num) {
      return num < 10 ? "0" + num : String(num);
    }

    function renderQuote(nextIdx) {
      quoteIndex = (nextIdx + quoteSlides.length) % quoteSlides.length;
      quoteSlides.forEach(function (slide, idx) {
        slide.classList.toggle("is-active", idx === quoteIndex);
      });
      if (quoteCounter) {
        quoteCounter.textContent = pad(quoteIndex + 1) + " / " + pad(quoteSlides.length);
      }
    }

    if (quotePrev) {
      quotePrev.addEventListener("click", function () {
        renderQuote(quoteIndex - 1);
      });
    }
    if (quoteNext) {
      quoteNext.addEventListener("click", function () {
        renderQuote(quoteIndex + 1);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Animação editorial suave ao deslocar (revelação imediata na janela)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length > 0) {
    function revealInViewport() {
      const triggerBottom = window.innerHeight * 1.15;
      revealElements.forEach(function (el) {
        if (el.getBoundingClientRect().top < triggerBottom) {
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
        { threshold: 0.01, rootMargin: "0px 0px 90px 0px" }
      );

      revealElements.forEach(function (el) {
        observer.observe(el);
      });

      revealInViewport();
      window.addEventListener("load", revealInViewport, { once: true });
    } else {
      revealElements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Página Serviços: filtros por pilar (10 serviços)
     ------------------------------------------------------------------------ */
  const serviceFilterBtns = document.querySelectorAll("[data-service-filter]");
  const serviceFeatures = document.querySelectorAll(".service-feature[data-pillar]");

  if (serviceFilterBtns.length > 0 && serviceFeatures.length > 0) {
    function applyServiceFilter(pillar) {
      serviceFilterBtns.forEach(function (btn) {
        const active = btn.getAttribute("data-service-filter") === pillar;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      let visibleCount = 0;
      serviceFeatures.forEach(function (article) {
        const matches = pillar === "todos" || article.getAttribute("data-pillar") === pillar;
        article.classList.toggle("is-hidden", !matches);
        if (matches) {
          visibleCount += 1;
          article.classList.toggle("reverse", visibleCount % 2 === 0);
          article.classList.add("is-visible");
        }
      });
    }

    serviceFilterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyServiceFilter(btn.getAttribute("data-service-filter"));
      });
    });

    const params = new URLSearchParams(window.location.search);
    const pilarParam = params.get("pilar");
    if (pilarParam && ["cabelo", "rosto", "acabamento"].indexOf(pilarParam) !== -1) {
      applyServiceFilter(pilarParam);
    }
  }

  /* ------------------------------------------------------------------------
     Acordeão FAQ minimalista (zero ícones)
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

    function formatIndex(num) {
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
      lightboxCounter.textContent =
        formatIndex(currentIndex + 1) + " / " + formatIndex(activeList.length);
    }

    function openLightbox(clickedItem) {
      lastFocused = clickedItem;
      activeList = galleryItems.filter(function (el) {
        return !el.classList.contains("is-hidden");
      });
      currentIndex = Math.max(0, activeList.indexOf(clickedItem));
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
      item.addEventListener("click", function () {
        openLightbox(item);
      });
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
     Marcações: 10 serviços, pré-seleção de serviço e especialista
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
    const minDate =
      today.getFullYear() +
      "-" +
      String(today.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(today.getDate()).padStart(2, "0");
    bookingDate.min = minDate;

    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("servico");
    if (serviceParam && SERVICES[serviceParam]) {
      serviceSelect.value = serviceParam;
    }
    const specialistParam = params.get("especialista");
    if (specialistParam) {
      Array.from(specialistSelect.options).forEach(function (opt) {
        if (opt.value === specialistParam) {
          specialistSelect.value = specialistParam;
        }
      });
    }

    function formatDisplayDate(isoDate) {
      if (!isoDate) return "Por selecionar";
      const parts = isoDate.split("-");
      if (parts.length !== 3) return isoDate;
      return parts[2] + "/" + parts[1] + "/" + parts[0];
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

    function clearErrors() {
      dateError.textContent = "";
      nameError.textContent = "";
      phoneError.textContent = "";
      emailError.textContent = "";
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
        if (saved && saved.reference) {
          showConfirmation(saved);
        }
      }
    } catch (err) {
      // Ignorar caso localStorage não esteja disponível
    }

    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors();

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
      const phoneDigits = clientPhone.value.replace(/\D/g, "");
      if (phoneDigits.length < 9) {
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
        // Ignorar falha de armazenamento
      }

      showConfirmation(record);
      confirmationBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (newBookingBtn) {
      newBookingBtn.addEventListener("click", function () {
        bookingForm.reset();
        clearErrors();
        updateSummary();
        clientName.focus();
      });
    }

    if (clearBookingBtn) {
      clearBookingBtn.addEventListener("click", function () {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (err) {
          // Ignorar
        }
        confirmationBanner.classList.remove("is-visible");
        confirmationDetails.textContent = "";
      });
    }
  }
})();
