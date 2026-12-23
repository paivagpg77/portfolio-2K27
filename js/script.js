/* =====================================================================
   COMPORTAMENTO DO SITE
   O conteúdo fica em dados.js. Aqui ficam só a montagem e a interação.
   ===================================================================== */

/* ---------- Utilitários ---------- */

const $ = (seletor, base = document) => base.querySelector(seletor);
const $$ = (seletor, base = document) => [...base.querySelectorAll(seletor)];

const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

// Protege o HTML caso um texto tenha caracteres como < ou &
function esc(texto = "") {
  return String(texto).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

// Campo que ainda precisa ser preenchido (some com mostrarPendencias = false)
function pendencia(texto) {
  if (!texto || !CONFIG.mostrarPendencias) return "";
  return `<p class="pendente"><strong>A preencher:</strong> ${esc(texto)}</p>`;
}

const paragrafos = (lista = []) => lista.map((t) => `<p>${esc(t)}</p>`).join("");

const itens = (lista = []) =>
  lista.length ? `<ul class="lista">${lista.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

/* ---------- Trajetória ---------- */

/* Cada marco se liga sozinho ao resto do site: se o título for igual ao nome de
   um projeto ou de um certificado em dados.js, o botão correspondente aparece. */
function montarTrajetoria() {
  $("#lista-trajetoria").innerHTML = TRAJETORIA.map((item) => {
    const projeto = PROJETOS.find((p) => p.nome === item.titulo);
    const certificado = CERTIFICADOS.findIndex((c) => c.nome === item.titulo);
    const quando = item.quando
      ? `<p class="marco__quando">${esc(item.quando)}</p>`
      : CONFIG.mostrarPendencias ? `<p class="marco__quando pendente-curto">Período</p>` : "";
    return `<li class="marco">
      <div class="marco__card">
        ${quando}
        <h3>${esc(item.titulo)}</h3>
        <p>${esc(item.texto)}</p>
        ${projeto ? `<a class="ligacao" href="#projeto-${esc(projeto.id)}">Ver projeto</a>` : ""}
        ${certificado >= 0 ? `<button type="button" class="ligacao" data-certificado="${certificado}">Ver certificado</button>` : ""}
      </div>
    </li>`;
  }).join("");
}

// A linha acompanha a rolagem e acende os marcos por onde passa
function ligarTrajetoria() {
  const lista = $("#lista-trajetoria");
  const marcos = $$(".marco", lista);
  let agendado = false;
  const desenhar = () => {
    agendado = false;
    const caixa = lista.getBoundingClientRect();
    if (!caixa.height) return;
    const linha = window.innerHeight * 0.62;
    const parte = menosMovimento.matches ? 1 : Math.min(1, Math.max(0, (linha - caixa.top) / caixa.height));
    lista.style.setProperty("--avanco", parte);
    marcos.forEach((m) => m.classList.toggle("aceso", parte === 1 || m.getBoundingClientRect().top + 40 <= linha));
  };
  const agendar = () => { if (!agendado) { agendado = true; requestAnimationFrame(desenhar); } };
  window.addEventListener("scroll", agendar, { passive: true });
  window.addEventListener("resize", agendar);
  window.addEventListener("hashchange", agendar);
  desenhar();
}

/* ---------- Projetos: cards ---------- */

function capaProjeto(p) {
  if (p.capa) return `<img src="${esc(p.capa)}" alt="${esc(p.capaAlt)}" loading="lazy">`;

  const desenho = p.ilustracao && $(`#ilustracao-${p.ilustracao}`);
  if (desenho) return desenho.innerHTML;

  const aviso = CONFIG.mostrarPendencias
    ? `<span class="capa-vazia__aviso">Espaço para a imagem de capa</span>` : "";
  return `<div class="capa-vazia"><span class="capa-vazia__nome">${esc(p.nome)}</span>${aviso}</div>`;
}

