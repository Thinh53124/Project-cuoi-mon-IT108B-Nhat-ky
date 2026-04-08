let posts = JSON.parse(localStorage.getItem("posts")) || [];
const categories = JSON.parse(localStorage.getItem("categories")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];
if(currentUser.length==0){
  window.location.href = "login.html";
}
function showErrorTitle(error, display) {
  document.querySelector(".error-title").style.display = display;
  document.querySelector(".error-title").textContent = error;
}
function showErrorStatus(error, display) {
  document.querySelector(".error-status").style.display = display;
  document.querySelector(".error-status").textContent = error;
}

function createId() {
  if (posts.length === 0) {
    return 1;
  }
  const lastId = posts[posts.length - 1].id;
  return lastId + 1;
}

function addArticle(e) {
  e.preventDefault();

  const title = document.getElementById("title-input").value.trim();
  const categoryId = Number(document.getElementById("category-input").value);
  const mood = document.getElementById("mood-option").value;
  const content = document.getElementById("textarea-input").value.trim();
  const file = document.getElementById("file-input").value;
  const now = new Date(Date.now())
  const selected = document.querySelector('input[name="status"]:checked');
  let found = posts.find((val) => {
    return val.title == title;
  });

  const date = `${now.getFullYear()} - ${now.getMonth()} - ${now.getDate()}`
  let status = null;
  if (selected) {
    showErrorStatus("", "none");
    status = selected.value;
  } else {
    showErrorStatus("Choose the status", "block");
  }

  if (title.length == 0) {
    showErrorTitle("Title cant be empty", "block");
  } else if (found) {
    showErrorTitle("Title already existed", "block");
  } else {
    showErrorTitle("", "none");
  }

  if (title.length > 0 && !found && status != null) {
    const post = {
      id: createId(),
      title: title,
      categoryId: categoryId,
      mood: mood,
      content: content,
      status: status,
      file: file,
      date: date,
    };
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    window.location.href = "all-my-post.html";
  }
}
const listHTML = document.getElementById("category-input");
function renderCategories() {
  listHTML.innerHTML = categories
    .map((val) => {
      return `<option value="${val.id}">${val.name}</option>`;
    })
    .join("");
    
}
renderCategories();
