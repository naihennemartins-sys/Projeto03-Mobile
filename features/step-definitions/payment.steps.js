import { Given, When, Then } from "@wdio/cucumber-framework"
import PaymentPage from "../../pages/payment.page"

When("preencho o pagamento com {string} {string} {string} {string}", async (nome, cartao, expiracao, codigo_seguranca) => {
    await PaymentPage.preencher_pagamento(nome, cartao, expiracao, codigo_seguranca)
})

When("clico em Review Order", async () => {
    await PaymentPage.botao_review_order.click()
})