const tecnologias = (p) => {
  if (p.tecnologias.length) {
    return `<ul class="tecnologias" aria-label="Tecnologias">${p.tecnologias.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  }
  return pendencia("Tecnologias utilizadas.");
};

function montarProjetos() {
  const destaques = PROJETOS.filter((p) => p.destaque);
  const outros = PROJETOS.filter((p) => !p.destaque);

  $("#projetos-destaque").innerHTML = destaques.map((p) => `
    <li class="projeto">
      <a class="projeto__capa" href="#projeto-${esc(p.id)}" tabindex="-1" aria-hidden="true">
        ${capaProjeto(p)}
        <span class="projeto__logo"><img src="assets/projetos/${esc(p.id)}/logo.png" alt=""></span>
      </a>
      <div class="projeto__texto">
        <h3><a href="#projeto-${esc(p.id)}">${esc(p.nome)}</a></h3>
        ${p.resumo ? `<p>${esc(p.resumo)}</p>` : pendencia(p.resumoPendente)}
        ${tecnologias(p)}
        <span class="ligacao" aria-hidden="true">Ver projeto</span>
      </div>
    </li>`).join("");

  // Projeto sem logo.png na pasta: o card mostra só a capa
  $$(".projeto__logo img").forEach((img) => {
    img.addEventListener("error", () => img.parentElement.remove());
  });

  const lista = outros.map((p) => `
    <li><a class="outro" href="#projeto-${esc(p.id)}">
      <span class="outro__nome">${esc(p.nome)}</span>
      <span class="outro__resumo">${esc(p.resumo)}</span>
      <span class="outro__status">${esc(p.status)}</span>
    </a></li>`).join("");

  // A parte "Outros projetos" só aparece quando houver algum com destaque: false
  $("#outros-projetos").hidden = !lista;
  $("#lista-outros").innerHTML = lista;
}

/* ---------- Projetos: página individual ---------- */

function montarSecao(s, indice) {
  const desenho = s.ilustracao && $(`#ilustracao-${s.ilustracao}`);
  let corpo = (desenho ? `<div class="detalhe__desenho">${desenho.innerHTML}</div>` : "")
    + paragrafos(s.texto) + itens(s.lista);

  if (s.fluxo) {
    corpo += `<div class="fluxo">
      <div class="fluxo__etapas" role="tablist" aria-label="${esc(s.titulo)}">
        ${s.fluxo.map((e, i) => `<button type="button" role="tab" id="etapa-${indice}-${i}"
          aria-controls="fluxo-${indice}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"
          data-texto="${esc(e.texto)}"><span class="numero" aria-hidden="true">${i + 1}</span>${esc(e.nome)}</button>`).join("")}
      </div>
      <p class="fluxo__texto" role="tabpanel" id="fluxo-${indice}" aria-labelledby="etapa-${indice}-0">${esc(s.fluxo[0].texto)}</p>
    </div>`;
  }

  if (s.colunas) {
    const colunas = s.colunas.map((c) => {
      const conteudo = paragrafos(c.texto) + itens(c.lista) + pendencia(c.pendente);
      return conteudo ? `<div><h3>${esc(c.titulo)}</h3>${conteudo}</div>` : "";
    }).join("");
    if (colunas) corpo += `<div class="colunas">${colunas}</div>`;
  }

  if (s.imagens && s.imagens.length) {
    corpo += `<div class="galeria">${s.imagens.map((img) => `
      <button type="button" class="galeria__item" data-imagem="${esc(img.arquivo)}" data-legenda="${esc(img.legenda)}">
        <img src="${esc(img.arquivo)}" alt="${esc(img.legenda)}" loading="lazy">
        <span>${esc(img.legenda)}</span>
      </button>`).join("")}</div>`;
  }

  if (s.links && s.links.length) {
    corpo += `<ul class="lista">${s.links.map((l) =>
      `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nome)}</a></li>`).join("")}</ul>`;
  }

  corpo += pendencia(s.pendente);

  // Uma seção sem nada para mostrar não aparece no site
  return corpo ? `<section class="detalhe__secao" id="secao-${indice}"><h2 tabindex="-1">${esc(s.titulo)}</h2><div>${corpo}</div></section>` : "";
}

