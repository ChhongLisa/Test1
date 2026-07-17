

// ==============loop idex  order============

// let btnOrders = document.getElementsByClassName("fa-plus");
// let popups = document.getElementsByClassName("popup");
// let closes = document.getElementsByClassName("fa-xmark");
// let pays = document.getElementsByClassName("order");
// let qrs = document.getElementsByClassName("qr");
// let finishedBtns = document.getElementsByClassName("finished");

// open popup
// for (let i = 0; i < btnOrders.length; i++) {
//     btnOrders[i].addEventListener("click", () => {

//         // hide popup all
//         for (let j = 0; j < popups.length; j++) {
//             popups[j].style.display = "none";
//         }

//         // show popup
//         popups[i].style.display = "block";
//     });
// }

// // close popup (X)
// for (let i = 0; i < closes.length; i++) {
//     closes[i].addEventListener("click", () => {
//         popups[i].style.display = "none";
//     });
// }

// // click Pay → show QR
// for (let i = 0; i < pays.length; i++) {
//     pays[i].addEventListener("click", () => {
//         popups[i].style.display = "none";
//         qrs[i].style.display = "block";
//     });
// }

// // ចុច Finished → បិទ QR
// for (let i = 0; i < finishedBtns.length; i++) {
//     finishedBtns[i].addEventListener("click", () => {
//         qrs[i].style.display = "none";
//     });
// }


// =========Alert input money on Banlance=======

let btnTopUp = document.getElementsByClassName("fa-upload")[0];
let okay = document.getElementsByClassName("okay")[0];
let money = document.getElementsByClassName("money")[0];

btnTopUp.addEventListener("click", () => {
    document.getElementsByClassName("inputMoney")[0].style.display = "block";
});

okay.addEventListener("click", (e) => {
    e.defaultPrevented;
    let newMoney = parseFloat(money.value) || 0; //parseFloat: convert string to number

    //get old money (default 0 if none)
    let oldMoney = parseFloat(localStorage.getItem("money")) || 0;

    //add together
    let total = oldMoney + newMoney;

    //save back
    localStorage.setItem("money", total);

    //display
    document.getElementsByClassName("getMoney")[0].textContent = "$" + total.toFixed(2);

    document.getElementsByClassName("inputMoney")[0].style.display = "none";

    // optional: clear input
    money.value = "";
});





window.onload = ()=>{
    let savedMoney = (localStorage.getItem("money")) ||0;

    document.getElementsByClassName("getMoney")[0].textContent = "$" + savedMoney.toFixed(2);
};

