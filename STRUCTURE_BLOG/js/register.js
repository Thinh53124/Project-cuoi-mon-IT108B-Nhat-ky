const usersData = JSON.parse(localStorage.getItem("usersData")) || [];
// const admins = [
//   {id:0,firstName:"Tran",lastName:"Quan", email:"quandan123vpp007@gmail.com", password:"123vpp007"}
// ]
// localStorage.setItem("admins",JSON.stringify(admins))
const admins = JSON.parse(localStorage.getItem("admins")) || [];
const firstNameInp = document.getElementById("input-first-name");
const lastNameInp = document.getElementById("input-last-name");
const emailInp = document.getElementById("input-email");
const passwordInp = document.getElementById("input-password");
const confirmPasswordInp = document.getElementById("input-confirm-password");

function showErrorFirstName(error, display) {
  document.querySelector(".error-first-name").style.display = display;
  document.querySelector(".error-first-name").textContent = error;
}
function showErrorLastName(error, display) {
  document.querySelector(".error-last-name").style.display = display;
  document.querySelector(".error-last-name").textContent = error;
}

function showErrorEmail(error, display) {
  document.querySelector(".error-email").style.display = display;
  document.querySelector(".error-email").textContent = error;
}

function showErrorPassword(error, display) {
  document.querySelector(".error-password").style.display = display;
  document.querySelector(".error-password").textContent = error;
}

function showErrorConfirm(error, display) {
  document.querySelector(".error-confirm").style.display = display;
  document.querySelector(".error-confirm").textContent = error;
}

function validateEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

function createId() {
  if (usersData.length === 0) {
    return 1; // Nếu mảng rỗng thì bắt đầu từ 1
  }
  // Lấy id của phần tử cuối cùng trong mảng
  const lastId = usersData[usersData.length - 1].id;
  return lastId + 1;
}

function register(e) {
  e.preventDefault();
  const firstName = firstNameInp.value.trim();
  const lastName = lastNameInp.value.trim();
  const email = emailInp.value.trim();
  const password = passwordInp.value.trim();
  const confirmPassword = confirmPasswordInp.value.trim();
  let found = usersData.find((val) => {
    return val.email == email;
  });
  let adm = admins.find((val) => {
    return val.email == email;
  });
  if (firstName.length == 0) {
    showErrorFirstName("First name cant be empty", "block");
  } else {
    showErrorFirstName("", "none");
  }
  if (lastName.length == 0) {
    showErrorLastName("Last name cant be empty", "block");
  } else {
    showErrorLastName("", "none");
  }

  if (email.length == 0) {
    showErrorEmail("Email cant be empty", "block");
  } else if (!validateEmail(email)) {
    showErrorEmail("Incorrect email format", "block");
  } else if (found || adm) {
    showErrorEmail("Email already exists", "block");
  } else {
    showErrorEmail("", "none");
  }

  if (password.length == 0) {
    showErrorPassword("Password cant be empty", "block");
  } else if (password.length < 6) {
    showErrorPassword("The password must have at least 6 characters", "block");
  } else {
    showErrorPassword("", "none");
  }

  if (confirmPassword == 0) {
    showErrorConfirm("Cant be empty", "block");
  } else if (confirmPassword !== password) {
    showErrorConfirm("Does not match", "block");
  } else {
    showErrorConfirm("", "none");
  }

  if (
    firstName.length > 0 &&
    lastName.length > 0 &&
    email.length > 0 &&
    validateEmail(email) &&
    password.length >= 6 &&
    confirmPassword === password &&
    confirmPassword.length >= 6 &&
    !found &&
    !adm
  ) {
    let user = {
      id: createId(),
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
      status: true,
    };
    usersData.push(user);
    localStorage.setItem("usersData", JSON.stringify(usersData));
    window.location.href = "login.html";
  }
}