function montarDetalhe(p) {
  const posicao = PROJETOS.indexOf(p);
  const proximo = PROJETOS[(posicao + 1) % PROJETOS.length];
  const secoes = p.secoes.map(montarSecao).join("");

  $("#detalhe").innerHTML = `
    <div class="limite">
      <a class="voltar" href="#projetos">Voltar para projetos</a>
      <header class="detalhe__topo">
        <h1 tabindex="-1">${esc(p.nome)}</h1>
        ${p.resumo ? `<p class="projeto__resumo">${esc(p.resumo)}</p>` : pendencia(p.resumoPendente)}
        ${p.participacao ? `<p class="detalhe__participacao">${esc(p.participacao)}</p>` : pendencia(p.participacaoPendente)}
        <div class="detalhe__ficha">
          ${tecnologias(p)}
          ${p.status ? `<p>${esc(p.status)}</p>` : ""}
          ${p.github ? `<a class="botao" href="${esc(p.github)}" target="_blank" rel="noopener">Ver código no GitHub</a>` : ""}
        </div>
      </header>
      <div class="detalhe__capa">${capaProjeto(p)}</div>
      <div class="detalhe__area">
        <nav class="indice" aria-label="Nesta página"></nav>
        <div class="detalhe__secoes">${secoes || "<p>A apresentação deste projeto está sendo preparada.</p>"}</div>
      </div>
      ${proximo !== p ? `<a class="proximo" href="#projeto-${esc(proximo.id)}"><span>Próximo projeto</span><strong>${esc(proximo.nome)}</strong></a>` : ""}
    </div>`;

  // Índice lateral, montado a partir das seções que realmente apareceram
  $(".indice").innerHTML = $$(".detalhe__secao").map((secao) =>
    `<button type="button" data-ir="${secao.id}">${$("h2", secao).innerHTML}</button>`).join("");
  marcarIndice();
}

// Preenche no índice o círculo da seção que está sendo lida
function marcarIndice() {
  const secoes = $$(".detalhe__secao");
  if (!secoes.length) return;
  const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const atual = noFim ? secoes[secoes.length - 1]
    : secoes.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.35).pop() || secoes[0];
  $$(".indice button").forEach((b) => b.setAttribute("aria-current", b.dataset.ir === atual.id));
}

// Etapas clicáveis (mouse, toque e setas do teclado)
function selecionarEtapa(botao) {
  const grupo = botao.closest(".fluxo");
  $$("[role=tab]", grupo).forEach((b) => {
    b.setAttribute("aria-selected", b === botao);
    b.tabIndex = b === botao ? 0 : -1;
  });
  const painel = $(".fluxo__texto", grupo);
  painel.textContent = botao.dataset.texto;
  painel.setAttribute("aria-labelledby", botao.id);
}

function ligarDetalhe() {
  const area = $("#detalhe");
  area.addEventListener("click", (e) => {
    const etapa = e.target.closest("[role=tab]");
    if (etapa) selecionarEtapa(etapa);
    const ir = e.target.closest("[data-ir]");
    if (ir) {
      const secao = document.getElementById(ir.dataset.ir);
      secao.scrollIntoView();
      $("h2", secao).focus({ preventScroll: true });
    }
    const foto = e.target.closest("[data-imagem]");
    if (foto) abrirVisualizador({ titulo: foto.dataset.legenda, imagem: foto.dataset.imagem });
  });
  area.addEventListener("keydown", (e) => {
    const etapa = e.target.closest("[role=tab]");
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!etapa || !passo) return;
    e.preventDefault();
    const todas = $$("[role=tab]", etapa.parentElement);
    const alvo = todas[(todas.indexOf(etapa) + passo + todas.length) % todas.length];
    selecionarEtapa(alvo);
    alvo.focus();
  });
}

/* ---------- Navegação entre a página principal e os projetos ---------- */

const tituloOriginal = document.title;

function navegar(primeiraVez = false) {
  const destino = decodeURIComponent(location.hash.slice(1));
  const projeto = PROJETOS.find((p) => `projeto-${p.id}` === destino);
  const estavaNoDetalhe = !$("#detalhe").hidden;

  $("#principal").hidden = Boolean(projeto);
  $("#detalhe").hidden = !projeto;
  $(".pular").hidden = Boolean(projeto); // o atalho aponta para a página principal
  fecharMenu();

  if (projeto) {
    montarDetalhe(projeto);
    document.title = `${projeto.nome} | Gabriel Paiva`;
    marcarMenu("projetos");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!primeiraVez) $("#detalhe h1").focus({ preventScroll: true });
    return;
  }

  document.title = tituloOriginal;
  // Ao voltar de um projeto, a seção só existe na tela a partir de agora
  if (estavaNoDetalhe || primeiraVez) {
    const secao = destino && document.getElementById(destino);
    if (secao) secao.scrollIntoView({ behavior: "instant" });
    else if (estavaNoDetalhe) window.scrollTo({ top: 0, behavior: "instant" });
  }
}

