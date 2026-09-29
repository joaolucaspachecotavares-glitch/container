import type { Metadata } from "next";
import { LegalDocument, LegalSection } from "@/components/legal/LegalDocument";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: `Como a ${siteConfig.name} coleta, usa e protege seus dados pessoais, conforme a LGPD.`,
  alternates: { canonical: siteConfig.privacyPolicyUrl },
};

/*
 * REVISAR: texto-base elaborado a partir do funcionamento real do site.
 * Precisa ser revisado por um advogado e ter os dados de `siteConfig.legal`
 * preenchidos antes de ser considerado oficial.
 */
export default function PrivacyPolicyPage() {
  const { legal, contact, name } = siteConfig;

  return (
    <LegalDocument title="Política de privacidade">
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
          Encarregado pelo tratamento de dados (DPO): {legal.dpoName}, pelo e-mail{" "}
          <a className="font-medium text-olive underline" href={`mailto:${legal.dpoEmail}`}>
            {legal.dpoEmail}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Quais dados coletamos">
        <p>
          <strong className="text-ink">Dados que você nos informa</strong> no
          formulário de contato: nome, celular/WhatsApp, e-mail (opcional) e o
          registro do seu consentimento.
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
      </LegalSection>

      <LegalSection title="3. Para que usamos os dados">
        <ul>
          <li>Entrar em contato para informar disponibilidade, valores e agendar visitas aos studios;</li>
          <li>Responder às suas dúvidas e solicitações;</li>
          <li>Proteger o site contra abusos e envios automatizados (o hash do IP serve só para limitar envios repetidos);</li>
          <li>Entender, de forma agregada, como o site é usado e melhorar o seu desempenho.</li>
        </ul>
        <p>Não vendemos nem alugamos seus dados pessoais.</p>
      </LegalSection>

      <LegalSection title="4. Bases legais">
        <p>
          Tratamos os dados do formulário com base no seu{" "}
          <strong className="text-ink">consentimento</strong> (art. 7º, I, da
          LGPD), que você pode revogar a qualquer momento. A prevenção de abusos e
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
          <li>Neon Inc. — banco de dados onde os contatos são armazenados.</li>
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
          Para exercer qualquer direito, escreva para{" "}
          <a className="font-medium text-olive underline" href={`mailto:${legal.dpoEmail}`}>
            {legal.dpoEmail}
          </a>
          . Respondemos em até 15 dias. Você também pode reclamar à Autoridade
          Nacional de Proteção de Dados (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies e armazenamento no navegador">
        <p>
          Não usamos cookies de publicidade nem de rastreamento. O site grava
          apenas uma informação técnica no seu navegador (localStorage) para não
          exibir o formulário de contato de novo depois que você o preenche ou fecha.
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
          Dúvidas sobre esta política:{" "}
          <a className="font-medium text-olive underline" href={`mailto:${legal.dpoEmail}`}>
            {legal.dpoEmail}
          </a>{" "}
          ou WhatsApp {contact.whatsappLabel}.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
