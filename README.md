# PizzaGestor Cloud 2.0 alpha
Protótipo independente; não substitui a edição local 1.23. Use projeto Supabase de teste, sem dados reais.
1. Crie projeto Supabase. No SQL Editor execute schema.sql uma vez.
2. Em Authentication, desative cadastro público (Allow new users to sign up). Em Users crie usuário por e-mail e senha, confirmado. Copie seu UUID.
3. SQL Editor: `insert into public.pg_staff(id,role) values ('UUID_DO_USUARIO','admin');` Para funcionários use balcao, cozinha ou entrega. Desative com update pg_staff set active=false where id='UUID';
4. Em config.js coloque URL e chave publishable (ou anon). Nunca service_role ou secret.
5. Publique index.html, app.js e config.js na raiz do repositório GitHub Pages. Settings > Pages > Deploy from a branch > main / root. Não publique banco local, backups ou credenciais.
6. Teste login, produto, pedido, cozinha e entrega em contas separadas. A atualização ocorre a cada 5 segundos.
Limitações: sem migração de dados, extras, fotos, taxas, clientes, caixa, dashboard, impressão, importação Excel, backups, edição de pedidos, gestão de contas pela interface. Não há sincronização com a edição local. O SQL e a integração precisam ser testados em Supabase real. Não use em produção antes de validar permissões e fluxos. A edição local permanece intacta.