/* ---------- Menu ---------- */

const botaoMenu = $("#botao-menu");
const menu = $("#menu");

function fecharMenu() {
  menu.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
}

function marcarMenu(id) {
  $$("a", menu).forEach((a) => {
    if (a.hash === `#${id}`) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

function ligarMenu() {
  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) fecharMenu(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("aberto")) {
      fecharMenu();
      botaoMenu.focus();
    }
  });

  // Destaca no menu a seção que está na tela
  const secoes = $$("#principal > section[id]");
  let agendado = false;
  const atualizar = () => {
    agendado = false;
    if ($("#principal").hidden) { marcarIndice(); return; }
    const linha = window.innerHeight * 0.4;
    const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const atual = noFim ? secoes[secoes.length - 1]
      : secoes.filter((s) => s.getBoundingClientRect().top <= linha).pop();
    if (atual) marcarMenu(atual.id);
  };
  window.addEventListener("scroll", () => {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  atualizar();
}

/* ---------- Certificados ---------- */

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
  "agosto", "setembro", "outubro", "novembro", "dezembro"];

function dataPorExtenso(data = "") {
  const [ano, mes] = data.split("-");
  return mes ? `${MESES[Number(mes) - 1]} de ${ano}` : ano;
}

const quandoCertificado = (c) => c.periodo || dataPorExtenso(c.data);

// "Programação" e "programacao" devem dar o mesmo resultado na pesquisa
const simplificar = (t = "") => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const filtro = { categoria: "", instituicao: "", ano: "", busca: "" };

const certificadosVisiveis = () =>
  CERTIFICADOS.filter((c) => !c.reservado || CONFIG.mostrarPendencias);

function preencherSelect(select, valores, rotulo) {
  select.innerHTML = `<option value="">${rotulo}</option>` +
    valores.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
  select.disabled = valores.length === 0;
}

function montarFiltros() {
  const lista = certificadosVisiveis();
  const unicos = (campo) => [...new Set(lista.map(campo).filter(Boolean))];

  const usadas = CATEGORIAS.filter((cat) => lista.some((c) => c.categoria === cat));
  $("#filtro-categorias").innerHTML = ["", ...usadas].map((cat) =>
    `<button type="button" data-categoria="${esc(cat)}" aria-pressed="${cat === filtro.categoria}">${esc(cat || "Todos")}</button>`
  ).join("");

  preencherSelect($("#filtro-instituicao"), unicos((c) => c.instituicao).sort((a, b) => a.localeCompare(b, "pt-BR")), "Todas as instituições");
  preencherSelect($("#filtro-ano"), unicos((c) => (c.data || "").slice(0, 4)).sort().reverse(), "Todos os anos");
  $("#barra-filtros").hidden = lista.length === 0;
}

function miniatura(c) {
  if (c.imagem) return `<img src="${esc(c.imagem)}" alt="" loading="lazy">`;
  return `<span class="folha">${c.reservado ? "Miniatura do certificado" : "Documento em PDF"}</span>`;
}

function listarCertificados() {
  const busca = simplificar(filtro.busca.trim());
  const visiveis = certificadosVisiveis();
  const lista = visiveis
    .filter((c) => !filtro.categoria || c.categoria === filtro.categoria)
    .filter((c) => !filtro.instituicao || c.instituicao === filtro.instituicao)
    .filter((c) => !filtro.ano || (c.data || "").startsWith(filtro.ano))
    .filter((c) => !busca || simplificar(`${c.nome || "nome do curso"} ${c.instituicao || ""} ${c.categoria}`).includes(busca))
    .sort((a, b) => (b.data || "").localeCompare(a.data || "")); // mais recentes primeiro

  $("#lista-certificados").innerHTML = lista.map((c) => {
    const indice = CERTIFICADOS.indexOf(c);
    return `<li>
      <button type="button" class="certificado ${c.reservado ? "certificado--reservado" : ""}" data-certificado="${indice}">
        <span class="certificado__miniatura">${miniatura(c)}</span>
        <span class="certificado__nome">${esc(c.reservado ? "Nome do curso" : c.nome)}</span>
        <span>${esc(c.reservado ? "Instituição emissora" : c.instituicao)}</span>
        <span>${c.reservado ? "Data de emissão, carga horária"
          : esc([quandoCertificado(c), c.cargaHoraria].filter(Boolean).join(", "))}</span>
        <span class="certificado__categoria">${esc(c.categoria)}</span>
        <span class="certificado__acao">Visualizar certificado</span>
      </button>
    </li>`;
  }).join("");

  const aviso = $("#aviso-certificados");
  const reais = lista.filter((c) => !c.reservado).length;
  if (!visiveis.length) aviso.textContent = "Os certificados serão publicados aqui em breve.";
  else if (!lista.length) aviso.textContent = "Nenhum certificado encontrado. Tente outra categoria ou limpe a pesquisa.";
  else if (!reais) aviso.textContent = "Espaços reservados até a inclusão dos documentos.";
  else aviso.textContent = reais === 1 ? "1 certificado" : `${reais} certificados`;
}

function ligarCertificados() {
  $("#filtro-categorias").addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao) return;
    filtro.categoria = botao.dataset.categoria;
    $$("button", e.currentTarget).forEach((b) => b.setAttribute("aria-pressed", b === botao));
    listarCertificados();
  });
  $("#filtro-instituicao").addEventListener("change", (e) => { filtro.instituicao = e.target.value; listarCertificados(); });
  $("#filtro-ano").addEventListener("change", (e) => { filtro.ano = e.target.value; listarCertificados(); });
  $("#busca-certificado").addEventListener("input", (e) => { filtro.busca = e.target.value; listarCertificados(); });

  // Vale para a galeria e para os botões da trajetória
  $("#principal").addEventListener("click", (e) => {
    const botao = e.target.closest("[data-certificado]");
    if (!botao) return;
    const c = CERTIFICADOS[botao.dataset.certificado];
    abrirVisualizador(c.reservado
      ? { titulo: "Espaço reservado", vazio: "O certificado aparece aqui em tamanho maior depois que o arquivo for colocado em assets/certificados/ e cadastrado em js/dados.js." }
      : { titulo: c.nome, detalhe: [c.instituicao, quandoCertificado(c), c.cargaHoraria].filter(Boolean).join(", "), imagem: c.imagem, pdf: c.pdf });
  });
}

