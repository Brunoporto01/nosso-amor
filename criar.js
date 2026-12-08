
// ==========================================
// LOVESTORY - EDITOR DE PÁGINAS ROMÂNTICAS
// ==========================================

// ELEMENTOS DO FORMULÁRIO

const form = document.getElementById("formCasal");

const nomes = document.getElementById("nomes");
const data = document.getElementById("data");
const mensagem = document.getElementById("mensagem");
const musica = document.getElementById("musica");
const fotos = document.getElementById("fotos");

// ELEMENTOS DA PRÉVIA

const preview = document.getElementById("preview");
const previewNomes = document.getElementById("previewNomes");
const previewMensagem = document.getElementById("previewMensagem");
const previewTempo = document.getElementById("previewTempo");
const previewMusica = document.getElementById("previewMusica");
const previewFoto = document.getElementById("previewFoto");
const fotosPreview = document.getElementById("fotosPreview");

let fotosSelecionadas = [];
let indiceFoto = 0;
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

    const inicio = new Date(data.value + "T00:00:00");
    const agora = new Date();

    const diferenca = agora - inicio;

    if (diferenca < 0) {

        previewTempo.textContent =
            "Nossa história está prestes a começar!";

        return;
    }

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferenca / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferenca / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferenca / 1000) % 60
    );

    previewTempo.textContent =
        `${dias} dias, ${horas} horas, ` +
        `${minutos} minutos e ${segundos} segundos`;

}

data.addEventListener("input", atualizarContador);

setInterval(atualizarContador, 1000);

// Impede a seleção de datas futuras

const hoje = new Date();

const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

data.max = `${ano}-${mes}-${dia}`;

// ==========================================
// MÚSICA DO SPOTIFY
// ==========================================

function obterMusicaSpotify(link) {

    try {

        const url = new URL(link);

        if (
            url.protocol !== "https:" ||
            url.hostname !== "open.spotify.com"
        ) {
            return null;
        }

        const resultado = url.pathname.match(
            /\/track\/([a-zA-Z0-9]{22})\/?$/
        );

        return resultado ? resultado[1] : null;

    } catch {

        return null;

    }

}

musica.addEventListener("input", () => {

    const link = musica.value.trim();

    if (!link) {

        previewMusica.textContent = "🎵 Nossa música";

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
// SELEÇÃO E PRÉVIA DAS FOTOS
// ==========================================

fotos.addEventListener("change", () => {

    const arquivos = Array.from(fotos.files);

    if (arquivos.length > 5) {

        alert("Você pode selecionar até 5 fotos.");

        fotos.value = "";

        limparFotos();

        return;
    }

    const tiposPermitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    for (const arquivo of arquivos) {

        if (!tiposPermitidos.includes(arquivo.type)) {

            alert("Selecione imagens JPG, PNG ou WEBP.");

            fotos.value = "";

            limparFotos();

            return;
        }

        if (arquivo.size > 5 * 1024 * 1024) {

            alert("Cada foto deve ter no máximo 5 MB.");

            fotos.value = "";

            limparFotos();

            return;
        }

    }

    limparFotos();

    fotosSelecionadas = arquivos.map(arquivo => ({

        arquivo: arquivo,

        url: URL.createObjectURL(arquivo)

    }));

    fotosSelecionadas.forEach((foto, indice) => {

        const imagem = document.createElement("img");

        imagem.src = foto.url;
        imagem.alt = `Foto ${indice + 1} do casal`;

        fotosPreview.appendChild(imagem);

    });

    indiceFoto = 0;

    mostrarFoto();

});

function limparFotos() {

    fotosSelecionadas.forEach(foto => {

        URL.revokeObjectURL(foto.url);

    });

    fotosSelecionadas = [];

    indiceFoto = 0;

    fotosPreview.replaceChildren();

    previewFoto.textContent = "📷 Suas fotos aqui";

}

function mostrarFoto() {

    if (fotosSelecionadas.length === 0) {

        previewFoto.textContent = "📷 Suas fotos aqui";

        return;

    }

    const imagem = document.createElement("img");

    imagem.src = fotosSelecionadas[indiceFoto].url;

    imagem.alt = `Foto ${indiceFoto + 1} do casal`;

    previewFoto.replaceChildren(imagem);

}

// CARROSSEL AUTOMÁTICO

setInterval(() => {

    if (fotosSelecionadas.length > 1) {

        indiceFoto =
            (indiceFoto + 1) % fotosSelecionadas.length;

        mostrarFoto();

    }

}, 3500);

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

document.querySelectorAll('input[name="tema"]')
    .forEach(opcao => {

        opcao.addEventListener("change", () => {

            temaSelecionado = opcao.value;

            preview.style.background =
                temas[temaSelecionado].fundo;

            preview.style.color =
                temas[temaSelecionado].texto;

        });

    });

// ==========================================
// ENVIO DO FORMULÁRIO
// ==========================================

form.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (
        !nomes.value.trim() ||
        !data.value ||
        !mensagem.value.trim()
    ) {

        alert("Preencha todos os campos obrigatórios.");

        return;

    }

    const dadosCasal = {

        nomes: nomes.value.trim(),

        data: data.value,

        mensagem: mensagem.value.trim(),

        musica: musica.value.trim(),

        tema: temaSelecionado,

        quantidadeFotos: fotosSelecionadas.length

    };

    console.log("Dados do casal:", dadosCasal);

    alert(
        "Sua página foi personalizada com sucesso! ♡\n\n" +
        "A publicação será disponibilizada após " +
        "a integração com o banco de dados."
    );

});
