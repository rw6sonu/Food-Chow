window.addEventListener("load", function () {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 3000); 
});

// model
const ratingBox = document.getElementById("ratingBox");
const thankYouBox = document.getElementById("thankYouBox");
const form = document.getElementById("ratingForm");
const stars = document.querySelectorAll(".stars i");
const ratingInput = document.getElementById("rating");

let selectedRating = 0;

/* ⭐ STAR SELECTION */
stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    stars.forEach(s => s.classList.remove("active"));

    for (let i = 0; i <= index; i++) {
      stars[i].classList.add("active");
    }

    selectedRating = index + 1;
    ratingInput.value = selectedRating;
  });
});


setTimeout(() => {
  ratingBox.style.display = "block";
}, 15000);


/* 📩 submit rating */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!selectedRating) {
    alert("Please select rating");
    return;
  }

  const res = await fetch("/website-rate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      rating: selectedRating
    })
  });

  const data = await res.json();

  if (data.success) {

    // hide form
    ratingBox.style.display = "none";

    // show thank you
    thankYouBox.style.display = "block";

    // ⏳ 3 sec baad sab hide
    setTimeout(() => {
      thankYouBox.style.display = "none";
    }, 3000);
  }
});


function showCategory(category) {
  const images = document.querySelectorAll(".restaurant-img");
  const names = document.querySelectorAll(".restaurant-name");
  const categories = document.querySelectorAll(".restaurant-category");
  const locations = document.querySelectorAll(".restaurant-location");
  const ratings = document.querySelectorAll(".restaurant-rating");

  const categoryImages = {
    cakeNpastries: [
      {
        image: "/images/cake 1.webp",
        resName: "De Struffoli Cakes",
        category:" Cakes N Pastries",
        location: "Vesu",
      },
      {
        image: "/images/cake2.webp",
        resName: "Atul Bakery",
        category:" Cakes N Pastries",
        location: "Adajan",
      },
      {
        image: "/images/cake3.webp",
        resName: "The Cake Room",
        category:" Cakes N Pastries",
        location: "Piplod",
      },
      {
        image: "/images/cake4.webp",
        resName: "Bakers Hub",
        category:" Cakes N Pastries",
        location: "Citylight",
      },
      {
        image: "/images/cake5.webp",
        resName: "Cake World",
        category:" Cakes N Pastries",
        location: "Mota Varachha",
      },
      {
        image: "/images/cake6.webp",
        resName: "7th Heaven",
        category:" Cakes N Pastries",
        location: "Katargam",
      },
      {
        image: "/images/cake7.webp",
        resName: "Creamy Creations",
        category:" Cakes N Pastries",
        location: "Athwa",
      },
      {
        image: "/images/cake8.webp",
        resName: "Cake Plaza",
        category:" Cakes N Pastries",
        location: "Udhna",
      },
    ],
    fastfood: [
      {
        image: "/images/fastfood1.webp",
        resName: "Burger King",
        category:" Fast Food",
        location: "Vesu",
      },
      {
        image: "/images/fastfood2.webp",
        resName: "McDonald's",
        category:" Fast Food",
        location: "Piplod",
      },
      {
        image: "/images/fastfood3.webp",
        resName: "La Pino'z Pizza",
        category:" Fast Food",
        location: "Adajan",
      },
      {
        image: "/images/fastfood4.webp",
        resName: "Domino's Pizza",
        category:" Fast Food",
        location: "Citylight",
      },
      {
        image: "/images/fastfood5.webp",
        resName: "Subway",
        category:" Fast Food",
        location: "Athwa",
      },
      {
        image: "/images/fastfood6.webp",
        resName: "KFC",
        category:" Fast Food",
        location: "Katargam",
      },
      {
        image: "/images/fastfood7.webp",
        resName: "Hungry Birds",
        category:" Fast Food",
        location: "Mota Varachha",
      },
      {
        image: "/images/fastfood8.webp",
        resName: "Food Junction",
        category:" Fast Food",
        location: "Udhna",
      },
    ],

    beverages: [
      {
        image: "/images/beverages1.webp",
        resName: "Tea Post",
        category:" Beverages",
        location: "Vesu",
      },
      {
        image: "/images/beverages2.webp",
        resName: "The Chocolate Room",
        category:" Beverages",
        location: "Piplod",
      },
      {
        image: "/images/beverages3.jpg",
        resName: "Coffee Culture",
        category:" Beverages",
        location: "Citylight",
      },
      {
        image: "/images/beverages4.jpg",
        resName: "Chai Sutta Bar",
        category:" Beverages",
        location: "Adajan",
      },
      {
        image: "/images/beverages5.jpg",
        resName: "Tea Villa Cafe",
        category:" Beverages",
        location: "Athwa",
      },
      {
        image: "/images/beverages6.jpg",
        resName: "K's Charcoal",
        category:" Beverages",
        location: "Mota Varachha",
      },
      {
        image: "/images/beverages7.jpg",
        resName: "Meraki Cafe",
        category:" Beverages",
        location: "Katargam",
      },
      {
        image: "/images/beverages8.jpg",
        resName: "Cafe De Meet",
        category:" Beverages",
        location: "Udhna",
      },
    ],

    chinese: [
      {
        image: "/images/chinese1.webp",
        resName: "China Town",
        category:" Chinese",
        location: "Vesu",
      },
      {
        image: "/images/chinese2.webp",
        resName: "Mainland China",
        category:" Chinese",
        location: "Piplod",
      },
      {
        image: "/images/chinese3.webp",
        resName: "Wok On Fire",
        category:" Chinese",
        location: "Adajan",
      },
      {
        image: "/images/chinese4.webp",
        resName: "Chinese Hub",
        category:" Chinese",
        location: "Citylight",
      },
      {
        image: "/images/chinese5.webp",
        resName: "Dragon House",
        category:" Chinese",
        location: "Athwa",
      },
      {
        image: "/images/chinese6.webp",
        resName: "Hot Wok",
        category:" Chinese",
        location: "Katargam",
      },
      {
        image: "/images/chinese7.jpg",
        resName: "Asian Bowl",
        category:" Chinese",
        location: "Mota Varachha",
      },
      {
        image: "/images/chinese8.webp",
        resName: "China Express",
        category:" Chinese",
        location: "Udhna",
      },
    ],
    coffee: [
      {
        image: "/images/coffee1.webp",
        resName: "Coffee King",
        category:" Coffee",
        location: "Vesu",
      },
      {
        image: "/images/coffee2.avif",
        resName: "Meraki Cafe",
        category:" Coffee",
        location: "Piplod",
      },
      {
        image: "/images/coffee3.webp",
        resName: "40 Feet Coffee",
        category:" Coffee",
        location: "Adajan",
      },
      {
        image: "/images/coffee4.webp",
        resName: "Coffee Culture",
        category:" Coffee",
        location: "Citylight",
      },
      {
        image: "/images/coffee5.webp",
        resName: "Tea Villa Cafe",
        category:" Coffee",
        location: "Athwa",
      },
      {
        image: "/images/coffee6.jpg",
        resName: "Cafe De Meet",
        category:" Coffee",
        location: "Katargam",
      },
      {
        image: "/images/coffee7.jpg",
        resName: "The Coffee House",
        category:" Coffee",
        location: "Mota Varachha",
      },
      {
        image: "/images/coffee8.jpg",
        resName: "Urban Cafe",
        category:" Coffee",
        location: "Udhna",
      },
    ],

    punjabi: [
      {
        image: "/images/punjabi1.webp",
        resName: "Sasumaa Punjabi",
        category:" Punjabi",
        location: "Vesu",
      },
      {
        image: "/images/punjabi2.webp",
        resName: "Purohit Punjabi",
        category:" Punjabi",
        location: "Piplod",
      },
      {
        image: "/images/punjabi3.webp",
        resName: "Punjab Grill",
        category:" Punjabi",
        location: "Adajan",
      },
      {
        image: "/images/punjabi4.webp",
        resName: "Amritsari Kulcha",
        category:" Punjabi",
        location: "Citylight",
      },
      {
        image: "/images/punjabi5.jpg",
        resName: "The Yellow Chilli",
        category:" Punjabi",
        location: "Athwa",
      },
      {
        image: "/images/punjabi6.jpg",
        resName: "Desi Tadka",
        category:" Punjabi",
        location: "Katargam",
      },
      {
        image: "/images/punjabi7.jpg",
        resName: "Punjabi Zaika",
        category:" Punjabi",
        location: "Mota Varachha",
      },
      {
        image: "/images/punjabi8.jpg",
        resName: "Tandoori Nights",
        category:" Punjabi",
        location: "Udhna",
      },
    ],
    italian: [
      {
        image: "/images/italian1.webp",
        resName: "La Pino'z Pizza",
        category:" Italian",
        location: "Vesu",
      },
      {
        image: "/images/italian2.webp",
        resName: "Leonardo Italian",
        category:" Italian",
        location: "Piplod",
      },
      {
        image: "/images/italian3.webp",
        resName: "Olive Garden Cafe",
        category:" Italian",
        location: "Adajan",
      },
      {
        image: "/images/italian4.webp",
        resName: "Pizza Burst",
        category:" Italian",
        location: "Citylight",
      },
      {
        image: "/images/italian5.webp",
        resName: "The Pasta House",
        category:" Italian",
        location: "Athwa",
      },
      {
        image: "/images/italian6.webp",
        resName: "Cheese & Crust",
        category:" Italian",
        location: "Katargam",
      },
      {
        image: "/images/italian7.webp",
        resName: "Italian Corner",
        category:" Italian",
        location: "Mota Varachha",
      },
      {
        image: "/images/italian8.webp",
        resName: "Pizza Republic",
        category:" Italian",
        location: "Udhna",
      },
    ],

    "south-indian": [
      {
        image: "/images/south1.webp",
        resName: "Madras Cafe",
        category:" South-Indian",
        location: "Vesu",
      },
      {
        image: "/images/south2.webp",
        resName: "Dosa Plaza",
        category:" South-Indian",
        location: "Piplod",
      },
      {
        image: "/images/south3.webp",
        resName: "Anna's Kitchen",
        category:" South-Indian",
        location: "Adajan",
      },
      {
        image: "/images/south4.webp",
        resName: "Udupi Restaurant",
        category:" South-Indian",
        location: "Citylight",
      },
      {
        image: "/images/south5.webp",
        resName: "Sambar House",
        category:" South-Indian",
        location: "Athwa",
      },
      {
        image: "/images/south6.jpg",
        resName: "South Spice",
        category:" South-Indian",
        location: "Katargam",
      },
      {
        image: "/images/south7.jpg",
        resName: "Dosa Delight",
        category:" South-Indian",
        location: "Mota Varachha",
      },
      {
        image: "/images/south8.avif",
        resName: "Idli Express",
        category:" South-Indian",
        location: "Udhna",
      },
    ],
    desserts: [
      {
        image: "/images/dessert1.webp",
        resName: "The Dessert Heaven",
        category:" Desserts",
        location: "Vesu",
      },
      {
        image: "/images/dessert2.webp",
        resName: "Belgian Waffle Co.",
        category:" Desserts",
        location: "Piplod",
      },
      {
        image: "/images/dessert3.webp",
        resName: "Frozen Bottle",
        category:" Desserts",
        location: "Adajan",
      },
      {
        image: "/images/dessert4.webp",
        resName: "Cream Stone",
        category:" Desserts",
        location: "Citylight",
      },
      {
        image: "/images/dessert5.webp",
        resName: "The Bros Creamery",
        category:" Desserts",
        location: "Athwa",
      },
      {
        image: "/images/dessert6.webp",
        resName: "Havmor Ice Cream",
        category:" Desserts",
        location: "Katargam",
      },
      {
        image: "/images/dessert7.webp",
        resName: "Sweet Tooth",
        category:" Desserts",
        location: "Mota Varachha",
      },
      {
        image: "/images/dessert8.webp",
        resName: "Dessert Factory",
        category:" Desserts",
        location: "Udhna",
      },
    ],

    "gujarati-thali": [
      {
        image: "/images/guj1.webp",
        resName: "Sasumaa Gujarati Thali",
        category:" Gujarati-Thali",
        location: "Vesu",
      },
      {
        image: "/images/guj2.webp",
        resName: "Rajdhani Thali",
        category:" Gujarati-Thali",
        location: "Piplod",
      },
      {
        image: "/images/guj3.webp",
        resName: "Kathiyawadi King",
        category:" Gujarati-Thali",
        location: "Adajan",
      },
      {
        image: "/images/guj4.webp",
        resName: "Shreeji Dining Hall",
        category:" Gujarati-Thali",
        location: "Citylight",
      },
      {
        image: "/images/guj5.webp",
        resName: "Gordhan Thal",
        category:" Gujarati-Thali",
        location: "Athwa",
      },
      {
        image: "/images/guj6.webp",
        resName: "Jay Jalaram Thali",
        category:" Gujarati-Thali",
        location: "Katargam",
      },
      {
        image: "/images/guj7.jpg",
        resName: "Kathiyawadi Rasoi",
        category:" Gujarati-Thali",
        location: "Mota Varachha",
      },
      {
        image: "/images/guj8.jpg",
        resName: "Gujarati Kitchen",
        category:" Gujarati-Thali",
        location: "Udhna",
      },
    ],
    maxican: [
      {
        image: "/images/maxican1.webp",
        resName: "Taco Bell",
        category:" Maxican",
        location: "Vesu",
      },
      {
        image: "/images/maxican2.webp",
        resName: "Mexican Fiesta",
        category:" Maxican",
        location: "Piplod",
      },
      {
        image: "/images/maxican3.webp",
        resName: "Burrito House",
        category:" Maxican",
        location: "Adajan",
      },
      {
        image: "/images/maxican4.webp",
        resName: "Taco Town",
        category:" Maxican",
        location: "Citylight",
      },
      {
        image: "/images/maxican5.webp",
        resName: "Nacho Corner",
        category:" Maxican",
        location: "Athwa",
      },
      {
        image: "/images/maxican6.webp",
        resName: "Mex Grill",
        category:" Maxican",
        location: "Katargam",
      },
      {
        image: "/images/maxican7.webp",
        resName: "Burrito Express",
        category:" Maxican",
        location: "Mota Varachha",
      },
      {
        image: "/images/maxican8.jpg",
        resName: "Taco Hub",
        category:" Maxican",
        location: "Udhna",
      },
    ],

    "north-indian": [
      {
        image: "/images/north1.webp",
        resName: "Barbeque Nation",
        category:" North-Indian",
        location: "Vesu",
      },
      {
        image: "/images/north2.webp",
        resName: "The Yellow Chilli",
        category:" North-Indian",
        location: "Piplod",
      },
      {
        image: "/images/north3.webp",
        resName: "Purohit Restaurant",
        category:" North-Indian",
        location: "Adajan",
      },
      {
        image: "/images/north4.webp",
        resName: "Spice Villa",
        category:" North-Indian",
        location: "Citylight",
      },
      {
        image: "/images/north5.webp",
        resName: "Royal Punjab",
        category:" North-Indian",
        location: "Athwa",
      },
      {
        image: "/images/north6.webp",
        resName: "Tandoor Palace",
        category:" North-Indian",
        location: "Katargam",
      },
      {
        image: "/images/north7.webp",
        resName: "Desi Darbar",
        category:" North-Indian",
        location: "Mota Varachha",
      },
      {
        image: "/images/north8.webp",
        resName: "Mughal Treat",
        category:" North-Indian",
        location: "Udhna",
      },
    ],
  };

  if (categoryImages[category]) {
    images.forEach((img, index) => {
      const item = categoryImages[category][index];

      if (item) {
        img.src = item.image;
        names[index].textContent = item.resName;
        categories[index].textContent = item.category;
        locations[index].textContent = item.location;
        ratings[index].textContent = item.rating;
      }
    });
  }
}
