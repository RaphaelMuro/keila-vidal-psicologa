{
  const mensagem =
    "Olá, Keila! Vi o seu site e gostaria de agendar uma sessão.";

  for (const link of document.querySelectorAll("a.whatsapp")) {
    link.href = `https://wa.me/5537998412187?text=${encodeURIComponent(mensagem)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  const botaoRespirar = document.querySelector("#respirar");
  const circulo = document.querySelector(".respiro-circulo");
  const ritmo = document.querySelector("#ritmo");
  const ciclosPorMinuto = 6;
  let espera;

  const encerrar = (texto) => {
    clearTimeout(espera);
    espera = undefined;
    circulo.classList.remove("inspira");
    ritmo.textContent = texto;
    botaoRespirar.textContent = "Respirar um minuto";
  };

  const inspirar = (restantes) => {
    if (restantes === 0) {
      encerrar("Como você está agora?");
      return;
    }
    circulo.classList.add("inspira");
    ritmo.textContent = "Inspire";
    espera = setTimeout(() => {
      circulo.classList.remove("inspira");
      ritmo.textContent = "Solte o ar";
      espera = setTimeout(() => inspirar(restantes - 1), 6000);
    }, 4000);
  };

  botaoRespirar.addEventListener("click", () => {
    if (espera) {
      encerrar("No seu tempo");
      return;
    }
    botaoRespirar.textContent = "Parar";
    inspirar(ciclosPorMinuto);
  });

  new IntersectionObserver(([abertura]) => {
    document
      .querySelector(".flutuante")
      .classList.toggle("escondido", abertura.isIntersecting);
  }).observe(document.querySelector(".abertura"));

  const quadros = document.querySelectorAll(".quadro:not(.abertura-foto)");
  const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)");

  const revelar = async (quadro) => {
    const foto = quadro.querySelector("img");
    foto.loading = "eager";
    await foto.decode().catch(() => {});
    quadro.classList.remove("espera");
  };

  if (!movimentoReduzido.matches) {
    const observadorQuadros = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          observadorQuadros.unobserve(entrada.target);
          revelar(entrada.target);
        }
      },
      { threshold: 0.2 },
    );

    document.documentElement.classList.add("animar");
    for (const quadro of quadros) {
      quadro.classList.add("espera");
      observadorQuadros.observe(quadro);
    }
  }
}
