
import React from "react";
import progressIcon from "../assets/icons/progress.svg";

export default function Library({ onGoProgress }) {
  return (
    <section aria-label="Biblioteca" className="section">
      <h1>Biblioteca</h1>
      <p>Aqui vai o carrossel de livros.</p>

      {/* Botão central temporário para voltar ao Progresso */}
      <div className="center-cta">
        <button
          type="button"
          className="primary-btn with-icon"
          onClick={onGoProgress}
        >
          <img src={progressIcon} alt="" aria-hidden="true" />
          <span>Ir para Progresso</span>
        </button>
      </div>
    </section>
  );
}
