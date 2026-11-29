# Docstrings / Javadoc — Projeto A3 Gestão de Processos

Os blocos abaixo são comentários Javadoc preparados a partir das classes e métodos que aparecem nos arquivos Java enviados. Insira cada comentário imediatamente antes da declaração correspondente. Não foram inventadas assinaturas para `Usuario` e `Tarefa`, pois seus arquivos-fonte não foram enviados.

## Cliente.java

```java
/**
 * Representa um cliente associado a um processo.
 * Armazena o identificador, o nome e o endereço de e-mail do cliente.
 */
public class Cliente {

    /**
     * Cria um cliente com os dados informados.
     *
     * @param id identificador do cliente
     * @param nome nome do cliente
     * @param email endereço de e-mail do cliente
     */
    public Cliente(int id, String nome, String email) { ... }

    /**
     * Exibe no console uma mensagem de confirmação do cadastro do cliente.
     */
    public void cadastrar() { ... }

    /**
     * Retorna o nome do cliente.
     *
     * @return nome do cliente
     */
    public String getNome() { ... }

    /**
     * Retorna o endereço de e-mail do cliente.
     *
     * @return e-mail do cliente
     */
    public String getEmail() { ... }
}
```

## Documento.java

```java
/**
 * Representa um documento associado a um processo.
 * Armazena identificador, nome e caminho do arquivo.
 */
public class Documento {

    /**
     * Cria um documento com identificador, nome e caminho.
     *
     * @param id identificador do documento
     * @param nome nome do documento
     * @param caminho caminho ou localização do arquivo
     */
    public Documento(int id, String nome, String caminho) { ... }

    /**
     * Retorna o nome do documento.
     *
     * @return nome do documento
     */
    public String getNome() { ... }

    /**
     * Retorna o caminho armazenado para o documento.
     *
     * @return caminho do documento
     */
    public String getCaminho() { ... }
}
```

## Etapa.java

```java
/**
 * Representa uma etapa do fluxo de um processo.
 * A ordem indica a posição da etapa na sequência do processo.
 */
public class Etapa {

    /**
     * Cria uma etapa do processo.
     *
     * @param id identificador da etapa
     * @param nome descrição ou nome da etapa
     * @param ordem posição da etapa no fluxo
     */
    public Etapa(int id, String nome, int ordem) { ... }

    /**
     * Retorna o nome da etapa.
     *
     * @return nome da etapa
     */
    public String getNome() { ... }

    /**
     * Retorna a ordem da etapa no fluxo.
     *
     * @return posição da etapa
     */
    public int getOrdem() { ... }
}
```

## Prazo.java

```java
/**
 * Representa o prazo de vencimento associado a uma atividade ou processo.
 */
public class Prazo {

    /**
     * Cria um prazo com identificador e data de vencimento.
     *
     * @param id identificador do prazo
     * @param vencimento data limite
     */
    public Prazo(int id, LocalDate vencimento) { ... }

    /**
     * Verifica se a data atual é posterior à data de vencimento.
     *
     * @return {@code true} se a data atual for posterior ao vencimento;
     *         {@code false} caso contrário
     */
    public boolean verificarVencimento() { ... }

    /**
     * Retorna a data de vencimento.
     *
     * @return data de vencimento
     */
    public LocalDate getVencimento() { ... }
}
```

## Processo.java

```java
/**
 * Representa um processo de gestão, relacionando cliente, responsável,
 * etapa atual, tarefas, prazos e documentos.
 */
public class Processo {

    /**
     * Inicializa um processo e suas listas de tarefas, prazos e documentos.
     *
     * @param id identificador do processo
     * @param titulo título do processo
     * @param descricao descrição do processo
     * @param cliente cliente associado
     * @param responsavel usuário responsável
     * @param etapa etapa inicial do processo
     */
    public Processo(int id, String titulo, String descricao,
                    Cliente cliente, Usuario responsavel, Etapa etapa) { ... }

    /**
     * Atualiza a etapa atual do processo e exibe o nome da nova etapa.
     *
     * @param novaEtapa etapa que passará a ser a etapa atual
     */
    public void alterarEtapa(Etapa novaEtapa) { ... }

    /**
     * Adiciona uma tarefa à lista de tarefas do processo.
     *
     * @param tarefa tarefa a ser adicionada
     */
    public void adicionarTarefa(Tarefa tarefa) { ... }

    /**
     * Adiciona um prazo à lista de prazos do processo.
     *
     * @param prazo prazo a ser associado
     */
    public void adicionarPrazo(Prazo prazo) { ... }

    /**
     * Adiciona um documento à lista de documentos do processo.
     *
     * @param documento documento a ser associado
     */
    public void adicionarDocumento(Documento documento) { ... }

    /**
     * Exibe no console um resumo do processo, incluindo título, cliente,
     * responsável, etapa, status e quantidade de prazos e documentos.
     */
    public void exibirResumo() { ... }
}
```

## Main.java

```java
/**
 * Ponto de entrada da aplicação de console para gestão de processos.
 * Apresenta opções para cadastrar usuários e clientes, criar processos,
 * adicionar tarefas, consultar processos e encerrar o programa.
 */
public class Main {

    /**
     * Inicializa as listas em memória e executa o menu principal até
     * que o usuário selecione a opção de saída.
     *
     * @param args argumentos recebidos pela linha de comando
     */
    public static void main(String[] args) { ... }
}
```

## Observações

- `...` representa o corpo já existente do método; não substitua a implementação por reticências.
- O parâmetro `descricao` aparece com acento no nome (`descrição`) na assinatura do arquivo enviado. Recomenda-se padronizar para `descricao` e conferir os locais de chamada.
- `Usuario` e `Tarefa` são dependências referenciadas pelo código, mas seus fontes não foram incluídos; documente essas classes quando os arquivos forem disponibilizados.
- Para gerar Javadoc, com todos os fontes e dependências disponíveis, use:

```bash
javadoc -d docs/javadoc *.java
```

Ajuste o comando conforme a estrutura de pacotes do projeto.
