let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".resetbtn");
let newbt = document.querySelector(".newbtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");



let turn0 = true;

const winpatterns = [
[0, 1, 2],
[0, 3, 6],
[0, 4, 8],
[1, 4, 7],
[2, 5, 8],
[2, 4, 6],
[3, 4, 5],
[6, 7, 8],
];

const resetbtn = () => {
  turn0 = true;
  enableboxes();
  msgContainer.classList.add("hide");
};


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0)
    {
      box.innerText="0";
      turn0 = false;
    }
    else
    {
      box.innerText="x";
      turn0 = true;
    }
    box.disabled = "true";

    checkwinner();
  });
});

const disableboxes = () => {
  for (let box of boxes){
  box.disabled = true;
}
};

const enableboxes = () => {
  for (let box of boxes){
  box.disabled = false;
  box.innerText = "";
}
};

const Showwinner = (winner) => {
  msg.innerText = `Congratulation,  winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableboxes();
}

const checkwinner = () => {
  for (let pattern of winpatterns) {
      let pos1val= boxes[pattern[0]].innerText;
      let pos2val= boxes[pattern[1]].innerText;
      let pos3val= boxes[pattern[2]].innerText;

  if(pos1val != "" && pos2val != "" && pos3val != "") {
    if(pos1val === pos2val && pos2val === pos3val) {
      console.log("winner", pos1val);
      Showwinner(pos1val);
    }
  }
  }

};
newbt.addEventListener("click", resetbtn);
reset.addEventListener("click", resetbtn);