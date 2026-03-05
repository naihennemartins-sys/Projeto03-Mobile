const BasePage = require('./base.page')

class CheckoutPage extends BasePage {

    get titulo() {
        return $('id=com.saucelabs.mydemoapp.android:id/checkoutTitleTV')
    }

    get campo_nome() {
        return $('id=com.saucelabs.mydemoapp.android:id/fullNameET')
    }

    get campo_endereco1() {
        return $('id=com.saucelabs.mydemoapp.android:id/address1ET')
    }

    get campo_cidade() {
        return $('id=com.saucelabs.mydemoapp.android:id/cityET')
    }

    get campo_cep() {
        return $('id=com.saucelabs.mydemoapp.android:id/zipET')
    }

    get campo_estado() {
        return $('id=com.saucelabs.mydemoapp.android:id/stateET')
    }

    get campo_pais() {
        return $('id=com.saucelabs.mydemoapp.android:id/countryET')
    }

    get botao_pagamento() {
        return $('~Saves user info for checkout')
    }

    get botao_efetuar_pedido() {
        return $('id=com.saucelabs.mydemoapp.android:id/paymentBtn')
    }

    get titulo_completo() {
        return $('id=com.saucelabs.mydemoapp.android:id/completeTV')
    }

    get mensagem_obrigado() {
        return $('id=com.saucelabs.mydemoapp.android:id/thankYouTV')
    }

    async preencher_endereco(nome, end1, cidade, cep, estado, pais) {
        await this.campo_nome.setValue(nome)
        await this.campo_endereco1.setValue(end1)
        await this.campo_cidade.setValue(cidade)
        await this.campo_cep.setValue(cep)
        await this.campo_estado.setValue(estado)
        await this.campo_pais.setValue(pais)
    }
}

module.exports = new CheckoutPage()
