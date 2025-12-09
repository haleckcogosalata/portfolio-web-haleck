document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DO TEMA CLARO/ESCURO ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Verifica se já existe uma preferência salva
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggleBtn.innerText = '☀️ Modo Claro';
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        // Salva a preferência e muda o ícone
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerText = '☀️ Modo Claro';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerText = '🌙 Modo Escuro';
        }
    });

    // --- VALIDAÇÃO DO FORMULÁRIO (Apenas na página de contato) ---
    const form = document.getElementById('form-contato');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Impede o envio real para não recarregar
            
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Validação simples
            if (nome === '' || email === '' || mensagem === '') {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            // Validação de E-mail (Regex simples)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, insira um e-mail válido.');
                return;
            }

            // Simulação de envio com sucesso
            alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.\n(Simulação Acadêmica)`);
            form.reset();
        });
    }
});

// --- EFEITO MÁQUINA DE ESCREVER (TYPEWRITER) ---
    const textElement = document.querySelector('.typing-effect');
    if (textElement) {
        const phrases = [
            "Data Scientist", 
            "Servidor Público", 
            "IoT Enthusiast", 
            "Google Sheets Expert"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                textElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // Apaga mais rápido
            } else {
                textElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100; // Escreve em velocidade normal
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2000; // Espera 2 segundos antes de apagar
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500; // Pausa curta antes de começar a próxima
            }

            setTimeout(type, typeSpeed);
        }

        // Inicia o efeito
        type();
    }

    // --- ANIMAÇÃO DAS BARRAS DE HABILIDADE ---
    const skills = document.querySelectorAll('.skill-per');
    
    // Pequeno delay para garantir que a transição CSS funcione visualmente
    setTimeout(() => {
        skills.forEach(skill => {
            const width = skill.getAttribute('data-width');
            skill.style.width = width;
        });
    }, 500);