const BasePage = require('./base.page')

class PaymentPage extends BasePage {

    get campo_nome() {
        return $('id=com.saucelabs.mydemoapp.android:id/nameET')
    }

    get campo_cartao() {
        return $('id=com.saucelabs.mydemoapp.android:id/cardNumberET')
    }

    get campo_expiracao() {
        return $('id=com.saucelabs.mydemoapp.android:id/expirationDateET')
    }

    get campo_codigo_seguranca() {
        return $('id=com.saucelabs.mydemoapp.android:id/securityCodeET')
    }

    get botao_review_order() {
        return $('~Saves payment info and launches screen to review checkout data')
    }

    async preencher_pagamento(nome, cartao, expiracao, codigo_seguranca) {
        await this.campo_nome.setValue(nome)
        await this.campo_cartao.setValue(cartao)
        await this.campo_expiracao.setValue(expiracao)
        await this.campo_codigo_seguranca.setValue(codigo_seguranca)
    }

}

module.exports = new PaymentPage()
