# Atualização 2.2.5
Substitua index.html e app.js; mantenha config.js. Não execute SQL se já estiver na 2.2.4. Confirmações integradas ao tema; exclusões em massa exigem EXCLUIR.

# PizzaGestor Cloud 2.0 alpha
Protótipo independente; não substitui a edição local 1.23. Use projeto Supabase de teste, sem dados reais.
1. Crie projeto Supabase. No SQL Editor execute schema.sql uma vez.
2. Em Authentication, desative cadastro público (Allow new users to sign up). Em Users crie usuário por e-mail e senha, confirmado. Copie seu UUID.
3. SQL Editor: `insert into public.pg_staff(id,role) values ('UUID_DO_USUARIO','admin');` Para funcionários use balcao, cozinha ou entrega. Desative com update pg_staff set active=false where id='UUID';
4. Em config.js coloque URL e chave publishable (ou anon). Nunca service_role ou secret.
5. Publique index.html, app.js e config.js na raiz do repositório GitHub Pages. Settings > Pages > Deploy from a branch > main / root. Não publique banco local, backups ou credenciais.
6. Teste login, produto, pedido, cozinha e entrega em contas separadas. A atualização ocorre a cada 5 segundos.
Limitações: sem migração de dados, extras, fotos, taxas, clientes, caixa, dashboard, impressão, importação Excel, backups, edição de pedidos, gestão de contas pela interface. Não há sincronização com a edição local. O SQL e a integração precisam ser testados em Supabase real. Não use em produção antes de validar permissões e fluxos. A edição local permanece intacta.

## Alpha.1 — recuperação de login
Preserve seu config.js já configurado. Execute schema.sql novamente (não apaga tabelas), depois crie/confirme o usuário em Authentication > Users e execute configurar_admin.sql com seu e-mail. diagnostico.sql verifica o cadastro. Publique index.html e app.js atualizados. Não publique chaves secretas. Não habilite cadastro público. Teste em janela anônima. SQL e autenticação precisam de validação no projeto real.

## 2.1 — tema e cardápio
Atualize index.html e app.js no GitHub. Preserve config.js. Não é necessário executar SQL novamente: o banco permanece igual. Tema persistido por navegador; mensagem de credenciais simplificada. Cardápio agrupado por categoria e nome, filtro e busca sem acentos, edição de preço preenchendo formulário existente. Alterar nome/categoria/tamanho no formulário cria outra variante. Importação Excel e fotos permanecem pendentes. Desenvolvimento local suspenso. Teste com dados fictícios.

## v2.2
Execute atualizar_v2.2.sql no SQL Editor antes de publicar index.html, app.js e importer.js. Preserve config.js. Em instalação nova execute schema.sql primeiro. Importação XLS/XLSX até 5 MB e 3000 variantes, transação única, atualização por nome/categoria/tamanho exatos. Adicionais do Excel usam descrição como tamanho para distinguir aplicações. Fotos públicas de cardápio (não envie dados pessoais), JPG/PNG/WebP até 2 MB, compartilhadas entre tamanhos existentes. Remover/substituir foto desvincula a imagem, mas não apaga o objeto antigo do Storage; limpeza manual por administrador. Não há sincronização com edição local.

## v2.2.1
Corrige colisão global de const norm entre importer.js e app.js. Login bloqueia envio nativo e campos não têm name. Publique index.html, app.js e importer.js juntos, preserve config.js. Execute atualizar_v2.2.sql se ainda não aplicado. Troque senha se exposta na URL. Teste em janela anônima.

## 2.2.2
Atualize index.html, app.js e importer.js; preserve config.js. Não há migração SQL nova. Login sem formulário HTML, com botão e Enter tratados por JS. Parâmetros antigos da URL são removidos na inicialização; isso não apaga histórico ou logs anteriores. Troque senhas expostas. Abas por perfil, com filtros locais de status sobre a consulta existente (até 200 pedidos para admin/balcão). A aba cozinha do admin oculta dados comerciais na interface; as permissões do banco permanecem inalteradas. Tema e importação preservados. Testes reais de navegador/Supabase pendentes.

