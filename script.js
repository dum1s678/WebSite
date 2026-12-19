const category1 = document.getElementById('category1')
const category2 = document.getElementById('category2')
const category3 = document.getElementById('category3')
const priceFrom = document.getElementById('priceFrom')
const priceTo = document.getElementById('priceTo')
const search = document.getElementById('search')
const listCards = document.getElementById('listCards')

const cards = [
    {name: 'Видеокарта NVIDIA 3060', price: 30000, src: 'images/3060'},
    {name: 'Видеокарта NVIDIA 3060TI', price: 33000, src: 'images/3060TI'},
    {name: 'Видеокарта NVIDIA 3070', price: 37000, src: 'images/3070'},
    {name: 'Видеокарта NVIDIA 3070TI', price: 43000, src: 'images/3070TI'},
    {name: 'Видеокарта NVIDIA 3080', price: 60000, src: 'images/3080'},
    {name: 'Видеокарта NVIDIA 3090', price: 145000, src: 'images/3090'}
]

function RenderCards() {
    listCards.innerHTML = ''
    cards.forEach((el) => {
        const liName = document.createElement('li')
        li.append(`Модель: ${el.name}`)
        const liPrice = document.createElement('li')
        li.append(`Цена: ${el.price}`)
        const liImage = document.createElement('li')
        li.append(el.src)
        listCards.append(liName, liPrice, liImage)
    })
}

category1.addEventListener('change', () => {
    RenderCards()
})
category2.addEventListener('change', () => {
    RenderCards()
})
category3.addEventListener('change', () => {
    RenderCards()
})
priceFrom.addEventListener('change', () => {
    RenderCards()
})
priceTo.addEventListener('change', () => {
    RenderCards()
})
search.addEventListener('change', () => {
    RenderCards()
})

RenderCards()