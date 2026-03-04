
const trandingItems=()=>{
    const threeUrl = `https://fakestoreapi.com/products`
    fetch(threeUrl)
    .then((res)=> res.json())
    .then((data)=> trandingDisplay(data))
}

const trandingDisplay=(card)=>{
    //  console.log(card)
    const threeCard = document.getElementById('card-container');
    threeCard.innerHTML=''

    card.slice(0,3).forEach((singleCard)=> {
        const threeCardDiv = document.createElement('div')
        threeCardDiv.innerHTML=`
          <!-- card  -->
           <div class="card bg-base-100 shadow-sm mb-10">
        <figure class="bg-gray-200 h-72 flex items-center justify-center p-3">
          <img src="${singleCard.image}" alt="${singleCard.title}" class="object-contain h-full"/>
        </figure>
        <div class="card-body">
          <div class="flex justify-between mb-2">
            <span class="p-1 rounded-md bg-blue-300">${singleCard.category}</span>
            <div class="flex items-center">
              <i class="fa-solid fa-star mr-1" style="color: rgba(255, 212, 59, 1);"></i>
              <span>${singleCard.rating.rate}</span>
              <p class="ml-1">(${singleCard.rating.count})</p>
            </div>
          </div>
          <h2 class="card-title text-lg font-bold"></h2>
          <div class="card-actions justify-between flex gap-3 mt-3">
            <button class="btn w-5/12"><i class="fa-solid fa-eye"></i> Details</button>
            <button class="btn w-5/12 btn-primary"><i class="fa-solid fa-cart-shopping text-white"></i> Add</button>
          </div>
        </div>
      </div>
        `
    threeCard.appendChild(threeCardDiv);
    })
}

trandingItems()