// ============================================================
// SCRIPT.JS – Toda la funcionalidad (mejorado)
// ============================================================

// ============================================================
// 1. PRELOADER
// ============================================================
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 2800);
});

// ============================================================
// 2. NAVBAR
// ============================================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-menu a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
  const expanded = navMenu.classList.contains('open');
  hamburger.setAttribute('aria-expanded', expanded);
});

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  let current = '';
  document.querySelectorAll('section[id]').forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    }
  });
});

// ============================================================
// 3. BOTÓN FLOTANTE
// ============================================================
const fab = document.getElementById('fab');
fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => {
  fab.style.opacity = window.scrollY > 400 ? '1' : '0';
  fab.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
});
fab.style.opacity = '0';
fab.style.pointerEvents = 'none';

// ============================================================
// 4. BARRA DE PROGRESO
// ============================================================
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
  progressBar.setAttribute('aria-valuenow', Math.round(progress));
});

// ============================================================
// 5. MODO OSCURO
// ============================================================
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☯';
}
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '☯' : '☯';
});

// ============================================================
// 6. MODO ENFOQUE
// ============================================================
const focusToggle = document.getElementById('focusToggle');
const focusMode = document.getElementById('focusMode');
const focusClose = document.getElementById('focusClose');
focusToggle.addEventListener('click', () => {
  focusMode.classList.toggle('open');
  document.body.style.overflow = focusMode.classList.contains('open') ? 'hidden' : '';
  const mainContent = document.querySelector('main') || document.body;
  const clone = mainContent.cloneNode(true);
  const focusContent = document.getElementById('focusContent');
  focusContent.innerHTML = '';
  focusContent.appendChild(clone);
});
focusClose.addEventListener('click', () => {
  focusMode.classList.remove('open');
  document.body.style.overflow = '';
});

// ============================================================
// 7. SCROLL REVEAL
// ============================================================
const sections = document.querySelectorAll('section:not(#hero)');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.15 });
sections.forEach(s => observer.observe(s));

// ============================================================
// 8. MÁQUINA DE ESCRIBIR
// ============================================================
const typingText = document.getElementById('typingText');
const phrases = [
  'Explora el pasado en la era digital.',
  'La historia se escribe con bytes.',
  'Conciencia histórica 2.0.',
  'Internet: memoria colectiva global.',
  'El pasado nunca fue tan accesible.'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;
function typeEffect() {
  const current = phrases[phraseIndex];
  if (!isDeleting) {
    typingText.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) { isDeleting = true; setTimeout(typeEffect, 2500); return; }
    setTimeout(typeEffect, 80);
  } else {
    typingText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeEffect, 500); return; }
    setTimeout(typeEffect, 40);
  }
}
typeEffect();

// ============================================================
// 9. TIMELINE INTERACTIVA
// ============================================================
document.querySelectorAll('#timelineInteractive .timeline-item').forEach(item => {
  item.addEventListener('click', () => {
    const year = item.getAttribute('data-year');
    const desc = item.getAttribute('data-desc') || item.querySelector('.desc')?.textContent || 'Evento';
    alert('📌 ' + year + ': ' + desc);
  });
});

// ============================================================
// 10. CARRUSEL
// ============================================================
const track = document.getElementById('carouselTrack');
const slides = track.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
let currentSlide = 0, totalSlides = slides.length;
function goToSlide(index) {
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;
  currentSlide = index;
  track.style.transform = 'translateX(-' + currentSlide * 100 + '%)';
}
prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
setInterval(() => goToSlide(currentSlide + 1), 5000);

