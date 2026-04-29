import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  consent: false,
};

const whatsappNumber = "5547988377462";

export default function LeadSection({ onOpenTerms, onOpenPrivacy }) {
  const [formData, setFormData] = useState(initialForm);
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const updateField = (event) => {
    const { name, type, checked, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const isValid = formData.name.trim() && formData.email.trim() && formData.phone.trim() && formData.consent;

  const submitLead = (event) => {
    event.preventDefault();
    setShowErrors(true);

    if (!isValid) {
      return;
    }

    const message = [
      "Nome: " + formData.name.trim(),
      "Email: " + formData.email.trim(),
      "Telefone: " + formData.phone.trim(),
      "Interesse: Quero informações sobre criação de site",
    ].join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");

    setWasSubmitted(true);
    setShowErrors(false);
    setFormData(initialForm);
  };

  return (
    <section className="nxs-section nxs-lead" aria-labelledby="nxs-lead-title">
      <div className="nxs-lead__copy">
        <span>
          <MessageCircle size={15} /> CONTATO RÁPIDO
        </span>
        <h3 id="nxs-lead-title">Ficou alguma dúvida?</h3>
        <p>Deixe seus dados que entramos em contato para te ajudar a criar um site que realmente vende.</p>
        <strong>Sem compromisso. Resposta rápida via WhatsApp.</strong>
      </div>

      <form className="nxs-lead__form" onSubmit={submitLead} noValidate>
        <label>
          <span>Nome</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={updateField}
            placeholder="Seu nome"
            required
          />
        </label>

        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={updateField}
            placeholder="seu@email.com"
            required
          />
        </label>

        <label>
          <span>Telefone</span>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={updateField}
            placeholder="(47) 99999-9999"
            required
          />
        </label>

        <label className="nxs-lead__consent">
          <input type="checkbox" name="consent" checked={formData.consent} onChange={updateField} required />
          <span>
            Concordo com os{" "}
            <button type="button" onClick={onOpenTerms}>
              termos de uso
            </button>{" "}
            e{" "}
            <button type="button" onClick={onOpenPrivacy}>
              política de privacidade
            </button>
          </span>
        </label>

        {showErrors && !isValid ? (
          <p className="nxs-lead__feedback nxs-lead__feedback--error">
            Preencha todos os campos e aceite os termos para continuar.
          </p>
        ) : null}

        {wasSubmitted ? (
          <p className="nxs-lead__feedback">Perfeito! Vamos continuar pelo WhatsApp.</p>
        ) : null}

        <button className="nxs-btn nxs-btn--primary" type="submit">
          Quero mais informações <ArrowRight size={16} />
        </button>
      </form>
    </section>
  );
}
