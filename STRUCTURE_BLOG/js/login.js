const usersData = JSON.parse(localStorage.getItem("usersData")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];



const emailInp = document.getElementById("input-email");
const passwordInp = document.getElementById("current-password");

function showErrorEmail(error, display) {
  document.querySelector(".error-email").style.display = display;
  document.querySelector(".error-email").textContent = error;
}

function showErrorPassword(error, display) {
  document.querySelector(".error-password").style.display = display;
  document.querySelector(".error-password").textContent = error;
}

function validateEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

function login(e) {
  e.preventDefault();
  const email = emailInp.value.trim();
  const password = passwordInp.value.trim();
  let index = usersData.findIndex((val) => {
    return val.email == email;
  });
  // let adminEmail = admins.findIndex((val)=>{return val.email == email;})
  // let adm = admins.findIndex((val) => {
  //   return val.email == email;
  // });
  if (email.length == 0) {
    showErrorEmail("Email cant be empty", "block");
  } else if (!validateEmail(email)) {
    showErrorEmail("Incorrect email format", "block");
  } else if (index == -1) {
    showErrorEmail("Incorrect email", "block");
  } else {
    showErrorEmail("", "none");
  }

  if (password.length == 0) {
    showErrorPassword("Password cant be empty", "block");
  } else if (index==-1|| password != usersData[index].password ) {
    showErrorPassword("Incorrect password", "block");
  } else {
    showErrorPassword("", "none");
  }

  if (
    index != -1 &&
    email.length > 0 &&
    validateEmail(email) &&
    password.length > 0 &&
    usersData[index].email==email &&
    usersData[index].password==password
  ) { 
  //   if (admins[adm].email==email && admins[adm].password==password) {
  //     let admin = {id:admins[adm].id, firstName:admins[adm].firstName, lastName:admins[adm].lastName, email:admins[adm].email, password:admins[adm].password,}
  //     currentUser.push(admin)
  //     localStorage.setItem("currentUser",JSON.stringify(currentUser))
  //     window.location.href = "home-page.html"
    // }else{
      let user = {id:usersData[index].id, firstName:usersData[index].firstName, lastName:usersData[index].lastName, email:usersData[index].email, password:usersData[index].password,}
      currentUser.push(user)
      localStorage.setItem("currentUser",JSON.stringify(currentUser))
      window.location.href = "home-page.html"
    }

    
    
  // }
}
