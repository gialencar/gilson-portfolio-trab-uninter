// Funcionalidade 1: Troca de Tema (Verde/Âmbar)
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    // Alterna a classe 'amber-mode' no elemento body
    body.classList.toggle('amber-mode');
});

// Funcionalidade 2: Validação e Simulação de Envio do Formulário
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (event) {
    // Impede o recarregamento da página
    event.preventDefault();

    // Captura os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // regex para validar e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validação de campos vazios
    if (nome === '' || email === '' || mensagem === '') {
        alert('SYSTEM ERROR: Parâmetros faltando. Preencha --nome, --email e --mensagem.');
        return;
    }

    // Validação do formato do e-mail
    if (!emailRegex.test(email)) {
        alert('SYNTAX ERROR: Formato de e-mail inválido. Utilize usuario@host.com.');
        return;
    }

    // Simulação de envio com sucesso
    alert(`[200 OK] Pacote de dados recebido com sucesso!\nObrigado pela conexão, ${nome}.`);

    // Limpa os campos
    contactForm.reset();
});