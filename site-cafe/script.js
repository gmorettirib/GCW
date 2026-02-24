const coffeeData = [
    {
        title: "Café Espresso",
        ingredients: ["7–10g de café moído fino", "30ml de água quente"],
        prep: "Extraia na máquina de espresso por aproximadamente 25–30 segundos. Dica: Use grãos frescos e moagem adequada para melhor crema."
    },
    {
        title: "Cappuccino",
        ingredients: ["1 dose de espresso", "100ml de leite vaporizado", "Espuma de leite"],
        prep: "Prepare o espresso, adicione o leite vaporizado e finalize com espuma. Extra: Polvilhe chocolate ou canela."
    },
    {
        title: "Latte",
        ingredients: ["1 dose de espresso", "200ml de leite vaporizado", "Pouca espuma"],
        prep: "Misture o espresso ao leite quente e finalize com uma fina camada de espuma. Perfil: Mais suave e cremoso que o cappuccino."
    },
    {
        title: "Café Gelado Simples",
        ingredients: ["1 xícara de café forte", "Gelo", "Açúcar a gosto"],
        prep: "Prepare o café, deixe esfriar e sirva com bastante gelo. Dica: Congele café em cubos para não diluir."
    },
    {
        title: "Café com Leite de Coco",
        ingredients: ["1 xícara de café", "50ml de leite de coco", "Açúcar ou adoçante"],
        prep: "Misture tudo ainda quente e mexa bem. Sabor: Levemente adocicado e aromático."
    },
    {
        title: "Café com Mel e Canela",
        ingredients: ["1 xícara de café", "1 colher (chá) de mel", "Pitada de canela"],
        prep: "Misture o mel no café quente e finalize com canela. Benefício: Alternativa ao açúcar refinado."
    },
    {
        title: "Mocha",
        ingredients: ["1 dose de espresso", "1 colher (sopa) de chocolate em pó ou calda", "150ml de leite vaporizado"],
        prep: "Misture o chocolate ao espresso, adicione leite e finalize com chantilly (opcional). Perfil: Doce e intenso."
    },
    {
        title: "Frappé de Café",
        ingredients: ["1 xícara de café gelado", "1/2 xícara de leite", "Gelo", "Açúcar a gosto"],
        prep: "Bata tudo no liquidificador até ficar cremoso. Extra: Acrescente sorvete de baunilha para versão mais indulgente."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('coffee-modal');
    const closeBtn = document.querySelector('.close-btn');
    const cards = document.querySelectorAll('.coffee-card');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const index = card.getAttribute('data-index');
            const data = coffeeData[index];

            if (data) {
                document.getElementById('modal-title').innerText = data.title;
                document.getElementById('modal-img').src = card.querySelector('img').src;
                
                const ingredientsList = document.getElementById('modal-ingredients');
                ingredientsList.innerHTML = data.ingredients.map(i => `<li>${i}</li>`).join('');
                
                document.getElementById('modal-prep').innerText = data.prep;
                modal.style.display = 'flex';
            }
        });
    });

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };
});