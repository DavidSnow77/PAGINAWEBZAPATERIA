/* ========================================
   URBAN KICKS - MAIN.JS
   JavaScript principal para interactividad
   ======================================== */

// ====================
// SMOOTH SCROLL
// ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ====================
// ANIMACIÓN DE NÚMEROS EN STATS
// ====================
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);

    // Determinar si el número tiene + o %
    const hasPlus = element.textContent.includes("+");
    const hasPercent = element.textContent.includes("%");

    const value = Math.floor(progress * (end - start) + start);

    if (hasPlus) {
      element.textContent = value + "+";
    } else if (hasPercent) {
      element.textContent = value + "%";
    } else {
      element.textContent = value;
    }

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Observer para animar números cuando aparecen en viewport
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumber = entry.target;
        const text = statNumber.textContent;

        // Extraer número del texto
        let finalValue = parseInt(text.replace(/\D/g, ""));

        // Animar desde 0 hasta el valor final
        animateValue(statNumber, 0, finalValue, 2000);

        // Dejar de observar después de animar
        statsObserver.unobserve(statNumber);
      }
    });
  },
  { threshold: 0.5 }
);

// Observar todos los números de estadísticas
document.addEventListener("DOMContentLoaded", () => {
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((stat) => statsObserver.observe(stat));
});

// ====================
// ANIMACIÓN DE CARDS AL APARECER
// ====================
const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }
);

// Aplicar animación a cards cuando se carga la página
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".feature-card, .collection-card");

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease";
    cardObserver.observe(card);
  });
});

// ====================
// CAMBIO DE ESTILO DEL HEADER AL HACER SCROLL
// ====================
let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  // Agregar sombra al header cuando se hace scroll
  if (currentScroll > 50) {
    header.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.3)";
  } else {
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  }

  lastScroll = currentScroll;
});

// ====================
// MENÚ MÓVIL (HAMBURGUESA)
// ====================
// Nota: Esta funcionalidad se puede expandir agregando un botón hamburguesa en el HTML

function toggleMobileMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("mobile-active");
}

// ====================
// VALIDACIÓN DE FORMULARIOS (SI SE AGREGA)
// ====================
// Esta función está lista para cuando agregues un formulario de contacto

function validateContactForm(event) {
  event.preventDefault();

  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  if (!email || !message) {
    alert("Por favor completa todos los campos");
    return false;
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Por favor ingresa un email válido");
    return false;
  }

  // Si todo está bien
  alert("¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.");
  return true;
}

// ====================
// EFECTO PARALLAX SUAVE EN HERO - CORREGIDO
// ====================
// ELIMINADO - Este era el que causaba el translateY(208.8px)

// ====================
// LAZY LOADING DE IMÁGENES (SI SE AGREGAN)
// ====================
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add("loaded");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
});

// ====================
// PERFORMANCE: SCROLL THROTTLE
// ====================
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ====================
// CONSOLE LOG DE BIENVENIDA
// ====================
console.log(
  "%c🚀 Urban Kicks Website Loaded!",
  "color: #6B7280; font-size: 20px; font-weight: bold;"
);
console.log(
  "%c✨ Desarrollado con las mejores prácticas de diseño web",
  "color: #9CA3AF; font-size: 12px;"
);
