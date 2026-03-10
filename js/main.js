(() => {
  const imagensGaleria = [
    {
      src: "assets/fotos/bancas-praialeste.jpeg",
      alt: "Quiosques do coletivo na Praia de Leste",
      caption: "Quiosques do coletivo na Praia de Leste"
    },
    {
      src: "assets/fotos/bancas-santaterezinha.jpeg",
      alt: "Quiosques do coletivo em Santa Terezinha",
      caption: "Quiosques do coletivo em Santa Terezinha"
    },
    {
      src: "assets/fotos/quiosqueshangrila.webp",
      alt: "Quiosques do coletivo de Shangri-la",
      caption: "Quiosques do coletivo em Shangri-la"
    },
    {
      src: "assets/fotos/confraternização.jpg",
      alt: "Confraternização da AAPP",
      caption: "Confraternização da AAPP"
    },
    {
      src: "assets/fotos/confraternização2.jpg",
      alt: "Reunião com lideranças locais",
      caption: "Reunião com lideranças locais"
    },
    {
      src: "assets/fotos/confraternização3.jpg",
      alt: "Encontro do coletivo no pavilhão",
      caption: "Encontro do coletivo no pavilhão"
    },
    {
      src: "assets/fotos/reuniao-prefeito-rudao.jpg",
      alt: "Reunião institucional da AAPP com lideranças públicas",
      caption: "Reunião institucional com poder público"
    },
    {
      src: "assets/fotos/filtros-sonhos.jpeg",
      alt: "Artesanato em destaque: filtros dos sonhos",
      caption: "Artesanato em destaque: filtros dos sonhos"
    },
    {
      src: "assets/fotos/artesanato-com-conchas.webp",
      alt: "Peças artesanais com conchas produzidas por artesãs da AAPP",
      caption: "Artesanato com conchas"
    }
  ];

  const galeriaGrid = document.getElementById("galeria-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxSubtitulo = document.getElementById("lightbox-subtitulo");
  const lightboxLegenda = document.getElementById("lightbox-legenda");
  const lightboxContador = document.getElementById("lightbox-contador");
  const lightboxAnterior = document.getElementById("lightbox-anterior");
  const lightboxProxima = document.getElementById("lightbox-proxima");
  const fecharLightbox = document.getElementById("fechar-lightbox");
  const gatilhosGaleria = [];
  let ultimoFoco = null;
  let indiceAtual = 0;

  function sincronizarBloqueioScroll() {
    const existeDialogAberto = Boolean(document.querySelector("dialog[open]"));
    document.body.classList.toggle("modal-aberto", existeDialogAberto);
  }

  function renderizarLightbox(indice) {
    const total = imagensGaleria.length;
    if (!total) return;

    indiceAtual = (indice + total) % total;
    const item = imagensGaleria[indiceAtual];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxSubtitulo.textContent = item.alt;
    lightboxLegenda.textContent = item.caption;
    lightboxContador.textContent = `Foto ${indiceAtual + 1} de ${total}`;
  }

  function abrirLightbox(indice, gatilho) {
    if (!lightbox) return;
    ultimoFoco = gatilho;
    renderizarLightbox(indice);
    lightbox.showModal();
    sincronizarBloqueioScroll();
    fecharLightbox.focus();
  }

  function fecharModal() {
    if (!lightbox || !lightbox.open) return;
    lightbox.close();
    sincronizarBloqueioScroll();
    if (ultimoFoco) ultimoFoco.focus();
  }

  function fotoAnterior() {
    renderizarLightbox(indiceAtual - 1);
  }

  function proximaFoto() {
    renderizarLightbox(indiceAtual + 1);
  }

  function criarItemGaleria(item) {
    const figure = document.createElement("figure");
    figure.className = "galeria-item reveal";
    figure.setAttribute("role", "listitem");

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "galeria-btn";
    botao.setAttribute("aria-label", `Abrir foto: ${item.caption}`);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 640;
    img.height = 480;

    img.addEventListener(
      "error",
      () => {
        const placeholder = document.createElement("div");
        placeholder.className = "placeholder";
        placeholder.textContent = "Foto em breve";
        placeholder.setAttribute("aria-label", `Imagem indisponível: ${item.caption}`);
        botao.innerHTML = "";
        botao.appendChild(placeholder);
        botao.disabled = true;
      },
      { once: true }
    );

    const indice = gatilhosGaleria.length;
    gatilhosGaleria.push(botao);
    botao.addEventListener("click", () => abrirLightbox(indice, botao));
    botao.appendChild(img);

    const overlay = document.createElement("span");
    overlay.className = "galeria-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = "<span class=\"galeria-overlay-icon\">🔎</span><span>Ver foto</span>";
    botao.appendChild(overlay);

    const legenda = document.createElement("figcaption");
    legenda.textContent = item.caption;

    figure.appendChild(botao);
    figure.appendChild(legenda);
    galeriaGrid?.appendChild(figure);
  }

  imagensGaleria.forEach(criarItemGaleria);

  if (lightbox) {
    fecharLightbox?.addEventListener("click", fecharModal);
    lightboxAnterior?.addEventListener("click", fotoAnterior);
    lightboxProxima?.addEventListener("click", proximaFoto);
    lightbox.addEventListener("close", () => {
      sincronizarBloqueioScroll();
    });

    lightbox.addEventListener("click", (event) => {
      const rect = lightbox.getBoundingClientRect();
      const cliqueFora =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (cliqueFora) fecharModal();
    });

    lightbox.addEventListener("cancel", (event) => {
      event.preventDefault();
      fecharModal();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.open) return;
      if (event.key === "Escape") fecharModal();
      if (event.key === "ArrowLeft") fotoAnterior();
      if (event.key === "ArrowRight") proximaFoto();
    });
  }

  const memoriaFotosBase = [
    {
      src: "assets/fotos/bancas-praialeste.jpeg",
      alt: "Quiosques do coletivo na Praia de Leste"
    },
    {
      src: "assets/fotos/bancas-santaterezinha.jpeg",
      alt: "Quiosques do coletivo em Santa Terezinha"
    },
    {
      src: "assets/fotos/filtros-sonhos.jpeg",
      alt: "Artesanato em destaque com filtros dos sonhos"
    },
    {
      src: "assets/fotos/confraternização.jpg",
      alt: "Confraternização da AAPP"
    },
    {
      src: "assets/fotos/confraternização2.jpg",
      alt: "Reunião com lideranças locais"
    },
    {
      src: "assets/fotos/confraternização3.jpg",
      alt: "Encontro do coletivo no pavilhão"
    }
  ];

  const memoriaTabuleiro = document.getElementById("memoria-tabuleiro");
  const memoriaTempo = document.getElementById("memoria-tempo");
  const memoriaTentativas = document.getElementById("memoria-tentativas");
  const memoriaRecorde = document.getElementById("memoria-recorde");
  const memoriaIniciar = document.getElementById("memoria-iniciar");
  const memoriaEmbaralhar = document.getElementById("memoria-embaralhar");
  const gatilhosAbrirMemoria = [...document.querySelectorAll("[data-memoria-open]")];
  const fecharMemoria = document.getElementById("fechar-memoria");
  const memoriaAnuncios = document.getElementById("memoria-anuncios");
  const memoriaModal = document.getElementById("memoria-resultado-modal");
  const memoriaDialog = document.getElementById("memoria-modal");
  const memoriaModalResumo = document.getElementById("memoria-modal-resumo");
  const memoriaModalFechar = document.getElementById("memoria-modal-fechar");
  const memoriaJogarNovamente = document.getElementById("memoria-jogar-novamente");
  const memoriaCopiarResultado = document.getElementById("memoria-copiar-resultado");
  const chaveRecordeMemoria = "aapp-memoria-recorde";
  let totalCartasMemoria = 12;

  let cartasMemoria = [];
  let primeiraCarta = null;
  let segundaCarta = null;
  let bloqueioJogada = false;
  let paresEncontrados = 0;
  let tentativasMemoria = 0;
  let inicioTimerMemoria = 0;
  let timerMemoriaAtivo = false;
  let intervaloTimerMemoria = null;
  let textoResultadoFinal = "";
  let recordeMemoria = null;
  let memoriaFotosAtivas = [...memoriaFotosBase];
  let ultimoFocoMemoria = null;

  function embaralharArray(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function formatarTempo(totalSegundos) {
    const minutos = Math.floor(totalSegundos / 60).toString().padStart(2, "0");
    const segundos = (totalSegundos % 60).toString().padStart(2, "0");
    return `${minutos}:${segundos}`;
  }

  function segundosDecorridos() {
    if (!inicioTimerMemoria) return 0;
    return Math.floor((Date.now() - inicioTimerMemoria) / 1000);
  }

  function atualizarTempoUI() {
    if (memoriaTempo) memoriaTempo.textContent = formatarTempo(segundosDecorridos());
  }

  function iniciarTimer() {
    if (timerMemoriaAtivo) return;
    inicioTimerMemoria = Date.now();
    timerMemoriaAtivo = true;
    if (memoriaIniciar) memoriaIniciar.textContent = "Reiniciar";
    atualizarTempoUI();
    intervaloTimerMemoria = window.setInterval(atualizarTempoUI, 1000);
  }

  function pararTimer() {
    timerMemoriaAtivo = false;
    if (intervaloTimerMemoria) {
      window.clearInterval(intervaloTimerMemoria);
      intervaloTimerMemoria = null;
    }
  }

  function resetarEstadoRodada() {
    primeiraCarta = null;
    segundaCarta = null;
    bloqueioJogada = false;
    paresEncontrados = 0;
    tentativasMemoria = 0;
    inicioTimerMemoria = 0;
    pararTimer();
    if (memoriaTempo) memoriaTempo.textContent = "00:00";
    if (memoriaTentativas) memoriaTentativas.textContent = "0";
  }

  function obterFotosAtivas() {
    const emMobile = window.matchMedia("(max-width: 760px)").matches;
    return emMobile ? memoriaFotosBase.slice(0, 3) : memoriaFotosBase.slice(0, 4);
  }

  function criarDeckMemoria() {
    const pares = memoriaFotosAtivas.map((foto, indice) => ({
      id: indice + 1,
      src: foto.src,
      alt: foto.alt
    }));

    return embaralharArray(
      [...pares, ...pares].map((carta, indice) => ({
        uid: `${carta.id}-${indice}`,
        pairId: carta.id,
        src: carta.src,
        alt: carta.alt,
        virada: false,
        encontrada: false
      }))
    );
  }

  function formatarRecorde(recorde) {
    if (!recorde) return "Sem recorde";
    return `${formatarTempo(recorde.tempo)} em ${recorde.tentativas} tentativas`;
  }

  function atualizarRecordeUI() {
    if (memoriaRecorde) memoriaRecorde.textContent = formatarRecorde(recordeMemoria);
  }

  function carregarRecorde() {
    try {
      const salvo = localStorage.getItem(chaveRecordeMemoria);
      if (!salvo) return null;
      const valor = JSON.parse(salvo);
      if (typeof valor?.tempo !== "number" || typeof valor?.tentativas !== "number") return null;
      return { tempo: valor.tempo, tentativas: valor.tentativas };
    } catch (erro) {
      return null;
    }
  }

  function resultadoEhMelhor(novo, atual) {
    if (!atual) return true;
    if (novo.tempo < atual.tempo) return true;
    if (novo.tempo === atual.tempo && novo.tentativas < atual.tentativas) return true;
    return false;
  }

  function atualizarAriaCarta(botao, carta, indice) {
    let estado = "fechada";
    if (carta.encontrada) estado = "encontrada";
    else if (carta.virada) estado = "virada";
    botao.setAttribute("aria-label", `Carta ${indice + 1} de ${totalCartasMemoria}, ${estado}`);
  }

  function anunciar(texto) {
    if (memoriaAnuncios) memoriaAnuncios.textContent = texto;
  }

  function renderizarTabuleiroMemoria() {
    if (!memoriaTabuleiro) return;
    memoriaTabuleiro.innerHTML = "";

    cartasMemoria.forEach((carta, indice) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "memoria-carta";
      botao.dataset.indice = String(indice);
      if (carta.virada) botao.classList.add("virada");
      if (carta.encontrada) botao.classList.add("encontrada");
      botao.disabled = carta.encontrada;
      botao.setAttribute("aria-disabled", String(carta.encontrada));
      atualizarAriaCarta(botao, carta, indice);

      const frente = document.createElement("span");
      frente.className = "memoria-carta-face memoria-carta-frente";
      frente.setAttribute("aria-hidden", "true");
      const logo = document.createElement("img");
      logo.src = "assets/logo-aapp.png";
      logo.alt = "";
      logo.loading = "lazy";
      logo.decoding = "async";
      frente.appendChild(logo);

      const verso = document.createElement("span");
      verso.className = "memoria-carta-face memoria-carta-verso";
      verso.setAttribute("aria-hidden", "true");
      const imagem = document.createElement("img");
      imagem.src = carta.src;
      imagem.alt = carta.alt;
      imagem.loading = "lazy";
      imagem.decoding = "async";
      verso.appendChild(imagem);

      botao.appendChild(frente);
      botao.appendChild(verso);
      botao.addEventListener("click", () => virarCartaMemoria(indice));
      botao.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        virarCartaMemoria(indice);
      });

      memoriaTabuleiro.appendChild(botao);
    });
  }

  function iniciarNovaRodada(iniciarCronometro = false) {
    memoriaFotosAtivas = obterFotosAtivas();
    totalCartasMemoria = memoriaFotosAtivas.length * 2;
    cartasMemoria = criarDeckMemoria();
    resetarEstadoRodada();
    renderizarTabuleiroMemoria();
    anunciar("Novo jogo pronto.");
    if (iniciarCronometro) iniciarTimer();
  }

  function fecharModalMemoria() {
    if (!memoriaModal?.open) return;
    memoriaModal.close();
    sincronizarBloqueioScroll();
    memoriaIniciar?.focus();
  }

  function fecharDialogMemoria() {
    if (!memoriaDialog?.open) return;
    memoriaDialog.close();
    sincronizarBloqueioScroll();
    if (ultimoFocoMemoria instanceof HTMLElement) {
      ultimoFocoMemoria.focus();
    }
  }

  function abrirDialogMemoria() {
    if (!memoriaDialog || memoriaDialog.open) return;
    memoriaDialog.showModal();
    sincronizarBloqueioScroll();
    memoriaIniciar?.focus();
  }

  function abrirModalMemoria(textoResumo) {
    if (!memoriaModal || !memoriaModalResumo) return;
    if (memoriaDialog?.open) memoriaDialog.close();
    memoriaModalResumo.textContent = textoResumo;
    memoriaModal.showModal();
    sincronizarBloqueioScroll();
    memoriaJogarNovamente?.focus();
  }

  function finalizarJogoMemoria() {
    pararTimer();
    const tempoFinal = segundosDecorridos();
    const resultadoAtual = { tempo: tempoFinal, tentativas: tentativasMemoria };

    let mensagemRecorde = "Recorde mantido.";
    if (resultadoEhMelhor(resultadoAtual, recordeMemoria)) {
      recordeMemoria = resultadoAtual;
      localStorage.setItem(chaveRecordeMemoria, JSON.stringify(recordeMemoria));
      atualizarRecordeUI();
      mensagemRecorde = "Novo recorde da partida.";
    }

    const tempoTexto = formatarTempo(tempoFinal);
    textoResultadoFinal = `Jogo da Memoria AAPP: ${tempoTexto}, ${tentativasMemoria} tentativas. ${mensagemRecorde}`;
    const resumo = `Tempo final: ${tempoTexto}. Tentativas: ${tentativasMemoria}. ${mensagemRecorde} Melhor marca: ${formatarRecorde(recordeMemoria)}.`;
    anunciar(`Fim de jogo. ${resumo}`);
    abrirModalMemoria(resumo);
  }

  function marcarErroCartas() {
    if (!memoriaTabuleiro || !primeiraCarta || !segundaCarta) return;

    const idx1 = cartasMemoria.indexOf(primeiraCarta);
    const idx2 = cartasMemoria.indexOf(segundaCarta);

    [idx1, idx2].forEach((idx) => {
      if (idx < 0) return;
      const botao = memoriaTabuleiro.querySelector(`[data-indice="${idx}"]`);
      botao?.classList.add("erro");
      window.setTimeout(() => botao?.classList.remove("erro"), 280);
    });
  }

  function verificarParMemoria() {
    if (!primeiraCarta || !segundaCarta) return;

    if (primeiraCarta.pairId === segundaCarta.pairId) {
      primeiraCarta.encontrada = true;
      segundaCarta.encontrada = true;
      paresEncontrados += 1;
      anunciar("Par encontrado.");
      primeiraCarta = null;
      segundaCarta = null;
      bloqueioJogada = false;
      renderizarTabuleiroMemoria();

      if (paresEncontrados === memoriaFotosAtivas.length) {
        finalizarJogoMemoria();
      }
      return;
    }

    marcarErroCartas();
    window.setTimeout(() => {
      if (primeiraCarta) primeiraCarta.virada = false;
      if (segundaCarta) segundaCarta.virada = false;
      primeiraCarta = null;
      segundaCarta = null;
      bloqueioJogada = false;
      anunciar("As cartas nao formam par.");
      renderizarTabuleiroMemoria();
    }, 700);
  }

  function virarCartaMemoria(indice) {
    const carta = cartasMemoria[indice];
    if (!carta || carta.virada || carta.encontrada || bloqueioJogada) return;

    if (!timerMemoriaAtivo && tentativasMemoria === 0 && paresEncontrados === 0) {
      iniciarTimer();
    }

    carta.virada = true;
    renderizarTabuleiroMemoria();

    if (!primeiraCarta) {
      primeiraCarta = carta;
      anunciar(`Carta ${indice + 1} virada.`);
      return;
    }

    segundaCarta = carta;
    bloqueioJogada = true;
    tentativasMemoria += 1;
    if (memoriaTentativas) memoriaTentativas.textContent = String(tentativasMemoria);
    verificarParMemoria();
  }

  function tratarTrapFocoModalMemoria(event) {
    if (!memoriaModal?.open || event.key !== "Tab") return;
    const focaveis = [...memoriaModal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])")]
      .filter((el) => !el.hasAttribute("disabled"));
    if (!focaveis.length) return;

    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];

    if (event.shiftKey && document.activeElement === primeiro) {
      event.preventDefault();
      ultimo.focus();
    } else if (!event.shiftKey && document.activeElement === ultimo) {
      event.preventDefault();
      primeiro.focus();
    }
  }

  if (memoriaTabuleiro && memoriaIniciar && memoriaEmbaralhar) {
    recordeMemoria = carregarRecorde();
    atualizarRecordeUI();
    iniciarNovaRodada(false);
    memoriaIniciar.textContent = "Iniciar";

    memoriaIniciar.addEventListener("click", () => {
      iniciarNovaRodada(true);
    });

    memoriaEmbaralhar.addEventListener("click", () => {
      iniciarNovaRodada(false);
      memoriaIniciar.textContent = "Iniciar";
      anunciar("Cartas embaralhadas.");
    });

    memoriaModalFechar?.addEventListener("click", fecharModalMemoria);
    memoriaJogarNovamente?.addEventListener("click", () => {
      fecharModalMemoria();
      abrirDialogMemoria();
      iniciarNovaRodada(true);
    });

    memoriaCopiarResultado?.addEventListener("click", async () => {
      if (!textoResultadoFinal) return;
      try {
        await navigator.clipboard.writeText(textoResultadoFinal);
        anunciar("Resultado copiado para a area de transferencia.");
      } catch (erro) {
        anunciar("Nao foi possivel copiar o resultado.");
      }
    });

    memoriaModal?.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        fecharModalMemoria();
        return;
      }
      tratarTrapFocoModalMemoria(event);
    });

    memoriaModal?.addEventListener("click", (event) => {
      const rect = memoriaModal.getBoundingClientRect();
      const cliqueFora =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (cliqueFora) fecharModalMemoria();
    });

    memoriaModal?.addEventListener("cancel", (event) => {
      event.preventDefault();
      fecharModalMemoria();
    });

    memoriaModal?.addEventListener("close", () => {
      sincronizarBloqueioScroll();
      memoriaIniciar?.focus();
    });

    fecharMemoria?.addEventListener("click", fecharDialogMemoria);

    memoriaDialog?.addEventListener("click", (event) => {
      const rect = memoriaDialog.getBoundingClientRect();
      const cliqueFora =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (cliqueFora) fecharDialogMemoria();
    });

    memoriaDialog?.addEventListener("cancel", (event) => {
      event.preventDefault();
      fecharDialogMemoria();
    });

    memoriaDialog?.addEventListener("close", sincronizarBloqueioScroll);
  }

  const secoes = [...document.querySelectorAll("main section[id]")];
  const topo = document.getElementById("topo");
  const linksMenu = [...document.querySelectorAll("#menu-principal a[data-link]")];
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const menuClose = document.getElementById("menu-close");
  const menuBackdrop = document.getElementById("menu-backdrop");
  const menuPainel = siteNav?.querySelector(".menu-painel");
  const menuA11y = document.getElementById("menu-a11y");
  let ultimoFocoMenu = null;

  function atualizarOffsetCabecalho() {
    if (!topo) return;
    const altura = Math.ceil(topo.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-offset", `${altura + 12}px`);
  }

  atualizarOffsetCabecalho();

  function menuAberto() {
    return Boolean(siteNav?.classList.contains("aberto"));
  }

  function atualizarBotaoMenu(ativo) {
    menuToggle?.setAttribute("aria-expanded", String(ativo));
    if (menuToggle) menuToggle.innerHTML = ativo ? "<span aria-hidden=\"true\">✕</span>" : "<span aria-hidden=\"true\">☰</span>";
  }

  function focaveisMenu() {
    if (!menuPainel) return [];
    return [...menuPainel.querySelectorAll("button, [href], [tabindex]:not([tabindex=\"-1\"])")]
      .filter((el) => !el.hasAttribute("disabled"));
  }

  function abrirMenuMobile() {
    if (!siteNav || menuAberto()) return;
    ultimoFocoMenu = document.activeElement;
    siteNav.classList.add("aberto");
    document.body.classList.add("menu-aberto");
    atualizarBotaoMenu(true);
    const primeiros = focaveisMenu();
    if (primeiros.length) primeiros[0].focus();
  }

  function fecharMenuMobile(restaurarFoco = true) {
    if (!siteNav) return;
    siteNav.classList.remove("aberto");
    document.body.classList.remove("menu-aberto");
    atualizarBotaoMenu(false);
    if (restaurarFoco && ultimoFocoMenu instanceof HTMLElement) {
      ultimoFocoMenu.focus();
    }
  }

  function alternarMenuMobile() {
    if (menuAberto()) {
      fecharMenuMobile();
    } else {
      abrirMenuMobile();
    }
  }

  menuToggle?.addEventListener("click", alternarMenuMobile);
  menuClose?.addEventListener("click", () => fecharMenuMobile());
  menuBackdrop?.addEventListener("click", () => fecharMenuMobile());

  linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 760) fecharMenuMobile();
    });
  });

  gatilhosAbrirMemoria.forEach((gatilho) => {
    gatilho.addEventListener("click", () => {
      if (!memoriaTabuleiro || !memoriaIniciar || !memoriaEmbaralhar) return;
      ultimoFocoMemoria = gatilho;
      if (window.innerWidth <= 760 && menuAberto()) {
        fecharMenuMobile(false);
      }
      abrirDialogMemoria();
      iniciarNovaRodada(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (!menuAberto()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      fecharMenuMobile();
      return;
    }

    if (event.key !== "Tab") return;
    const focaveis = focaveisMenu();
    if (!focaveis.length) return;
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];

    if (event.shiftKey && document.activeElement === primeiro) {
      event.preventDefault();
      ultimo.focus();
    } else if (!event.shiftKey && document.activeElement === ultimo) {
      event.preventDefault();
      primeiro.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) fecharMenuMobile(false);
    atualizarOffsetCabecalho();
  });

  if (secoes.length && linksMenu.length) {
    const observador = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const alvo = `#${entry.target.id}`;
          linksMenu.forEach((link) => {
            link.classList.toggle("ativo", link.getAttribute("href") === alvo);
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 }
    );

    secoes.forEach((secao) => observador.observe(secao));
  }

  const btnTopo = document.getElementById("voltar-topo");
  const prefereMovimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const btnA11y = document.getElementById("toggle-a11y");
  const a11yDialog = document.getElementById("a11y-dialog");
  const a11yFechar = document.getElementById("a11y-fechar");
  const a11yResetar = document.getElementById("a11y-resetar");
  const campoA11yContraste = document.getElementById("a11y-contraste");
  const campoA11yTexto = document.getElementById("a11y-texto");
  const campoA11yEspacamento = document.getElementById("a11y-espacamento");
  const campoA11yLinks = document.getElementById("a11y-links");
  const campoA11yMovimento = document.getElementById("a11y-movimento");
  const chaveA11y = "aapp-a11y-v1";
  const estadoA11yPadrao = {
    contraste: false,
    textoMaior: false,
    espacamento: false,
    destacarLinks: false,
    reduzirMovimento: false
  };
  let estadoA11y = { ...estadoA11yPadrao };
  let ultimoFocoA11y = null;
  let observadorReveal = null;

  function lerEstadoA11y() {
    try {
      const salvo = localStorage.getItem(chaveA11y);
      if (!salvo) {
        const contrasteLegado = localStorage.getItem("aapp-contraste") === "true";
        return { ...estadoA11yPadrao, contraste: contrasteLegado };
      }
      const valor = JSON.parse(salvo);
      return {
        contraste: Boolean(valor?.contraste),
        textoMaior: Boolean(valor?.textoMaior),
        espacamento: Boolean(valor?.espacamento),
        destacarLinks: Boolean(valor?.destacarLinks),
        reduzirMovimento: Boolean(valor?.reduzirMovimento)
      };
    } catch (erro) {
      return { ...estadoA11yPadrao };
    }
  }

  function salvarEstadoA11y() {
    localStorage.setItem(chaveA11y, JSON.stringify(estadoA11y));
  }

  function movimentoReduzidoAtivo() {
    return prefereMovimentoReduzido.matches || document.body.classList.contains("reduzir-movimento");
  }

  const elementosReveal = [...document.querySelectorAll(".reveal")];

  function aplicarReveal() {
    if (!elementosReveal.length) return;

    if (observadorReveal) {
      observadorReveal.disconnect();
      observadorReveal = null;
    }

    if (movimentoReduzidoAtivo()) {
      elementosReveal.forEach((elemento) => elemento.classList.add("is-visible"));
      return;
    }

    observadorReveal = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    elementosReveal.forEach((elemento) => {
      if (elemento.classList.contains("is-visible")) return;
      observadorReveal.observe(elemento);
    });
  }

  function aplicarEstadoA11y() {
    document.body.classList.toggle("alto-contraste", estadoA11y.contraste);
    document.body.classList.toggle("texto-maior", estadoA11y.textoMaior);
    document.body.classList.toggle("espacamento-leitura", estadoA11y.espacamento);
    document.body.classList.toggle("destacar-links", estadoA11y.destacarLinks);
    document.body.classList.toggle("reduzir-movimento", estadoA11y.reduzirMovimento);

    if (campoA11yContraste) campoA11yContraste.checked = estadoA11y.contraste;
    if (campoA11yTexto) campoA11yTexto.checked = estadoA11y.textoMaior;
    if (campoA11yEspacamento) campoA11yEspacamento.checked = estadoA11y.espacamento;
    if (campoA11yLinks) campoA11yLinks.checked = estadoA11y.destacarLinks;
    if (campoA11yMovimento) campoA11yMovimento.checked = estadoA11y.reduzirMovimento;

    aplicarReveal();
  }

  function atualizarA11y(novoEstadoParcial) {
    estadoA11y = { ...estadoA11y, ...novoEstadoParcial };
    aplicarEstadoA11y();
    salvarEstadoA11y();
  }

  function abrirPainelA11y(gatilho = null) {
    if (!a11yDialog || a11yDialog.open) return;
    ultimoFocoA11y = gatilho;
    if (window.innerWidth <= 760 && menuAberto()) {
      fecharMenuMobile(false);
    }
    a11yDialog.showModal();
    sincronizarBloqueioScroll();
    a11yFechar?.focus();
  }

  function fecharPainelA11y() {
    if (!a11yDialog?.open) return;
    a11yDialog.close();
    sincronizarBloqueioScroll();
    if (ultimoFocoA11y instanceof HTMLElement) {
      ultimoFocoA11y.focus();
    }
  }

  estadoA11y = lerEstadoA11y();
  aplicarEstadoA11y();

  if (btnTopo) {
    btnTopo.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: movimentoReduzidoAtivo() ? "auto" : "smooth" });
    });

    window.addEventListener("scroll", () => {
      btnTopo.classList.toggle("visivel", window.scrollY > 400);
    });
  }

  btnA11y?.addEventListener("click", () => abrirPainelA11y(btnA11y));
  menuA11y?.addEventListener("click", () => abrirPainelA11y(menuA11y));
  a11yFechar?.addEventListener("click", fecharPainelA11y);

  a11yDialog?.addEventListener("click", (event) => {
    const rect = a11yDialog.getBoundingClientRect();
    const cliqueFora =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (cliqueFora) fecharPainelA11y();
  });

  a11yDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    fecharPainelA11y();
  });

  a11yDialog?.addEventListener("close", sincronizarBloqueioScroll);

  campoA11yContraste?.addEventListener("change", () => {
    atualizarA11y({ contraste: campoA11yContraste.checked });
  });

  campoA11yTexto?.addEventListener("change", () => {
    atualizarA11y({ textoMaior: campoA11yTexto.checked });
  });

  campoA11yEspacamento?.addEventListener("change", () => {
    atualizarA11y({ espacamento: campoA11yEspacamento.checked });
  });

  campoA11yLinks?.addEventListener("change", () => {
    atualizarA11y({ destacarLinks: campoA11yLinks.checked });
  });

  campoA11yMovimento?.addEventListener("change", () => {
    atualizarA11y({ reduzirMovimento: campoA11yMovimento.checked });
  });

  a11yResetar?.addEventListener("click", () => {
    estadoA11y = { ...estadoA11yPadrao };
    aplicarEstadoA11y();
    salvarEstadoA11y();
  });

  if (typeof prefereMovimentoReduzido.addEventListener === "function") {
    prefereMovimentoReduzido.addEventListener("change", aplicarReveal);
  } else if (typeof prefereMovimentoReduzido.addListener === "function") {
    prefereMovimentoReduzido.addListener(aplicarReveal);
  }

  const climaCard = document.querySelector(".clima-card");
  const climaStatus = document.getElementById("clima-status");
  const climaIcone = document.getElementById("clima-icone");
  const climaTemp = document.getElementById("clima-temp");
  const climaCondicao = document.getElementById("clima-condicao");
  const climaVento = document.getElementById("clima-vento");
  const climaChuvaAgora = document.getElementById("clima-chuva-agora");
  const climaMax = document.getElementById("clima-max");
  const climaMin = document.getElementById("clima-min");
  const climaChuvaDia = document.getElementById("clima-chuva-dia");
  const climaAtualizado = document.getElementById("clima-atualizado");
  const climaAtualizar = document.getElementById("clima-atualizar");

  const climaConfig = {
    latitude: -25.673533,
    longitude: -48.511062,
    timezone: "America/Sao_Paulo"
  };
  const climaCacheKey = "aapp-clima-cache-v1";
  const climaCacheTtlMs = 10 * 60 * 1000;
  const climaIntervaloMs = 15 * 60 * 1000;

  function formatarNumero(valor, casas = 1) {
    if (typeof valor !== "number" || Number.isNaN(valor)) return "--";
    return valor.toFixed(casas).replace(".", ",");
  }

  function grausParaDirecao(graus) {
    if (typeof graus !== "number" || Number.isNaN(graus)) return "--";
    const direcoes = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
    const indice = Math.round(((graus % 360) / 45)) % 8;
    return direcoes[indice];
  }

  function wmoToTextPt(code) {
    if (code === 0) return "céu limpo";
    if (code >= 1 && code <= 3) return "nuvens variáveis";
    if (code >= 45 && code <= 48) return "nevoeiro";
    if (code >= 51 && code <= 57) return "garoa";
    if (code >= 61 && code <= 67) return "chuva";
    if (code >= 71 && code <= 77) return "neve";
    if (code >= 80 && code <= 82) return "pancadas de chuva";
    if (code === 95) return "trovoadas";
    if (code >= 96 && code <= 99) return "trovoadas com granizo";
    return "condição variável";
  }

  function wmoToIcon(code) {
    if (code === 0) return "☀️";
    if (code >= 1 && code <= 3) return "⛅";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 57) return "🌦️";
    if (code >= 61 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code === 95) return "⛈️";
    if (code >= 96 && code <= 99) return "⛈️";
    return "🌤️";
  }

  function atualizarStatusClima(texto, erro = false) {
    if (!climaStatus) return;
    climaStatus.textContent = texto;
    climaStatus.classList.toggle("erro", erro);
  }

  function definirEstadoCardClima(estado) {
    if (!climaCard) return;
    climaCard.dataset.state = estado;
  }

  function formatarHoraAtualizacao(valor) {
    if (typeof valor !== "string") return "--:--";
    const hora = valor.slice(11, 16);
    if (!hora || hora.length !== 5) return "--:--";
    return hora;
  }

  function lerCacheClima() {
    try {
      const bruto = localStorage.getItem(climaCacheKey);
      if (!bruto) return null;
      const cache = JSON.parse(bruto);
      if (!cache || typeof cache !== "object") return null;
      if (typeof cache.timestamp !== "number" || !cache.payload) return null;
      const aindaValido = Date.now() - cache.timestamp < climaCacheTtlMs;
      return aindaValido ? cache.payload : null;
    } catch (erro) {
      return null;
    }
  }

  function salvarCacheClima(payload) {
    try {
      localStorage.setItem(
        climaCacheKey,
        JSON.stringify({
          timestamp: Date.now(),
          payload
        })
      );
    } catch (erro) {
      return;
    }
  }

  function validarPayloadClima(payload) {
    const current = payload?.current;
    const daily = payload?.daily;
    const max = daily?.temperature_2m_max?.[0];
    const min = daily?.temperature_2m_min?.[0];
    const chuvaDia = daily?.precipitation_sum?.[0];
    return Boolean(
      current &&
      daily &&
      typeof current.temperature_2m === "number" &&
      typeof current.precipitation === "number" &&
      typeof current.weather_code === "number" &&
      typeof current.wind_speed_10m === "number" &&
      typeof current.wind_direction_10m === "number" &&
      typeof max === "number" &&
      typeof min === "number" &&
      typeof chuvaDia === "number"
    );
  }

  async function buscarClimaApi() {
    const params = new URLSearchParams({
      latitude: String(climaConfig.latitude),
      longitude: String(climaConfig.longitude),
      timezone: climaConfig.timezone,
      current: "temperature_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
      daily: "temperature_2m_max,temperature_2m_min,precipitation_sum"
    });
    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const resposta = await fetch(url, { signal: controller.signal });
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const payload = await resposta.json();
      if (!validarPayloadClima(payload)) throw new Error("Payload inválido");
      return payload;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  function renderizarClima(payload, veioDoCache = false) {
    const current = payload.current;
    const daily = payload.daily;
    const codigo = current.weather_code;
    const textoCondicao = wmoToTextPt(codigo);
    const horaAtualizacao = formatarHoraAtualizacao(current.time);

    if (climaIcone) climaIcone.textContent = wmoToIcon(codigo);
    if (climaTemp) climaTemp.textContent = `${formatarNumero(current.temperature_2m)} °C`;
    if (climaCondicao) climaCondicao.textContent = textoCondicao.charAt(0).toUpperCase() + textoCondicao.slice(1);
    if (climaVento) {
      climaVento.textContent = `Vento: ${formatarNumero(current.wind_speed_10m)} km/h (${grausParaDirecao(current.wind_direction_10m)})`;
    }
    if (climaChuvaAgora) climaChuvaAgora.textContent = `Chuva agora: ${formatarNumero(current.precipitation)} mm`;
    if (climaMax) climaMax.textContent = `${formatarNumero(daily.temperature_2m_max[0])} °C`;
    if (climaMin) climaMin.textContent = `${formatarNumero(daily.temperature_2m_min[0])} °C`;
    if (climaChuvaDia) climaChuvaDia.textContent = `${formatarNumero(daily.precipitation_sum[0])} mm`;
    if (climaAtualizado) climaAtualizado.textContent = `Atualizado às ${horaAtualizacao}`;

    if (veioDoCache) {
      atualizarStatusClima(`Exibindo dados em cache. Atualizado às ${horaAtualizacao}.`);
    } else {
      atualizarStatusClima("Dados atualizados.");
    }
    definirEstadoCardClima("ok");
  }

  function renderizarClimaErro() {
    if (climaIcone) climaIcone.textContent = "⚠️";
    if (climaTemp) climaTemp.textContent = "-- °C";
    if (climaCondicao) climaCondicao.textContent = "--";
    if (climaVento) climaVento.textContent = "Vento: -- km/h (--)";
    if (climaChuvaAgora) climaChuvaAgora.textContent = "Chuva agora: -- mm";
    if (climaMax) climaMax.textContent = "-- °C";
    if (climaMin) climaMin.textContent = "-- °C";
    if (climaChuvaDia) climaChuvaDia.textContent = "-- mm";
    if (climaAtualizado) climaAtualizado.textContent = "Atualizado às --:--";
    atualizarStatusClima("Não foi possível carregar o clima agora.", true);
    definirEstadoCardClima("erro");
  }

  async function carregarClima(opcoes = {}) {
    const { forcarAtualizacao = false, exibirLoading = true } = opcoes;
    if (!climaCard) return;

    if (!forcarAtualizacao) {
      const cache = lerCacheClima();
      if (cache) {
        renderizarClima(cache, true);
        return;
      }
    }

    if (exibirLoading) {
      atualizarStatusClima("Carregando...");
      definirEstadoCardClima("loading");
    }

    try {
      const payload = await buscarClimaApi();
      salvarCacheClima(payload);
      renderizarClima(payload, false);
    } catch (erro) {
      const cache = lerCacheClima();
      if (cache) {
        renderizarClima(cache, true);
        atualizarStatusClima("Sem conexão agora. Exibindo dados em cache.", true);
        return;
      }
      renderizarClimaErro();
    }
  }

  if (climaCard) {
    climaAtualizar?.addEventListener("click", () => {
      carregarClima({ forcarAtualizacao: true, exibirLoading: true });
    });

    carregarClima({ forcarAtualizacao: false, exibirLoading: true });
    window.setInterval(() => {
      carregarClima({ forcarAtualizacao: false, exibirLoading: false });
    }, climaIntervaloMs);
  }

  const zenaideFoto = document.getElementById("zenaide-foto");
  const zenaideWrap = document.getElementById("zenaide-wrap");

  zenaideFoto?.addEventListener(
    "error",
    () => {
      zenaideWrap?.classList.add("erro");
    },
    { once: true }
  );
})();
