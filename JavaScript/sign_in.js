const signIn = document.getElementsByClassName("btn-signin")[0];

signIn.addEventListener("click", (e)=> {
  e.defaultPrevented;
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let comfirmPassword = document.getElementById("comfirmPassword").value;


 // delete old error and make new
    document.getElementsByClassName("userError")[0].textContent = "";
    document.getElementsByClassName("passError")[0].textContent = "";
    document.getElementsByClassName("cPassError")[0].textContent = "";

  if (!username) {
    document.getElementsByClassName("userError")[0].textContent = "Enter Your Username";

  } if (!password) {
    document.getElementsByClassName("passError")[0].textContent = "Enter Your Password";

  } if (!comfirmPassword) {
    document.getElementsByClassName("cPassError")[0].textContent = "Enter Your Comfirm Password";

    return;
  }



  //================check comfirm password================
  if (comfirmPassword !== password) {
    document.getElementsByClassName("cPassError")[0].textContent = "Wrong Comfirm Password!";

    return;
  }


  // ====================Local Storage==========
  localStorage.setItem("Username", username);
  localStorage.setItem("Password", password);
  localStorage.setItem("Comfirm Password", password);


  alert("Successuful");
  window.location.href = "../index.html";
}); 