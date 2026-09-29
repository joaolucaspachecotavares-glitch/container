import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalSection } from "@/components/legal/LegalDocument";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: `Condições de uso do site da ${siteConfig.name}.`,
  alternates: { canonical: siteConfig.termsUrl },
};

/*
 * REVISAR: texto-base. Precisa ser revisado por um advogado e ter os dados de
 * `siteConfig.legal` preenchidos antes de ser considerado oficial.
 */
export default function TermsPage() {
  const { legal, name, contact } = siteConfig;

  return (
    <LegalDocument title="Termos de uso">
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
            contrato de locação
          </strong>
          . A locação só se formaliza por contrato assinado entre as partes.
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
          <Link className="font-medium text-olive underline" href={siteConfig.privacyPolicyUrl}>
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
          Dúvidas sobre estes termos:{" "}
          <a className="font-medium text-olive underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>{" "}
          ou WhatsApp {contact.whatsappLabel}.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
