"use client";

import type { ReactNode } from "react";
import { ContactChannel } from "@/components/legal/ContactChannel";
import { LegalDocument, LegalSection } from "@/components/legal/LegalDocument";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";

const { legal, name } = siteConfig;

/*
 * Texto completo nos tres idiomas. O conteudo juridico e longo e tem marcacao
 * inline (negrito, links, canal de contato), por isso cada idioma e um bloco de JSX.
 * O portugues e o texto oficial; es e en sao traducoes de leitura.
 *
 * REVISAR (advogado), etapa 5: secoes 2, 3, 4, 5 e 8 descrevem o Google Analytics 4
 * (so com aceite no aviso de cookies), a unidade/opcao salvas com o contato e o
 * localStorage da escolha de cookies. Descrevem o que o site faz; nao sao clausulas novas.
 */
const BODY: Record<Locale, ReactNode> = {
  pt: (
    <>
      <p>
        Esta política explica como a {name} trata os dados pessoais de quem visita
        este site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº
        13.709/2018, “LGPD”).
      </p>

      <LegalSection title="1. Quem é o responsável pelos seus dados">
        <p>
          O controlador dos dados é {legal.companyName}, inscrita no CNPJ sob o nº{" "}
          {legal.cnpj}, com sede em {legal.address}.
        </p>
        <p>
          Encarregado pelo tratamento de dados (DPO): {legal.dpoName}, pelo{" "}
          <ContactChannel email={legal.dpoEmail} />.
        </p>
      </LegalSection>

      <LegalSection title="2. Quais dados coletamos">
        <p>
          <strong className="text-ink">Dados que você nos informa</strong> no
          formulário de contato: nome, celular/WhatsApp, e-mail (opcional) e o
          registro do seu consentimento. Quando o formulário é enviado pelo painel
          de uma unidade do mapa, guardamos também a unidade e a opção de interesse
          (unidade inteira, cota ou lista de espera).
        </p>
        <p>
          <strong className="text-ink">Dados técnicos coletados automaticamente</strong>{" "}
          no envio do formulário: identificação do navegador (user agent), data e
          hora do envio e uma versão criptografada e irreversível (hash) do seu
          endereço IP. O IP em si nunca é armazenado.
        </p>
        <p>
          <strong className="text-ink">Estatísticas de visitas</strong>: usamos
          métricas agregadas e anônimas (páginas visitadas, tipo de dispositivo,
          desempenho do site), sem cookies e sem identificar você.
        </p>
        <p>
          <strong className="text-ink">Google Analytics, só com o seu aceite</strong>: se
          você aceitar no aviso de cookies, usamos o Google Analytics 4 para medir
          visitas e ações no site, como cliques no WhatsApp, em unidades do mapa e na
          troca de idioma. Ele usa cookies e identificadores do navegador. Sem o aceite,
          o Google Analytics não é carregado.
        </p>
      </LegalSection>

      <LegalSection title="3. Para que usamos os dados">
        <ul>
          <li>Entrar em contato sobre a compra das unidades e agendar visitas aos studios;</li>
          <li>Responder às suas dúvidas e solicitações;</li>
          <li>Proteger o site contra abusos e envios automatizados (o hash do IP serve só para limitar envios repetidos);</li>
          <li>Entender, de forma agregada, como o site é usado e melhorar o seu desempenho;</li>
          <li>Com o seu aceite, medir visitas e ações no site com o Google Analytics.</li>
        </ul>
        <p>Não vendemos nem alugamos seus dados pessoais.</p>
      </LegalSection>

      <LegalSection title="4. Bases legais">
        <p>
          Tratamos os dados do formulário com base no seu{" "}
          <strong className="text-ink">consentimento</strong> (art. 7º, I, da
          LGPD), que você pode revogar a qualquer momento. O Google Analytics também
          depende do seu consentimento, dado no aviso de cookies. A prevenção de abusos e
          as estatísticas anônimas se baseiam no{" "}
          <strong className="text-ink">legítimo interesse</strong> (art. 7º, IX),
          sempre com o mínimo de dados necessário.
        </p>
      </LegalSection>

      <LegalSection title="5. Com quem compartilhamos">
        <p>
          Apenas com fornecedores que operam a infraestrutura do site, sob
          obrigações de segurança e confidencialidade:
        </p>
        <ul>
          <li>Vercel Inc. — hospedagem do site e estatísticas anônimas de uso;</li>
          <li>Neon Inc. — banco de dados onde os contatos são armazenados;</li>
          <li>Google LLC — Google Analytics 4, só se você aceitar os cookies.</li>
        </ul>
        <p>
          Esses fornecedores podem processar dados fora do Brasil, com as garantias
          previstas no art. 33 da LGPD. Ao clicar em um botão de WhatsApp, a conversa
          acontece no aplicativo WhatsApp e segue a política de privacidade dele.
          Também podemos compartilhar dados quando exigido por lei ou por ordem judicial.
        </p>
      </LegalSection>

      <LegalSection title="6. Por quanto tempo guardamos">
        <p>
          Mantemos os dados do formulário pelo tempo necessário ao atendimento e
          por até 24 meses após o último contato, salvo obrigação legal de
          guarda por prazo maior. Depois disso, os dados são excluídos ou
          anonimizados. {/* REVISAR: confirmar o prazo de retencao. */}
        </p>
      </LegalSection>

      <LegalSection title="7. Seus direitos">
        <p>Pelo art. 18 da LGPD, você pode, a qualquer momento:</p>
        <ul>
          <li>confirmar se tratamos seus dados e acessá-los;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>pedir a anonimização, o bloqueio ou a eliminação de dados;</li>
          <li>pedir a portabilidade dos dados;</li>
          <li>saber com quem compartilhamos seus dados;</li>
          <li>revogar o consentimento.</li>
        </ul>
        <p>
          Para exercer qualquer direito, fale com a gente pelo{" "}
          <ContactChannel email={legal.dpoEmail} />. Respondemos em até 15 dias. Você também pode reclamar à Autoridade
          Nacional de Proteção de Dados (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies e armazenamento no navegador">
        <p>
          Não usamos cookies de publicidade. Se você aceitar no aviso de cookies, o
          Google Analytics grava cookies de medição (como o _ga) no seu navegador; se
          recusar, nenhum cookie de medição é gravado. O site guarda no seu navegador
          (localStorage) apenas a sua escolha no aviso, para não perguntar de novo.
          Você pode mudar essa escolha a qualquer momento em “Preferências de
          cookies”, no rodapé.
        </p>
      </LegalSection>

      <LegalSection title="9. Segurança">
        <p>
          Os dados trafegam com criptografia (HTTPS), ficam em banco de dados com
          acesso restrito e o painel interno é protegido por senha. Nenhum sistema
          é 100% imune a incidentes; caso ocorra algum que possa causar risco
          relevante, comunicaremos os titulares e a ANPD, conforme a lei.
        </p>
      </LegalSection>

      <LegalSection title="10. Menores de idade">
        <p>
          Este site é destinado a maiores de 18 anos. Não coletamos
          intencionalmente dados de crianças ou adolescentes.
        </p>
      </LegalSection>

      <LegalSection title="11. Alterações desta política">
        <p>
          Podemos atualizar esta política. A data da última atualização fica
          sempre no topo da página. Mudanças relevantes serão destacadas no site.
        </p>
      </LegalSection>

      <LegalSection title="12. Contato">
        <p>
          Dúvidas sobre esta política: fale com a gente pelo{" "}
          <ContactChannel email={legal.dpoEmail} withWhatsApp />.
        </p>
      </LegalSection>
    </>
  ),

  es: (
    <>
      <p>
        Esta política explica cómo {name} trata los datos personales de quienes visitan
        este sitio, de acuerdo con la Ley General de Protección de Datos de Brasil (Ley
        n.º 13.709/2018, «LGPD»).
      </p>

      <LegalSection title="1. Quién es el responsable de tus datos">
        <p>
          El controlador de los datos es {legal.companyName}, con CNPJ n.º{" "}
          {legal.cnpj} y sede en {legal.address}.
        </p>
        <p>
          Encargado del tratamiento de datos (DPO): {legal.dpoName}, a través de{" "}
          <ContactChannel email={legal.dpoEmail} />.
        </p>
      </LegalSection>

      <LegalSection title="2. Qué datos recopilamos">
        <p>
          <strong className="text-ink">Datos que nos proporcionas</strong> en el
          formulario de contacto: nombre, celular/WhatsApp, correo electrónico
          (opcional) y el registro de tu consentimiento. Cuando el formulario se envía
          desde el panel de una unidad del mapa, guardamos también la unidad y la opción
          de interés (unidad entera, fracción o lista de espera).
        </p>
        <p>
          <strong className="text-ink">Datos técnicos recopilados automáticamente</strong>{" "}
          al enviar el formulario: identificación del navegador (user agent), fecha y
          hora del envío y una versión cifrada e irreversible (hash) de tu dirección IP.
          La dirección IP en sí nunca se almacena.
        </p>
        <p>
          <strong className="text-ink">Estadísticas de visitas</strong>: usamos
          métricas agregadas y anónimas (páginas visitadas, tipo de dispositivo,
          rendimiento del sitio), sin cookies y sin identificarte.
        </p>
        <p>
          <strong className="text-ink">Google Analytics, solo con tu aceptación</strong>: si
          aceptas en el aviso de cookies, usamos Google Analytics 4 para medir visitas y
          acciones en el sitio, como clics en WhatsApp, en unidades del mapa y en el cambio
          de idioma. Usa cookies e identificadores del navegador. Sin tu aceptación, Google
          Analytics no se carga.
        </p>
      </LegalSection>

      <LegalSection title="3. Para qué usamos los datos">
        <ul>
          <li>Contactarte sobre la compra de las unidades y agendar visitas a los studios;</li>
          <li>Responder a tus dudas y solicitudes;</li>
          <li>Proteger el sitio contra abusos y envíos automatizados (el hash de la IP solo sirve para limitar envíos repetidos);</li>
          <li>Entender, de forma agregada, cómo se usa el sitio y mejorar su rendimiento;</li>
          <li>Con tu aceptación, medir visitas y acciones en el sitio con Google Analytics.</li>
        </ul>
        <p>No vendemos ni alquilamos tus datos personales.</p>
      </LegalSection>

      <LegalSection title="4. Bases legales">
        <p>
          Tratamos los datos del formulario con base en tu{" "}
          <strong className="text-ink">consentimiento</strong> (art. 7, I, de la
          LGPD), que puedes revocar en cualquier momento. Google Analytics también
          depende de tu consentimiento, dado en el aviso de cookies. La prevención de abusos y
          las estadísticas anónimas se basan en el{" "}
          <strong className="text-ink">interés legítimo</strong> (art. 7, IX),
          siempre con el mínimo de datos necesario.
        </p>
      </LegalSection>

      <LegalSection title="5. Con quién compartimos">
        <p>
          Solo con proveedores que operan la infraestructura del sitio, bajo
          obligaciones de seguridad y confidencialidad:
        </p>
        <ul>
          <li>Vercel Inc. — alojamiento del sitio y estadísticas anónimas de uso;</li>
          <li>Neon Inc. — base de datos donde se almacenan los contactos;</li>
          <li>Google LLC — Google Analytics 4, solo si aceptas las cookies.</li>
        </ul>
        <p>
          Estos proveedores pueden procesar datos fuera de Brasil, con las garantías
          previstas en el art. 33 de la LGPD. Al hacer clic en un botón de WhatsApp, la
          conversación ocurre en la aplicación WhatsApp y se rige por su política de
          privacidad. También podemos compartir datos cuando lo exija la ley o una orden judicial.
        </p>
      </LegalSection>

      <LegalSection title="6. Por cuánto tiempo guardamos los datos">
        <p>
          Conservamos los datos del formulario durante el tiempo necesario para la
          atención y hasta 24 meses después del último contacto, salvo obligación legal
          de conservación por un plazo mayor. Después, los datos se eliminan o se anonimizan.
        </p>
      </LegalSection>

      <LegalSection title="7. Tus derechos">
        <p>Según el art. 18 de la LGPD, puedes, en cualquier momento:</p>
        <ul>
          <li>confirmar si tratamos tus datos y acceder a ellos;</li>
          <li>corregir datos incompletos, inexactos o desactualizados;</li>
          <li>solicitar la anonimización, el bloqueo o la eliminación de datos;</li>
          <li>solicitar la portabilidad de los datos;</li>
          <li>saber con quién compartimos tus datos;</li>
          <li>revocar el consentimiento.</li>
        </ul>
        <p>
          Para ejercer cualquier derecho, escríbenos por{" "}
          <ContactChannel email={legal.dpoEmail} />. Respondemos en un plazo de hasta 15
          días. También puedes presentar una queja ante la Autoridad Nacional de
          Protección de Datos (ANPD) de Brasil.
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies y almacenamiento en el navegador">
        <p>
          No usamos cookies publicitarias. Si aceptas en el aviso de cookies, Google
          Analytics guarda cookies de medición (como _ga) en tu navegador; si las
          rechazas, no se guarda ninguna cookie de medición. El sitio guarda en tu
          navegador (localStorage) solo tu elección en el aviso, para no volver a
          preguntarte. Puedes cambiarla en cualquier momento en “Preferencias de
          cookies”, en el pie de página.
        </p>
      </LegalSection>

      <LegalSection title="9. Seguridad">
        <p>
          Los datos viajan cifrados (HTTPS), se guardan en una base de datos con acceso
          restringido y el panel interno está protegido con contraseña. Ningún sistema
          es 100 % inmune a incidentes; si ocurre alguno que pueda representar un riesgo
          relevante, comunicaremos a los titulares y a la ANPD, según la ley.
        </p>
      </LegalSection>

      <LegalSection title="10. Menores de edad">
        <p>
          Este sitio está destinado a mayores de 18 años. No recopilamos intencionalmente
          datos de niños, niñas o adolescentes.
        </p>
      </LegalSection>

      <LegalSection title="11. Cambios en esta política">
        <p>
          Podemos actualizar esta política. La fecha de la última actualización siempre
          aparece en la parte superior de la página. Los cambios relevantes se destacarán
          en el sitio.
        </p>
      </LegalSection>

      <LegalSection title="12. Contacto">
        <p>
          Dudas sobre esta política: escríbenos por{" "}
          <ContactChannel email={legal.dpoEmail} withWhatsApp />.
        </p>
      </LegalSection>
    </>
  ),

  en: (
    <>
      <p>
        This policy explains how {name} handles the personal data of people who visit
        this website, in accordance with Brazil&apos;s General Data Protection Law (Law
        No. 13.709/2018, &ldquo;LGPD&rdquo;).
      </p>

      <LegalSection title="1. Who is responsible for your data">
        <p>
          The data controller is {legal.companyName}, registered under CNPJ No.{" "}
          {legal.cnpj}, with headquarters at {legal.address}.
        </p>
        <p>
          Data protection officer (DPO): {legal.dpoName}, via{" "}
          <ContactChannel email={legal.dpoEmail} />.
        </p>
      </LegalSection>

      <LegalSection title="2. What data we collect">
        <p>
          <strong className="text-ink">Data you give us</strong> in the contact form:
          name, mobile/WhatsApp number, email (optional) and the record of your consent.
          When the form is sent from a unit&apos;s panel on the map, we also store the unit
          and the option you are interested in (whole unit, share or waiting list).
        </p>
        <p>
          <strong className="text-ink">Technical data collected automatically</strong>{" "}
          when you submit the form: browser identification (user agent), date and time
          of submission, and an encrypted, irreversible version (hash) of your IP
          address. The IP address itself is never stored.
        </p>
        <p>
          <strong className="text-ink">Visit statistics</strong>: we use aggregated,
          anonymous metrics (pages visited, device type, site performance), without
          cookies and without identifying you.
        </p>
        <p>
          <strong className="text-ink">Google Analytics, only if you accept</strong>: if you
          accept in the cookie notice, we use Google Analytics 4 to measure visits and
          actions on the site, such as clicks on WhatsApp, on map units and on the language
          switch. It uses cookies and browser identifiers. Without your acceptance, Google
          Analytics is not loaded.
        </p>
      </LegalSection>

      <LegalSection title="3. How we use the data">
        <ul>
          <li>Getting in touch about buying the units and scheduling visits to the studios;</li>
          <li>Answering your questions and requests;</li>
          <li>Protecting the site against abuse and automated submissions (the IP hash is only used to limit repeated submissions);</li>
          <li>Understanding, in aggregate, how the site is used and improving its performance;</li>
          <li>With your acceptance, measuring visits and actions on the site with Google Analytics.</li>
        </ul>
        <p>We do not sell or rent your personal data.</p>
      </LegalSection>

      <LegalSection title="4. Legal bases">
        <p>
          We process form data on the basis of your <strong className="text-ink">consent</strong>{" "}
          (art. 7, I, LGPD), which you may withdraw at any time. Google Analytics also
          depends on your consent, given in the cookie notice. Abuse prevention and
          anonymous statistics rely on our <strong className="text-ink">legitimate interest</strong>{" "}
          (art. 7, IX), always using the minimum data necessary.
        </p>
      </LegalSection>

      <LegalSection title="5. Who we share data with">
        <p>
          Only with providers that run the site&apos;s infrastructure, under security and
          confidentiality obligations:
        </p>
        <ul>
          <li>Vercel Inc. — site hosting and anonymous usage statistics;</li>
          <li>Neon Inc. — the database where contacts are stored;</li>
          <li>Google LLC — Google Analytics 4, only if you accept cookies.</li>
        </ul>
        <p>
          These providers may process data outside Brazil, with the safeguards set out in
          art. 33 of the LGPD. When you click a WhatsApp button, the conversation takes
          place in the WhatsApp app and is governed by its privacy policy. We may also
          share data when required by law or by court order.
        </p>
      </LegalSection>

      <LegalSection title="6. How long we keep data">
        <p>
          We keep form data for as long as needed to provide our service and for up to 24
          months after the last contact, unless a legal obligation requires a longer
          retention period. Afterwards, the data is deleted or anonymized.
        </p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>Under art. 18 of the LGPD, you may at any time:</p>
        <ul>
          <li>confirm whether we process your data and access it;</li>
          <li>correct incomplete, inaccurate or outdated data;</li>
          <li>request anonymization, blocking or deletion of data;</li>
          <li>request data portability;</li>
          <li>know with whom we share your data;</li>
          <li>withdraw your consent.</li>
        </ul>
        <p>
          To exercise any of these rights, get in touch with us via{" "}
          <ContactChannel email={legal.dpoEmail} />. We respond within 15 days. You may
          also file a complaint with Brazil&apos;s National Data Protection Authority (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies and browser storage">
        <p>
          We do not use advertising cookies. If you accept in the cookie notice, Google
          Analytics stores measurement cookies (such as _ga) in your browser; if you
          decline, no measurement cookie is stored. The site only keeps your choice in the
          notice in your browser (localStorage), so it does not ask again. You can change
          it at any time under “Cookie preferences” in the footer.
        </p>
      </LegalSection>

      <LegalSection title="9. Security">
        <p>
          Data travels encrypted (HTTPS), is stored in a database with restricted access,
          and the internal panel is password-protected. No system is 100% immune to
          incidents; should one occur that could pose a significant risk, we will notify
          the data subjects and the ANPD, as required by law.
        </p>
      </LegalSection>

      <LegalSection title="10. Minors">
        <p>
          This site is intended for people over 18. We do not intentionally collect data
          from children or adolescents.
        </p>
      </LegalSection>

      <LegalSection title="11. Changes to this policy">
        <p>
          We may update this policy. The date of the latest update always appears at the
          top of the page. Significant changes will be highlighted on the site.
        </p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>
          Questions about this policy: get in touch with us via{" "}
          <ContactChannel email={legal.dpoEmail} withWhatsApp />.
        </p>
      </LegalSection>
    </>
  ),
};

export function PrivacyPolicyContent() {
  const { locale, t } = useLocale();

  return <LegalDocument title={t(ui.privacyPolicy)}>{BODY[locale]}</LegalDocument>;
}
