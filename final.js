const animes = [
    {
        name: '哆啦A梦',
        description: 'Robot Cat',
        image: '哆啦A梦.jpg',
        rating: 1
    },
    {
        name: '怪盗基德',
        description: 'Magician under the moonlight',
        image: '怪盗基德.jpg',
        rating: 1.5
    },
    {
        name: '某科学的超电磁炮',
        description: 'Judgemental school life',
        image: '某科学的超电磁炮.webp',
        rating: 2
    },
    {
        name: '葬送的芙莉莲',
        description: 'Warrior team',
        image: '葬送的芙莉莲.jpg',
        rating: 2.5
    },
    {
        name: '蜡笔小新',
        description: '5 years kid life',
        image: '蜡笔小新.jpg',
        rating: 3
    },
    {
        name: '辉夜大小姐想让我告白',
        description: 'when you express love first, you lose',
        image: '辉夜大小姐想让我告白.webp',
        rating: 3.5
    },
    {
        name: '间谍过家家',
        description: 'spy dad, killer mom, and mind-reader kid',
        image: '间谍过家家.jpg',
        rating: 4
    },
]

let randomNum = Math.floor(Math.random() * animes.length)
let animesContainer = document.querySelector('#hello')
let searchButton = document.querySelector('.full')
//searchButton.addEventListener('click',search)

document.querySelector('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    search();
})

function search(){
    let searchInput = document.querySelector('#search').value
    animesContainer.innerHTML = ""

    let filterAnime = animes.filter(function(anime){
        return (
            anime.name.includes(searchInput) ||
            anime.description.toLowerCase().includes(searchInput.toLowerCase())
        )
    })

    console.log(filterAnime)

    filterAnime.forEach(anime => {
        animesContainer.innerHTML +=`
        <div class="zijie">
            <img class='anime' src='${anime.image}' alt='${anime.name}'>
            <div id='chen'>
                <h2>${anime.name}</h2>
                <div class='lili'>
                    <div class='zijiecool'>${anime.rating}</div>
                    <p class='description'>${anime.description}</p>
                </div>
            </div>
        </div>
        `
    }) 

}


