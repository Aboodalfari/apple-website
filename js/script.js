var container = document.querySelector('.container'),
image = document.querySelector('.imgae_Content');

function changeImage(Apple){
    image.src= Apple;
    image.style.transition =' 0.2s';
}

function changeColor(Color){
container.style.background= Color;
container.style.transition =' 0.2s';
}
   
   document.getElementById("span").addEventListener("click" , function(){
     console.log("Activetion");
     document.getElementById("ul").classList.toggle("active");
  



});

for (const element of document.getElementsByTagName("li")) {
    element.addEventListener("click" , function(){
        document.getElementById("ul").classList.remove("active");
            
         })   
}