// ============================================================
// 11. MODAL MUSEO
// ============================================================
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const obras = {
  mona: { titulo: 'Mona Lisa', desc: 'Obra de Leonardo da Vinci (1503-1519). Simboliza el Renacimiento y la técnica del sfumato. Digitalizada en 4K.' },
  gutenberg: { titulo: 'Biblia de Gutenberg', desc: 'Primer libro impreso con tipos móviles (1455). Ejemplar digitalizado por la Biblioteca del Congreso.' },
  rosetta: { titulo: 'Piedra Rosetta', desc: 'Estela con texto en griego, demótico y jeroglífico (196 a.C.). Clave para descifrar la escritura egipcia.' },
  codex: { titulo: 'Códice Mendoza', desc: 'Manuscrito azteca del siglo XVI que describe la historia, tributos y vida cotidiana del imperio mexica.' },
  magnacarta: { titulo: 'Magna Carta', desc: 'Documento firmado en 1215 que limitaba el poder del rey y sentó bases del constitucionalismo.' },
  shakespeare: { titulo: 'Primer folio de Shakespeare', desc: 'Recopilación de 36 obras de William Shakespeare, publicada en 1623 por sus amigos.' }
};
function openModal(id) {
  const obra = obras[id];
  if (obra) modalBody.innerHTML = '<h3>' + obra.titulo + '</h3><p>' + obra.desc + '</p>';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() { modal.classList.remove('open'); document.body.style.overflow = ''; }
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ============================================================
// 12. ACORDEÓN
// ============================================================
function toggleAccordion(header) {
  const body = header.nextElementSibling;
  const isOpen = body.classList.contains('open');
  document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.accordion-header').forEach(h => h.innerHTML = h.innerHTML.replace('▾', '▸'));
  if (!isOpen) { body.classList.add('open'); header.innerHTML = header.innerHTML.replace('▸', '▾'); }
}

// ============================================================
// 13. CONTADORES ANIMADOS
// ============================================================
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = target % 1 === 0 ? '' : 'B';
      let current = 0;
      const step = target / 80;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { clearInterval(timer); current = target; }
        el.textContent = current.toFixed(1) + (suffix ? 'B' : '');
      }, 25);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ============================================================
// 14. JUEGO DETECTA FALSA
// ============================================================
document.querySelectorAll('#fakeGame .quiz-option').forEach(btn => {
  btn.addEventListener('click', function() {
    const isCorrect = this.dataset.correct === 'true';
    const feedback = document.getElementById('fakeFeedback');
    if (isCorrect) {
      feedback.innerHTML = '✅ ¡Correcto! La afirmación D es falsa. El primer sitio web fue creado en el CERN, no por Google.';
      feedback.style.color = '#2d7d46';
    } else {
      feedback.innerHTML = '❌ Incorrecto. Esta afirmación es verdadera. Vuelve a intentarlo.';
      feedback.style.color = '#b13e3e';
    }
    document.querySelectorAll('#fakeGame .quiz-option').forEach(b => b.disabled = true);
  });
});
function resetFakeGame() {
  document.querySelectorAll('#fakeGame .quiz-option').forEach(b => b.disabled = false);
  document.getElementById('fakeFeedback').innerHTML = '';
}

// ============================================================
// 15. VERIFICADOR DE FUENTES
// ============================================================
function verificarFuente() {
  const checks = [
    document.getElementById('chkAutor').checked,
    document.getElementById('chkFecha').checked,
    document.getElementById('chkRef').checked,
    document.getElementById('chkInst').checked,
    document.getElementById('chkDom').checked,
    document.getElementById('chkPeer').checked
  ];
  const count = checks.filter(Boolean).length;
  const result = document.getElementById('fuenteResult');
  const detalle = document.getElementById('fuenteDetalle');
  if (count >= 5) {
    result.innerHTML = '✅ Fuente altamente confiable. Cumple con todos los criterios de verificación.';
    result.style.color = '#2d7d46';
    detalle.innerHTML = 'Puntuación: ' + count + '/6. Esta fuente es adecuada para trabajos académicos.';
  } else if (count >= 3) {
    result.innerHTML = '⚠️ Fuente medianamente confiable. Cumple con algunos criterios, pero requiere verificación adicional.';
    result.style.color = '#b08968';
    detalle.innerHTML = 'Puntuación: ' + count + '/6. Revisa los puntos no cumplidos.';
  } else {
    result.innerHTML = '❌ Fuente poco confiable. No cumple con los estándares mínimos.';
    result.style.color = '#b13e3e';
    detalle.innerHTML = 'Puntuación: ' + count + '/6. Busca fuentes con mayor respaldo.';
  }
}

// ============================================================
// 16. QUIZ (más preguntas)
// ============================================================
const quizData = [
  { question: '¿En qué año se creó ARPANET?', options: ['1969', '1975', '1983', '1990'], correct: 0 },
  { question: '¿Quién es considerado el padre de la World Wide Web?', options: ['Bill Gates', 'Steve Jobs', 'Tim Berners-Lee', 'Vint Cerf'], correct: 2 },
  { question: '¿Qué empresa fundó Google?', options: ['Microsoft', 'Apple', 'Google Inc.', 'Yahoo'], correct: 2 },
  { question: '¿Cuál de estos es un navegador web?', options: ['Windows', 'Chrome', 'Linux', 'WordPress'], correct: 1 },
  { question: '¿Qué significa HTTP?', options: ['HyperText Transfer Protocol', 'High Tech Transfer Protocol', 'Hyper Transfer Text Protocol', 'None'], correct: 0 },
  { question: '¿En qué año se lanzó la primera versión de Wikipedia?', options: ['2000', '2001', '2002', '2003'], correct: 1 },
  { question: '¿Qué fue Mosaic?', options: ['Un motor de búsqueda', 'Un navegador web', 'Un sistema operativo', 'Un lenguaje de programación'], correct: 1 },
  { question: '¿Cuál de las siguientes NO es una red social?', options: ['Facebook', 'Twitter', 'LinkedIn', 'Google'], correct: 3 }
];
let currentQ = 0, score = 0;
const quizContainer = document.getElementById('quizContainer');
const qTitle = document.getElementById('quizQuestion');
const qOptions = document.getElementById('quizOptions');
const qFeedback = document.getElementById('quizFeedback');
const qProgress = document.getElementById('quizProgress');
const qReset = document.getElementById('quizReset');

