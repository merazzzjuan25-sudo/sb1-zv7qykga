document.addEventListener('DOMContentLoaded', function() {
    const envelope = document.getElementById('envelope');
    const card = document.getElementById('card');
    const confettiContainer = document.getElementById('confetti');
    
    let isOpened = false;

    // Función para crear confeti
    function createConfetti() {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confettiContainer.appendChild(confetti);
            
            // Remover confeti después de la animación
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
    }

    // Función para abrir la carta
    function openCard() {
        if (!isOpened) {
            isOpened = true;
            
            // Abrir sobre
            envelope.classList.add('opened');
            
            // Crear confeti
            createConfetti();
            
            // Mostrar carta después de un delay
            setTimeout(() => {
                card.classList.add('show');
            }, 800);
            
            // Reproducir sonido de celebración (opcional)
            playBirthdaySound();
        }
    }

    // Función para reproducir sonido (opcional)
    function playBirthdaySound() {
        // Crear un contexto de audio simple para un sonido de celebración
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Crear una secuencia de tonos alegres
            const frequencies = [523.25, 659.25, 783.99, 1046.50]; // Do, Mi, Sol, Do alto
            
            frequencies.forEach((freq, index) => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0, audioContext.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);
                
                oscillator.start(audioContext.currentTime + index * 0.15);
                oscillator.stop(audioContext.currentTime + index * 0.15 + 0.3);
            });
        } catch (error) {
            console.log('Audio no disponible');
        }
    }

    // Event listener para abrir la carta
    envelope.addEventListener('click', openCard);
    envelope.addEventListener('touchstart', function(e) {
        e.preventDefault();
        openCard();
    });
    
    // Prevenir zoom en doble tap
    envelope.addEventListener('touchend', function(e) {
        e.preventDefault();
    });

    // Animación de entrada para el sobre
    setTimeout(() => {
        envelope.style.transform = 'scale(1)';
        envelope.style.opacity = '1';
    }, 500);

    // Crear más confeti cada cierto tiempo cuando la carta esté abierta
    setInterval(() => {
        if (isOpened) {
            createConfetti();
        }
    }, 8000);

    // Animación de corazones flotantes adicionales
    function createFloatingHeart() {
        if (isOpened) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.fontSize = '2em';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            heart.style.animation = 'floatUp 4s linear forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 4000);
        }
    }

    // Agregar CSS para la animación de corazones flotantes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Crear corazones flotantes periódicamente
    setInterval(createFloatingHeart, 3000);

    // Inicializar el sobre con escala 0 para animación de entrada
    envelope.style.transform = 'scale(0)';
    envelope.style.opacity = '0';
    envelope.style.transition = 'all 0.8s ease';
});