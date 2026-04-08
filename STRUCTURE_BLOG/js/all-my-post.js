let posts = JSON.parse(localStorage.getItem("posts")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];
const admins = JSON.parse(localStorage.getItem("admins")) || [];

if (currentUser.length == 0) {
  displayAuth("block", "none");
} else {
  displayAuth("none", "block");
}

function displayAuth(displayOut, displayIn) {
  document.querySelector(".signed-out").style.display = displayOut;
  document.querySelector(".signed-in").style.display = displayIn;
}

function getCategoryName(id) {
  const c = categories.find((x) => x.id === id);
  return c ? c.name : "Không xác định";
}

function showErrorTitle(error, display) {
  const el = document.querySelector(".error-title");
  el.style.display = display;
  el.textContent = error;
}
function showErrorStatus(error, display) {
  const el = document.querySelector(".error-status");
  el.style.display = display;
  el.textContent = error;
}

function createId() {
  if (posts.length === 0) return 1;
  const lastId = posts[posts.length - 1].id;
  return lastId + 1;
}

const listHTML = document.getElementById("tbody");

function renderPost() {
  if (currentUser == null || currentUser.length == 0) {
    listHTML.innerHTML = "";
  } else {
    let filted = posts.filter((val) => val.owner == currentUser[0].email);
    listHTML.innerHTML = filted
      .map((val) => {
        return `
      <div class="post-card">
        <img src="${val.file}" alt="" onclick="openComment(${val.id})">
        <p class="date">Date: ${val.date}</p>
        <h3 onclick="openComment(${val.id})">${val.title}</h3>
        <p class="desc" onclick="openComment(${val.id})">${val.content}</p>
        <div class="post-footer">
          <span class="tag" style="--i:${val.id}">${getCategoryName(val.categoryId)}</span>
          <a href="#" onclick="editPost(${val.id}); event.stopPropagation();">Edit your post</a>
        </div>
      </div>`;
      })
      .join("");
  }
}
renderPost();

const modal = document.getElementById("modal");

function editPost(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  // Đóng comment modal nếu mở
  document.getElementById("comment-modal").style.display = "none";

  modal.style.display = "block";

  // Thay đổi title modal
  document.getElementById("modal-title").textContent = "EDIT POST";

  // Fill các giá trị hiện có
  document.getElementById("title-input").value = post.title;
  document.getElementById("category-input").value = post.categoryId;
  document.getElementById("mood-input").value = post.mood;
  document.getElementById("textarea-input").value = post.content;

  // Fill status radio
  const statusRadio = document.querySelectorAll('input[name="status"]');
  statusRadio.forEach(r => {
    r.checked = r.value === post.status;
  });

  // Thay đổi nút submit
  const submitBtn = document.getElementById("submit-btn");
  submitBtn.textContent = "Edit";

  // Remove old event listener để tránh nhiều lần chạy
  const newSubmitBtn = submitBtn.cloneNode(true);
  submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);

  newSubmitBtn.addEventListener("click", function(e) {
    e.preventDefault();
    updatePost(post.id);
  });
}

document.querySelector(".add-new-article").onclick = () => {
  if (currentUser.length == 0) {
    window.location.href = "login.html";
  } else {
    modal.style.display = "block";
    renderCategories();

    // Reset modal khi thêm bài mới
    document.getElementById("modal-title").textContent = "ADD NEW ARTICLE";
    document.getElementById("submit-btn").textContent = "Add";
    document.getElementById("title-input").value = "";
    document.getElementById("category-input").value = categories[0]?.id || "";
    document.getElementById("mood-input").value = "😃 Happy";
    document.getElementById("textarea-input").value = "";
    document.querySelectorAll('input[name="status"]').forEach(r => r.checked = false);
    document.getElementById("file-input").value = "";
  }
};

function closeModal() {
  modal.style.display = "none";
}

//  Sửa addArticle 
function addArticle(e) {
  e.preventDefault();

  if (!currentUser || currentUser.length === 0) {
    alert("You must be logged in to add an article.");
    return;
  }

  const title = document.getElementById("title-input").value.trim();
  const categoryId = Number(document.getElementById("category-input").value);
  const mood = document.getElementById("mood-input").value;
  const content = document.getElementById("textarea-input").value.trim();
  const fileInput = document.getElementById("file-input");
  const selected = document.querySelector('input[name="status"]:checked');

  const now = new Date();
  const date = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

  let found = posts.find((val) => val.title === title);
  let status = null;
  let role = null;
  const owner = currentUser[0].email;

  if (selected) {
    showErrorStatus("", "none");
    status = selected.value;
  } else {
    showErrorStatus("Choose the status", "block");
  }

  if (title.length === 0) {
    showErrorTitle("Title can't be empty", "block");
  } else if (found) {
    showErrorTitle("Title already existed", "block");
  } else {
    showErrorTitle("", "none");
  }

  role = currentUser[0].email === (admins[0]?.email || "") ? "admin" : "user";

  if (title.length > 0 && !found && status != null) {
    let file = "";
    if (fileInput.files && fileInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        file = e.target.result;
        savePost(file);
      };
      reader.readAsDataURL(fileInput.files[0]);
    } else {
      savePost(file);
    }
  }

  function savePost(file) {
    const post = {
      id: createId(),
      title,
      categoryId,
      mood,
      content,
      status,
      file,
      date,
      owner,
      role,
    };
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    window.location.href = "all-my-post.html";
  }
}