function loadQuiz() {
  if (currentQ >= quizData.length) {
    qTitle.textContent = '🎉 ¡Quiz completado!';
    qOptions.innerHTML = '<p>Tu puntuación: ' + score + '/' + quizData.length + '</p>';
    qProgress.style.width = '100%';
    qFeedback.innerHTML = '';
    qReset.style.display = 'inline-block';
    return;
  }
  const q = quizData[currentQ];
  qTitle.textContent = (currentQ + 1) + '. ' + q.question;
  qOptions.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.dataset.idx = idx;
    btn.addEventListener('click', () => checkAnswer(idx, btn));
    qOptions.appendChild(btn);
  });
  qFeedback.innerHTML = '';
  qProgress.style.width = ((currentQ / quizData.length) * 100) + '%';
  qReset.style.display = 'none';
}

function checkAnswer(selected, btn) {
  const q = quizData[currentQ];
  const correct = q.correct;
  const allBtns = qOptions.querySelectorAll('.quiz-option');
  allBtns.forEach(b => b.disabled = true);
  if (selected === correct) { score++; btn.classList.add('correct'); qFeedback.innerHTML = '✅ Correcto.'; }
  else { btn.classList.add('wrong'); allBtns[correct].classList.add('correct'); qFeedback.innerHTML = '❌ Incorrecto. La respuesta correcta era: ' + q.options[correct]; }
  setTimeout(() => { currentQ++; loadQuiz(); }, 1800);
}
qReset.addEventListener('click', () => { currentQ = 0; score = 0; loadQuiz(); });
loadQuiz();

// ============================================================
// 17. ENCUESTA (LocalStorage)
// ============================================================
const pollButtons = document.querySelectorAll('[data-poll]');
const pollResults = document.getElementById('pollResults');
let pollData = JSON.parse(localStorage.getItem('pollData')) || {};
function renderPoll() {
  const total = Object.values(pollData).reduce((a, b) => a + b, 0);
  if (total === 0) { pollResults.innerHTML = '<p>No hay votos aún. ¡Sé el primero!</p>'; return; }
  let html = '';
  for (const [key, val] of Object.entries(pollData)) {
    const pct = ((val / total) * 100).toFixed(1);
    html += '<div><strong>' + key + '</strong> (' + val + ' votos)</div>';
    html += '<div class="poll-bar"><div class="poll-bar-fill" style="width:' + pct + '%;"></div></div>';
  }
  pollResults.innerHTML = html;
}
pollButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    const option = this.dataset.poll;
    pollData[option] = (pollData[option] || 0) + 1;
    localStorage.setItem('pollData', JSON.stringify(pollData));
    renderPoll();
    pollButtons.forEach(b => b.disabled = true);
    this.style.opacity = '0.6';
  });
});
renderPoll();

// ============================================================
// 18. DRAG & DROP
// ============================================================
const dragItems = document.querySelectorAll('.drag-item');
const dropZone = document.getElementById('dropZone');
let draggedItem = null;
dragItems.forEach(item => {
  item.addEventListener('dragstart', function(e) { draggedItem = this; this.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
  item.addEventListener('dragend', function() { this.classList.remove('dragging'); });
});
dropZone.addEventListener('dragover', function(e) { e.preventDefault(); this.classList.add('dragover'); });
dropZone.addEventListener('dragleave', function() { this.classList.remove('dragover'); });
dropZone.addEventListener('drop', function(e) {
  e.preventDefault(); this.classList.remove('dragover');
  if (draggedItem) { this.appendChild(draggedItem); draggedItem.style.cursor = 'default'; draggedItem.draggable = false; draggedItem = null; }
});
function checkDragOrder() {
  const children = dropZone.querySelectorAll('.drag-item');
  const order = []; children.forEach(item => order.push(parseInt(item.dataset.order)));
  const correct = order.every((val, i) => val === i + 1);
  const feedback = document.getElementById('dragFeedback');
  if (correct && children.length === 8) {
    feedback.innerHTML = '✅ ¡Perfecto! Has ordenado todos los eventos cronológicamente.';
    feedback.style.color = '#2d7d46';
  } else {
    feedback.innerHTML = '❌ Aún no está en el orden correcto. Recuerda que ARPANET (1969) es el primero y la IA Generativa (2023) el último.';
    feedback.style.color = '#b13e3e';
  }
}

// ============================================================
// 19. TABS (mitos y realidades)
// ============================================================
const tabBtns = document.querySelectorAll('#mythTabs .tab-btn');
tabBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    tabBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const tabId = this.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
  });
});

