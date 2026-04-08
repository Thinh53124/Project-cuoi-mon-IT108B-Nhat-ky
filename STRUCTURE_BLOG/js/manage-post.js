
let posts = JSON.parse(localStorage.getItem("posts")) || [];

let categories = JSON.parse(localStorage.getItem("categories")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];
const table = document.querySelector(".post-table");
const admins = JSON.parse(localStorage.getItem("admins")) || []
/* pagination */
let currentPage = 1;
const perPage = 5;

function save() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

function getCategoryName(id) {
  const c = categories.find((x) => x.id === id);
  return c ? c.name : "Không xác định";
}

function render() {
  document.querySelectorAll(".post-row").forEach((e) => e.remove());

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  const pagePosts = posts.slice(start, end);

  pagePosts.forEach((p) => {
    const row = document.createElement("div");
    row.className = "post-row";

    row.innerHTML = `
      <img src="${p.file}" class="thumb" />
      <div>${p.title}</div>
      <div>${getCategoryName(p.categoryId)}</div>
      <div>${p.content}</div>

      <span class="status ${p.status.toLowerCase()}">
        <b>${p.status}</b>
      </span>

      <div class="status-select">
        <select onchange="changeStatus(${p.id}, this.value)">
          <option ${p.status == "Public" ? "selected" : ""}>Public</option>
          <option ${p.status == "Private" ? "selected" : ""}>Private</option>
        </select>
      </div>

      <div class="actions">
        <button class="btn-action edit" onclick="editPost(${p.id})">
          Sửa
        </button>
        <button class="btn-action delete" onclick="deletePost(${p.id})">
          Xóa
        </button>
      </div>
    `;

    table.appendChild(row);
  });
}

function renderPagination() {
  const totalPages = Math.ceil(posts.length / perPage);
  const pagesContainer = document.querySelector(".pages");

  pagesContainer.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const span = document.createElement("span");
    span.innerText = i;

    if (i === currentPage) {
      span.classList.add("active");
    }

    span.onclick = () => {
      currentPage = i;
      render();
      renderPagination();
    };

    pagesContainer.appendChild(span);
  }

  document.querySelector(".prev").onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      render();
      renderPagination();
    }
  };

  // next
  document.querySelector(".next").onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      render();
      renderPagination();
    }
  };
}

function changeStatus(id, value) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;

  post.status = value;
  save();
  render();
  renderPagination();
}

function createPopup(contentHTML) {
  const overlay = document.createElement("div");
  overlay.className = "popup";

  const box = document.createElement("div");
  box.className = "popup-box";
  box.innerHTML = contentHTML;

  overlay.appendChild(box);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });

  document.body.appendChild(overlay);
  return overlay;
}

function customAlert(message) {
  const popup = createPopup(`
    <h3>${message}</h3>
    
    <div class="popup-actions">
      <button class="btn-save">OK</button>
    </div>
  `);

  popup.querySelector("button").onclick = () => popup.remove();
}

function customConfirm(message, callback) {
  const popup = createPopup(`
    <h3>${message}</h3>
    <img src="../img/happy.png" alt="">
    <div class="popup-actions">
    
      <button class="btn-save">OK</button>
      <button class="btn-cancel">Hủy</button>
    </div>
  `);

  const [okBtn, cancelBtn] = popup.querySelectorAll("button");

  okBtn.onclick = () => {
    callback(true);
    popup.remove();
  };

  cancelBtn.onclick = () => {
    callback(false);
    popup.remove();
  };
}

function editPost(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;

  if (categories.length === 0) {
    customAlert("Chưa có chủ đề!");
    return;
  }

  const popup = createPopup(`
    <h3>Sửa bài viết</h3>

    <input id="title" value="${post.title.replace(/"/g, "&quot;")}" placeholder="Tiêu đề"/>
    <textarea id="content">${post.content}</textarea>

    <select id="category">
      ${categories
        .map(
          (c) => `
        <option value="${c.id}" ${
            c.id === post.categoryId ? "selected" : ""
          }>
          ${c.name}
        </option>
      `,
        )
        .join("")}
    </select>

    <div class="popup-actions">
      <button id="saveBtn" class="btn-save">Lưu</button>
      <button id="cancelBtn" class="btn-cancel">Hủy</button>
    </div>
  `);

  popup.querySelector("#saveBtn").onclick = () => {
    const newTitle = popup.querySelector("#title").value.trim();
    const newContent = popup.querySelector("#content").value.trim();
    const newCategoryId = Number(
      popup.querySelector("#category").value
    );

    post.title = newTitle;
    post.content = newContent;
    post.categoryId = newCategoryId;

    save();
    render();
    renderPagination();
    popup.remove();
  };

  popup.querySelector("#cancelBtn").onclick = () => {
    popup.remove();
  };
}

function deletePost(id) {
  customConfirm("Xóa bài viết?", (result) => {
    if (result) {
      posts = posts.filter((p) => p.id !== id);

      // fix nếu xóa trang cuối
      const totalPages = Math.ceil(posts.length / perPage);
      if (currentPage > totalPages) {
        currentPage = totalPages || 1;
      }

      save();
      render();
      renderPagination();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".popup").forEach((p) => p.remove());
  }
});


/* init */
render();
renderPagination();


const modal = document.getElementById("modal");

document.querySelector(".btn-add").onclick = () => {
  
    modal.style.display = "block";
    renderCategories();
  
};

function closeModal() {
  modal.style.display = "none";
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
  const fileInput = document.getElementById("file-input");
  const now = new Date(Date.now())
  const selected = document.querySelector('input[name="status"]:checked');
  let found = posts.find((val) => {
    return val.title === title;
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
  let owned = null;
  if(currentUser.email==admins.email){
    owned==true
  }else{
    owned==false
  }
  if (title.length > 0 && !found && status != null) {
    if (fileInput.files && fileInput.files[0]) {
      const reader = new FileReader();

      reader.onload = function (e) {
        const file = e.target.result;

        const post = {
          id: createId(),
          title: title,
          categoryId: categoryId,
          mood: mood,
          content: content,
          status: status,
          file: file,
          date: date,
          owned: admins[0].email,
          role: "admin",
        };

        posts.push(post);
        localStorage.setItem("posts",JSON.stringify(posts));
        window.location.reload();
      };
      reader.readAsDataURL(fileInput.files[0]);
      
    } else {
      // 👉 Nếu không chọn ảnh vẫn cho tạo bài
      const post = {
        id: createId(),
        title: title,
        categoryId: categoryId,
        mood: mood,
        content: content,
        status: status,
        file: "",
        date: date,
        owned: admins[0].email,
        role: "admin",
      };

      posts.push(post);
      localStorage.setItem("posts",JSON.stringify(posts));
      window.location.reload();
    }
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
