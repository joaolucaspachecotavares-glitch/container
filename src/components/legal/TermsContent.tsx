"use client";

import Link from "next/link";
import { localePath } from "@/i18n/paths";
import type { ReactNode } from "react";
import { ContactChannel } from "@/components/legal/ContactChannel";
import { LegalDocument, LegalSection } from "@/components/legal/LegalDocument";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";

const { legal, name, contact } = siteConfig;

/*
 * Texto completo nos tres idiomas (mesma estrutura e titulos). O portugues e o
 * texto oficial; es e en sao traducoes de leitura.
 *
 * REVISAR (advogado): secao 1 trocou "locacao" por "compra e venda" (site de venda,
 * etapa 5). O restante nao mudou. Avaliar tambem se precos publicados contam como
 * oferta (CDC, art. 30) antes da publicacao.
 */
const BODY: Record<Locale, ReactNode> = {
  pt: (
    <>
      <p>
        Estes termos regulam o uso do site da {name}, mantido por{" "}
        {legal.companyName} (CNPJ {legal.cnpj}). Ao navegar pelo site, você
        concorda com as condições abaixo.
      </p>

      <LegalSection title="1. Finalidade do site">
        <p>
          O site apresenta os studios da {name} e permite que você entre em
          contato com a equipe. Ele tem caráter informativo:{" "}
          <strong className="text-ink">
            nenhuma informação publicada aqui constitui proposta, reserva ou
            contrato de compra e venda
          </strong>
          . A compra só se formaliza por contrato assinado entre as partes.
        </p>
      </LegalSection>

      <LegalSection title="2. Informações, imagens e valores">
        <p>
          Fotos, plantas, ilustrações, metragens, itens inclusos, valores e
          disponibilidade são apresentados de boa-fé, mas podem ser ilustrativos
          ou sofrer alterações sem aviso prévio. Os dados oficiais são sempre
          confirmados pela equipe antes da assinatura do contrato.
        </p>
      </LegalSection>

      <LegalSection title="3. Uso adequado">
        <p>Ao usar o site, você se compromete a:</p>
        <ul>
          <li>fornecer informações verdadeiras no formulário de contato;</li>
          <li>não enviar dados de terceiros sem autorização;</li>
          <li>não tentar acessar áreas restritas, sobrecarregar ou prejudicar o funcionamento do site;</li>
          <li>não usar robôs ou meios automatizados para enviar formulários.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Propriedade intelectual">
        <p>
          A marca, o logotipo, os textos, as fotos e o layout do site pertencem à{" "}
          {name} ou são usados com autorização. Não é permitido copiar,
          reproduzir ou usar esse conteúdo para fins comerciais sem autorização
          prévia por escrito.
        </p>
      </LegalSection>

      <LegalSection title="5. Links para outros serviços">
        <p>
          O site contém links para serviços de terceiros, como WhatsApp e
          Instagram. Esses serviços têm termos e políticas próprios, pelos quais
          a {name} não se responsabiliza.
        </p>
      </LegalSection>

      <LegalSection title="6. Privacidade">
        <p>
          O tratamento dos seus dados pessoais está descrito na nossa{" "}
          <Link className="font-medium text-olive underline" href={localePath("pt", siteConfig.privacyPolicyUrl)}>
            política de privacidade
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. Limitação de responsabilidade">
        <p>
          Trabalhamos para manter o site disponível e as informações corretas,
          mas não garantimos funcionamento ininterrupto ou livre de erros. A{" "}
          {name} não se responsabiliza por decisões tomadas exclusivamente com
          base no conteúdo do site sem a confirmação da equipe.
        </p>
      </LegalSection>

      <LegalSection title="8. Alterações destes termos">
        <p>
          Estes termos podem ser atualizados a qualquer momento. A versão em
          vigor é sempre a publicada nesta página, com a data da última
          atualização no topo.
        </p>
      </LegalSection>

      <LegalSection title="9. Lei aplicável e foro">
        <p>
          Estes termos são regidos pelas leis brasileiras. Fica eleito o foro da
          comarca de {legal.jurisdiction} para resolver eventuais conflitos,
          ressalvados os direitos do consumidor previstos em lei.
        </p>
      </LegalSection>

      <LegalSection title="10. Contato">
        <p>
          Dúvidas sobre estes termos: fale com a gente pelo{" "}
          <ContactChannel email={contact.email} withWhatsApp />.
        </p>
      </LegalSection>
    </>
  ),

  es: (
    <>
      <p>
        Estos términos regulan el uso del sitio de {name}, operado por{" "}
        {legal.companyName} (CNPJ {legal.cnpj}). Al navegar por el sitio, aceptas las
        condiciones que se indican a continuación.
      </p>

      <LegalSection title="1. Finalidad del sitio">
        <p>
          El sitio presenta los studios de {name} y te permite contactar al equipo. Tiene
          carácter informativo:{" "}
          <strong className="text-ink">
            ninguna información publicada aquí constituye propuesta, reserva ni contrato
            de compraventa
          </strong>
          . La compra solo se formaliza mediante un contrato firmado por las partes.
        </p>
      </LegalSection>

      <LegalSection title="2. Información, imágenes y precios">
        <p>
          Las fotos, planos, ilustraciones, metrajes, ítems incluidos, precios y
          disponibilidad se presentan de buena fe, pero pueden ser ilustrativos o sufrir
          cambios sin aviso previo. Los datos oficiales siempre son confirmados por el
          equipo antes de la firma del contrato.
        </p>
      </LegalSection>

      <LegalSection title="3. Uso adecuado">
        <p>Al usar el sitio, te comprometes a:</p>
        <ul>
          <li>proporcionar información veraz en el formulario de contacto;</li>
          <li>no enviar datos de terceros sin autorización;</li>
          <li>no intentar acceder a áreas restringidas ni sobrecargar o perjudicar el funcionamiento del sitio;</li>
          <li>no usar robots ni medios automatizados para enviar formularios.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Propiedad intelectual">
        <p>
          La marca, el logotipo, los textos, las fotos y el diseño del sitio pertenecen a{" "}
          {name} o se utilizan con autorización. No está permitido copiar, reproducir ni
          usar este contenido con fines comerciales sin autorización previa por escrito.
        </p>
      </LegalSection>

      <LegalSection title="5. Enlaces a otros servicios">
        <p>
          El sitio contiene enlaces a servicios de terceros, como WhatsApp e Instagram.
          Estos servicios tienen términos y políticas propios, de los que {name} no se
          responsabiliza.
        </p>
      </LegalSection>

      <LegalSection title="6. Privacidad">
        <p>
          El tratamiento de tus datos personales está descrito en nuestra{" "}
          <Link className="font-medium text-olive underline" href={localePath("es", siteConfig.privacyPolicyUrl)}>
            política de privacidad
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. Limitación de responsabilidad">
        <p>
          Trabajamos para mantener el sitio disponible y la información correcta, pero no
          garantizamos un funcionamiento ininterrumpido ni libre de errores. {name} no se
          responsabiliza por decisiones tomadas exclusivamente con base en el contenido del
          sitio sin la confirmación del equipo.
        </p>
      </LegalSection>

      <LegalSection title="8. Cambios en estos términos">
        <p>
          Estos términos pueden actualizarse en cualquier momento. La versión vigente es
          siempre la publicada en esta página, con la fecha de la última actualización en
          la parte superior.
        </p>
      </LegalSection>

      <LegalSection title="9. Ley aplicable y fuero">
        <p>
          Estos términos se rigen por las leyes brasileñas. Se elige el fuero de la comarca
          de {legal.jurisdiction} para resolver eventuales conflictos, sin perjuicio de los
          derechos del consumidor previstos en la ley.
        </p>
      </LegalSection>

      <LegalSection title="10. Contacto">
        <p>
          Dudas sobre estos términos: escríbenos por{" "}
          <ContactChannel email={contact.email} withWhatsApp />.
        </p>
      </LegalSection>
    </>
  ),

  en: (
    <>
      <p>
        These terms govern the use of the {name} website, operated by{" "}
        {legal.companyName} (CNPJ {legal.cnpj}). By browsing the site, you agree to the
        conditions below.
      </p>

      <LegalSection title="1. Purpose of the site">
        <p>
          The site presents {name}&apos;s studios and lets you get in touch with our team.
          It is for information only:{" "}
          <strong className="text-ink">
            nothing published here constitutes an offer, a reservation or a purchase agreement
          </strong>
          . A purchase is only formalized through a contract signed by the parties.
        </p>
      </LegalSection>

      <LegalSection title="2. Information, images and prices">
        <p>
          Photos, floor plans, illustrations, areas, included items, prices and availability
          are presented in good faith, but may be illustrative or change without prior
          notice. Official details are always confirmed by our team before a contract is
          signed.
        </p>
      </LegalSection>

      <LegalSection title="3. Proper use">
        <p>By using the site, you agree to:</p>
        <ul>
          <li>provide truthful information in the contact form;</li>
          <li>not submit third parties&apos; data without authorization;</li>
          <li>not attempt to access restricted areas, nor overload or interfere with the operation of the site;</li>
          <li>not use bots or automated means to submit forms.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Intellectual property">
        <p>
          The brand, logo, texts, photos and layout of the site belong to {name} or are used
          with authorization. Copying, reproducing or using this content for commercial
          purposes without prior written authorization is not permitted.
        </p>
      </LegalSection>

      <LegalSection title="5. Links to other services">
        <p>
          The site contains links to third-party services, such as WhatsApp and Instagram.
          These services have their own terms and policies, for which {name} is not
          responsible.
        </p>
      </LegalSection>

      <LegalSection title="6. Privacy">
        <p>
          The processing of your personal data is described in our{" "}
          <Link className="font-medium text-olive underline" href={localePath("en", siteConfig.privacyPolicyUrl)}>
            privacy policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. Limitation of liability">
        <p>
          We work to keep the site available and the information accurate, but we do not
          guarantee uninterrupted or error-free operation. {name} is not liable for decisions
          made solely on the basis of the site&apos;s content without confirmation from our
          team.
        </p>
      </LegalSection>

      <LegalSection title="8. Changes to these terms">
        <p>
          These terms may be updated at any time. The version in force is always the one
          published on this page, with the date of the last update at the top.
        </p>
      </LegalSection>

      <LegalSection title="9. Governing law and jurisdiction">
        <p>
          These terms are governed by Brazilian law. The courts of {legal.jurisdiction} are
          chosen to resolve any disputes, without prejudice to the consumer rights provided
          by law.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact">
        <p>
          Questions about these terms: get in touch with us via{" "}
          <ContactChannel email={contact.email} withWhatsApp />.
        </p>
      </LegalSection>
    </>
  ),
};

export function TermsContent() {
  const { locale, t } = useLocale();

  return <LegalDocument title={t(ui.termsOfUse)}>{BODY[locale]}</LegalDocument>;
}
