
// ==========================================
// LOVESTORY - EDITOR DE PÁGINAS ROMÂNTICAS
// VERSÃO ACADÊMICA
// ==========================================

// ELEMENTOS DO FORMULÁRIO

const form = document.getElementById("formCasal");

const nomes = document.getElementById("nomes");
const data = document.getElementById("data");
const mensagem = document.getElementById("mensagem");
const musica = document.getElementById("musica");

const contadorMensagem =
    document.getElementById("contadorMensagem");

// ELEMENTOS DA PRÉVIA

const preview = document.getElementById("preview");
const previewNomes = document.getElementById("previewNomes");
const previewMensagem = document.getElementById("previewMensagem");
const previewTempo = document.getElementById("previewTempo");
const previewMusica = document.getElementById("previewMusica");

let temaSelecionado = "rose";

// ==========================================
// ATUALIZAÇÃO DOS TEXTOS
// ==========================================

nomes.addEventListener("input", () => {

    previewNomes.textContent =
        nomes.value.trim() || "Nome do casal";

});

mensagem.addEventListener("input", () => {

    previewMensagem.textContent =
        mensagem.value.trim() ||
        "Sua declaração de amor aparecerá aqui.";

    contadorMensagem.textContent =
        `${mensagem.value.length} / 300 caracteres`;

});

// ==========================================
// CONTADOR DE RELACIONAMENTO
// ==========================================

function atualizarContador() {

    if (!data.value) {

        previewTempo.textContent =
            "0 dias, 0 horas, 0 minutos e 0 segundos";

        return;

    }

    const inicio = new Date(
        data.value + "T00:00:00"
    );

    const agora = new Date();

    const diferenca = agora - inicio;

    if (diferenca < 0) {

        previewTempo.textContent =
            "Nossa história está prestes a começar!";

        return;

    }

    const dias = Math.floor(
        diferenca / 86400000
    );

    const horas = Math.floor(
        (diferenca / 3600000) % 24
    );

    const minutos = Math.floor(
        (diferenca / 60000) % 60
    );

    const segundos = Math.floor(
        (diferenca / 1000) % 60
    );

    previewTempo.textContent =
        `${dias} dias, ${horas} horas, ` +
        `${minutos} minutos e ${segundos} segundos`;

}

data.addEventListener(
    "input",
    atualizarContador
);

setInterval(atualizarContador, 1000);

// ==========================================
// IMPEDIR DATAS FUTURAS
// ==========================================

const hoje = new Date();

const ano = hoje.getFullYear();

const mes = String(
    hoje.getMonth() + 1
).padStart(2, "0");

const dia = String(
    hoje.getDate()
).padStart(2, "0");

data.max = `${ano}-${mes}-${dia}`;

// ==========================================
// MÚSICA DO SPOTIFY
// ==========================================

function obterMusicaSpotify(link) {

    try {

        const url = new URL(link.trim());

        if (
            url.protocol !== "https:" ||
            url.hostname !== "open.spotify.com"
        ) {

            return null;

        }

        const resultado = url.pathname.match(
            /^\/(?:intl-[a-zA-Z-]+\/)?track\/([a-zA-Z0-9]{22})\/?$/
        );

        return resultado ? resultado[1] : null;

    } catch {

        return null;

    }

}

musica.addEventListener("input", () => {

    const link = musica.value.trim();

    if (!link) {

        previewMusica.textContent =
            "🎵 Nossa música";

        musica.setCustomValidity("");

        return;

    }

    const id = obterMusicaSpotify(link);

    if (id) {

        previewMusica.textContent =
            "🎵 Música selecionada com sucesso!";

        musica.setCustomValidity("");

    } else {

        previewMusica.textContent =
            "⚠️ Insira um link de música do Spotify";

        musica.setCustomValidity(
            "Insira um link válido de uma faixa do Spotify."
        );

    }

});

// ==========================================
// TEMAS PERSONALIZADOS
// ==========================================

const temas = {

    rose: {
        fundo: "#fff0f4",
        texto: "#9b4566"
    },

    noturno: {
        fundo: "#211725",
        texto: "#efb9d2"
    },

    vermelho: {
        fundo: "#870d2c",
        texto: "#ffffff"
    },

    dourado: {
        fundo: "#f5ead8",
        texto: "#8c6b35"
    }

};

function aplicarTema(tema) {

    if (!Object.hasOwn(temas, tema)) return;

    temaSelecionado = tema;

    preview.style.background =
        temas[tema].fundo;

    preview.style.color =
        temas[tema].texto;

}

document.querySelectorAll('input[name="tema"]')
    .forEach(opcao => {

        opcao.addEventListener("change", () => {

            aplicarTema(opcao.value);

        });

    });

const temaInicial = document.querySelector(
    'input[name="tema"]:checked'
);

aplicarTema(
    temaInicial ? temaInicial.value : "rose"
);

// ==========================================
// CODIFICAR INFORMAÇÕES DA HISTÓRIA
// ==========================================

function codificarHistoria(historia) {

    const json = JSON.stringify(historia);

    const bytes = new TextEncoder().encode(json);

    const binario = Array.from(
        bytes,
        byte => String.fromCharCode(byte)
    ).join("");

    return btoa(binario)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

}

// ==========================================
// CRIAR HISTÓRIA SEM BACKEND
// ==========================================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (
        !nomes.value.trim() ||
        !data.value ||
        !mensagem.value.trim()
    ) {

        alert(
            "Preencha todos os campos obrigatórios."
        );

        return;

    }

    if (data.value > data.max) {

        alert(
            "A data não pode estar no futuro."
        );

        return;

    }

    let idMusica = "";

    if (musica.value.trim()) {

        idMusica = obterMusicaSpotify(
            musica.value.trim()
        );

        if (!idMusica) {

            alert(
                "Informe um link válido do Spotify."
            );

            return;

        }

    }

    // Informações da história

    const historia = {

        nomes: nomes.value.trim(),

        data_inicio: data.value,

        mensagem: mensagem.value.trim(),

        musica: idMusica,

        tema: temaSelecionado

    };

    try {

        const codigo = codificarHistoria(historia);

        // Verificar o tamanho do link público

        const linkPublico = new URL(
            "casal.html",
            window.location.href
        );

        linkPublico.hash = codigo;

        if (linkPublico.href.length > 1800) {

            alert(
                "Sua história ficou muito longa. " +
                "Reduza a mensagem para gerar o QR Code."
            );

            return;

        }

        // Redirecionar para a página de sucesso

        const destino = new URL(
            "sucesso.html",
            window.location.href
        );

        destino.hash = codigo;

        window.location.href = destino.href;

    } catch (erro) {

        console.error(erro);

        alert(
            "Não foi possível criar sua história."
        );

    }

});

// ==========================================
// INICIALIZAÇÃO
// ==========================================

atualizarContador();

contadorMensagem.textContent =
    `${mensagem.value.length} / 300 caracteres`;
