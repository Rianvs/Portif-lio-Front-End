//Scroll
const links = document.querySelectorAll('.nav a');

links.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const alvo = document.querySelector(this.getAttribute('href'));
        alvo.scrollIntoView({ behavior: 'smooth' });
    });
});


//Search
const search = document.getElementById('search');
const imagens = document.querySelectorAll('.galeria-grid img');

search.addEventListener('input', () => {
    const texto = search.value.toLowerCase();

    imagens.forEach(img => {
        const alt = img.alt.toLowerCase();

        if (alt.includes(texto)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
});


//Form
const form = document.getElementById('form');
const erro = document.getElementById('form-erro');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('msg').value.trim();

    if (nome === "" || email === "" || msg === "") {
        erro.textContent = "Preencha todos os campos.";
        erro.style.color = "red";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        erro.textContent = "Email inválido.";
        erro.style.color = "red";
        return;
    }

    erro.style.color = "lightgreen";
    erro.textContent = "Mensagem enviada com sucesso!";

    form.reset();
});
