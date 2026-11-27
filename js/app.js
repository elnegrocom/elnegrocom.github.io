// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Filtros de proyectos
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const categories = card.dataset.category;
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Detalles de proyectos (Modal)
const projectData = {
  sentinel: {
    tag: 'CORPORATIVO • EN DESARROLLO',
    title: 'Sentinel — Gestión y Homologación Técnica',
    desc: 'Aplicación web modular diseñada para estandarizar evaluaciones técnicas, generación de códigos de trabajo (ej. HM-2026-000), control documental y reportes ejecutivos.',
    highlights: '<strong>Aportes clave:</strong> Estandarización de flujos de aprobación, trazabilidad documental y reducción de tiempos de evaluación técnica.'
  },
  nutrifit: {
    tag: 'SALUD & BIENESTAR • APP',
    title: 'Nutrifit App (NutriFit 360)',
    desc: 'Aplicación orientada al seguimiento integral de hábitos alimenticios, metas nutricionales y rutina física con una interfaz intuitiva.',
    highlights: '<strong>Aportes clave:</strong> Diseño UI/UX centrado en el usuario, paneles de progreso diario y arquitectura modular.'
  },
  sgrh: {
    tag: 'GESTIÓN • PLATAFORMA WEB',
    title: 'SGRH — Accessory Technology',
    desc: 'Sistema de Gestión de Recursos Humanos enfocado en centralizar expedientes, indicadores de desempeño y procesos administrativos.',
    highlights: '<strong>Aportes clave:</strong> Base de datos relacional estructurada, consultas rápidas y soporte a la toma de decisiones.'
  }
};

const modal = document.getElementById('projectModal');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.btn-details').forEach(button => {
  button.addEventListener('click', () => {
    const data = projectData[button.dataset.project];
    if (!data) return;
    document.getElementById('modalTag').textContent = data.tag;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalHighlights').innerHTML = data.highlights;
    modal.classList.add('open');
  });
});

closeModal.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('open');
});