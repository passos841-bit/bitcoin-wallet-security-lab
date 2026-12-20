'use strict'

const { stripVTControlCharacters } = require('node:util')

const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const bip39 = require('bip39')

function run(script, args = [], env = {}) {
    return spawnSync(
        process.execPath,
        ['src/' + script, ...args],
        {
            encoding: 'utf8',
            env: {...process.env, MNEMONIC: '', ...env},
            timeout: 30000
        }
    )
}

test('Geracao de carteira sem expor segredos', () => {
    const r = run('createWallet.js', ['--qtd', '3'])
    assert.equal(r.status, 0)
    assert.match(stripVTControlCharacters(r.stdout), /Mnemonic: OCULTO/)
    assert.equal(
        (r.stdout.match(/Chave privada: OCULTA/g) || []).length,
        3
    )
})

test('Bloqueio da Mainnet', () => {
    const r = run('createWallet.js', ['--mainnet'])
    assert.equal(r.status, 1)
    assert.match(r.stderr, /Mainnet bloqueada/)
})

for (const args of [
    ['--qtd', '-1'],
    ['--qtd', '0'],
    ['--qtd', '101'],
    ['--qtd', 'abc'],
    ['--qtd', '1.5'],
    ['--qtd']
]) {
    test('Rejeitar argumentos: ' + args.join(' '), () => {
        const r = run('createWallet.js', args)
        assert.equal(r.status, 1)
        assert.match(r.stderr, /quantidade deve estar/)
    })
}

const mnemonic = bip39.generateMnemonic()

test('Recuperacao BIP44', () => {
    const r = run('recoverWallet.js', [], {
        MNEMONIC: mnemonic
    })
    assert.equal(r.status, 0)
    assert.equal(
        (r.stdout.match(/Endereço \d+:/g) || []).length,
        5
    )
})

test('Derivacao SegWit BIP84', () => {
    const r = run('segwitWallet.js', [], {
        MNEMONIC: mnemonic
    })
    assert.equal(r.status, 0)
    assert.equal(
        (r.stdout.match(/Endereco \d+: tb1q/g) || []).length,
        2
    )
})

test('Validacao criptografica ECDSA', () => {
    const r = run('testSignature.js', [], {
        MNEMONIC: mnemonic
    })
    assert.equal(r.status, 0)
    assert.match(stripVTControlCharacters(r.stdout), /Mensagem original:\s*true/)
    assert.match(stripVTControlCharacters(r.stdout), /Mensagem adulterada:\s*false/)
    assert.match(stripVTControlCharacters(r.stdout), /Outra chave publica:\s*false/)
})

for (const script of [
    'recoverWallet.js',
    'segwitWallet.js',
    'testSignature.js',
    'sendTransaction.js',
    'returnFaucet.js'
]) {
    test('Rejeitar mnemonic invalido: ' + script, () => {
        const r = run(script, [], {
            MNEMONIC: 'frase invalida'
        })
        assert.equal(r.status, 1)
    })
}
