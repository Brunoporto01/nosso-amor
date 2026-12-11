
// ==========================================
// LOVESTORY - PÁGINA DO CASAL
// VERSÃO ACADÊMICA
// ==========================================

const elemento = nome =>
    document.getElementById(nome);

// ==========================================
// DECODIFICAR INFORMAÇÕES DO LINK
// ==========================================

function decodificarHistoria(codigo) {

    if (
        !codigo ||
        codigo.length > 1800 ||
        !/^[A-Za-z0-9_-]+$/.test(codigo)
    ) {
        throw new Error("Link inválido.");
    }

    const base64 = codigo
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const preenchimento =
        "=".repeat((4 - base64.length % 4) % 4);

    const binario = atob(
        base64 + preenchimento
    );

    const bytes = Uint8Array.from(
        binario,
        caractere => caractere.charCodeAt(0)
    );

    const json = new TextDecoder(
        "utf-8",
        { fatal: true }
    ).decode(bytes);

    return JSON.parse(json);

}

// ==========================================
// VALIDAR INFORMAÇÕES
// ==========================================

function validarHistoria(casal) {

    if (!casal || typeof casal !== "object") {

        throw new Error("História inválida.");

    }

    if (
        typeof casal.nomes !== "string" ||
        !casal.nomes.trim() ||
        casal.nomes.length > 80 ||
        typeof casal.mensagem !== "string" ||
        !casal.mensagem.trim() ||
        casal.mensagem.length > 300
    ) {

        throw new Error("Informações inválidas.");

    }

    if (
        typeof casal.data_inicio !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(casal.data_inicio)
    ) {

        throw new Error("Data inválida.");

    }

    const dataValidacao = new Date(
        casal.data_inicio + "T00:00:00Z"
    );

    const inicio = new Date(
        casal.data_inicio + "T00:00:00"
    );

    if (
        isNaN(dataValidacao.getTime()) ||
        dataValidacao.toISOString().slice(0, 10)
            !== casal.data_inicio ||
        isNaN(inicio.getTime()) ||
        inicio > new Date()
    ) {

        throw new Error("Data inválida.");

    }

    const temas = [
        "rose",
        "noturno",
        "vermelho",
        "dourado"
    ];

    if (!temas.includes(casal.tema)) {

        casal.tema = "rose";

    }

    return casal;

}

// ==========================================
// CARREGAR HISTÓRIA
// ==========================================

function carregarHistoria() {

    try {

        const codigo = window.location.hash.slice(1);

        const casal = validarHistoria(
            decodificarHistoria(codigo)
        );

        // NOMES E DECLARAÇÃO

        elemento("nomesCasal").textContent =
            casal.nomes;

        elemento("mensagemCasal").textContent =
            casal.mensagem;

        document.title =
            casal.nomes + " | LoveStory";

        // TEMA PERSONALIZADO

        document.body.className = casal.tema;

        // CONTADOR DE RELACIONAMENTO

        atualizarContador(casal.data_inicio);

        setInterval(() => {

            atualizarContador(casal.data_inicio);

        }, 1000);

        // SPOTIFY

        configurarMusica(casal.musica);

        // EXIBIR PÁGINA

        elemento("carregando").hidden = true;

        elemento("historia").hidden = false;

    } catch (erro) {

        elemento("carregando").hidden = true;

        elemento("historia").hidden = true;

        const areaErro = elemento("erro");

        areaErro.hidden = false;

        areaErro.textContent =
            "Não foi possível carregar esta história. " +
            "Verifique se o link está completo.";

        const paragrafo = document.createElement("p");

        const link = document.createElement("a");

        link.href = "criar.html";

        link.textContent = "Criar uma nova história ♡";

        paragrafo.appendChild(link);

        areaErro.appendChild(paragrafo);

        console.error(erro);

    }

}

// ==========================================
// CONTADOR DE RELACIONAMENTO
// ==========================================

function atualizarContador(dataInicio) {

    const inicio = new Date(
        dataInicio + "T00:00:00"
    );

    const agora = new Date();

    if (
        isNaN(inicio.getTime()) ||
        inicio > agora
    ) return;

    // Adicionar meses respeitando
    // o último dia de cada mês.

    function adicionarMeses(data, quantidade) {

        const nova = new Date(data);

        const diaOriginal = nova.getDate();

        nova.setDate(1);

        nova.setMonth(
            nova.getMonth() + quantidade
        );

        const ultimoDia = new Date(
            nova.getFullYear(),
            nova.getMonth() + 1,
            0
        ).getDate();

        nova.setDate(
            Math.min(diaOriginal, ultimoDia)
        );

        return nova;

    }

    let totalMeses =

        (agora.getFullYear() -
         inicio.getFullYear()) * 12 +

        agora.getMonth() -
        inicio.getMonth();

    let referencia = adicionarMeses(
        inicio,
        totalMeses
    );

    if (referencia > agora) {

        totalMeses--;

        referencia = adicionarMeses(
            inicio,
            totalMeses
        );

    }

    const anos = Math.floor(totalMeses / 12);

    const meses = totalMeses % 12;

    let dias = 0;

    while (true) {

        const proximoDia = new Date(referencia);

        proximoDia.setDate(
            proximoDia.getDate() + 1
        );

        if (proximoDia > agora) break;

        referencia = proximoDia;

        dias++;

    }

    const diferenca = Math.floor(
        (agora - referencia) / 1000
    );

    const horas = Math.floor(
        diferenca / 3600
    );

    const minutos = Math.floor(
        (diferenca % 3600) / 60
    );

    const segundos = diferenca % 60;

    // ATUALIZAR CONTADOR NA TELA

    elemento("anos").textContent = anos;

    elemento("meses").textContent = meses;

    elemento("dias").textContent = dias;

    elemento("horas").textContent =
        String(horas).padStart(2, "0");

    elemento("minutos").textContent =
        String(minutos).padStart(2, "0");

    elemento("segundos").textContent =
        String(segundos).padStart(2, "0");

}

// ==========================================
// INTEGRAÇÃO COM SPOTIFY
// ==========================================

function configurarMusica(idMusica) {

    if (
        typeof idMusica !== "string" ||
        !/^[a-zA-Z0-9]{22}$/.test(idMusica)
    ) {

        return;

    }

    elemento("playerSpotify").src =
        "https://open.spotify.com/embed/track/" +
        idMusica;

    elemento("areaMusica").hidden = false;

}

// ==========================================
// INICIAR PÁGINA
// ==========================================

carregarHistoria();