/* ---------- Visualizador (certificados e fotos dos projetos) ---------- */

const visualizador = $("#visualizador");

function abrirVisualizador({ titulo, detalhe = "", imagem = "", pdf = "", vazio = "" }) {
  $("#visualizador-titulo").textContent = titulo;
  $("#visualizador-detalhe").textContent = detalhe;
  $("#visualizador-corpo").innerHTML = imagem
    ? `<img src="${esc(imagem)}" alt="${esc(titulo)}">`
    : pdf
      ? `<iframe src="${esc(pdf)}" title="${esc(titulo)}"></iframe>`
      : `<p class="visualizador__vazio">${esc(vazio)}</p>`;

  const link = $("#visualizador-abrir");
  link.hidden = !(pdf || imagem);
  link.href = pdf || imagem || "#";
  link.textContent = pdf ? "Abrir PDF em nova aba" : "Abrir imagem em nova aba";
  visualizador.showModal();
}

function ligarVisualizador() {
  $("#visualizador-fechar").addEventListener("click", () => visualizador.close());
  // Clique fora da janela também fecha
  visualizador.addEventListener("click", (e) => { if (e.target === visualizador) visualizador.close(); });
  visualizador.addEventListener("close", () => { $("#visualizador-corpo").innerHTML = ""; });
}

/* ---------- Habilidades ---------- */

/* O teclado usa o campo "uso" de cada tecnologia em dados.js: se o texto cita o
   nome de um projeto (ou "neste site"), a tecla fica ligada a ele. */
function projetosDaTecnologia(t) {
  const uso = simplificar(t.uso);
  const todos = /\b(tres|todos os) projetos\b/.test(uso);
  return PROJETOS.filter((p) => todos || uso.includes(simplificar(p.nome)));
}

const TECNOLOGIAS = HABILIDADES.flatMap((g) => g.itens.map((t) => ({ ...t, categoria: g.categoria, projetos: projetosDaTecnologia(t) })));
const iconeTecnologia = (t, tamanho) => t.icone
  ? `<img src="assets/images/tecnologias/${esc(t.icone)}" alt="" width="${tamanho}" height="${tamanho}">` : "";

