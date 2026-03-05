import { Given, When, Then, After } from "@wdio/cucumber-framework"
import LoginPage from "../../pages/login.page"
import ProductPage from "../../pages/produtos.page"

After(async () => {
    await driver.terminateApp('com.saucelabs.mydemoapp.android');
    await driver.activateApp('com.saucelabs.mydemoapp.android');
})

Given("que estou na tela de Login", async () => {
    await driver.pause(1000)
    await $('~View menu').click()
    await $('~Login Menu Item').click()
    await expect(LoginPage.titulo).toBeDisplayed()
})

When("preencho o usuario {string} e a senha {string}", async (usuario, senha) => {
    await LoginPage.realizar_login(usuario, senha)
})

When("clico no botao de Login", async () => {
    await LoginPage.botao_login.click()
})

Then("estou na tela de Produtos", async () => {
    await expect(ProductPage.titulo_secao).toBeDisplayed()
})
