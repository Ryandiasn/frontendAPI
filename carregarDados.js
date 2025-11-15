const heroIds = [618, 619, 620, 621, 622];

const ACCESS_TOKEN = '994e1f9f8d09f6c82af75607367eb027'; 

async function fetchHero(id) {
    const apiUrl = `https://superheroapi.com/api.php/${ACCESS_TOKEN}/${id}`;
    
    try {
        const response = await fetch(apiUrl); 
        
        if (!response.ok) {
            throw new Error(`Erro HTTP! Status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`Erro ao buscar o herói ${id}:`, error);
        return { response: 'error', reason: 'Failed to fetch' }; 
    }
}

// card
function createCardElement(personagem, index) {
    const card = document.createElement('div');
    card.className = 'card';
    

    const nome = personagem.name || 'Nome Desconhecido';
    const imagemUrl = personagem.image?.url || 'img/default.jpg';
    

    const status = `
        **Nome Completo:** ${personagem.biography?.['full-name'] || 'N/A'}
        **Editora:** ${personagem.biography?.publisher || 'N/A'}
        **Primeira Aparição:** ${personagem.biography?.['first-appearance'] || 'N/A'}
        **Inteligência (Score):** ${personagem.powerstats?.intelligence || 'N/A'}
    `;

    card.innerHTML = `
        <img src="${imagemUrl}" alt="${nome}" class="card-img" />
        <div class="card-content">
            <div class="card-title">${nome}</div>
            <div class="card-desc" id="desc-${index}" style="display:none; margin-top:8px; color:#bbb; white-space: pre-wrap;">
                <pre>${status}</pre>
            </div>
        </div>
    `;

    card.addEventListener('click', () => {
        const desc = document.getElementById(`desc-${index}`);
        desc.style.display = desc.style.display === 'none' ? 'block' : 'none';
    });
    
    return card;
}

// pra exibir o card 
async function setCreateCard() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '<h2>Carregando Suas Versões do Homem-Aranha...</h2>';


    const heroPromises = heroIds.map(id => fetchHero(id));
    const allHeroes = await Promise.all(heroPromises);
    
    // se n achar remover 
    const validHeroes = allHeroes.filter(hero => hero && hero.response === 'success');

    container.innerHTML = '';

    validHeroes.forEach((hero, i) => {
        const cardElement = createCardElement(hero, i);
        container.appendChild(cardElement);
    });

    if (validHeroes.length === 0) {
        container.innerHTML = '<h2>Não foi possível carregar os dados. Verifique o console para erros de Token ou API.</h2>';
    }
}

window.addEventListener('load', setCreateCard);