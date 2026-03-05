const BasePage = require('./base.page')

class CartPage extends BasePage {

    get titulo_produto(){
        return $('id=com.saucelabs.mydemoapp.android:id/titleTV')
    }

    get preco_produto(){
        return $('id=com.saucelabs.mydemoapp.android:id/priceTV')
    }

    async getTituloProduto(index) {
        return $(`android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/titleTV").instance(${index})`)
    }

    async getPrecoProduto(index) {
        return $(`android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/priceTV").instance(${index})`)
    }

    get botao_confirmar_checkout() {
        return $('~Confirms products for checkout')
    }

}

module.exports = new CartPage()
