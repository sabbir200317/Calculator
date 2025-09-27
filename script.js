console.log("Running")

let text="";

let buttons= document.querySelectorAll(`.btn`);

Array.from(buttons).forEach((btn) => {
    btn.addEventListener(`click`,(e)=>{

    try {
          if (e.target.innerHTML=="="){
              text=eval(text)
              document.querySelector(".inp").value=text;
           }
          else if(e.target.innerHTML=="c"){
              text=""
             document.querySelector(".inp").value=text;
           }

          else{
             console.log(e.target)
             text= text + e.target.innerHTML
             document.querySelector(".inp").value=text;
           }
       } 

    catch (error){
            alert("Invalid data")
      }




        // if (e.target.innerHTML=="="){
        //     text=eval(text)
        //     document.querySelector(".inp").value=text;
        // }

        // else if(e.target.innerHTML=="c"){
        //     text=""
        //     document.querySelector(".inp").value=text;
        // }

        // else{
        //     console.log(e.target)
        //     text= text + e.target.innerHTML
        //     document.querySelector(".inp").value=text;
        // }
    })
});

