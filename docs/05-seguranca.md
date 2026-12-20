# Seguranca blockchain

## Boas praticas

- Nunca compartilhar frases de recuperacao.
- Nunca publicar chaves privadas.
- Utilizar entropia criptograficamente segura.
- Conferir enderecos antes de transmitir transacoes.
- Validar assinaturas antes da transmissao.
- Separar ambientes de teste e producao.
- Auditar dependencias e codigo-fonte.

## Limitacoes

Este laboratorio nao passou por auditoria profissional.
Os scripts utilizam parametros especificos dos testes.
A entrada de mnemonicos por variaveis de ambiente
nao constitui armazenamento seguro de segredos.

Qualquer seed anteriormente compartilhada deve ser
considerada comprometida.

## Estudos futuros

- Entropia insuficiente.
- Chaves previsiveis.
- Reutilizacao de nonce ECDSA.
- Manipulacao de transacoes.
- Double spending em rede isolada.
- Auditoria de implementacoes criptograficas.

## Descoberta SEC-001 — Chaves privadas na documentacao

Classificacao: exposicao de material criptografico.

Metodo de deteccao:
- Busca por padroes WIF.
- Validacao do checksum.
- Verificacao da rede Bitcoin.
- Validacao da chave privada secp256k1.

Resultado:
- Duas chaves WIF validas da Testnet.
- Localizacao: README original, linhas 36 e 39.
- Nenhuma chave Mainnet identificada nesta verificacao.

Mitigacao:
- Arquivo original isolado fora do repositorio.
- Inclusao do arquivo no .gitignore.
- Restricao das permissoes do backup.
- Nenhuma chave reproduzida neste relatorio.

Limitacoes:
- Nao foi verificado se as chaves possuem saldo.
- A descoberta nao comprova impacto financeiro.
- A analise automatizada nao substitui auditoria manual.

Status: mitigado no projeto local.

## Descoberta SEC-002 — Exposicao de segredos no gerador

Arquivo: src/createWallet.js

Problemas identificados:
- Exibicao automatica da frase de recuperacao.
- Exibicao automatica das chaves privadas WIF.
- Possibilidade de utilizar Mainnet.
- Validacao insuficiente dos argumentos.

Mitigacoes implementadas:
- Segredos ocultos por padrao.
- Exibicao somente mediante opcao explicita.
- Bloqueio da Mainnet.
- Limite de 1 a 100 enderecos.
- Validacao de argumentos numericos.
- Limpeza do buffer da seed apos utilizacao.

Testes realizados: 7 de 7 aprovados.

Limitacoes:
- A limpeza do buffer nao garante a eliminacao
  de todas as copias dos segredos na memoria.
- A opcao de exibicao pode expor segredos no terminal.
- O programa permanece exclusivamente educacional.

Status: mitigado.

## Descoberta SEC-003 — Gerenciamento de segredos

Problemas identificados:
- Buffer da seed mantido apos derivacao da chave mestra.
- Mnemonicos recebidos por variaveis de ambiente.

Mitigacao:
- Limpeza do buffer da seed apos derivacao.
- Nenhum segredo gravado diretamente nos scripts revisados.

Limitacoes:
- JavaScript nao garante limpeza integral da memoria.
- Variaveis de ambiente podem expor segredos.
- As chaves derivadas permanecem em memoria durante o uso.

Status: parcialmente mitigado.

## Descoberta SEC-004 — Parametros fixos de transacoes

Problemas identificados:
- TXIDs e valores definidos diretamente no codigo.
- Taxas de mineracao fixas.
- Ausencia de consulta automatica dos UTXOs.
- Ausencia de verificacao automatica da rede ativa.

Controles existentes:
- Validacao dos enderecos esperados.
- Validacao das assinaturas.
- Ausencia de transmissao automatica.

Status: limitacao documentada.
Uso restrito ao laboratorio educacional.
