const login = document.getElementsByClassName("btn-login")[0];

login.addEventListener("click", (e)=> {
  e.defaultPrevented;

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  
  // ===============Get Data form Local Storage==========
  let userName = localStorage.getItem("Username");
  let passWord = localStorage.getItem("Password");


  //==========check username and passoword=========

  if(username === userName && password === passWord){
    window.location.href = "../HTML/dashboard.html";
  }else{
    document.getElementsByClassName("userError")[0].textContent="Wrong Username";
    document.getElementsByClassName("passError")[0].textContent="Wrong Password";
  }
}); 