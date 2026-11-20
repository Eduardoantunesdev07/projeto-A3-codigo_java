# Projeto A3 — Sistema de Gestão de Processos

## 1. Visão geral

Aplicação de console desenvolvida em Java para demonstrar o cadastro de usuários e clientes, a criação de processos e o gerenciamento básico de tarefas, etapas, prazos e documentos associados.

O programa apresenta um menu textual e mantém os cadastros em listas (`ArrayList`) durante a execução.

> **Limite da implementação enviada:** os dados são mantidos em memória. Não há persistência em banco de dados nos arquivos recebidos; ao encerrar o programa, os dados cadastrados durante a execução deixam de estar disponíveis.

## 2. Funcionalidades identificadas no código

- Cadastrar usuário (nome e perfil).
- Cadastrar cliente (nome e e-mail).
- Criar processo com título, descrição, cliente, responsável e etapa inicial.
- Adicionar tarefa a um processo.
- Consultar o resumo dos processos cadastrados.
- Alterar a etapa de um processo por meio do método `alterarEtapa`.
- Associar prazos e documentos a um processo por meio de métodos da classe `Processo`.
- Verificar se um prazo já venceu por meio de `Prazo.verificarVencimento()`.

As últimas três operações existem nas classes fornecidas, mas não aparecem como opções no menu principal apresentado em `Main.java`.

## 3. Tecnologias e bibliotecas

- Linguagem: Java.
- `java.util.Scanner`: leitura de dados digitados no console.
- `java.util.ArrayList`: armazenamento temporário de usuários, clientes e processos.
- `java.time.LocalDate`: representação e comparação de datas de vencimento.

A versão do JDK não foi informada nos arquivos recebidos.

## 4. Organização das classes

| Classe | Responsabilidade observada |
|---|---|
| `Main` | Exibe o menu e coordena as operações do programa. |
| `Cliente` | Armazena identificador, nome e e-mail do cliente. |
| `Processo` | Mantém dados do processo, cliente, responsável, etapa, tarefas, prazos e documentos. |
| `Etapa` | Representa uma etapa com identificador, nome e ordem. |
| `Prazo` | Armazena vencimento e verifica se a data já passou. |
| `Documento` | Armazena identificador, nome e caminho do documento. |
| `Usuario` | É referenciada pelo código, mas seu arquivo-fonte não foi incluído no conjunto recebido. |
| `Tarefa` | É referenciada pelo código, mas seu arquivo-fonte não foi incluído no conjunto recebido. |

## 5. Fluxo básico de utilização

1. Executar a aplicação.
2. Selecionar a opção **1** para cadastrar um usuário.
3. Selecionar a opção **2** para cadastrar um cliente.
4. Selecionar a opção **3** para criar um processo, escolhendo um cliente e um responsável cadastrados.
5. Selecionar a opção **4** para adicionar uma tarefa a um processo.
6. Selecionar a opção **5** para consultar os processos.
7. Selecionar a opção **6** para encerrar.

O código exige que exista pelo menos um cliente e um usuário antes da criação de um processo.

## 6. Como compilar e executar

Os arquivos enviados não incluem configuração de build (Maven/Gradle) nem todos os fontes referenciados. Para compilar o projeto completo, devem estar disponíveis também as classes `Usuario` e `Tarefa`, além dos demais arquivos `.java`.

Com todos os arquivos no mesmo diretório e sem declaração de `package`, uma execução manual pode ser feita com:

```bash
javac *.java
java Main
```

Se o projeto estiver organizado em pacotes ou em uma IDE, ajuste o diretório de compilação e o comando de acordo com essa estrutura.

## 7. Limitações e pontos de atenção observados

- O armazenamento é feito em memória, sem banco de dados.
- Não há autenticação real; o cadastro de usuário pede nome e perfil.
- O código não apresenta validação de formato de e-mail.
- A leitura de opções usa `Integer.parseInt`; entradas não numéricas podem causar erro.
- O identificador de tarefa é definido como `1` no fluxo do menu, podendo gerar identificadores repetidos.
- O método `Prazo.verificarVencimento()` considera vencido apenas quando a data atual é posterior ao vencimento; na própria data de vencimento retorna `false`.
- O método `Processo.exibirResumo()` mostra título, cliente, responsável, etapa, status e quantidades de prazos/documentos.
- A especificação UC HUB fornecida descreve uma plataforma web com aprovações, perfis, dashboard e relatórios. Esses recursos não estão demonstrados no código Java de console enviado. Portanto, não devem ser apresentados como funcionalidades já implementadas neste código.

## 8. Testes recomendados

- Cadastro de usuário e cliente.
- Tentativa de criar processo sem usuário ou cliente.
- Seleção de cliente e responsável válidos e inválidos.
- Inclusão de tarefa em processo existente.
- Consulta sem processos e com processos cadastrados.
- Alteração de etapa.
- Verificação de prazo antes, na data e depois do vencimento.
- Associação de documentos e prazos a um processo.
