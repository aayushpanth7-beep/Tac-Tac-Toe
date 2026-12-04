let btn = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#new-btn");

let click = "X";
let d = 0;

const winPattern = [
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];

btn.forEach((box) => {
 box.addEventListener("click", () => {
   if(click == "X"){click = "O";
    box.style.color = "#b04123";
       box.innerText = "X";
    }
   else{
         click = "X";
         box.style.color = "#23b041";
         box.innerText = "O";
     }
     box.disabled = "true";
     d++;
     checkWinner(d);
 })
})

const showWinner = (winner) => {
    msg.innerText = `Congratulation, Winner is ${winner}`;
    disabled();
}

const disabled = () => {
   for(let box of btn) {
    box.disabled = true;
   }
}

const checkWinner = (d) =>{
  for(let pattern of winPattern){
    let pos1Val = btn[pattern[0]].innerText;
  let pos2Val = btn[pattern[1]].innerText;
  let pos3Val = btn[pattern[2]].innerText;

  if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
    if(pos1Val === pos2Val && pos2Val === pos3Val){
        showWinner(pos1Val);
    }
     else if(d==9){msg.innerText = `Game is Draw`;}
  }
  }
 
}

resetBtn.addEventListener("click", () => {
    location.reload();
})

newBtn.addEventListener("click", () => {
    location.reload();
})
