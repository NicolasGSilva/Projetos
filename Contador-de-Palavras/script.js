document.addEventListener('DOMContentLoaded', () => {
    const inputTexto = document.getElementById('comandos-texto');
    const contadorPalavras = document.getElementById('contador-palavras');
    const contadorCaracteres = document.getElementById('contador-caracteres');
    const contadorEspacos = document.getElementById('contador-espacos');
    const contadorLinhas = document.getElementById('contador-linhas');
    const displayTempo = document.getElementById('tempo');
    const btnCopiar = document.getElementById('botao-copiar');
    const btnLimpar = document.getElementById('botao-limpar');
    function atualizarContadores() {
        const texto = inputTexto.value;
        contadorCaracteres.innerText = texto.length;
        const palavrasArray = texto.trim().split(/\s+/);
        const qtdPalavras = texto.trim() === '' ? 0 : palavrasArray.length;
        contadorPalavras.innerText = qtdPalavras;
        const qtdEspacos = (texto.match(/\s/g) || []).length;
        contadorEspacos.innerText = qtdEspacos;
        if (texto.length === 0) {
            contadorLinhas.innerText = 0;
        } else {
            contadorLinhas.innerText = texto.split(/\n/).length;
        }
        const minutos = Math.ceil(qtdPalavras / 200);
        const tempoTexto = minutos <= 1 ? "menos de 1 minuto" : `${minutos} minutos`;
        displayTempo.innerText = tempoTexto;
    }
    inputTexto.addEventListener('input', atualizarContadores);
    btnLimpar.addEventListener('click', () => {
        if(inputTexto.value && confirm("Deseja apagar todo o texto?")) {
            inputTexto.value = '';
            atualizarContadores();
            inputTexto.focus();
        }
    });
    btnCopiar.addEventListener('click', () => {
        if (inputTexto.value) {
            inputTexto.select();
            navigator.clipboard.writeText(inputTexto.value).then(() => {
                const textoOriginal = btnCopiar.innerText;
                btnCopiar.innerText = "Copiado!";
                setTimeout(() => {
                    btnCopiar.innerText = textoOriginal;
                }, 1500);
            });
        }
    });
});