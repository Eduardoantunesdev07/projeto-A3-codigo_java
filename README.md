# UC HUB — Front-end demonstrativo

## Executar
1. Extraia o ZIP.
2. Abra `index.html` no Chrome, Edge ou Firefox.
3. Não precisa instalar nada nem executar servidor.

## Funcionalidades
- Dashboard e indicadores demonstrativos.
- Cadastro/edição de projetos (Gestor).
- Cadastro, listagem, filtros e detalhes de solicitações.
- Aprovação e rejeição exclusiva do Gestor.
- Justificativa obrigatória na rejeição.
- Criação de tarefa somente após aprovação.
- Quadro de tarefas: A Fazer, Em Andamento e Concluído.
- Alternância entre Gestor, Executor/Analista e Solicitante para demonstrar permissões.
- Relatório resumido, horário de corte configurável e exportação de dados JSON.
- Usuários e matriz resumida de permissões.
- Logs de atividades e layout responsivo.

## Observações técnicas
Este pacote é um protótipo de front-end para a apresentação acadêmica. Os dados ficam no `localStorage` do navegador. Não há back-end, banco relacional, login seguro, API, sincronização entre computadores, envio real de notificações ou agendamento no servidor. Esses recursos exigem desenvolvimento posterior do back-end. A troca de perfil é apenas uma simulação para demonstrar a matriz de permissões.

Para reiniciar os dados, abra o console do navegador e execute:
`localStorage.removeItem("uchub-demo-v1"); location.reload();`

## Arquivos
- `index.html`: estrutura.
- `styles.css`: aparência e responsividade.
- `app.js`: navegação, dados e regras demonstrativas.
