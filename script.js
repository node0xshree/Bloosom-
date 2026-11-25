let createBtn =document.querySelector(".create");
 
let closeBtn =document.querySelector("#close");

let formBox =document.querySelector(".form-box");

let form =document.querySelector ("form");
 
let container =document.querySelector(".container");

let flowerArr =[
    {
        flowerName:"Rose" ,
        flowerPrice:"2345",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQazqNI0m77-obFTGxL0pcWp6ZX4cmT1wT9irDYbFQTCw&s=10"
    },

    {
        flowerName:"lily" ,
        flowerPrice:"65465",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNmVTRyrhImHf3S_mY95visuaIFoevkfLrmJlSVu4fiA&s=10"
    },
    
    {
        flowerName:"tulip" ,
        flowerPrice:"45654",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUVimHj00HsYA7jREN7Rj-OXmpo3gUBiLVg81utVyRDA&s=10"
    },
    
    {
        flowerName:"lotus" ,
        flowerPrice:"89456",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHo9_v6Ymvhn7MZA_nfHZsRBGNXbXjXMcAcG9_5IgPdA&s=10"
    },
    
    {
        flowerName:"hibiscus" ,
        flowerPrice:"56321",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-99fJnnG0AYa-0_Zdm_2XsyAZDE_JeOXNjPvyitKcpQ&s=10"
    },
    
    {  
        flowerName:"cherrybloosom" ,
        flowerPrice:"899776",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKQuEcoZnxqvozfPmGidrNWhnKNITwlKQUaWtykwlhSw&s=10"
    },
    
    {
        flowerName:"sunflower" ,
        flowerPrice:"123114",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpmPVmwxF1VfKO-Pc6QvVHOSoebGwtwGJfbXR4OJuoGw&s=10"
    },
    
    {
        flowerName:"magnolia" ,
        flowerPrice:"879995",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUl6mLhYSk2PvQ89awi4RTH28vlb9yXcDY9a1mXvGSPg&s=10"
    },
    
    {
        flowerName:"jasmine" ,
        flowerPrice:"89763",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbHLZDirDYq3SgW-9Voi9rhx290Js2uUu0wZgda6pG_A&s=10"
    },
    {
        flowerName:"blue-bells" ,
        flowerPrice:"2008",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ijCrsCRfJ9qGME8JDMCkqR4XrCrOK9ZxHygHL-dRow&s=10"
    },
    {
        flowerName:"Dafodil" ,
        flowerPrice:"2345",
        flowerImage:"https://images.unsplash.com/photo-1580551844010-58a0a669be6e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        flowerName:"Cosmos" ,
        flowerPrice:"2345",
        flowerImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ13MlsEZ-tpT40p80xXXwYznZIQM04PpXLyvWCdroQaw&s=10"
    }
    
];

let isUpdateClicked =null;

let renderUI =()=>{
    container.innerHTML =" ";

    flowerArr.forEach((val,index) => {
        container.innerHTML += `  <div class="card">

      <div class="img">
        <img src="${val.flowerImage}" alt="Product Image">
      </div>

      <div class="flower-details">
        <h2>${val.flowerName}</h2>
        <p class="price">$${val.flowerPrice}</p>
      </div>

      <div class="actions">
        <button onClick="updateflower(${index})" class="update">Update</button>
        <button onClick="delFn(${index})" class="delete">Delete</button>
      </div>
    
    </div>`
    });
};

renderUI();

form.addEventListener("submit",(e) =>{
    e.preventDefault();

    let flowerName = form[0].value;
    let flowerPrice = form[1].value;
    let flowerImage = form[2].value;


if (!flowerImage || !flowerName || !flowerPrice) {
    alert("all fields are required");
    return;
    
  }

  let flowerObj ={
      flowerName,
     flowerPrice,
      flowerImage,
  };

  if( isUpdateClicked !==null){
    flowerArr[isUpdateClicked] = flowerObj;
    isUpdateClicked =null;
  }
  else{
    flowerArr.push(flowerObj);
  }

  renderUI();

  form.reset();
   
  formBox.style.display ="none";
});
createBtn.addEventListener("click", () => {
  formBox.style.display = "flex";
});
closeBtn.addEventListener("click", () => {
  formBox.style.display = "none";
  
 });  


let updateflower = (index) => {
  let selectedflower= flowerArr[index];

 isUpdateClicked =index;

  form[0].value = selectedflower.flowerName;
  form[1].value = selectedflower.flowerPrice;
  form[2].value = selectedflower.flowerImage;
  
  formBox.style.display="flex";
  
  
  
  
};
let delFn=(index) => {
  flowerArr.splice( index ,1);
  console.log(flowerArr);

  renderUI();
};

 

window.updateflower = updateflower;
window.delFn = delFn;
