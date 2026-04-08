// 1. Lógica del Contador con LocalStorage
const counterDisplay = document.getElementById('counter-val');
let count = localStorage.getItem('app_count') || 0;

const updateUI = () => {
    counterDisplay.innerText = count;
    localStorage.setItem('app_count', count);
};

document.getElementById('inc').addEventListener('click', () => { count++; updateUI(); });
document.getElementById('dec').addEventListener('click', () => { count--; updateUI(); });
document.getElementById('res').addEventListener('click', () => { count = 0; updateUI(); });

updateUI();

// 2. Array de Productos Ampliado y Renderizado
// Nota: Las imágenes son de Unsplash para asegurar disponibilidad.
const products = [
    { name: "Mouse Gamer 'Cybershell'", price: 30000, img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=600&auto=format&fit=crop" },
    { name: "Teclado Mecánico 'GlowGrid'", price: 80000, img: "https://cdn2.unrealengine.com/mechanical-keyboard-diagonal-4080x2295-d50ff434f19c.jpg" },
    { name: "Monitor 4K 'Synapse'", price: 450000, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop" },
    { name: "Auriculares 'NeuralLink'", price: 120000, img: "https://www.notebookcheck.org/fileadmin/_processed_/3/5/csm_Neurable_MW75_3colours94_1c06591923.jpg" },
    { name: "Silla Ergonómica 'Vector'", price: 750000, img: "https://media.adeo.com/mkp/ded7c71dca8120a864112743e82fd64e/media.jpg" },
    { name: "Alfombrilla RGB 'Gridmat'", price: 25000, img: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?q=80&w=600&auto=format&fit=crop" }
];

const renderProducts = (data) => {
    const container = document.getElementById('product-list');
    container.innerHTML = data.map(item => `
        <article class="glass-card product-item">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="product-price">$${item.price.toLocaleString()} COP</p>
            <button class="neon-btn">Añadir al Carrito</button>
        </article>
    `).join('');
};

// Filtro: productos mayores a 50.000 (para la tarea teórico-práctica)
// const filtered = products.filter(p => p.price > 50000);
// renderProducts(filtered);

// Mostrar todos los productos para el catálogo actualizado:
renderProducts(products);

// 3. Validación de Formulario Rediseñado
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('username').value;
    const email = document.getElementById('user-email').value;
    const msg = document.getElementById('message').value;
    const feedback = document.getElementById('form-feedback');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || !emailRegex.test(email) || msg.length < 20) {
        feedback.style.color = "var(--neon-pink)";
        feedback.innerText = "Error: Transmisión corrupta. Por favor, revisa los protocolos.";
    } else {
        feedback.style.color = "var(--neon-cyan)";
        feedback.innerText = "Éxito: Datos enviados. Protocolo de Transmisión 7734-B recibido.";
        // Opcional: limpiar formulario
        // e.target.reset();
    }
});

// 4. Detección de Pantalla (Consola)
const detectViewport = () => {
    const width = window.innerWidth;
    let type = "Escritorio";
    if (width <= 600) type = "Móvil";
    else if (width <= 1024) type = "Tablet";
    console.log(`Dispositivo actual: ${type}`);
};

window.addEventListener('resize', detectViewport);
detectViewport();