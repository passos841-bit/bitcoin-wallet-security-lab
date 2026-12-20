'use strict'

const bip32Factory = require('bip32').default
const ecc = require('tiny-secp256k1')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

const bip32 = bip32Factory(ecc)
const args = process.argv.slice(2)

if (args.includes('--mainnet')) {
    console.error('ERRO: Mainnet bloqueada neste laboratorio.')
    process.exit(1)
}

const network = bitcoin.networks.testnet
const mostrarSegredos = args.includes('--mostrar-segredos')

const posQtd = args.indexOf('--qtd')
const qtd = posQtd >= 0 ? Number(args[posQtd + 1]) : 1

if (!Number.isInteger(qtd) || qtd < 1 || qtd > 100) {
    console.error('ERRO: quantidade deve estar entre 1 e 100.')
    process.exit(1)
}

const path = "m/44'/1'/0'/0"
const mnemonic = bip39.generateMnemonic(128)
const seed = bip39.mnemonicToSeedSync(mnemonic)
const root = bip32.fromSeed(seed, network)
const account = root.derivePath(path)

console.log('===== BITCOIN SECURITY LAB =====')
console.log('Rede: Testnet')
console.log('Padrao: BIP44 / P2PKH')
console.log('Quantidade:', qtd)

if (mostrarSegredos) {
    console.log('AVISO: dados confidenciais. Nao compartilhe.')
    console.log('Mnemonic:', mnemonic)
} else {
    console.log('Mnemonic: OCULTO')
    console.log('Carteira demonstrativa sem backup.')
    console.log('Nao envie fundos para estes enderecos.')
}

for (let i = 0; i < qtd; i++) {
    const node = account.derive(i)

    const btcAddress = bitcoin.payments.p2pkh({
        pubkey: node.publicKey,
        network
    }).address

    console.log('')
    console.log(`Endereco ${i}:`, btcAddress)
    console.log('Derivacao:', `${path}/${i}`)
    console.log(
        'Chave privada:',
        mostrarSegredos ? node.toWIF() : 'OCULTA'
    )
}

seed.fill(0)
