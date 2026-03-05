# language: pt

Funcionalidade: Login

  Esquema do Cenário: Login com sucesso
    Dado que estou na tela de Login
    Quando preencho o usuario "<usuario>" e a senha "<senha>"
    E clico no botao de Login
    Então estou na tela de Produtos

    Exemplos:
      | usuario         | senha    |
      | bod@example.com | 10203040 |
