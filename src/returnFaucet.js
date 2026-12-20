const ecc = require('tiny-secp256k1')
const bip32 = require('bip32').default(ecc)
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

bitcoin.initEccLib(ecc)

const network = bitcoin.networks.testnet
const mnemonic = process.env.MNEMONIC?.trim()

if (!mnemonic || !bip39.validateMnemonic(mnemonic)) {
    throw new Error('Frase invalida')
}

const seed = bip39.mnemonicToSeedSync(mnemonic)
const root = bip32.fromSeed(seed, network)
seed.fill(0)

const key1 = root.derivePath("m/84'/1'/0'/0/1")
const key2 = root.derivePath("m/84'/1'/0'/1/0")

const addr1 = bitcoin.payments.p2wpkh({
    pubkey: key1.publicKey, network
})

const addr2 = bitcoin.payments.p2wpkh({
    pubkey: key2.publicKey, network
})

if (
    addr1.address !== 'tb1qyj236f385mlsktpalfnkpgt9n5m3dv4wauqz0e' ||
    addr2.address !== 'tb1ql4cx5x8u8y3qzzq52zxpm8asxa9s2j0eveh5fk'
) {
    throw new Error('Carteira incorreta')
}

const txid = 'cc41b7e6f89b639484e9b395476b2bbedc43bb0c2cefa6d3ee1697cb1b19c8b4'

const faucet = 'tb1qlj64u6fqutr0xue85kl55fx0gt4m4urun25p7q'

const psbt = new bitcoin.Psbt({ network })

psbt.addInput({
    hash: txid,
    index: 0,
    witnessUtxo: {
        script: addr1.output,
        value: 20000
    }
})

psbt.addInput({
    hash: txid,
    index: 1,
    witnessUtxo: {
        script: addr2.output,
        value: 73800
    }
})

psbt.addOutput({
    address: faucet,
    value: 93500
})

psbt.signInput(0, key1)
psbt.signInput(1, key2)

const valid = psbt.validateSignaturesOfAllInputs(
    (pubkey, hash, signature) =>
        ecc.verify(hash, pubkey, signature)
)

if (!valid) {
    throw new Error('Assinaturas invalidas')
}

psbt.finalizeAllInputs()

const tx = psbt.extractTransaction()

console.log('===== DEVOLUCAO AO FAUCET =====')
console.log('Rede: Testnet4')
console.log('Entrada 1: 20000 sats')
console.log('Entrada 2: 73800 sats')
console.log('Total: 93800 sats')
console.log('Destino:', faucet)
console.log('Devolucao: 93500 sats')
console.log('Taxa: 300 sats')
console.log('Tamanho virtual:', tx.virtualSize(), 'vB')
console.log('Taxa por vB:', 300 / tx.virtualSize())
console.log('Assinaturas validas:', valid)
console.log('TXID:', tx.getId())
console.log('RAW TX:', tx.toHex())
console.log('Transacao ainda nao transmitida')
