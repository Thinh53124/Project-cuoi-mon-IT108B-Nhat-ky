let posts = JSON.parse(localStorage.getItem("posts")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];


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

const listHTML = document.getElementById("tbody");

function renderPosts(filteredPosts) {
  listHTML.innerHTML = filteredPosts
    .map((val) => {
      return `
      <div class="card-mini" onclick="openComment(${val.id})">
                    <img src="${val.file}" alt="" class="img-mid">
                    <p class="date">Date:${val.date}</p>
                    <h4>${val.title}</h4>
                    <p class="des">${val.content}</p>
                    <p class="category" style="--i:${val.id}">${getCategoryName(val.categoryId)}</p>
    </div>`;
    })
    .join("");
}

function renderPost(categoryId = null) {
  let filtered = posts.filter((val) => val.status == "Public");

  if (categoryId) {
    filtered = filtered.filter((val) => val.categoryId === categoryId);
  }

  renderPosts(filtered);
}

// Thêm sự kiện click cho các tab chủ đề
document.querySelectorAll('.category-filter').forEach(item => {
    item.addEventListener('click', (e) => {
        const category = e.target.id;
        let categoryId = null;
        
        switch (category) {
            case 'daily-journal':
                categoryId = categories.find(c => c.name === 'Daily Journal').id;
                break;
            case 'work-career':
                categoryId = categories.find(c => c.name === 'Work & Career').id;
                break;
            case 'personal-thoughts':
                categoryId = categories.find(c => c.name === 'Personal Thoughts').id;
                break;
            case 'emotions-feelings':
                categoryId = categories.find(c => c.name === 'Emotions & Feelings').id;
                break;
        }
        
        renderPost(categoryId); // Lọc bài viết theo chủ đề
    });
});

// Hiển thị tất cả bài viết khi trang được tải
renderPost();

// Phần còn lại của mã JS cũ vẫn giữ nguyên
const avatar = document.querySelector(".avatar");
const popup = document.getElementById("user-popup");

avatar.addEventListener("click", (e) => {
  e.stopPropagation(); // tránh bị click ngoài đóng luôn
  popup.classList.toggle("show");

  // Gán thông tin user
  if (currentUser != null || currentUser.length != 0) {
    document.getElementById("user-name").textContent =
      currentUser[0].lastName || "User";
    document.getElementById("user-email").textContent =
      currentUser[0].email || "";
  }
});

// Click ra ngoài → đóng popup
document.addEventListener("click", () => {
  popup.classList.remove("show");
});

function logout() {
  localStorage.removeItem("currentUser");
  window.location.reload();
}

function searchArticle() {
  let keyword = document
    .getElementById("search-article")
    .value.trim()
    .toLowerCase();
  let filtered = posts.filter(
    (val) =>
      getCategoryName(val.categoryId).toLowerCase().includes(keyword) &&
      val.owner == [0],
  );
  listHTML.innerHTML = filtered
    .map((val) => {
      return `
      <div class="post-card" onclick="openComment(${val.id})">
        <img src="${val.file}" alt="">
        <p class="date">Date: ${val.date}</p>
        <h3>${val.title}</h3>
        <p class="desc">${val.content}</p>
        <div class="post-footer">
          <span class="tag" style="--i:${val.id}">${getCategoryName(val.categoryId)}</span>
          <a href="#">Edit your post</a>
        </div>
      </div>`;
    })
    .join("");
}

function openComment(id) {
  const post = posts.find((p) => p.id === id);
  const modal = document.getElementById("comment-modal");
  const content = document.getElementById("comment-content");

  content.innerHTML = `
    <div class="container">
    <button id="btn-back" onclick="closeComment()"><img src="../img/back.png" alt=""></button>
    <!-- Post -->
    <div class="post">

        <img src="../img/a1.jpg" class="detail-avatar" />
        <hr class="line">
        <div class="person">
            <div class="post-header">
                <h2>A Productive Day at Work</h2>
            </div>

            <p class="post-content">
                Today was a really productive day at work. I managed to finish a report ahead of schedule and received
                positive
                feedback from my manager. After work, I went for a walk in the park, enjoying the fresh air. Looking
                forward to
                another great day tomorrow!
            </p>

            <div class="post-actions">
                <span>15 Like &nbsp;<img src="../img/nike.png" alt=""></span>
                <span>6 Replies &nbsp;<img src="../img/cmt.png" alt=""></span>
            </div>
        </div>
    </div><br>

    <!-- Comments -->
    <div class="view-comments">View all 12 comments ▼</div>
    <div class="drop-down">
        <div class="person">
            <img src="../img/a2.jpg" class="detail-avatar" />
            <div class="comment">

                <div class="comment-content">
                    <span>Very good!</span>
                    <div class="comment-actions">
                        <p>15 Like &nbsp;<img src="../img/nike.png" alt=""> &nbsp;·&nbsp; 6 Replies &nbsp;<img
                                src="../img/cmt.png" alt=""> </p>
                    </div>
                </div>
            </div>
        </div>

        <br>
        <div class="person">
            <img src="../img/a3.jpg" class="detail-avatar" />
            <div class="comment">
                <div class="comment-content">
                    <span>Hello Rikkei!</span>
                    <div class="comment-actions">
                        <p>15 Like &nbsp;<img src="../img/nike.png" alt=""> &nbsp;·&nbsp; 6 Replies &nbsp;<img
                                src="../img/cmt.png" alt=""> </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
  `;

  modal.style.display = "block";
}
function closeComment() {
  document.getElementById("comment-modal").style.display = "none";
}