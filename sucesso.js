
// ==========================================
// LOVESTORY - PÁGINA DE SUCESSO
// VERSÃO ACADÊMICA
// ==========================================

const elemento = nome =>
    document.getElementById(nome);

let linkHistoria = "";

// ==========================================
// DECODIFICAR HISTÓRIA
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
// CARREGAR PÁGINA DE SUCESSO
// ==========================================

function carregarSucesso() {

    try {

        const codigo =
            window.location.hash.slice(1);

        const casal =
            decodificarHistoria(codigo);

        if (
            !casal ||
            typeof casal.nomes !== "string" ||
            !casal.nomes.trim() ||
            casal.nomes.length > 80
        ) {

            throw new Error("História inválida.");

        }

        // NOMES DO CASAL

        elemento("nomesCasal").textContent =
            casal.nomes;

        // GERAR LINK COMPARTILHÁVEL

        const url = new URL(
            "casal.html",
            window.location.href
        );

        url.hash = codigo;

        linkHistoria = url.href;

        if (linkHistoria.length > 1800) {

            throw new Error("Link muito longo.");

        }

        elemento("linkHistoria").value =
            linkHistoria;

        elemento("visualizar").href =
            linkHistoria;

        // GERAR QR CODE

        gerarQRCode();

        // EXIBIR CONTEÚDO

        elemento("carregando").hidden = true;

        elemento("conteudo").hidden = false;

    } catch (erro) {

        elemento("carregando").hidden = true;

        elemento("conteudo").hidden = true;

        elemento("erro").hidden = false;

        elemento("erro").textContent =
            "Não foi possível carregar sua história.";

        console.error(erro);

    }

}

// ==========================================
// GERAR QR CODE
// ==========================================

function gerarQRCode() {

    const areaQR = elemento("qrcode");

    areaQR.replaceChildren();

    try {

        if (typeof QRCode !== "function") {

            throw new Error(
                "Biblioteca QR Code indisponível."
            );

        }

        new QRCode(areaQR, {

            text: linkHistoria,

            width: 800,

            height: 800,

            colorDark: "#000000",

            colorLight: "#ffffff",

            correctLevel: QRCode.CorrectLevel.M

        });

        // Ajustar o tamanho visual na página

        areaQR.querySelectorAll("canvas, img")
            .forEach(item => {

                item.style.width = "260px";

                item.style.maxWidth = "100%";

                item.style.height = "auto";

            });

        elemento("baixarQR").disabled = false;

    } catch (erro) {

        areaQR.textContent =
            "Não foi possível gerar o QR Code. " +
            "Você ainda pode compartilhar o link.";

        elemento("baixarQR").disabled = true;

        console.error(erro);

    }

}

// ==========================================
// COPIAR LINK
// ==========================================

elemento("copiarLink").addEventListener(
    "click",
    async () => {

        if (!linkHistoria) return;

        try {

            await navigator.clipboard.writeText(
                linkHistoria
            );

            elemento("aviso").textContent =
                "Link copiado com sucesso!";

        } catch (erro) {

            elemento("linkHistoria").select();

            elemento("aviso").textContent =
                "Selecione e copie o link manualmente.";

        }

    }
);

// ==========================================
// BAIXAR QR CODE
// ==========================================

elemento("baixarQR").addEventListener(
    "click",
    () => {

        const qr = elemento("qrcode")
            .querySelector("canvas");

        if (!qr) {

            elemento("aviso").textContent =
                "QR Code indisponível.";

            return;

        }

        // CRIAR IMAGEM COM MARGEM BRANCA

        const imagem =
            document.createElement("canvas");

        const margem = 160;

        imagem.width =
            qr.width + margem * 2;

        imagem.height =
            qr.height + margem * 2;

        const contexto =
            imagem.getContext("2d");

        contexto.fillStyle = "#ffffff";

        contexto.fillRect(
            0,
            0,
            imagem.width,
            imagem.height
        );

        contexto.drawImage(
            qr,
            margem,
            margem
        );

        // REALIZAR DOWNLOAD

        const download =
            document.createElement("a");

        download.href =
            imagem.toDataURL("image/png");

        download.download =
            "LoveStory-QRCode.png";

        download.click();

        elemento("aviso").textContent =
            "QR Code preparado para download!";

    }
);

// ==========================================
// COMPARTILHAR NO WHATSAPP
// ==========================================

elemento("compartilhar").addEventListener(
    "click",
    () => {

        if (!linkHistoria) return;

        const mensagem =
            "Preparei uma surpresa especial " +
            "para você! ❤️\n\n" +
            linkHistoria;

        const url =
            "https://wa.me/?text=" +
            encodeURIComponent(mensagem);

        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    }
);

// ==========================================
// INICIAR PÁGINA
// ==========================================

carregarSucesso();
