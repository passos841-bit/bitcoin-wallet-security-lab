const ecc = require('tiny-secp256k1')
const bip32 = require('bip32').default(ecc)
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

const mnemonic = process.env.MNEMONIC?.trim()
const network = bitcoin.networks.testnet

if (!mnemonic || !bip39.validateMnemonic(mnemonic)) {
    console.error('Frase invalida!')
    process.exit(1)
}

const seed = bip39.mnemonicToSeedSync(mnemonic)
const root = bip32.fromSeed(seed, network)
seed.fill(0)

console.log('Carteira SegWit - Testnet')

for (let i = 0; i < 2; i++) {
    const path = `m/84'/1'/0'/0/${i}`
    const node = root.derivePath(path)

    const address = bitcoin.payments.p2wpkh({
        pubkey: node.publicKey,
        network
    }).address

    console.log(`Endereco ${i}: ${address}`)
}
