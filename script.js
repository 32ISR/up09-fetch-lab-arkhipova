const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL=`${BASE_URL}/api/cosmetic-azs?populate=*`
const API_TOKEN="1d43376fe1b10e8f1002b209dda61eb277276a308f75f742305818b5efbd3f7ac114f4f930b8a9d4f10910820abfed4e53a1770b64160cea0c5dc74fb8df7678bb2b1cd9a391e544f75abb20108b56c67aa8e0ebf4994074533cb268a5f9a3390f22221132f88b22458424b1ed3b34f55c2cbfbe009012014ca26dbef4e6b96b"

const status_EL = document.querySelector("#status")
const card_EL = document.querySelector("#cards")

function createCard(item) {

    const { expirationDate, image,  } = item
    return `
    <article class="card">
    <img class="card__image" src="${BASE_URL}${image.url}" alt="${}" />
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${item.product}</h2>
                        <h3 class="card__title">${item.brand}</h3>
                        <h3 class="card__title">${item.color}</h3>
                        <p class="card__text">${item.structure}</p>
                        <div class="card__footer">
                            <span class="card__price">${item.price} ₽</span>
                            <span class="badge badge--yes">В наличии</span>
                        </div>
                    </div>
                </article>
    `
}

async function loadCosmetic() {
    try {
        status_EL.textContent = 'Загрузка...'

        const res = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        }
    })
    
    if(!res.ok){
        throw new Error(`Ошибка запроса: ${res.status}`)
    }

    const data = await res.json()

    console.log(data)
    card_EL.innerHTML = data.data.map(createCard).join('')
    status_EL.textContent = ""
    } catch (error) {
        console.error(error)
        status_EL.textContent = `Не удалось загрузить данные: ${error.message}`
        status_EL.classList.add('status--error')
    }
}

loadCosmetic()