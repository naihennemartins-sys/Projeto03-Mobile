# language: pt

Funcionalidade: Fluxo de Compra

  Esquema do Cenário: Comprar dois produtos com sucesso
    Dado que estou na tela de Produtos
    Quando na "<rolagem1>" seleciono o produto na posicao "<index1>"
    Então verifico o "<produto1>" e o "<preco1>"
    Quando adiciono o produto no carrinho
    Então exibe o numero "1" no icone do carrinho
    Quando volto para a tela de Produtos
    Quando na "<rolagem2>" seleciono o produto na posicao "<index2>"
    Então verifico o "<produto2>" e o "<preco2>"
    Quando adiciono o produto no carrinho
    Então exibe o numero "2" no icone do carrinho
    Quando clico no carrinho
    Então verifico o "<produto1>" e o "<preco1>" na posicao "0" no carrinho
    Então verifico o "<produto2>" e o "<preco2>" na posicao "1" no carrinho

    Exemplos:
      | rolagem1 | index1 | produto1                     | preco1  | rolagem2 | index2 | produto2                  | preco2  |
      |        0 |      2 | Sauce Labs Backpack (orange) | $ 29.99 |        0 |      3 | Sauce Labs Backpack (red) | $ 29.99 |
