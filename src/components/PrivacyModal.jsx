const privacySections = [
  {
    title: "A Nexas Sites valoriza a sua privacidade",
    text: "A Nexas Sites valoriza a sua privacidade e se compromete com a proteção dos seus dados.",
  },
  {
    title: "Coleta de informações",
    text: "Podemos coletar dados como nome, e-mail, telefone e informações fornecidas voluntariamente ao solicitar contato ou orçamento.",
  },
  {
    title: "Uso das informações",
    items: [
      "Atendimento ao cliente",
      "Envio de propostas comerciais",
      "Comunicação direta via WhatsApp ou e-mail",
    ],
  },
  {
    title: "Compartilhamento de dados",
    text: "A Nexas não vende, aluga ou compartilha seus dados com terceiros, exceto quando necessário para cumprir obrigações legais.",
  },
  {
    title: "Armazenamento",
    text: "Seus dados são armazenados de forma segura e utilizados apenas pelo tempo necessário para atendimento e relacionamento.",
  },
  {
    title: "Cookies",
    text: "Utilizamos cookies para melhorar sua experiência, analisar comportamento e otimizar nosso site.",
  },
  {
    title: "Seus direitos",
    text: "Você pode solicitar a exclusão ou alteração dos seus dados a qualquer momento entrando em contato conosco.",
  },
  {
    title: "Contato",
    text: "Caso tenha dúvidas sobre esta política, entre em contato pelo WhatsApp ou canais disponíveis no site.",
  },
];

export default function PrivacyModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="nxs-terms" role="presentation">
      <div className="nxs-terms__backdrop" />

      <section className="nxs-terms__card" role="dialog" aria-modal="true" aria-labelledby="nxs-privacy-title">
        <button className="nxs-terms__close" type="button" onClick={onClose} aria-label="Fechar política de privacidade">
          ×
        </button>

        <div className="nxs-terms__header">
          <span>PRIVACIDADE NEXAS</span>
          <h2 id="nxs-privacy-title">Política de Privacidade</h2>
          <p>Entenda como seus dados são tratados com segurança, clareza e responsabilidade.</p>
        </div>

        <div className="nxs-terms__body">
          {privacySections.map((section) => (
            <article key={section.title}>
              <h3>{section.title}</h3>
              {section.text ? <p>{section.text}</p> : null}
              {section.items ? (
                <ul className="nxs-terms__list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <div className="nxs-terms__actions">
          <button className="nxs-btn nxs-btn--primary" type="button" onClick={onClose}>
            Entendi
          </button>
        </div>
      </section>
    </div>
  );
}
