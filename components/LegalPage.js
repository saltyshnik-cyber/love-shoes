import { SELLER } from "@/lib/site-config";

export default function LegalPage({ title, sections }) {
  return (
    <section className="section">
      <article className="container legal">
        <h1>{title}</h1>
        {sections.map(([heading, ...paragraphs]) => (
          <div key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        ))}
        <h2>Реквизиты продавца</h2>
        <p>
          {SELLER.name}
          <br />
          ИНН {SELLER.inn}, ОГРНИП {SELLER.ogrnip}
          <br />
          Телефон: {SELLER.phone}, email: {SELLER.email}, мессенджер: {SELLER.messengerHandle}
        </p>
      </article>
    </section>
  );
}
