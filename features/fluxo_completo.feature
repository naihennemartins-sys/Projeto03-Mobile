# language: pt

Funcionalidade: Fluxo Completo de Compra

  Cenário: Realizar compra completa com dois produtos
    Dado que estou na tela de Produtos
    Quando na "0" seleciono o produto na posicao "2"
    Então verifico o "Sauce Labs Backpack (orange)" e o "$ 29.99"
    Quando adiciono o produto no carrinho
    Então exibe o numero "1" no icone do carrinho
    Quando volto para a tela de Produtos
    Quando na "0" seleciono o produto na posicao "3"
    Então verifico o "Sauce Labs Backpack (red)" e o "$ 29.99"
    Quando adiciono o produto no carrinho
    Então exibe o numero "2" no icone do carrinho
    Quando clico no carrinho
    Então verifico o "Sauce Labs Backpack (orange)" e o "$ 29.99" na posicao "0" no carrinho
    Então verifico o "Sauce Labs Backpack (red)" e o "$ 29.99" na posicao "1" no carrinho
    Quando clico em confirmar checkout
    Quando preencho o usuario "bod@example.com" e a senha "10203040"
    E clico no botao de Login
    Quando preencho o endereco com "Rebecca Winter" "Mandorley 112" "Truro" "89750" "Cornwall" "United Kingdom"
    E clico em To Payment
    Quando preencho o pagamento com "Rebecca Winter" "1234567890123456" "03/25" "123"
    E clico em Review Order
    E clico em efetuar pedido
    Então o checkout foi concluido