// Cập nhật post đã tồn tại
function updatePost(id) {
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) return;

  const title = document.getElementById("title-input").value.trim();
  const categoryId = Number(document.getElementById("category-input").value);
  const mood = document.getElementById("mood-input").value;
  const content = document.getElementById("textarea-input").value.trim();
  const fileInput = document.getElementById("file-input");
  const selected = document.querySelector('input[name="status"]:checked');

  if (!selected) {
    showErrorStatus("Choose the status", "block");
    return;
  } else {
    showErrorStatus("", "none");
  }

  if (title.length === 0) {
    showErrorTitle("Title can't be empty", "block");
    return;
  } else {
    showErrorTitle("", "none");
  }

  // Kiểm tra file mới
  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      posts[postIndex].file = e.target.result;
      saveUpdate();
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    saveUpdate();
  }

  function saveUpdate() {
    posts[postIndex].title = title;
    posts[postIndex].categoryId = categoryId;
    posts[postIndex].mood = mood;
    posts[postIndex].content = content;
    posts[postIndex].status = selected.value;

    localStorage.setItem("posts", JSON.stringify(posts));
    window.location.href = "all-my-post.html";
  }
}

// Category
const list = document.getElementById("category-input");

function renderCategories() {
  list.innerHTML = categories
    .map((val) => `<option value="${val.id}">${val.name}</option>`)
    .join("");
}
renderCategories();

// Avatar popup
const avatar = document.querySelector(".avatar");
const popup = document.getElementById("user-popup");

avatar.addEventListener("click", (e) => {
  e.stopPropagation();
  popup.classList.toggle("show");

  if (currentUser != null && currentUser.length != 0) {
    document.getElementById("user-name").textContent =
      currentUser[0].lastName || "User";
    document.getElementById("user-email").textContent =
      currentUser[0].email || "";
  }
});

document.addEventListener("click", () => {
  popup.classList.remove("show");
});

function logout() {
  localStorage.removeItem("currentUser");
  window.location.reload();
}

function searchArticle() {
  let keyword = document.getElementById("search-article").value.trim().toLowerCase();
  let filtered = posts.filter(
    (val) =>
      getCategoryName(val.categoryId).toLowerCase().includes(keyword) &&
      val.owner == (currentUser[0]?.email || "")
  );
  listHTML.innerHTML = filtered
    .map((val) => {
      return `
      <div class="post-card">
        <img src="${val.file}" alt="" onclick="openComment(${val.id})">
        <p class="date">Date: ${val.date}</p>
        <h3 onclick="openComment(${val.id})">${val.title}</h3>
        <p class="desc" onclick="openComment(${val.id})">${val.content}</p>
        <div class="post-footer">
          <span class="tag" style="--i:${val.id}">${getCategoryName(val.categoryId)}</span>
          <a href="#" onclick="editPost(${val.id}); event.stopPropagation();">Edit your post</a>
        </div>
      </div>`;
    })
    .join("");
}

// Comment modal
function openComment(id) {
  const post = posts.find((p) => p.id === id);
  const modal = document.getElementById("comment-modal");
  const content = document.getElementById("comment-content");

  if (!post) return;

  const userAvatar = currentUser[0]?.avatar || "../img/default-avatar.png";

  content.innerHTML = `
    <div class="container">
      <button id="btn-back" onclick="closeComment()"><img src="../img/back.png" alt=""></button>

      <div class="post">
          <img src="${userAvatar}" class="detail-avatar" />
          <hr class="line">
          <div class="person">
              <div class="post-header">
                  <h2>${post.title}</h2>
              </div>

              <p class="post-content">
                  ${post.content}
              </p>

              <div class="post-actions">
                  <span>0 Like &nbsp;<img src="../img/nike.png" alt=""></span>
                  <span>0 Replies &nbsp;<img src="../img/cmt.png" alt=""></span>
              </div>
          </div>
      </div>

      <div class="view-comments" style="display:none;"></div>
    </div>
  `;

  modal.style.display = "block";
}

function closeComment() {
  document.getElementById("comment-modal").style.display = "none";
}