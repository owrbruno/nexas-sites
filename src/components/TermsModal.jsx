const termsSections = [
  {
    title: "Bem-vindo à Nexas Sites.",
    text: "Ao utilizar este site, você concorda com nossos termos de uso, que têm como objetivo garantir transparência, segurança e uma boa experiência para todos os usuários.",
  },
  {
    title: "Coleta de dados",
    text: "Podemos coletar informações básicas como nome, e-mail e telefone quando você entra em contato ou solicita orçamento.",
  },
  {
    title: "Uso das informações",
    text: "Esses dados são utilizados exclusivamente para atendimento, comunicação e apresentação de propostas comerciais.",
  },
  {
    title: "Privacidade",
    text: "Seus dados não são vendidos ou compartilhados com terceiros.",
  },
  {
    title: "Responsabilidade",
    text: "A Nexas se compromete com a entrega de soluções digitais profissionais, porém os resultados podem variar de acordo com o uso, nicho e estratégias do cliente.",
  },
  {
    title: "Cookies",
    text: "Utilizamos cookies para melhorar sua experiência de navegação.",
  },
];

export default function TermsModal({ isOpen, canClose = false, onAccept, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="nxs-terms" role="presentation">
      <div className="nxs-terms__backdrop" />

      <section className="nxs-terms__card" role="dialog" aria-modal="true" aria-labelledby="nxs-terms-title">
        {canClose ? (
          <button className="nxs-terms__close" type="button" onClick={onClose} aria-label="Fechar termos">
            ×
          </button>
        ) : null}

        <div className="nxs-terms__header">
          <span>TRANSPARÊNCIA NEXAS</span>
          <h2 id="nxs-terms-title">Termos de Uso e Privacidade</h2>
          <p>Ao continuar navegando, você concorda com essas condições.</p>
        </div>

        <div className="nxs-terms__body">
          {termsSections.map((section) => (
            <article key={section.title}>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
            </article>
          ))}

          <p className="nxs-terms__note">
            Ao continuar navegando, você concorda com essas condições.
          </p>
        </div>

        <div className="nxs-terms__actions">
          <button className="nxs-btn nxs-btn--primary" type="button" onClick={onAccept}>
            Aceitar e continuar
          </button>
          <a className="nxs-btn nxs-btn--ghost" href="#termos-completos">
            Ver termos completos
          </a>
        </div>
      </section>
    </div>
  );
}
