import { Given, When, Then, After } from "@wdio/cucumber-framework"
import ProductPage from "../../pages/produtos.page"
import ProductDetailPage from "../../pages/detalhes_produto.page"
import CartPage from "../../pages/carrinho.page"

After(async () => {
    // await driver.reloadSession()
    // await driver.pause(1000)
    // Finaliza o teste que estava em andamento
    await driver.terminateApp('com.saucelabs.mydemoapp.android');
    // Deixa pronto para rodar o próximo
    await driver.activateApp('com.saucelabs.mydemoapp.android');
})

Given("que estou na tela de Produtos", async() => {
    await driver.pause(1000) // uma pausa para aguardar carregar a tela
    // await expect(ProductPage.logo).toBeDisplayed() // está sendo exibido
    // await expect(ProductPage.titulo_secao).toBeDisplayed()
    // await expect(ProductPage.titulo_secao).toHaveText('Products')
    // Estava .titulo_produto ao invés de .titulo_secao

})

When("na {string} seleciono o produto na posicao {string}", async(rolagem, index) => {
    await ProductPage.arrasta_para_cima(rolagem)
    await ProductPage.clicar_no_produto(index)
})

Then("verifico o {string} e o {string}", async(produto, preco) => {
    await expect(ProductDetailPage.titulo_produto).toHaveText(produto)
    await expect(ProductDetailPage.preco_produto).toHaveText(preco)
})

When("adiciono o produto no carrinho", async() => {
    await ProductDetailPage.arrasta_para_cima(1)
    await ProductDetailPage.botao_adicionar_no_carrinho.click()
})

Then("exibe o numero {string} no icone do carrinho", async(numero) => {
    await expect(ProductDetailPage.icone_carrinho).toHaveText(numero)
})

When("clico no carrinho", async() => {
    await ProductDetailPage.icone_carrinho.click()
})

When("volto para a tela de Produtos", async() => {
    await driver.back()
})

Then("verifico o {string} e o {string} no carrinho", async(produto, preco) => {
    await expect(CartPage.titulo_produto).toHaveText(produto)
    await expect(CartPage.preco_produto).toHaveText(preco)
})

Then("verifico o {string} e o {string} na posicao {string} no carrinho", async(produto, preco, index) => {
    await expect(await CartPage.getTituloProduto(index)).toHaveText(produto)
    await expect(await CartPage.getPrecoProduto(index)).toHaveText(preco)
})