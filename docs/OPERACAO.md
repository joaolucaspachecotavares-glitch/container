# Operação do site — Box Living Studios

Guia para manter o site no ar com segurança: backup, staging, rollback,
monitoramento e acesso ao painel. Tudo roda na **Vercel** (hospedagem) e no
**Neon** (banco Postgres dos leads).

---

## 1. Checklist de ativação (fazer uma vez)

| Item | Onde | Status |
|---|---|---|
| Ativar **Web Analytics** | Vercel → projeto → aba **Analytics** → *Enable* | ☐ |
| Ativar **Speed Insights** | Vercel → projeto → aba **Speed Insights** → *Enable* | ☐ |
| Definir `ADMIN_PASSWORD` forte | Vercel → Settings → Environment Variables | ☐ |
| Definir `RATE_LIMIT_SALT` (texto aleatório longo) | Vercel → Settings → Environment Variables | ☐ |
| Conferir backups do banco (seção 3) | Painel do Neon | ☐ |
| Preencher dados da empresa (`siteConfig.legal`) | `src/config/site.ts` | ☐ |
| Revisão jurídica da política de privacidade e dos termos | Advogado | ☐ |

O código de Analytics e Speed Insights já está no site. Ele só começa a coletar
depois de ativado no painel. Nenhum dos dois usa cookies.

---

## 2. Staging (testar antes de publicar)

A Vercel cria um **Preview Deployment** para cada branch ou pull request, com
URL própria (ex.: `container-git-minha-branch.vercel.app`). Esse é o ambiente de
staging:

1. Crie uma branch: `git checkout -b ajuste-x`.
2. Faça as alterações e rode `npm test && npm run build` localmente.
3. `git push -u origin ajuste-x` → a Vercel gera o preview e comenta o link no PR.
4. Revise o preview. Só depois faça o merge no `main` (produção).

> Atenção: por padrão, os previews usam as mesmas variáveis de ambiente de
> *Preview*. Se elas apontarem para o mesmo banco de produção, leads de teste
> vão para a base real. Para isolar, crie uma *branch* de banco no Neon e use
> a URL dela em `POSTGRES_URL` somente no ambiente **Preview**.

---

## 3. Backup do banco

**Automático (Neon):** o Neon guarda o histórico do banco e permite restaurar
para qualquer momento dentro da janela de retenção do plano (*point-in-time
restore*). Confira a janela em Neon → projeto → **Settings → Storage / History
retention** e aumente se necessário.

**Restaurar:** Neon → **Branches** → *Create branch* a partir de uma data/hora
anterior ao problema → confira os dados → promova a branch ou copie os dados.

**Manual (cópia extra):** em `/admin` → **Baixar CSV**. Recomendado uma vez por
mês, guardando o arquivo em local seguro (os dados são pessoais — LGPD).

---

## 4. Rollback (voltar uma versão com problema)

**Mais rápido:** Vercel → **Deployments** → escolha o último deploy que
funcionava → menu **⋯** → **Instant Rollback**. Leva segundos e não mexe no código.

**Pelo código:** `git revert <commit>` e `git push`. A Vercel publica a
versão corrigida automaticamente.

As migrations do banco só **adicionam** estruturas (nunca apagam), então voltar
o código para uma versão anterior não quebra o banco.

---

## 5. Monitoramento e logs

- **Erros e eventos:** Vercel → **Logs**. O servidor grava uma linha JSON por
  evento. Filtre por `level:error` ou pelos eventos abaixo.
- **Desempenho real dos visitantes:** aba **Speed Insights**.
- **Visitas e páginas mais vistas:** aba **Analytics**.
- **Alertas por e-mail:** Vercel → Settings → **Notifications** → ative
  alertas de *Deployment failed*.

| Evento | Significado |
|---|---|
| `lead.created` | Lead gravado com sucesso |
| `lead.rate_limited` | Visitante bloqueado por excesso de envios (5 em 10 min) |
| `lead.honeypot_triggered` | Envio de robô descartado |
| `lead.insert_failed` | Falha ao gravar lead — investigar |
| `lead.storage_unconfigured` | `POSTGRES_URL` ausente — urgente |
| `db.migration_applied` | Migration nova aplicada no banco |
| `admin.leads_exported` | CSV exportado no painel |
| `page.render_failed` | Uma página quebrou (o visitante viu a tela de erro) |

Os logs nunca contêm nome, telefone ou e-mail dos visitantes.

---

## 6. Acesso ao painel `/admin`

O painel é protegido por usuário e senha (HTTP Basic Auth). O site não tem
contas de usuário, então não existe "esqueci minha senha": quem controla a
senha é a Vercel.

**Trocar a senha** (ex.: saída de alguém da equipe):

1. Vercel → Settings → Environment Variables → edite `ADMIN_PASSWORD`.
2. Faça **Redeploy** do último deploy de produção.
3. A senha antiga para de funcionar imediatamente.

Use uma senha longa (12+ caracteres) e compartilhe só com quem precisa.

---

## 7. Migrations do banco

As alterações de estrutura ficam em `src/lib/migrations.ts` e são aplicadas
automaticamente, em ordem, na primeira requisição após o deploy. Cada uma roda
uma única vez (registro na tabela `schema_migrations`).

Para mudar o banco: adicione uma nova migration **no fim** da lista
(ex.: `005_...`), usando comandos idempotentes (`IF NOT EXISTS`, ou `INSERT ...
ON CONFLICT ... DO NOTHING`). Nunca edite uma migration já publicada. O teste
`migrations.test.ts` valida essas regras.

Só gravam no banco (migrations, `/admin`, leads) a **produção da Vercel**
(`VERCEL_ENV=production`) e um **banco local** (`localhost`/`127.0.0.1`). Todo o
resto é só leitura: prévias da Vercel, `npm run dev` ou `vercel dev` apontados
para o Neon, e qualquer ambiente sem `VERCEL_ENV` com banco remoto. Nesses casos
o `/admin` mostra um aviso amarelo e o formulário de lead responde como enviado,
sem gravar (o log registra `lead.read_only_skipped`).

Se um dia a produção parar de gravar leads, confira em Vercel → Settings →
Environment Variables se "Automatically expose System Environment Variables"
está ligado: sem `VERCEL_ENV` a produção também fica só leitura.

### Banco local para testes

Nunca teste gravações no Neon. Suba um Postgres no Docker:

```powershell
docker run -d --name boxliving-pg -e POSTGRES_PASSWORD=dev -e POSTGRES_DB=boxliving -p 54329:5432 postgres:16-alpine
docker exec boxliving-pg psql -U postgres -c "CREATE DATABASE boxliving_test"
```

Rode o site local apontando para ele (a variável do processo vence o `.env.local`):

```powershell
$env:POSTGRES_URL='postgres://postgres:dev@localhost:54329/boxliving'; $env:ADMIN_PASSWORD='dev-local'; npm run dev
```

O teste de integração do banco só roda com `TEST_DATABASE_URL` apontando para um
banco local (ele apaga e recria as tabelas de venda, então use o banco
`boxliving_test`; uma URL remota é ignorada):

```powershell
$env:TEST_DATABASE_URL='postgres://postgres:dev@localhost:54329/boxliving_test'; npx vitest run src/lib/inventory-db.test.ts
```

---

## 8. Antes de cada publicação

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
