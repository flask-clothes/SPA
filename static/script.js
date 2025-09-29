


const appContent = document.getElementById('app-content');

const renderHomePage = async () => {
    const response = await fetch('/api/clothes');
    const products = await response.json();

    let productHtml = products.map(product => `
        <div class="clothe__card">
            <div class="card--img--space">
                <img src="static/${product.imgurl}" alt="${product.name}">
            </div>
            <div class="card--content">
                <div class="title">
                    <h1>${product.name}</h1>
                </div>
                <div class="price">
                    <p>R$ ${product.price.toFixed(2)}</p>
                </div>
                <div>
                    <a href="/clothe/${product.id}" class="product-link">
                        <button class="card__button">Comprar</button>
                    </a>
                </div>
            </div>    
        </div>
    `).join('');

    appContent.innerHTML = `
        <main class="main-content">
            <div class="wrapper">
                <h1 class="clothes--title">Roupas e Acessórios</h1>
                <div class="clothes__content">
                    ${productHtml}
                </div>
            </div>
        </main>
    `;
};

const renderProductPage = async (id) => {
    const response = await fetch(`/api/clothe/${id}`);
    const product = await response.json();

    if (response.ok) {
        let reviewsHtml = product.reviews.map(review => `
            <div class="review__card">
                <div class="review__header">
                    <h4>${review.user}</h4>
                    <div class="review__rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                </div>
                <div class="review__comment">
                    <p>${review.comment}</p>
                </div>
            </div>
        `).join('');

        appContent.innerHTML = `
            <main class="main-content">
                <div class="wrapper">
                    <div class="clothe__card__big">
                        <div class="big__card__img--space">
                            <img src="../static/${product.imgurl}" alt="${product.name}">
                        </div>
                        <div class="big__card__right">
                            <div class="product__title">
                                <h1>${product.name}</h1>
                            </div>
                            <div class="product__info">
                                <div class="price">
                                    <p>R$ ${product.price.toFixed(2)}</p>
                                </div>
                                <div class="product__details">
                                    <div class="product__description">
                                        <h2>Descrição</h2>
                                        <p>${product.description}</p>
                                    </div>
                                    <div class="product__options">
                                        <div class="product__option-group">
                                            <label for="size">Tamanho:</label>
                                            <select id="size">
                                                <option value="p">P</option>
                                                <option value="m">M</option>
                                                <option value="g">G</option>
                                                <option value="gg">GG</option>
                                            </select>
                                        </div>
                                        <div class="product__option-group">
                                            <label for="quantity">Quantidade:</label>
                                            <input type="number" id="quantity" value="1" min="1">
                                        </div>
                                    </div>
                                </div>
                                <a href="#">
                                    <button class="card__button defaultBtn">Comprar</button>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="product__reviews">
                        <h2>Avaliações dos Clientes</h2>
                        ${reviewsHtml}
                    </div>
                </div>
            </main>
        `;
    } else {
        appContent.innerHTML = `
            <main class="main-content">
                <div class="wrapper">
                    <h1>404 - Página não encontrada</h1>
                </div>
            </main>
        `;
    }
};

const router = () => {
    const path = window.location.pathname;
    const parts = path.split('/');
    if (path === '/') {
        renderHomePage();
    } else if (parts[1] === 'clothe' && parts[2]) {
        renderProductPage(parts[2]);
    } else {
        appContent.innerHTML = `
            <main class="main-content">
                <div class="wrapper">
                    <h1>404 - Página não encontrada</h1>
                </div>
            </main>
        `;
    }
};

document.addEventListener('click', (e) => {
    const { target } = e;
    if (target.matches('a.nav-link') || target.closest('a.product-link')) {
        e.preventDefault();
        const href = target.closest('a').getAttribute('href');
        history.pushState(null, '', href);
        router();
    }
});

window.addEventListener('popstate', router);
window.addEventListener('load', router);

