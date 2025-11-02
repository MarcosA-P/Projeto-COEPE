document.addEventListener("DOMContentLoaded", () => {
  // Ensure aria-expanded exists for accessibility
  const _btn = document.querySelector(".menu-toggle");
  if (_btn && !_btn.hasAttribute("aria-expanded")) _btn.setAttribute("aria-expanded","false");
  // Menu responsivo (hambúrguer)
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    // Toggle visual e atributo aria
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("show");
      toggle.setAttribute("aria-expanded", opened ? "true" : "false");
    });

    // Fecha o menu ao clicar em um link (mobile) — só registra se nav existir
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("show");
    });
  });

  // Expansão Ler mais / Ler menos (index.html e outros)
  document.addEventListener("click", e => {
    if (e.target.classList.contains("ler-mais")) {
      const card = e.target.closest(".card");
      card.classList.toggle("expandido");
      e.target.textContent = card.classList.contains("expandido") ? "Ler menos" : "Ler mais";
    }
  });

  // Comentários dinâmicos (comentarios.html)
  const formComentario = document.getElementById("form-comentario");
  const containerComentarios = document.getElementById("comentarios");

  if (formComentario && containerComentarios) {
    formComentario.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const avaliacao = document.getElementById("avaliacao").value;
      const mensagem = document.getElementById("mensagem").value.trim();

      if (nome && avaliacao && mensagem) {
        const card = document.createElement("div");
        card.className = "comentario-card";
        card.innerHTML = `
          <p class="comentario-text">“${mensagem}”</p>
          <div class="comentario-info">
            <span class="cliente-nome">${nome}</span>
            <span class="avaliacao">${avaliacao}</span>
          </div>
        `;
        containerComentarios.prepend(card);
        formComentario.reset();
        alert("Comentário enviado com sucesso!");
      }
    });
  }

  // Formulário de contato (contato.html)
  const formContato = document.querySelector("form[onsubmit='enviarFormulario(event)']");
  if (formContato) {
    formContato.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      formContato.reset();
    });
  }
});