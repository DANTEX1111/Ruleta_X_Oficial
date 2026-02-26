const opciones = [
    { texto: 'Ganaste', alerta: '¡Obtuviste una boleta!' },
    { texto: 'Perdiste', alerta: 'La proxima' }
];

const ruletaElement = document.getElementById('ruleta');
const resultadoElement = document.getElementById('resultado');
const botonGirar = document.getElementById('girar');

// control para evitar múltiples giros simultáneos
let girando = false;

// obtener colores desde variables CSS para reutilizar en JS
const styles = getComputedStyle(document.documentElement);
const winColor = styles.getPropertyValue('--color-lose').trim();
const loseColor = styles.getPropertyValue('--color-win').trim();



let currentRotation = 0; 

function girarRuleta() {
    if (girando) return;
    
    girando = true;
    botonGirar.disabled = true;
    resultadoElement.textContent = '';

    // 1. Configuramos 10 vueltas para que sea muy veloz en 3 segundos
    const vueltas = 10; 
    const gradosExtra = Math.floor(Math.random() * 360);
    
    // 2. Sumamos al valor actual para giro horario continuo
    currentRotation += (vueltas * 360) + gradosExtra;
    
    // Aplicamos el giro visual
    ruletaElement.style.transform = `rotate(${currentRotation}deg) `;

    setTimeout(() => {
        // 3. LÓGICA DE DETECCIÓN PRECISA:
        // El puntero está arriba (0°). Al girar la ruleta a la derecha (horario),
        // necesitamos saber qué parte del círculo aterrizó en las "12 en punto".
        const gradosEfectivos = (360 - (currentRotation % 360)) % 360;

        // Según tu CSS: Azul (Win) es de 0 a 180, Rojo (Lose) es de 180 a 360
        const indice = (gradosEfectivos < 180) ? 1 : 0;
        
        const seleccion = opciones[indice];
        resultadoElement.textContent = seleccion.texto;
        resultadoElement.style.color = (indice === 0) ? winColor : loseColor;
        
        showModal(seleccion.alerta);
        
        girando = false;
        botonGirar.disabled = false;
    }, 3000); // 3 segundos exactos
}

// modal control
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const modalClose = document.getElementById('modal-close');

function showModal(text) {
    modalText.textContent = text;
    modal.style.display = 'flex';
}

modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
});

// cerrar modal al hacer clic afuera
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

botonGirar.addEventListener('click', girarRuleta);
