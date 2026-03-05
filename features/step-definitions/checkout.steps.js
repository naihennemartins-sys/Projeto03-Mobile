import { Given, When, Then, After } from "@wdio/cucumber-framework"
import ProductPage from "../../pages/produtos.page"
import ProductDetailPage from "../../pages/detalhes_produto.page"
import CheckoutPage from "../../pages/checkout.page"
import CartPage from "../../pages/carrinho.page"
import LoginPage from "../../pages/login.page"

After(async () => {
    await driver.terminateApp('com.saucelabs.mydemoapp.android');
    await driver.activateApp('com.saucelabs.mydemoapp.android');
})

Given("que estou na tela de Checkout", async () => {
    await driver.pause(1000)
    await ProductPage.clicar_no_produto(0)
    await ProductDetailPage.botao_adicionar_no_carrinho.click()
    await ProductDetailPage.icone_carrinho.click()
    await CartPage.botao_confirmar_checkout.click()
})

When("clico em confirmar checkout", async () => {
    await CartPage.botao_confirmar_checkout.click()
})

When("preencho o endereco com {string} {string} {string} {string} {string} {string}", async (nome, end1, cidade, cep, estado, pais) => {
    await CheckoutPage.preencher_endereco(nome, end1, cidade, cep, estado, pais)
})

When("clico em To Payment", async () => {
    await CheckoutPage.arrasta_para_cima(1)
    await CheckoutPage.botao_pagamento.click()
})

When("clico em efetuar pedido", async () => {
    await CheckoutPage.botao_efetuar_pedido.click()
})

Then("o checkout foi concluido", async () => {
    await expect(CheckoutPage.titulo_completo).toBeDisplayed()
    await expect(CheckoutPage.mensagem_obrigado).toHaveText('Thank you for your order')
})
