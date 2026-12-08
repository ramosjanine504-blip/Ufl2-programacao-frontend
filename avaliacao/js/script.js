// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: ...
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.

// 1. CONSTANTES
const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const MAX_PESSOAS = 10;

 // 2. ELEMENTOS HTML
 const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
 const campoTelefone = document.querySelector("#telefone");
 const campoData = document.querySelector("#data");
 const campoAdultos = document.querySelector("#adultos");
 const campoCriancas = document.querySelector("#criancas");
 const campoEncontros = document.querySelector("#encontros");
 const campoComentarios = document.querySelector("#comentarios");
 const campoTermos = document.querySelector("#termos");

const total = document.querySelector("#total");
 const contador = document.querySelector("#contador");
 const listaInscricoes = document.querySelector("#lista-inscricoes");
 const semInscricoes = document.querySelector("#sem-inscricoes");
 const mensagem = document.querySelector("#mensagem");

 let inscricoes = [];

 // DATA MÍNIMA
 campoData.min = hojeEmTexto();

 // 3. FUNÇÕES DE VALIDAÇÃO
// validar nome
 function validarNome(valor) {
    if (valor.trim().length < 3) {
        return "Escrevam o nome completo (pelo menos 3 letras).";
    }
    return "";
 }
// Validar email
 function validarEmail(valor) {
    if (valor === "" || valor.includes(" ")) {
        return "O e-mail não pode estar vazio nem conter espaços.";
    }

    const partes = valor.split("@");

    if (partes.length !== 2 || partes[0].length < 1) {
        return "Indica um e-mail válido.";
    }

    const partesPonto = partes[1].split(".");

    if (
        partesPonto.length < 2 ||
        partesPonto[0].length < 1 ||
        partesPonto[partesPonto.length - 1].length < 1
    ) {
        return "O e-mail deve ter um ponto depois do @.";
    }

    return "";
 }
// Validar telefone
 function validarTelefone(valor) {
    if (!/^\d{7}$/.test(valor)) {
        return "O telefone deve ter exatamente 7 algarismos.";
    }
    return "";
 }
// Validar data
 function validarData(valor) {
    if (valor === "") {
        return "A data é obrigatória.";
    }

    if (valor < hojeEmTexto()) {
        return "A data não pode estar no passado.";
    }

    return "";
 }

 // Validar  adultos
 function validarAdultos(valor) {
    const numero = Number(valor);

    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        return "O número de adultos deve ser entre 1 e 10.";
    }

    return "";
 }
// Validar crianças
 function validarCriancas(valor, adultos) {
    const numeroCriancas = Number(valor);
    const numeroAdultos = Number(adultos);

     if (
        valor === "" ||
        !Number.isInteger(numeroCriancas) ||
        numeroCriancas < 0 ||
        numeroCriancas > 10
    ) {
        return "O número de crianças deve ser entre 0 e 10.";
    }
  if (numeroAdultos + numeroCriancas > MAX_PESSOAS) {
        return "Adultos e crianças não podem ultrapassar 10 pessoas.";
    }

    return "";
}

// Validar ponto de encontro
function validarPontoEncontro(valor) {
    if (valor === "") {
        return "Escolhe um ponto de encontro.";
    }
    return "";
}

// Validar condições
function validarCondicoes(valor) {
    if (!valor) {
        return "Tens de aceitar as condições.";
    }
    return "";
}

// 4. LISTA DOS CAMPOS
const campos = [
    campoNome,
    campoEmail,
    campoTelefone,
    campoData,
    campoAdultos,
    campoCriancas,
    campoEncontros,
    campoTermos
];

// 5. OBTER ERRO DE CADA CAMPO
function obterErro(campo) {
    switch (campo.id) {
        case "nome":
            return validarNome(campo.value);

        case "email":
            return validarEmail(campo.value);

        case "telefone":
            return validarTelefone(campo.value);

        case "data":
            return validarData(campo.value);

        case "adultos":
            return validarAdultos(campo.value);

        case "criancas":
            return validarCriancas(
                campo.value,
                campoAdultos.value
            );

        case "encontros":
            return validarPontoEncontro(campo.value);

        case "termos":
            return validarCondicoes(campo.checked);

        default:
            return "";
    }
}

