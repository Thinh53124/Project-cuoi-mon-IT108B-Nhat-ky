let categories = JSON.parse(localStorage.getItem("categories")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];

const input = document.getElementById("categoryInput");
const btnAdd = document.getElementById("btnAdd");
const tbody = document.getElementById("categoryBody");
const searchInput = document.getElementById("searchInput");

let currentId = null;
function showErrorCatagory(display){
  document.querySelector(".error-catagory").style.display=display
}
function save() {
  localStorage.setItem("categories", JSON.stringify(categories));
}

function showErrorTitle(error, display) {
  document.querySelector(".error-name").style.display = display;
  document.querySelector(".error-name").textContent = error;
}

function render(data = categories) {
  tbody.innerHTML = "";

  data.forEach((c, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${c.name}&nbsp; <span class = "error error-catagory">The category still has articles</span></td> 
      <td>
        <button class="edit" onclick="editCategory(${c.id})">Edit</button>
        <button class="delete" onclick="deleteCategory(${c.id})">Delete</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

btnAdd.onclick = () => {
  const name = input.value.trim();

  let found = categories.find((val) => {
    return val.name == name;
  });

  if (name.length == 0) {
    showErrorTitle("Category cant be empty", "block");
  } else if (found) {
    showErrorTitle("Category already existed", "block");
  } else {
    showErrorTitle("", "none");

    categories.push({
      id: Date.now(),
      name
    });
  }

  input.value = "";
  save();
  render();
};

function editCategory(id) {
  const c = categories.find(x => x.id === id);

  currentId = id;

  document.getElementById("editInput").value = c.name;

  document.getElementById("editModal").style.display = "flex";
}

document.getElementById("btnSaveEdit").onclick = () => {
  const newName = document.getElementById("editInput").value.trim();

  if (!newName) return;

  const c = categories.find(x => x.id === currentId);

  c.name = newName;

  save();
  render();

  closeModal();
};

function deleteCategory(id) {
  const hasPost = posts.some(p => p.categoryId === id);

  if (hasPost) {
    setTimeout(()=>{showErrorCatagory("block"),2000})
    return 
  }else{
    showErrorCatagory("none")
  }
  currentId = id;
  document.getElementById("deleteModal").style.display = "flex";
  
}

document.getElementById("confirmDelete").onclick = () => {
  categories = categories.filter(c => c.id !== currentId);

  save();
  render();

  closeModal();
};

function closeModal() {
  document.getElementById("editModal").style.display = "none";
  document.getElementById("deleteModal").style.display = "none";
}

searchInput.oninput = () => {
  const value = searchInput.value.toLowerCase();

  const filtered = categories.filter(c =>
    c.name.toLowerCase().includes(value)
  );

  render(filtered);
};

render();