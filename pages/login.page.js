const BasePage = require('./base.page')

class LoginPage extends BasePage {

    get titulo() {
        return $('id=com.saucelabs.mydemoapp.android:id/loginTV')
    }

    get campo_usuario() {
        return $('id=com.saucelabs.mydemoapp.android:id/nameET')
    }

    get campo_senha() {
        return $('id=com.saucelabs.mydemoapp.android:id/passwordET')
    }

    get botao_login() {
        return $('~Tap to login with given credentials')
    }

    get erro_usuario() {
        return $('id=com.saucelabs.mydemoapp.android:id/nameErrorTV')
    }

    async preencher_usuario(usuario) {
        await this.campo_usuario.setValue(usuario)
    }

    async preencher_senha(senha) {
        await this.campo_senha.setValue(senha)
    }

    async realizar_login(usuario, senha) {
        await this.preencher_usuario(usuario)
        await this.preencher_senha(senha)
    }

}

module.exports = new LoginPage()
