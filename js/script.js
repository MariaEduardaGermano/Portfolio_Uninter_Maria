window.onload = function () {

    const formulario = document.getElementById('formulario-contato');
    const btnTema = document.getElementById('toggle-theme');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');

    // TEMA
    if (btnTema) {
        btnTema.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
        });
    }

    // FORMULÁRIO
    if (formulario) {
        formulario.addEventListener('submit', function (event) {
            event.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // VALIDAÇÃO
            if (!nome || !email || !mensagem) {
                alert("Preencha todos os campos!");
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                alert("Email inválido!");
                return;
            }

            // SUCESSO
            mensagemSucesso.style.display = 'block';

            formulario.reset();

            // some depois de 3 segundos
            setTimeout(() => {
                mensagemSucesso.style.display = 'none';
            }, 3000);
        });
    }

    // ANIMAÇÃO
    const secoes = document.querySelectorAll('.secao-revelar');

    const revelar = () => {
        const trigger = window.innerHeight * 0.8;

        secoes.forEach(secao => {
            const topo = secao.getBoundingClientRect().top;

            if (topo < trigger) {
                secao.classList.add('visivel');
            }
        });
    };

    window.addEventListener('scroll', revelar);
    revelar();
};