function montarHabilidades() {
  let i = 0;
  $("#teclado").innerHTML = HABILIDADES.map((g) => `
    <div class="fileira" role="group" aria-label="${esc(g.categoria)}">
      <p>${esc(g.categoria)}</p>
      <div>${g.itens.map((t) => {
        const n = i++;
        return `<button type="button" class="tecla" data-tecla="${n}" aria-pressed="false" tabindex="${n ? -1 : 0}">${iconeTecnologia(t, 26)}<span>${esc(t.nome)}</span></button>`;
      }).join("")}</div>
    </div>`).join("");
  if (TECNOLOGIAS.length) apertarTecla(0);
}

function apertarTecla(n) {
  const t = TECNOLOGIAS[n];
  $$(".tecla").forEach((b) => {
    const ativa = Number(b.dataset.tecla) === n;
    b.setAttribute("aria-pressed", ativa);
    b.tabIndex = ativa ? 0 : -1;
  });
  const uso = simplificar(t.uso);
  const semLigacao = t.uso && !t.projetos.length && !uso.includes("neste site");
  $("#painel-tecla").innerHTML = `
    <div class="painel__topo">${iconeTecnologia(t, 44)}<div><p>${esc(t.categoria)}</p><h3>${esc(t.nome)}</h3></div></div>
    ${t.projetos.length ? `<p>Onde usei:</p>
      <ul>${t.projetos.map((p) => `<li><a href="#projeto-${esc(p.id)}" data-acende="${esc(p.id)}">
        <img src="assets/projetos/${esc(p.id)}/simbolo.png" alt=""><span>${esc(p.nome)}</span></a></li>`).join("")}</ul>` : ""}
    ${uso.includes("neste site") ? `<p>${t.projetos.length ? "Também usei" : "Usei"} para construir este site.</p>` : ""}
    ${semLigacao ? `<p>Usei ${esc(t.uso)}.</p>` : ""}
    ${t.uso ? "" : `<p>Faz parte do que conheço e venho estudando.</p>`}`;
  // Projeto sem simbolo.png na pasta: fica só o nome
  $$("#painel-tecla li img").forEach((img) => img.addEventListener("error", () => img.remove()));
}

function ligarTeclado() {
  const teclado = $("#teclado");
  const painel = $("#painel-tecla");
  teclado.addEventListener("click", (e) => {
    const tecla = e.target.closest(".tecla");
    if (tecla) apertarTecla(Number(tecla.dataset.tecla));
  });
  teclado.addEventListener("keydown", (e) => {
    const atual = e.target.closest(".tecla");
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!atual || !passo) return;
    e.preventDefault();
    const n = (Number(atual.dataset.tecla) + passo + TECNOLOGIAS.length) % TECNOLOGIAS.length;
    apertarTecla(n);
    $(`[data-tecla="${n}"]`).focus();
  });
  // Passar por um projeto acende as teclas que ele usa
  const acender = (id) => $$(".tecla").forEach((b) =>
    b.classList.toggle("acesa", Boolean(id) && TECNOLOGIAS[b.dataset.tecla].projetos.some((p) => p.id === id)));
  ["pointerover", "focusin"].forEach((ev) => painel.addEventListener(ev, (e) => acender(e.target.closest("[data-acende]")?.dataset.acende)));
  ["pointerleave", "focusout"].forEach((ev) => painel.addEventListener(ev, () => acender("")));
}

/* ---------- Faixas cruzadas ---------- */

function montarFaixas() {
  const encher = (alvo, palavras) => {
    const trecho = `<p>${palavras.map((p) => `<span>${esc(p)}</span>`).join("")}</p>`;
    $(alvo).innerHTML = trecho.repeat(4);
  };
  encher("#faixa-tecnologias", TECNOLOGIAS.map((t) => t.nome));
  encher("#faixa-ideias", ["Back-End", "APIs", "Bancos de dados", "Integração de sistemas", "Projetos reais", "Estágio em 2027"]);
}

/* ---------- Contato ---------- */

