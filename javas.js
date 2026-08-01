let boxes=document.querySelectorAll(".class1")
let resetbutton  =document.getElementById("resetbutton")
let winnerMessage=document.getElementById("winnerMessage")
let element = document.getElementById("id1")
let div=document.getElementById("id4")
let startgame=document.getElementById("startbutton")
let isDraw=true
let isWinner=false
let count=0
const winningPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [3,5,8],
    [0,4,8],
    [3,4,6]
]
console.log(boxes)
let current="O";
boxes.forEach((box)=>{
    console.log(box)
    box.addEventListener("click",()=>{
        count=count+1
        if(current=="O" || current==""){
            current="X"

            
        }else{
            current="O"
        }
        box.innerText=current
        box.disabled = true
        checkWinner()
        boxes.forEach((box)=>{
            if (box.innerText =="" ){
                isDraw=false
                
                
            }
        

        })
        if (count === 9 && isWinner=== false){
            winnerMessage.innerText="DRAW MATCH"
            div.style.display="flex"




            

        }
        


    })
})
resetbutton.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.innerText=""
        box.disabled=false
        winnerMessage.innerText=""
        div.style.display="none"


        



    })
    current="O"
})
const checkWinner = () => {
    
    winningPatterns.forEach((pattern) => {
        pattern0 = boxes[pattern[0]].innerText
        pattern1 = boxes[pattern[1]].innerText
        pattern2 = boxes[pattern[2]].innerText
        if ((pattern0!="" && pattern1 != "") &&( pattern2 !="")){
            if (pattern0 == pattern1 && pattern1 == pattern2 ){
                div.style.display="flex"
                winnerMessage.innerText=`the winner is ${pattern0}`
                boxes.forEach((box)=>{
                    if(box.innerText===""){
                        box.disabled=true
                    }

                })
                isWinner=true
                 
            }
        }

    })

}
startbutton.addEventListener("click",()=>{
    div.style.display="none"
    boxes.forEach((box)=>{
        box.innerText=""
        box.disabled=false


    })
})


