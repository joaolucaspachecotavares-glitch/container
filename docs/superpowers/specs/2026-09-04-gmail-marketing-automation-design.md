# Automacao inicial de e-mail marketing com Gmail

## Objetivo

Enviar uma sequencia de tres e-mails aos leads que informarem um endereco de
e-mail e autorizarem explicitamente o recebimento de comunicacoes de marketing:

1. imediatamente apos o cadastro;
2. dois dias apos o cadastro;
3. sete dias apos o cadastro.

A primeira versao atende a baixo volume e usa Gmail SMTP, Postgres e um Cron Job
diario da Vercel. A estrutura deve permitir trocar o Gmail por um provedor
transacional posteriormente sem alterar o formulario ou a fila de envios.

## Escopo

Incluido:

- tornar o e-mail obrigatorio para a inscricao na sequencia;
- obter consentimento explicito e registrar quando ele foi concedido;
- enviar o primeiro e-mail apos o lead ser persistido;
- persistir e processar os envios de dois e sete dias;
- oferecer descadastro individual em todos os e-mails;
- impedir envios posteriores a quem se descadastrar;
- autenticar o endpoint do Cron da Vercel;
- registrar resultados e tentativas de envio.

Fora do escopo inicial:

- editor visual de campanhas;
- segmentacao avancada;
- rastreamento de abertura ou clique;
- anexos;
- campanhas manuais em massa;
- painel administrativo para editar os textos.

## Fluxo do cadastro

O formulario envia nome, telefone, e-mail e consentimento para `POST /api/lead`.
O servidor valida os dados e grava o lead primeiro. Na mesma transacao logica,
cria tres itens na fila: um disponivel imediatamente, um em `created_at + 2
days` e outro em `created_at + 7 days`.

Depois da persistencia, o endpoint tenta processar somente o primeiro item e
aguarda o SMTP terminar. Uma falha de e-mail nao apaga o lead nem devolve um
sucesso falso: o item permanece pendente para nova tentativa pelo Cron. A
resposta do formulario confirma o cadastro, sem revelar detalhes do SMTP.

Cadastros repetidos para o mesmo e-mail atualizam os dados do contato e nao
criam uma segunda sequencia ativa. Um contato previamente descadastrado somente
volta a receber mensagens mediante um novo consentimento explicito.

## Modelo de dados

A tabela `leads` recebe:

- `email_normalized`: e-mail em minusculas usado para deduplicacao;
- `marketing_consent_at`: instante do consentimento;
- `unsubscribed_at`: instante do descadastro, inicialmente nulo;
- `unsubscribe_token_hash`: hash de um token aleatorio, sem armazenar o token em
  texto puro.

Uma tabela `email_jobs` armazena:

- identificador e referencia ao lead;
- identificador imutavel do template (`welcome`, `day_2`, `day_7`);
- horario a partir do qual pode ser enviado;
- estado (`pending`, `processing`, `sent`, `failed`, `cancelled`);
- numero de tentativas, ultimo erro e horario do envio;
- chave unica por lead e template, garantindo idempotencia.

Alteracoes de schema permanecem idempotentes, seguindo o mecanismo atual de
inicializacao do banco.

## Processamento agendado

`GET /api/cron/email-marketing` sera executado uma vez por dia pela Vercel. O
endpoint exige `Authorization: Bearer <CRON_SECRET>`, seleciona um lote pequeno
de itens vencidos e bloqueia cada item antes do envio para evitar duplicidade.

Antes de cada envio, o processador confirma que o lead ainda possui consentimento,
e-mail valido e `unsubscribed_at` nulo. Sucesso marca o item como `sent`. Falha
incrementa as tentativas e o mantem elegivel para retentativa, ate o limite de
tres tentativas; depois disso fica `failed` para inspecao manual.

