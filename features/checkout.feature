# language: pt

Funcionalidade: Checkout

  Esquema do Cenário: Realizar checkout com sucesso
    Dado que estou na tela de Checkout
    Quando preencho o usuario "<usuario>" e a senha "<senha>"
    E clico no botao de Login
    Quando preencho o endereco com "<nome>" "<endereco1>" "<cidade>" "<cep>" "<estado>" "<pais>"
    E clico em To Payment
    Quando preencho o pagamento com "<nome>" "<cartao>" "<expiracao>" "<codigo_seguranca>"
    E clico em Review Order
    E clico em efetuar pedido
    Então o checkout foi concluido

    Exemplos:
      | nome           | endereco1     | cidade | cep   | estado   | pais           | usuario         | senha    | cartao           | expiracao | codigo_seguranca |
      | Rebecca Winter | Mandorley 112 | Truro  | 89750 | Cornwall | United Kingdom | bod@example.com | 10203040 | 1234567890123456 | 03/25     | 123              |
