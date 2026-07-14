const laptops = [

{
    company:"HP",
    processor:"i5",
    storage:"512",
    price:55000,
    rating:4.5,
    image:"https://cpimg.tistatic.com/09602747/b/4/HP-Laptops.jpg"
},

{
    company:"Dell",
    processor:"i7",
    storage:"1TB",
    price:78000,
    rating:4.8,
    image:"https://5.imimg.com/data5/DS/EU/MY-38697753/dell-laptops.jpeg"
},

{
    company:"Lenovo",
    processor:"i3",
    storage:"256",
    price:42000,
    rating:4.2,
    image:"https://m.media-amazon.com/images/I/71Q6JmLZE7L._AC_UF1000,1000_QL80_.jpg"
},

{
    company:"ASUS",
    processor:"i5",
    storage:"512",
    price:60000,
    rating:4.6,
    image:"https://tiimg.tistatic.com/fp/1/007/687/light-weight-slim-asus-laptop-with-long-battery-backup-716.jpg"
},

{
    company:"Acer",
    processor:"i7",
    storage:"1TB",
    price:72000,
    rating:4.7,
    image:"https://tiimg.tistatic.com/fp/1/007/687/light-weight-slim-asus-laptop-with-long-battery-backup-716.jpg"
},

{
    company:"HP",
    processor:"i3",
    storage:"256",
    price:39000,
    rating:4.1,
    image:"https://cpimg.tistatic.com/09602747/b/4/HP-Laptops.jpg"
},

{
    company:"Dell",
    processor:"i5",
    storage:"512",
    price:58000,
    rating:4.4,
    image:"https://5.imimg.com/data5/DS/EU/MY-38697753/dell-laptops.jpeg"
},

{
    company:"Lenovo",
    processor:"i7",
    storage:"1TB",
    price:75000,
    rating:4.9,
    image:"https://m.media-amazon.com/images/I/71Q6JmLZE7L._AC_UF1000,1000_QL80_.jpg"
},
{
    
    company:"Lenovo",
    processor:"i7",
    storage:"512GB",
    price:75000,
    rating:4.9,
    image:"https://m.media-amazon.com/images/I/71Q6JmLZE7L._AC_UF1000,1000_QL80_.jpg"
}

];

displayProducts(laptops);

document.getElementById("companyFilter").addEventListener("change",filterProducts);
document.getElementById("processorFilter").addEventListener("change",filterProducts);
document.getElementById("storageFilter").addEventListener("change",filterProducts);
document.getElementById("sortFilter").addEventListener("change",filterProducts);

function filterProducts(){

    let company=document.getElementById("companyFilter").value;
    let processor=document.getElementById("processorFilter").value;
    let storage=document.getElementById("storageFilter").value;
    let sort=document.getElementById("sortFilter").value;

    let filtered=laptops.filter(item=>{

        return (company==="all" || item.company===company) &&
               (processor==="all" || item.processor===processor) &&
               (storage==="all" || item.storage===storage);

    });

    if(sort==="low"){
        filtered.sort((a,b)=>a.price-b.price);
    }

    if(sort==="high"){
        filtered.sort((a,b)=>b.price-a.price);
    }

    if(sort==="rating"){
        filtered.sort((a,b)=>b.rating-a.rating);
    }

    displayProducts(filtered);

}

function displayProducts(data){

    let container=document.getElementById("products");

    container.innerHTML="";

    data.forEach(item=>{

        container.innerHTML+=`

        <div class="card">

            <img src="${item.image}" alt="${item.company}">

            <div class="card-content">

                <h2>${item.company}</h2>

                <p><strong>Processor:</strong> ${item.processor}</p>

                <p><strong>Storage:</strong> ${item.storage}</p>

                <p class="price">₹${item.price}</p>

                <p class="rating">⭐ ${item.rating}</p>

                <button>View Details</button>

            </div>

        </div>

        `;

    });

}