Como o plano Hobby executa Cron no maximo uma vez ao dia e sem precisao de
minuto, os e-mails de dois e sete dias podem chegar algumas horas depois do
horario nominal. Essa tolerancia e aceita nesta versao.

## Envio SMTP

Um modulo de transporte isolado expoe uma operacao `sendMarketingEmail` e usa
Nodemailer no runtime Node.js:

- host `smtp.gmail.com`;
- porta 465 com TLS direto;
- usuario Gmail completo;
- senha de app do Google, nunca a senha normal da conta;
- remetente igual a conta autenticada;
- respostas do destinatario direcionadas ao endereco comercial configurado.

As credenciais existem somente como variaveis de ambiente privadas na Vercel:
`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`,
`EMAIL_REPLY_TO`, `CRON_SECRET` e `UNSUBSCRIBE_SECRET`. Nenhuma recebe o prefixo
`NEXT_PUBLIC_`.

## Templates

Os tres templates ficam em codigo, com versoes texto puro e HTML. Todos incluem:

- identificacao clara da Box Living Studios;
- motivo pelo qual o destinatario recebeu a mensagem;
- chamada para acao coerente com a etapa da sequencia;
- link visivel de descadastro;
- cabecalhos `List-Unsubscribe` e `List-Unsubscribe-Post`.

O conteudo inicial sera centralizado em um unico modulo para facilitar revisoes
sem alterar o agendador.

## Descadastro

Cada mensagem aponta para `GET /unsubscribe?token=...`, que apresenta uma tela
simples de confirmacao. A confirmacao chama `POST /api/unsubscribe` e valida o
token por comparacao segura com o hash armazenado. O endpoint define
`unsubscribed_at`, cancela todos os itens pendentes e e idempotente.

Para descadastro de um clique pelos clientes de e-mail, o mesmo token atende a
um endpoint HTTPS compativel com `List-Unsubscribe-Post`. O processamento nao
exige login nem solicita informacoes adicionais.

## Seguranca e abuso

- validar e normalizar o e-mail exclusivamente no servidor;
- manter o honeypot existente;
- limitar requisicoes de cadastro e descadastro por IP quando a infraestrutura
  disponivel permitir;
- escapar todo dado do lead interpolado nos templates;
- nunca registrar senha SMTP, token bruto ou corpo completo de mensagens;
- usar consultas parametrizadas;
- comparar segredos sem expor diferencas detalhadas ao cliente;
- nao enviar mensagem quando o e-mail estiver ausente ou o consentimento for
  falso.

## Observabilidade

Logs estruturados registram o identificador do job, template, tentativa e
resultado, mas nao o endereco completo do destinatario. O painel administrativo
pode continuar exibindo leads; a primeira versao nao adiciona controles de
campanha. Falhas definitivas permanecem consultaveis no banco.

## Testes e criterios de aceitacao

- validacao rejeita cadastro de marketing sem e-mail ou consentimento;
- cadastro valido cria exatamente tres jobs com datas corretas;
- repeticao da requisicao nao duplica a sequencia;
- primeiro envio e tentado somente depois da persistencia;
- Cron rejeita requisicoes sem `CRON_SECRET` valido;
- Cron envia apenas jobs vencidos e nao envia duas vezes o mesmo job;
- falha SMTP registra tentativa e permite retentativa;
- terceira falha torna o job definitivamente `failed`;
- descadastro cancela jobs pendentes e e idempotente;
- nenhum job e enviado depois do descadastro;
- templates possuem versao HTML, texto e cabecalhos de descadastro;
- typecheck e build de producao passam.

## Evolucao futura

A interface do transporte separa o agendamento do provedor. Ao crescer, a
aplicacao pode substituir Nodemailer/Gmail por Resend, Brevo, SendGrid ou SES e
manter o restante do fluxo. Migracao para um provedor especializado tambem pode
delegar fila, retentativas, reputacao e metricas sem exigir mudancas no cadastro
ou no consentimento armazenado.
