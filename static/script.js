const allDefaultBtn = document.querySelectorAll(".defaultBtn")
console.log(allDefaultBtn)
let onanimate = false
allDefaultBtn.forEach((e)=>{

    e.addEventListener('click',(event)=>{event.preventDefault()})


})
const banner = document.getElementById("banner")
const nextItemBtn = document.getElementById("next--item")
const prevItemBtn = document.getElementById("prev--item")

const items = [
    {   
        name: "Moletom Cinza",
        preco: 100,
        src: "/static/assets/products/grey.jpeg"
    },
    {   
        name: "Tênis da Nike",
        preco: 100,
        src: "/static/assets/products/green_nike_shoes.jpeg"
    },
    {   
        name: "Camisa de Compressão da nike",
        preco: 100,
        src: "/static/assets/products/nike_compression_tshirt.jpeg"
    },
    {   
        name: "Calça Jogger da Puma",
        preco: 100,
        src: "/static/assets/products/puma_jogger.jpeg"
    },
    {   
        name: "Camisa do Corinthians",
        preco: 100,
        src: "/static/assets/products/corinthians_tshirt.png"
    },{   
        name: "Strap",
        preco: 100,
        src: "/static/assets/products/strap.jpeg"
    },





]

nextItemBtn.addEventListener("click",(e)=>{
    if (!onanimate){
        onanimate=true
        let width = window.innerWidth
        let index = (banner.scrollLeft/width + 1)
        let target = (index * width)-9
        console.log(index)
        e.preventDefault()
        console.log("next")
        const animate = setInterval(()=>{
            console.log("Animate ,", target," > ", banner.scrollLeft)
            console.log(banner.scrollLeft <= target)
            banner.scrollLeft <= target? banner.scrollLeft +=10 : (onanimate=false,clearInterval(animate))
        },1)
    
    }
})
prevItemBtn.addEventListener("click",(e)=>{
    if(!onanimate){
        onanimate = true
        let width = window.innerWidth
        let index = (banner.scrollLeft/width - 1)
        let target = (index * width)+9
        console.log(index)
        e.preventDefault()
        console.log("next")
        const animate = setInterval(()=>{
            console.log("Animate ,", target," > ", banner.scrollLeft)
            console.log(banner.scrollLeft <= target)
            banner.scrollLeft >= target? banner.scrollLeft -=10 : (onanimate=false,clearInterval(animate))
        },1)
    }

})


let big_card_title = document.getElementById("big--card--title")
let big_card_img = document.getElementById("big--card--img")
let big_card_price = document.getElementById("big--card--price")
let cardBtns = document.querySelectorAll(".card__button")
let big_card = document.querySelector(".clothe__card__big")

function renderizing(){
    console.log(big_card, big_card_title.innerHTML)
    if (big_card_title.innerHTML == ""){
        big_card.style.display = 'none'
    }
    else{
        big_card.style.display = "flex"
    }
}
renderizing()

cardBtns.forEach((btn,i)=>{
    
    btn.addEventListener("click",(e)=>{
        e.preventDefault()
        let product = items[i]
        big_card_title.innerHTML = product.name
        big_card_img.src = product.src
        big_card_price.innerHTML = product.preco
        renderizing()
    })
})