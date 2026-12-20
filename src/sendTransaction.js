const ecc = require('tiny-secp256k1')
const bip32 = require('bip32').default(ecc)
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

bitcoin.initEccLib(ecc)

const network = bitcoin.networks.testnet
const mnemonic = process.env.MNEMONIC?.trim()

if (!mnemonic || !bip39.validateMnemonic(mnemonic)) {
    throw new Error('Frase de recuperacao invalida')
}

const seed = bip39.mnemonicToSeedSync(mnemonic)
const root = bip32.fromSeed(seed, network)
seed.fill(0)

const sender = root.derivePath("m/84'/1'/0'/0/0")
const receiver = root.derivePath("m/84'/1'/0'/0/1")
const change = root.derivePath("m/84'/1'/0'/1/0")

const from = bitcoin.payments.p2wpkh({
    pubkey: sender.publicKey, network
})

const to = bitcoin.payments.p2wpkh({
    pubkey: receiver.publicKey, network
})

const changeAddress = bitcoin.payments.p2wpkh({
    pubkey: change.publicKey, network
})

const expected = 'tb1qrkncz9cu4fka9zc60sk3xlyn4dq84j50t7tzzl'

if (from.address !== expected) {
    throw new Error('A frase nao pertence a carteira esperada')
}

const txid = 'd1b62a50e0e8e74e7f26fdc418529bc7b4454310558d02ae1dee6e31e6c18f09'

const psbt = new bitcoin.Psbt({ network })

psbt.addInput({
    hash: txid,
    index: 0,
    witnessUtxo: {
        script: from.output,
        value: 94000
    }
})

psbt.addOutput({
    address: to.address,
    value: 20000
})

psbt.addOutput({
    address: changeAddress.address,
    value: 73800
})

psbt.signInput(0, sender)

const valid = psbt.validateSignaturesOfAllInputs(
    (pubkey, hash, signature) =>
        ecc.verify(hash, pubkey, signature)
)

if (!valid) {
    throw new Error('Assinatura invalida')
}

psbt.finalizeAllInputs()

const tx = psbt.extractTransaction()

console.log('===== TRANSACAO TESTNET4 =====')
console.log('Origem:', from.address)
console.log('Destino:', to.address)
console.log('Troco:', changeAddress.address)
console.log('Entrada:', 94000, 'sats')
console.log('Envio:', 20000, 'sats')
console.log('Troco:', 73800, 'sats')
console.log('Taxa:', 200, 'sats')
console.log('Tamanho virtual:', tx.virtualSize(), 'vB')
console.log('Taxa por vB:', 200 / tx.virtualSize())
console.log('Assinatura valida:', valid)
console.log('TXID:', tx.getId())
console.log('RAW TX:', tx.toHex())
console.log('Transacao assinada, ainda nao transmitida')
