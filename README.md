# Bitcoin Wallet — Blockchain Security Lab

Laboratorio educacional de desenvolvimento de carteiras
Bitcoin, criptografia aplicada e seguranca blockchain.

## Objetivo

Compreender na pratica o funcionamento de carteiras Bitcoin,
desde a geracao de chaves ate a assinatura, transmissao
e confirmacao de transacoes em uma blockchain publica.

## Ambiente

- Ubuntu 24.04 LTS / WSL2
- Node.js 22.24.0
- NPM 10.9.9
- Bitcoin Testnet4

## Tecnologias

- BIP32: carteiras hierarquicas deterministicas
- BIP39: frases de recuperacao
- BIP44: derivacao de enderecos Legacy
- BIP84: derivacao de enderecos SegWit
- ECDSA: assinaturas digitais
- secp256k1: criptografia de curva eliptica
- SHA-256: funcoes hash
- PSBT: construcao e assinatura de transacoes
- UTXO: modelo de contabilizacao Bitcoin

## Programas

| Arquivo | Funcionalidade |
|---|---|
| createWallet.js | Geracao de carteira HD |
| recoverWallet.js | Recuperacao de carteira |
| testSignature.js | Testes de assinatura digital |
| segwitWallet.js | Geracao de enderecos SegWit |
| sendTransaction.js | Construcao e assinatura de transacao |
| returnFaucet.js | Devolucao dos bitcoins de teste |

## Instalacao

    npm ci

## Resultados

- Geracao de carteiras HD: aprovado
- Recuperacao de enderecos: aprovado
- Validacao de assinaturas ECDSA: aprovado
- Rejeicao de mensagem adulterada: aprovado
- Recebimento de bitcoins de teste: aprovado
- Transmissao de transacao: aprovado
- Confirmacao na Testnet4: aprovado
- Assinatura com duas chaves privadas: aprovado
- Confirmacao da devolucao: pendente

## Documentacao

- [Ambiente](docs/01-ambiente.md)
- [Carteiras HD](docs/02-carteira-hd.md)
- [Criptografia](docs/03-criptografia.md)
- [Transacoes](docs/04-transacoes.md)
- [Seguranca](docs/05-seguranca.md)
- [Evidencias](docs/06-evidencias.md)

## Aviso

Projeto exclusivamente educacional.
Nao utilizar para armazenamento de fundos reais.
Os programas de transacao possuem parametros especificos
do laboratorio e nao constituem uma carteira de producao.

## Origem

Projeto desenvolvido a partir do desafio de carteira
Bitcoin da Formacao Blockchain da DIO.

Repositorio original:
https://github.com/digitalinnovationone/formacao-blockchain-dio

## Testes automatizados

Executar localmente:

    npm test

A suite inclui 16 testes automatizados:
- Protecao contra exposicao de segredos.
- Bloqueio da Mainnet.
- Validacao de argumentos.
- Recuperacao BIP44.
- Derivacao SegWit BIP84.
- Validacao de assinaturas ECDSA.
- Rejeicao de frases de recuperacao invalidas.

## Integracao continua

GitHub Actions executa:
- Instalacao reproduzivel das dependencias.
- Verificacao de sintaxe JavaScript.
- Testes automatizados.
- Auditoria de dependencias.

Os testes nao utilizam fundos reais e nao transmitem
transacoes para a blockchain.
