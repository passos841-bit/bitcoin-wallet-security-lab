const ecc = require('tiny-secp256k1')
const bip32 = require('bip32').default(ecc)
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')
const crypto = require('crypto')

const mnemonic = process.env.MNEMONIC?.trim()

if (!mnemonic || !bip39.validateMnemonic(mnemonic)) {
    console.error('Frase de recuperação inválida!')
    process.exit(1)
}

const seed = bip39.mnemonicToSeedSync(mnemonic)
const root = bip32.fromSeed(seed, bitcoin.networks.testnet)
seed.fill(0)

const node = root.derivePath("m/44'/1'/0'/0/0")
const other = root.derivePath("m/44'/1'/0'/0/1")

const message = 'Transferir 1 BTC para Rogerio'
const altered = 'Transferir 9 BTC para Rogerio'

const hash = crypto.createHash('sha256').update(message).digest()
const alteredHash = crypto.createHash('sha256').update(altered).digest()

const signature = ecc.sign(hash, node.privateKey)

console.log('\n===== LABORATORIO ECDSA =====')
console.log('Mensagem original:', message)
console.log('Hash SHA256:', hash.toString('hex'))
console.log('Chave publica:', node.publicKey.toString('hex'))
console.log('Assinatura:', Buffer.from(signature).toString('hex'))

console.log('\n===== TESTES =====')

console.log('1. Mensagem original:',
    ecc.verify(hash, node.publicKey, signature))

console.log('2. Mensagem adulterada:',
    ecc.verify(alteredHash, node.publicKey, signature))

console.log('3. Outra chave publica:',
    ecc.verify(hash, other.publicKey, signature))
