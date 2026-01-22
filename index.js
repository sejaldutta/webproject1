const buttons=document.querySelectorAll('.button');
const body=document.querySelector('body');
buttons.forEach(function(button){
    console.log(button);
    button.addEventListener('click',function(event){
        console.log(event);
        console.log(event.target);
        if(event.target.id==="grey"){
            body.style.backgroundColor=event.target.id;
        }
        if(event.target.id==="white"){
            body.style.backgroundColor= "rgb(245, 222, 179)";
        }
        if(event.target.id==="blue"){
            body.style.backgroundColor= "rgb(0, 0, 255)";
        }
        if(event.target.id==="yellow"){
            body.style.backgroundColor= "rgb(255, 255, 0)";
        }
    });
});  