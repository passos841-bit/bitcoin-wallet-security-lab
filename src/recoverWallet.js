const bip32 = require('bip32').default(require('tiny-secp256k1'))
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

const mnemonic = process.env.MNEMONIC?.trim()
const network = bitcoin.networks.testnet

if (!mnemonic || !bip39.validateMnemonic(mnemonic)) {
    console.error('Frase de recuperação inválida!')
    process.exit(1)
}

const seed = bip39.mnemonicToSeedSync(mnemonic)
const root = bip32.fromSeed(seed, network)
seed.fill(0)

console.log('Carteira recuperada!')
console.log('Rede: Testnet')

for (let i = 0; i < 5; i++) {
    const path = `m/44'/1'/0'/0/${i}`
    const node = root.derivePath(path)

    const address = bitcoin.payments.p2pkh({
        pubkey: node.publicKey,
        network
    }).address

    console.log(`Endereço ${i}: ${address}`)
}
