const category1 = document.getElementById('category1')
const category2 = document.getElementById('category2')
const category3 = document.getElementById('category3')
const priceFrom = document.getElementById('priceFrom')
const priceTo = document.getElementById('priceTo')
const search = document.getElementById('search')
const listCards = document.getElementById('listCards')

const cards = [
    { name: 'Видеокарта NVIDIA 3060', price: 30000, src: 'images/3060.png', category: 1 },
    { name: 'Видеокарта NVIDIA 3060TI', price: 33000, src: 'images/3060TI.jpg', category: 1 },
    { name: 'Видеокарта NVIDIA 3070', price: 37000, src: 'images/3070.jpg', category: 2 },
    { name: 'Видеокарта NVIDIA 3070TI', price: 43000, src: 'images/3070TI.png', category: 2 },
    { name: 'Видеокарта NVIDIA 3080', price: 60000, src: 'images/3080.jpeg', category: 3 },
    { name: 'Видеокарта NVIDIA 3090', price: 145000, src: 'images/3090.png', category: 3 }
]

function RenderCards() {
    listCards.innerHTML = ''

    if (cards.length === 0) {
        listCards.append("Видеокарт пока нет")
        return
    }

    const anyCategory = category1.checked || category2.checked || category3.checked
    const from = priceFrom.value ? Number(priceFrom.value) : 0
    const to = priceTo.value ? Number(priceTo.value) : 999999
    const text = search.value.trim().toLowerCase()

    let shown = 0

    cards.forEach((el) => {
        let categoryMatch = true
        if (anyCategory) {
            categoryMatch =
                (category1.checked && el.category === 1) ||
                (category2.checked && el.category === 2) ||
                (category3.checked && el.category === 3)
        }

        const priceMatch = el.price >= from && el.price <= to

        const searchMatch = el.name.toLowerCase().includes(text)

        if (categoryMatch && priceMatch && searchMatch) {
            shown++

            const li = document.createElement('li')
            const img = document.createElement('img')
            const title = document.createElement('h3')
            const price = document.createElement('p')

            img.src = el.src
            img.alt = el.name
            title.textContent = `Модель: ${el.name}`
            price.textContent = `Цена: ${el.price}`

            li.append(img, title, price)
            listCards.append(li)
        }
    })

    if (shown === 0) {
        listCards.append("Ничего не найдено")
    }
}

category1.addEventListener('change', () => RenderCards())
category2.addEventListener('change', () => RenderCards())
category3.addEventListener('change', () => RenderCards())
priceFrom.addEventListener('input', () => RenderCards())
priceTo.addEventListener('input', () => RenderCards())
search.addEventListener('input', () => RenderCards())

RenderCards()