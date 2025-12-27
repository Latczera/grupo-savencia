const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("open");
  });

  navList.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navList.classList.remove("open");
    }
  });
}

// Ano no rodapé
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Animações de entrada ao rolar
const animated = document.querySelectorAll("[data-animate]");
if ("IntersectionObserver" in window && animated.length) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );

  animated.forEach((el) => observer.observe(el));
} else {
  animated.forEach((el) => el.classList.add("visible"));
}

// Formulário -> WhatsApp
const donorForm = document.getElementById("donor-form");

if (donorForm) {
  donorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(donorForm);

    const nome = formData.get("nome")?.toString().trim() || "";
    const idade = formData.get("idade")?.toString().trim() || "";
    const tipoSanguineo =
      formData.get("tipoSanguineo")?.toString().trim() || "";
    const cidade = formData.get("cidade")?.toString().trim() || "";
    const bairro = formData.get("bairro")?.toString().trim() || "";
    const estado = formData.get("estado")?.toString().trim().toUpperCase() || "";
    const telefone = formData.get("telefone")?.toString().trim() || "";
    const jaDoou = formData.get("jaDoou")?.toString().trim() || "";
    const observacoes = formData.get("observacoes")?.toString().trim() || "";

    // Mensagem base
    let message = `Olá, quero participar do programa Savencia pela Vida.%0A`;
    message += `%0ANome: ${nome}`;
    message += `%0AIdade: ${idade}`;
    message += `%0ATipo sanguíneo: ${tipoSanguineo}`;
    message += `%0ACidade: ${cidade}${bairro ? " – " + bairro : ""}${
      estado ? " – " + estado : ""
    }`;
    message += `%0ATelefone / WhatsApp: ${telefone}`;
    message += `%0AJá doei sangue antes: ${jaDoou || "Não informado"}`;
    if (observacoes) {
      message += `%0AObservações: ${observacoes.replace(/\n/g, "%0A")}`;
    }

    // Número de WhatsApp da equipe (AJUSTAR ANTES DE PUBLICAR)
    // Formato: somente números, com DDI. Exemplo Brasil: 55 + DDD + número.
    const phoneNumber = "+5515997924413";

    const url = `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// Carrossel de fotos automático
const carouselTrack = document.querySelector(".carousel-track");

if (carouselTrack) {
  const carouselImages = [
    {
      src: "https://images.pexels.com/photos/1350560/pexels-photo-1350560.jpeg",
      alt: "Profissional de saúde segurando bolsa de sangue em campanha de doação"
    },
    {
      src: "https://images.pexels.com/photos/12193103/pexels-photo-12193103.jpeg",
      alt: "Pessoa doando sangue em ambiente hospitalar"
    },
    {
      src: "https://www.savencia-fd.com.br/media/milestone_images/Linha_do_tempo_4_20250402111635.png",
      alt: "Equipe de voluntários sorrindo em ação de doação de sangue"
    },
    {
      src: "https://images.pexels.com/photos/12193090/pexels-photo-12193090.jpeg",
      alt: "Detalhe de bolsa de sangue em processo de coleta"
    }
  ];

  carouselImages.forEach((image, index) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    if (index === 0) {
      slide.classList.add("is-active");
    }

    const imgEl = document.createElement("img");
    imgEl.src = image.src;
    imgEl.alt = image.alt;

    slide.appendChild(imgEl);
    carouselTrack.appendChild(slide);
  });

  const slides = Array.from(
    carouselTrack.querySelectorAll(".carousel-slide")
  );
  let currentIndex = 0;

  if (slides.length > 1) {
    const intervalMs = 4000; // 4 segundos entre trocas

    setInterval(() => {
      slides[currentIndex].classList.remove("is-active");
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add("is-active");
    }, intervalMs);
  }
}

