const container = document.getElementById("foodContainer");

const foods = [
  {
    name: "Chicken Burger",
    price: 5.59,
    rating: 5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJJSWE-SJlRnuQ9TTSJSbVF2a8DbkV4LvIvQ&s"
  },
  {
    name: "Fish Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2HkLfr_ow8bluJ4GNTSLOSbXx4dH-a5FweQ&s"
  },
  {
    name: "Beef Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuupbcxBs4R8PPhx2jACy3NGpsW7rHVFseQ&s"
  },
  {
    name: "Chicken Burger",
    price: 5.59,
    rating: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJJSWE-SJlRnuQ9TTSJSbVF2a8DbkV4LvIvQ&s"
  },
  {
    name: "Fish Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2HkLfr_ow8bluJ4GNTSLOSbXx4dH-a5FweQ&s"
  },
  {
    name: "Beef Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuupbcxBs4R8PPhx2jACy3NGpsW7rHVFseQ&s"
  },
  {
    name: "Beef Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuupbcxBs4R8PPhx2jACy3NGpsW7rHVFseQ&s"
  },
  {
    name: "Chicken Burger",
    price: 5.59,
    rating: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJJSWE-SJlRnuQ9TTSJSbVF2a8DbkV4LvIvQ&s"
  },
  {
    name: "Fish Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2HkLfr_ow8bluJ4GNTSLOSbXx4dH-a5FweQ&s"
  },
  {
    name: "Beef Burger",
    price: 5.59,
    rating: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuupbcxBs4R8PPhx2jACy3NGpsW7rHVFseQ&s"
  },
];

foods.forEach(food => {
  const card = document.createElement("div");
  card.classList.add("big-card");

  // ⭐ stars system
  let starsHTML = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= food.rating) {
      starsHTML += `<i class="fa-solid fa-star color-orange"></i>`;
    } else {
      starsHTML += `<i class="fa-solid fa-star"></i>`;
    }
  }

  card.innerHTML = `
    <img src="${food.img}" class="image-menu" alt="">
    <div>
      ${starsHTML}
    </div>
    <p class="name-product">${food.name}</p>
    <div class="col-price">
      <h3 class="text-price">$${food.price}</h3>
      <i class="fa-solid fa-plus"></i>
    </div>
  `;

  container.appendChild(card);
});