// ============================================================
// 20. FILTROS EN IMPACTO POSITIVO
// ============================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#positivoGrid .card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.tag === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ============================================================
// 21. SISTEMA DE LIKES (LocalStorage)
// ============================================================
document.querySelectorAll('.like-btn').forEach(btn => {
  const id = btn.dataset.id;
  const countSpan = btn.querySelector('.like-count');
  let likes = JSON.parse(localStorage.getItem('likes')) || {};
  if (likes[id]) countSpan.textContent = likes[id];
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    let likes = JSON.parse(localStorage.getItem('likes')) || {};
    if (!likes[id]) likes[id] = 0;
    likes[id]++;
    localStorage.setItem('likes', JSON.stringify(likes));
    countSpan.textContent = likes[id];
    this.classList.toggle('liked');
  });
});

// ============================================================
// 22. GENERADOR DE CITAS
// ============================================================
const quotes = [
  { text: 'La red es el nuevo archivo de la humanidad.', author: 'Anónimo' },
  { text: 'Internet nos da acceso al pasado, pero también nos obliga a reinterpretarlo constantemente.', author: 'María García' },
  { text: 'La memoria digital es frágil, pero su alcance es infinito.', author: 'Javier Martínez' },
  { text: 'La conciencia histórica en la era digital requiere de una alfabetización crítica que va más allá del uso de herramientas.', author: 'Laura Fernández' },
  { text: 'Cada clic es una huella en el registro de la historia.', author: 'Carlos Ruiz' },
  { text: 'El pasado nunca fue tan presente como en las pantallas de nuestros dispositivos.', author: 'Elena Torres' }
];
function generateQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  const q = quotes[random];
  document.getElementById('quoteDisplay').textContent = '“' + q.text + '”';
  document.getElementById('quoteAuthor').textContent = '— ' + q.author;
}

// ============================================================
// 23. GLOSARIO INTERACTIVO
// ============================================================
function toggleGlossary(el) {
  const def = el.nextElementSibling;
  def.classList.toggle('open');
}

// ============================================================
// 24. FORO (mostrar respuestas)
// ============================================================
function toggleReply(btn) {
  const replyDiv = btn.nextElementSibling;
  if (replyDiv.style.display === 'none') {
    replyDiv.style.display = 'block';
    btn.textContent = 'Ocultar respuestas';
  } else {
    replyDiv.style.display = 'none';
    btn.textContent = 'Mostrar respuestas';
  }
}

// ============================================================
// 25. SIMULADOR DE BÚSQUEDA
// ============================================================
function simulateSearch() {
  const input = document.getElementById('searchInput').value.trim();
  const results = document.getElementById('searchResults');
  if (!input) {
    results.innerHTML = '<p class="search-result">Por favor, escribe una consulta.</p>';
    return;
  }
  const responses = [
    'Se encontraron 1,234 resultados. Los más relevantes incluyen documentos históricos sobre ' + input + '.',
    'La consulta "' + input + '" aparece en 567 archivos digitales. Destaca una carta de 1830.',
    'Hay 89 referencias académicas sobre "' + input + '" en JSTOR y Google Scholar.',
    'El término "' + input + '" está relacionado con la memoria histórica en América Latina.'
  ];
  const random = Math.floor(Math.random() * responses.length);
  results.innerHTML = '<div class="search-result">' + responses[random] + '</div>';
}

