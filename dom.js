var user = [
    {
       username:"ritik",
       description:"I am a web developer",
       image:"https://images.unsplash.com/photo-1759675505715-fb7378b4660d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
       

    },
    {
        username:"john",
        description:"I am a web designer",
        image:"https://plus.unsplash.com/premium_photo-1756926021582-84f0fbf163c7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI1fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    }
    
]
var container = document.querySelector(".container2");
var form = document.querySelector("#form");
display();

function display(){
    var sum = "";
    user.forEach(function(ele,index){
        sum += `<div class="user">
         
        <img src="${ele.image}" alt="User Image" id="userImage">
        <h1>${ele.username}</h1>
        <p>${ele.description}</p>
        <button class="submit-btn" data-index="${index}">Submit</button>
      </div>
      `;
    });
    container.innerHTML = sum;
}

var namevalue = document.getElementById("username");
var descriptionvalue = document.getElementById("description");
var imgvalue = document.getElementById("image");
form.addEventListener("submit",function(event){
    event.preventDefault();
    
    var name = namevalue.value;
    var description = descriptionvalue.value;
    var img = imgvalue.value;

    var obj = {
        username:name,
        description:description,
        image:img,
    }
    user.push(obj);
    console.log(user);
    display()
    form.reset();
    
});


