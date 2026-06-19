var productName = document.getElementById("productName"); // input getter
var productPrice = document.getElementById("productPrice"); //input getter
var productCategory = document.getElementById("productCategory"); //input getter
var ProductDescription = document.getElementById("productDescription"); //input getter
var productImage = document.getElementById("productImage");

if(localStorage.getItem("")!= null){
  productList=  JSON.parse(localStorage.getItem(""));

  display();
};


// storge data in browser
localStorage.setItem("userName", "Ahmed");
localStorage.setItem("them", "dark");
sessionStorage.setItem("userAge", "18");
console.log(typeof localStorage);
console.log(typeof sessionStorage);

var productList = [
  {
    name: "iphone",
    price: 50000,
    category: "Mobil",
    description:
      "The Lastest Iphone with adevensed Features and improved camera system",
    image: "./image/elegant-smartphone-composition.jpg",
  },

  {
    name: "macbook",
    price: 40000,
    category: "laptop",
    description: "Powerful laptop for developers and designers",
    image: "./image/pexels-yankrukov-5793947.jpg",
  },
  {
    name: "samsung s24",
    price: 40000,
    category: "Mobile",
    description:
      "Samsung phone with powerful performance and high quality camera",
    image: "",
  },
];


//add product
function addProduct() {
  var products = {
    name: productName.value,
    price: productPrice.value,
    category: productCategory.value,
    description: ProductDescription.value,
  };

  productList.push(products);
  //localStorage //JSON
localStorage.setItem("productArray", JSON.stringify(productList));
var result = JSON.stringify(productList);
console.log(result);
  console.log(productList);
  //call displayProduct
  displayProduct();
  //call clearInput
  clearInput();
}

function displayProduct() {
  var box = "";
  for (i = 0; i < productList.length; i++) {
    box += ` <div class="col-lg-4 mt-5">
          <div class="card" >
         <img src=" ${productList[i].image}" id="productImage" alt="iphone 16 product">
         <div class="badge">
        <span class="badge text-bg-primary">
       Mobile
      </span>
    </div>
  <div class="card-body">
    <h5 class="card-title">${productList[i].name} </h5>
    <p class="card-text">
${productList[i].description}
    </p>
     <div class=" d-flex justify-content-between aline-item-center ">
      <div class="price">
        <span class="text-primary fw-bold mt-5">
          ${productList[i].price}
      </span>
      </div>
      <div class="d-flex gap-0">
       <button onclick="deleteProduct(${i})"      class=" btn btn-outline-danger rounded-end-0 ">
          <i class="fa-regular fa-trash-can"></i>
       </button>
       <button class="btn btn-outline-warning rounded-start-0">
        <i class="fa-solid fa-pen"></i>
       </button>
      </div>

     </div>
  </div>
</div>

        </div>





  `;
  }
  document.getElementById("rowData").innerHTML = box;
}

function clearInput() {
  productName.value = ""; // Setter
  productPrice.value = ""; // Setter
  productCategory.value = ""; // Setter
  ProductDescription.value = ""; //setter
}

//deletedProduct
 function deleteProduct(index){
  productList.splice(index, 1);

  localStorage.setItem(
    "productArray",
    JSON.stringify(productList)
  );

  displayProduct();

 }
