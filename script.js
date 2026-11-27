
let createBtn = document.querySelector(".create");
let closeBtn = document.querySelector("#close");
let formBox = document.querySelector(".form-box");
let form = document.querySelector("form");
let container = document.querySelector(".container");

// 12 Default Flowers (Static Cards)
let flowerArr = [
    {
        flowerName: "Rose",
        flowerPrice: "2345",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQazqNI0m77-obFTGxL0pcWp6ZX4cmT1wT9irDYbFQTCw&s=10"
    },
    {
        flowerName: "lily",
        flowerPrice: "65465",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNmVTRyrhImHf3S_mY95visuaIFoevkfLrmJlSVu4fiA&s=10"
    },
    {
        flowerName: "tulip",
        flowerPrice: "45654",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUVimHj00HsYA7jREN7Rj-OXmpo3gUBiLVg81utVyRDA&s=10"
    },
    {
        flowerName: "lotus",
        flowerPrice: "89456",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHo9_v6Ymvhn7MZA_nfHZsRBGNXbXjXMcAcG9_5IgPdA&s=10"
    },
    {
        flowerName: "hibiscus",
        flowerPrice: "56321",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-99fJnnG0AYa-0_Zdm_2XsyAZDE_JeOXNjPvyitKcpQ&s=10"
    },
    {
        flowerName: "cherrybloosom",
        flowerPrice: "899776",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKQuEcoZnxqvozfPmGidrNWhnKNITwlKQUaWtykwlhSw&s=10"
    },
    {
        flowerName: "sunflower",
        flowerPrice: "123114",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpmPVmwxF1VfKO-Pc6QvVHOSoebGwtwGJfbXR4OJuoGw&s=10"
    },
    {
        flowerName: "magnolia",
        flowerPrice: "879995",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUl6mLhYSk2PvQ89awi4RTH28vlb9yXcDY9a1mXvGSPg&s=10"
    },
    {
        flowerName: "jasmine",
        flowerPrice: "89763",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbHLZDirDYq3SgW-9Voi9rhx290Js2uUu0wZgda6pG_A&s=10"
    },
    {
        flowerName: "blue-bells",
        flowerPrice: "2008",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ijCrsCRfJ9qGME8JDMCkqR4XrCrOK9ZxHygHL-dRow&s=10"
    },
    {
        flowerName: "Dafodil",
        flowerPrice: "2345",
        flowerImage: "https://images.unsplash.com/photo-1580551844010-58a0a669be6e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        flowerName: "Cosmos",
        flowerPrice: "2345",
        flowerImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ13MlsEZ-tpT40p80xXXwYznZIQM04PpXLyvWCdroQaw&s=10"
    }
];

// Get newly created flowers from LocalStorage
let newFlowerArr = JSON.parse(localStorage.getItem("newFlowers")) || [];

// Save newly created flowers
let storeData = () => {
    localStorage.setItem("newFlowers", JSON.stringify(newFlowerArr));
};

let isUpdateClicked = null;

// Render all flowers
let renderUI = () => {
    container.innerHTML = "";

    let allFlowers = [...flowerArr, ...newFlowerArr];

    allFlowers.forEach((val, index) => {
        container.innerHTML += `
        <div class="card">

            <div class="img">
                <img src="${val.flowerImage}" alt="Product Image">
            </div>

            <div class="flower-details">
                <h2>${val.flowerName}</h2>
                <p class="price">$${val.flowerPrice}</p>
            </div>

            <div class="actions">
                <button onclick="updateflower(${index})" class="update">Update</button>
                <button onclick="delFn(${index})" class="delete">Delete</button>
            </div>

        </div>`;
    });
};

// Initial rendering
renderUI();

// Form Submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let flowerName = form[0].value;
    let flowerPrice = form[1].value;
    let flowerImage = form[2].value;

    if (!flowerImage || !flowerName || !flowerPrice) {
        alert("All fields are required");
        return;
    }

    let flowerObj = {
        flowerName,
        flowerPrice,
        flowerImage
    };

    if (isUpdateClicked !== null) {
        newFlowerArr[isUpdateClicked] = flowerObj;
        isUpdateClicked = null;
    } else {
        newFlowerArr.push(flowerObj);
    }

    storeData();
    renderUI();

    form.reset();
    formBox.style.display = "none";
});

// Open Form
createBtn.addEventListener("click", () => {
    formBox.style.display = "flex";
});

// Close Form
closeBtn.addEventListener("click", () => {
    formBox.style.display = "none";
});

// Update Flower
let updateflower = (index) => {

    // Default flowers cannot be updated
    if (index < flowerArr.length) {
        alert("Default flowers cannot be updated!");
        return;
    }

    let newIndex = index - flowerArr.length;

    let selectedflower = newFlowerArr[newIndex];

    isUpdateClicked = newIndex;

    form[0].value = selectedflower.flowerName;
    form[1].value = selectedflower.flowerPrice;
    form[2].value = selectedflower.flowerImage;

    formBox.style.display = "flex";
};

// Delete Flower
let delFn = (index) => {

    // Default flowers cannot be deleted
    if (index < flowerArr.length) {
        alert("Default flowers cannot be deleted!");
        return;
    }

    let newIndex = index - flowerArr.length;

    newFlowerArr.splice(newIndex, 1);

    storeData();
    renderUI();
};

// Make functions available to inline HTML onclick
window.updateflower = updateflower;
window.delFn = delFn;