// 6. MOSTRAR OS ERROS
function mostrarErro(campo, erro) {
    const paragrafo = document.querySelector(`#erro-${campo.id}`);

    if (!paragrafo) return;

    paragrafo.textContent = erro;

    if (erro !== "") {
        campo.setAttribute("aria-invalid", "true");
    } else {
        campo.removeAttribute("aria-invalid");
    }
}

// 7. VALIDAR TODOS OS CAMPOS
function validarTodos() {
    let primeiroErro = null;

    campos.forEach((campo) => {
        const erro = obterErro(campo);

        mostrarErro(campo, erro);

        if (erro !== "" && primeiroErro === null) {
            primeiroErro = campo;
        }
    });

    if (primeiroErro !== null) {
        primeiroErro.focus();
        return false;
    }

    return true;
}

// 8. ATUALIZAR PREÇO
function atualizarPreco() {
    const adultos = Number(campoAdultos.value);
    const criancas = Number(campoCriancas.value);

    if (
        campoAdultos.value === "" ||
        campoCriancas.value === "" ||
        validarAdultos(campoAdultos.value) !== "" ||
        validarCriancas(campoCriancas.value, campoAdultos.value) !== ""
    ) {
        total.textContent = "—";
        return;
    }

    let preco = adultos * PRECO_ADULTO +
        criancas * PRECO_CRIANCA;

    if (adultos + criancas >= 5) {
        preco *= 0.9;
    }

    total.textContent = `${preco} escudos`;
}

// 9. ATUALIZAR CONTADOR
function atualizarContador() {
    contador.textContent =
        `${campoComentarios.value.length}/200 caracteres`;
}

// 10. RECOLHER DADOS DA INSCRIÇÃO
function obterDadosFormulario() {
    const adultos = Number(campoAdultos.value);
    const criancas = Number(campoCriancas.value);

    let preco = adultos * PRECO_ADULTO +
        criancas * PRECO_CRIANCA;

    if (adultos + criancas >= 5) {
        preco *= 0.9;
    }

    return {
        nome: campoNome.value.trim(),
        email: campoEmail.value,
        telefone: campoTelefone.value,
        data: campoData.value,
        adultos: adultos,
        criancas: criancas,
        pontoEncontro: campoEncontros.value,
        comentarios: campoComentarios.value,
        total: preco
    };
}

// 11. DESENHAR LISTA DE INSCRIÇÕES
function desenharLista() {
    listaInscricoes.replaceChildren();

    inscricoes.forEach((inscricao, indice) => {
        const item = document.createElement("li");
        const texto = document.createElement("span");
        const botao = document.createElement("button");

        texto.textContent =
            `${inscricao.nome} - ${inscricao.adultos} adultos e ` +
            `${inscricao.criancas} crianças - ${inscricao.data} - ` +
            `${inscricao.pontoEncontro} - ${inscricao.total} escudos`;

        botao.textContent = "Remover";
        botao.type = "button";

        botao.addEventListener("click", () => {
            inscricoes.splice(indice, 1);
            desenharLista();
        });

        item.append(texto, botao);
        listaInscricoes.appendChild(item);
    });

    semInscricoes.hidden = inscricoes.length !== 0;
}

// 12. EVENTOS BLUR E INPUT
campos.forEach((campo) => {
    campo.addEventListener("blur", () => {
        mostrarErro(campo, obterErro(campo));
    });

    campo.addEventListener("input", () => {
        if (campo.hasAttribute("aria-invalid")) {
            mostrarErro(campo, obterErro(campo));
        }
    });

    campo.addEventListener("change", () => {
        mostrarErro(campo, obterErro(campo));
    });
});

// 13. ATUALIZAR PREÇO E CONTADOR
campoAdultos.addEventListener("input", atualizarPreco);
campoCriancas.addEventListener("input", atualizarPreco);
campoComentarios.addEventListener("input", atualizarContador);

// 14. ENVIAR FORMULÁRIO
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    mensagem.textContent = "";

    if (!validarTodos()) {
        return;
    }

    const dados = obterDadosFormulario();

    inscricoes.push(dados);

    desenharLista();

    mensagem.textContent =
        `Obrigado, ${dados.nome}! A inscrição foi registada.`;

    formulario.reset();

    campos.forEach((campo) => {
        mostrarErro(campo, "");
    });

    atualizarPreco();
    atualizarContador();
});

// 15. INICIALIZAR
atualizarPreco();
atualizarContador();
desenharLista();

    