## 2.2.3
Painel lateral fixo durante a rolagem em telas grandes e recolhível na parte inferior em telas menores. Resumo de itens e total, modalidade e pagamento. Atualize index.html e app.js; mantenha config.js. Nenhum SQL novo.

## v2.2.4
Execute atualizar_v2.2.4.sql antes de publicar index.html e app.js. Preserve config.js. Seletor de tamanho das pizzas mantém quantidades independentes. Exclusões definitivas somente admin, com confirmação; operações em massa exigem EXCLUIR. Faça backup antes de excluir. Excluir produto remove uma variante, não fotos do Storage nem itens históricos. Exclusão em massa de pedidos abrange todo o banco no status selecionado, não apenas os 200 exibidos.

## v2.3 — personalizações
Execute atualizar_v2.3.sql após as migrações anteriores. Publique index.html e app.js; preserve config.js. O botão Personalizar e adicionar cria uma linha independente; não é necessário preencher a quantidade normal do cartão. Meio a meio cobra o sabor mais caro; borda e adicionais são cobrados por unidade do produto. Remova a linha personalizada no resumo para refazê-la. Adicionais usam a descrição como categoria de aplicação; bordas são exclusivas de pizzas. Não há alteração de pedidos antigos. Teste no Supabase antes de usar em produção.

## 2.3.1 — Usuários e alinhamento do cardápio
Execute atualizar_v2.3.1.sql no SQL Editor. No painel Supabase, Edge Functions > Deploy a new function > Via Editor, crie a função pg-users e cole supabase/functions/pg-users/index.ts. Mantenha a verificação JWT quando compatível com a configuração do projeto; a função também valida o token com Auth e verifica o perfil ativo no banco. As variáveis SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY são fornecidas no ambiente da função, nunca no GitHub Pages. Publique index.html e app.js, mantenha config.js e importer.js. Não publique a chave administrativa. Contas admin são protegidas; funcionários podem ser criados, editados e excluídos. Desativar bloqueia RPCs imediatamente; a interface de uma sessão já aberta pode permanecer até recarregar. Alterações Auth e perfil não são transações únicas; em caso de falha parcial confira Authentication. Teste em projeto de teste antes de produção.

## Atualização 2.3.2
Execute atualizar_v2.3.2.sql. Reimplante pg-users/index.ts na Edge Function existente. Nas configurações da função, desative Verify JWT (verificação legada do gateway); a própria função continua exigindo token válido via auth.getUser e perfil admin ativo antes de qualquer operação. Não publique chaves administrativas. Substitua index.html e app.js, preserve config.js. Faça logout/login e teste. Se falhar, copie a mensagem HTTP exibida na aba Usuários, sem tokens ou senhas. A aba Cardápio tem pesquisa e filtro próprios e fotos em coluna fixa. Nenhum dado é excluído pela migração.

### v2.9.2
Consulte LEIA_v2.9.2.txt para atualizar a partir da v2.9.1. Auditoria por tipo, registro de acessos autenticados e exclusão administrativa de cadastros.

## v2.9.3
Backups automáticos via Supabase Cron, desativados por padrão. Execute atualizar_v2.9.3.sql e ativar_cron_v2.9.3.sql; veja LEIA_v2.9.3.txt.

### v2.9.4 — Segurança e desempenho
Consulte LEIA_v2.9.4.txt. Execute atualizar_v2.9.4.sql e publique index.html/app.js. A nova RPC pg_orders_view restringe dados por aba, separa histórico de pedidos ativos e substitui a antiga pg_list_orders. Escritores legados não são mais diretamente acessíveis a authenticated; pg_order_v25 permanece como entrada autorizada. O agendamento de backups não muda. A interface evita renderizações repetidas e mantém aviso de dados desatualizados na perda de conexão.
