/* ============================================================
   ACHE ESTÉTICA — script.js
   ============================================================ */

/* ======================== SERVICE DATA ======================== */
const serviceData = {
    depilacion: {
        icon: '<i class="fa-solid fa-bolt"></i>',
        title: 'Depilación Definitiva',
        url: 'https://ache.skedu.com/ache/s/3a55341d-dfad-4128-ab56-5edd8f528cf3',
        ctaText: 'Reservar turno',
        desc: `
            <p>La depilación definitiva en Ache es sinónimo de libertad, confianza y tecnología de vanguardia. Utilizamos equipos de última generación que se adaptan a todos los fototipos de piel, garantizando tratamientos seguros, efectivos y prácticamente indoloros.</p>

            <strong>Resultados desde la primera sesión</strong>
            <p>Nuestras clientas notan una reducción significativa del vello desde el primer tratamiento, con resultados que mejoran progresivamente en cada sesión.</p>

            <strong>Zonas disponibles</strong>
            <ul>
                <li>Rostro (labio superior, mentón, patillas)</li>
                <li>Axilas</li>
                <li>Bikini y zona íntima</li>
                <li>Piernas completas o parciales</li>
                <li>Espalda y pecho</li>
                <li>Brazos</li>
            </ul>

            <strong>¿Por qué elegirnos?</strong>
            <ul>
                <li>Equipos certificados con tecnología avanzada</li>
                <li>Tratamiento personalizado según tu tipo de piel</li>
                <li>Ambiente higiénico y confortable</li>
                <li>Resultados visibles, duraderos y sin dolor</li>
            </ul>
        `
    },
    mesoterapia: {
        icon: '<i class="fa-solid fa-droplet"></i>',
        title: 'Mesoterapia Capilar',
        url: 'https://ache.skedu.com/ache/s/2d3aa5d4-5452-485d-9848-e91db2dd2be4',
        ctaText: 'Reservar turno',
        desc: `
            <p>La mesoterapia capilar es un tratamiento intensivo que actúa directamente sobre el cuero cabelludo, nutriéndolo a fondo, fortaleciendo cada hebra de cabello y estimulando su crecimiento natural.</p>

            <strong>¿En qué consiste?</strong>
            <p>A través de microinyecciones de vitaminas, minerales y principios activos directamente en el cuero cabelludo, el tratamiento revitaliza los folículos pilosos y mejora la circulación local.</p>

            <strong>Beneficios</strong>
            <ul>
                <li>Reduce la caída del cabello de forma notable</li>
                <li>Estimula el crecimiento de cabello nuevo</li>
                <li>Nutre y fortalece el cabello desde la raíz</li>
                <li>Mejora el brillo y la textura capilar</li>
                <li>Alivia la sequedad y el picor del cuero cabelludo</li>
            </ul>

            <strong>¿Para quién es ideal?</strong>
            <ul>
                <li>Personas con caída intensa o alopecia leve</li>
                <li>Cabello debilitado o con falta de volumen</li>
                <li>Quienes buscan mejorar la salud capilar en general</li>
            </ul>
        `
    },
    cosmetologia: {
        icon: '<i class="fa-solid fa-spa"></i>',
        title: 'Cosmetología Integral',
        url: 'https://ache.skedu.com/ache/s/d7a9e425-0ab1-4ca6-9983-63cdb92e82ea',
        ctaText: 'Reservar turno',
        desc: `
            <p>La cosmetología integral en Ache es mucho más que un tratamiento estético: es un ritual de autocuidado diseñado específicamente para vos, abordando las necesidades reales de tu piel con técnicas actualizadas y productos de alta calidad.</p>

            <strong>¿Qué incluye?</strong>
            <ul>
                <li>Higiene facial profunda con extracción y purificación</li>
                <li>Hidratación intensiva con principios activos personalizados</li>
                <li>Tratamientos antiaging y reafirmantes</li>
                <li>Peeling y renovación celular</li>
                <li>Tratamientos específicos para acné e imperfecciones</li>
                <li>Masajes faciales con técnica circulatoria y linfática</li>
            </ul>

            <strong>¿Para quién es?</strong>
            <p>Para cualquier persona que desee cuidar su piel de manera consciente, tratar imperfecciones visibles o simplemente disfrutar de un espacio de bienestar total. Cada sesión es única y completamente personalizada.</p>
        `
    },
    maquillaje: {
        icon: '<i class="fa-solid fa-wand-magic-sparkles"></i>',
        title: 'Maquillaje Profesional',
        url: 'https://wa.me/59891992065',
        ctaText: 'Consultar por WhatsApp',
        desc: `
            <p>En Ache te ofrecemos un servicio de maquillaje profesional pensado para realzar tu belleza natural y que te sientas increíble en cada ocasión especial.</p>

            <strong>Ocasiones</strong>
            <ul>
                <li>Maquillaje social para eventos y celebraciones</li>
                <li>Maquillaje de novia y cortejo</li>
                <li>Maquillaje artístico y editorial</li>
                <li>Sesiones fotográficas</li>
                <li>Quince años y graduaciones</li>
            </ul>

            <strong>Nuestra propuesta</strong>
            <ul>
                <li>Looks totalmente personalizados a tu estilo y ocasión</li>
                <li>Productos de larga duración y alta calidad</li>
                <li>Asesoramiento de color y técnica</li>
                <li>Resultados naturales o con mayor intensidad según tu preferencia</li>
            </ul>

            <p>Para coordinar fecha y consultas sobre el servicio, contáctanos directamente por WhatsApp.</p>
        `
    }
};

/* ======================== DOM REFERENCES ======================== */
const hamburger    = document.getElementById('hamburger');
const navLinks     = document.getElementById('navLinks');
const navbar       = document.getElementById('navbar');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalCTA     = document.getElementById('modalCTA');
const modalIcon    = document.getElementById('modalIcon');
const modalTitle   = document.getElementById('modalTitle');
const modalDesc    = document.getElementById('modalDesc');

/* ======================== HAMBURGER MENU ======================== */
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

/* ======================== NAVBAR ON SCROLL ======================== */
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ======================== ACTIVE NAV LINK ON SCROLL ======================== */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top    = section.offsetTop;
        const height = section.offsetHeight;
        const id     = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navAnchors.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === `#${id}`) a.classList.add('active');
            });
        }
    });
}, { passive: true });

/* ======================== SCROLL REVEAL ======================== */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ======================== SERVICE MODALS ======================== */
function openModal(key) {
    const data = serviceData[key];
    if (!data) return;

    modalIcon.innerHTML    = data.icon;
    modalTitle.textContent = data.title;
    modalDesc.innerHTML    = data.desc;
    modalCTA.href          = data.url;
    modalCTA.textContent   = data.ctaText;

    // WhatsApp opens in new tab; booking URLs also open in new tab
    modalCTA.setAttribute('target', '_blank');
    modalCTA.setAttribute('rel', 'noopener noreferrer');

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.service-card[data-service]').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.service));
});

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});
