# language: pt
# Gerado por Dani Teste v2.0 — 23/02/2026

@elias.souza@dsmarketing.com.br
Funcionalidade: login
  Como usuário do sistema
  Quero executar o fluxo "login"
  Para garantir que o comportamento está correto

  @elias.souza@dsmarketing.com.br
  Cenário: login com credenciais invalidas
    Dado que acesso a URL "https://app.dsmarketing.com.br/#/login"
    Quando preencho "email" com "elias.souza@dsmarketing.com.br"
    E preencho "password" com "senha errada"
    E clico em "Entrar"
    Então a tela exibe o texto "Falar com suporte"