// ============================================================
// 26. JUEGO DE MEMORIA
// ============================================================
const memoryData = [
  { id: 1, text: 'ARPANET' },
  { id: 2, text: 'TCP/IP' },
  { id: 3, text: 'WWW' },
  { id: 4, text: 'Mosaic' },
  { id: 1, text: 'ARPANET' },
  { id: 2, text: 'TCP/IP' },
  { id: 3, text: 'WWW' },
  { id: 4, text: 'Mosaic' }
];
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryLock = false;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function initMemoryGame() {
  const grid = document.getElementById('memoryGrid');
  grid.innerHTML = '';
  memoryCards = shuffle([...memoryData]);
  flippedCards = [];
  matchedPairs = 0;
  memoryLock = false;
  document.getElementById('memoryStatus').textContent = 'Encuentra las parejas';
  memoryCards.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.id = item.id;
    card.dataset.index = index;
    card.textContent = '?';
    card.addEventListener('click', () => flipMemoryCard(card));
    grid.appendChild(card);
  });
}

function flipMemoryCard(card) {
  if (memoryLock) return;
  if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
  const index = parseInt(card.dataset.index);
  card.textContent = memoryCards[index].text;
  card.classList.add('flipped');
  flippedCards.push(card);
  if (flippedCards.length === 2) {
    memoryLock = true;
    const card1 = flippedCards[0];
    const card2 = flippedCards[1];
    if (card1.dataset.id === card2.dataset.id) {
      card1.classList.add('matched');
      card2.classList.add('matched');
      matchedPairs++;
      flippedCards = [];
      memoryLock = false;
      if (matchedPairs === memoryData.length / 2) {
        document.getElementById('memoryStatus').textContent = '🎉 ¡Has ganado! Encontraste todas las parejas.';
      }
    } else {
      setTimeout(() => {
        card1.textContent = '?';
        card1.classList.remove('flipped');
        card2.textContent = '?';
        card2.classList.remove('flipped');
        flippedCards = [];
        memoryLock = false;
      }, 1000);
    }
  }
}

initMemoryGame();

// ============================================================
// 27. ENTREVISTA VIRTUAL
// ============================================================
function toggleAnswer(el) {
  const answer = el.nextElementSibling;
  answer.classList.toggle('open');
  el.innerHTML = answer.classList.contains('open') ? el.textContent.replace('▶', '▼') : el.textContent.replace('▼', '▶');
}

// ============================================================
// 28. BIBLIOGRAFÍA DINÁMICA
// ============================================================
function filterBibliography() {
  const search = document.getElementById('bibSearch').value.toLowerCase();
  const items = document.querySelectorAll('.bib-item');
  items.forEach(item => {
    const title = item.querySelector('.title').textContent.toLowerCase();
    if (title.includes(search)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

function filterBib(year) {
  const items = document.querySelectorAll('.bib-item');
  items.forEach(item => {
    const y = parseInt(item.dataset.year);
    if (year === 'all' || (year === '2020' && y >= 2020) || (year === '2010' && y >= 2010 && y < 2020)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
  // Actualizar botones activos
  document.querySelectorAll('#bibliografia .filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#bibliografia .filter-btn[data-filter="' + year + '"]').classList.add('active');
}

// ============================================================
// 29. MAPA DE INFLUENCIAS
// ============================================================
function toggleNode(el) {
  el.classList.toggle('active');
}

// ============================================================
// 30. RELOJ HISTÓRICO (simula tiempo)
// ============================================================
function updateClock() {
  const clock = document.getElementById('historicalClock');
  const now = new Date();
  const year = now.getFullYear();
  const diff = year - 1969;
  clock.textContent = '⏳ Han pasado ' + diff + ' años desde ARPANET. La historia digital avanza.';
}
setInterval(updateClock, 60000);
updateClock();

// ============================================================
// 31. CURSOR PERSONALIZADO
// ============================================================
if (window.innerWidth > 1024) {
  document.body.classList.add('custom-cursor');
  const dot = document.createElement('div'); dot.className = 'cursor-dot';
  const ring = document.createElement('div'); ring.className = 'cursor-ring';
  document.body.appendChild(dot); document.body.appendChild(ring);
  document.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px';
    ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
  });
  document.addEventListener('mousedown', () => { ring.style.width = '44px'; ring.style.height = '44px'; });
  document.addEventListener('mouseup', () => { ring.style.width = '32px'; ring.style.height = '32px'; });
}

// ============================================================
// 32. RIPPLE EFFECT
// ============================================================
document.querySelectorAll('.btn, .quiz-option, .carousel-btn, .tab-btn, .filter-btn').forEach(el => {
  el.classList.add('ripple');
  el.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    this.style.setProperty('--x', x + 'px'); this.style.setProperty('--y', y + 'px');
  });
});

// ============================================================
// 33. PARALLAX EN HERO
// ============================================================
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  hero.style.backgroundPositionY = window.scrollY * 0.1 + 'px';
});

console.log('🚀 Página cargada correctamente.');