function montarEmail() {
  const linha = $("#contato-email");
  const icone = `<span class="canal__icone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg></span>`;
  if (CONFIG.email) {
    linha.innerHTML = `<div class="canal">${icone}<span><small>E-mail</small><strong><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></strong></span>
      <button type="button" class="botao" id="copiar-email">Copiar</button></div>`;
    $("#copiar-email").addEventListener("click", async (e) => {
      const botao = e.currentTarget;
      try { await navigator.clipboard.writeText(CONFIG.email); botao.textContent = "Copiado"; }
      catch { botao.textContent = "Não copiou"; }
      setTimeout(() => { botao.textContent = "Copiar"; }, 2000);
    });
  } else if (CONFIG.mostrarPendencias) {
    linha.innerHTML = pendencia("seu e-mail, em js/dados.js.");
  } else {
    linha.hidden = true;
  }
}

/* ---------- Títulos ----------
   O traço embaixo do título se desenha quando ele entra na tela. */

function ligarTitulos() {
  if (menosMovimento.matches || !("IntersectionObserver" in window)) return;
  const observador = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("por-tracar");
    observador.unobserve(e.target);
  }), { rootMargin: "0px 0px -15% 0px" });
  $$("#principal .titulo").forEach((t) => { t.classList.add("por-tracar"); observador.observe(t); });
}

/* ---------- Feixe da abertura ----------
   Um feixe de luz feito de linhas finas que correm na diagonal, como dados em
   trânsito. Para quando sai da tela, e fica parado para quem prefere menos animação. */

function ligarFeixe() {
  const tela = $("#feixe");
  const ctx = tela.getContext("2d");
  const ANGULO = -0.36;
  let largura = 0, altura = 0, linhas = [], ativo = false, visivel = true, antes = 0;

  function medir() {
    const escala = Math.min(window.devicePixelRatio || 1, 1.5);
    largura = tela.clientWidth;
    altura = tela.clientHeight;
    if (!largura) return;
    tela.width = largura * escala;
    tela.height = altura * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    const alcance = largura * 0.75 + 300;
    const espessura = Math.min(altura * 0.34, 300);
    linhas = Array.from({ length: Math.round(Math.min(260, 90 + largura / 9)) }, () => {
      // Mais linhas perto do centro do feixe
      const desvio = (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
      const perto = 1 - Math.abs(desvio);
      return {
        x: (Math.random() * 2 - 1) * alcance, y: desvio * espessura, alcance,
        tamanho: 60 + Math.random() * 260, ritmo: 25 + Math.random() * 90 * perto,
        brilho: 0.08 + perto * perto * (0.25 + Math.random() * 0.6), grossura: Math.random() < 0.12 ? 2.2 : 1
      };
    });
    desenhar(0);
  }

  function desenhar(dt) {
    ctx.clearRect(0, 0, largura, altura);
    ctx.save();
    ctx.translate(largura * 0.6, altura * 0.46);
    ctx.rotate(ANGULO);
    ctx.globalCompositeOperation = "lighter";
    for (const l of linhas) {
      l.x += l.ritmo * dt;
      if (l.x > l.alcance) l.x = -l.alcance - l.tamanho;
      const cor = ctx.createLinearGradient(l.x, 0, l.x + l.tamanho, 0);
      cor.addColorStop(0, "rgba(47,107,255,0)");
      cor.addColorStop(0.75, `rgba(90,146,255,${l.brilho})`);
      cor.addColorStop(1, `rgba(214,229,255,${l.brilho})`);
      ctx.fillStyle = cor;
      ctx.fillRect(l.x, l.y, l.tamanho, l.grossura);
    }
    ctx.restore();
  }

  function quadro(agora) {
    if (!visivel || document.hidden) { ativo = false; return; }
    desenhar(Math.min(0.05, (agora - antes) / 1000));
    antes = agora;
    requestAnimationFrame(quadro);
  }
  const ligar = () => {
    if (ativo || menosMovimento.matches || !visivel || document.hidden) return;
    ativo = true;
    antes = performance.now();
    requestAnimationFrame(quadro);
  };

  new ResizeObserver(medir).observe(tela);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ligar(); }).observe(tela);
  document.addEventListener("visibilitychange", ligar);
}

/* ---------- Início ---------- */

montarTrajetoria();
montarProjetos();
montarFiltros();
listarCertificados();
montarHabilidades();
montarEmail();
ligarMenu();
ligarDetalhe();
ligarCertificados();
ligarVisualizador();
navegar(true);
ligarTeclado();
montarFaixas();
ligarTrajetoria();
ligarTitulos();
ligarFeixe();
window.addEventListener("hashchange", () => navegar());
$("#ano").textContent = Math.max(2027, new Date().getFullYear());
