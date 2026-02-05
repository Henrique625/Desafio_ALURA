// Alerta de boas-vindas
alert("Boas vindas ao desafio de programação!");

// Declaração de variáveis
let nome = "Lua";
let idade = 25;
let numeroDeVendas = 50;
let saldoDisponivel = 1000;

// Alerta de erro fixo
alert("Erro! Preencha todos os campos");

// Variável de mensagem de erro
let mensagemDeErro = "Erro! Preencha todos os campos";

// Alerta usando a variável
alert(mensagemDeErro);

// Perguntar o nome do usuário
let nomeUsario = prompt("Digite seu nome:");

// Perguntar a idade do usuário
let idadeUsuario = prompt("Digite sua idade:");

// Validação da idade
if (idadeUsuario >= 18) {
  alert("Parabéns " + nomeUsario + ", você pode tirar a habilitação!");
} else {
  alert(nomeUsario + ", você não pode tirar a habilitação!");
}
