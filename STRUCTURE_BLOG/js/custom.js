
const usersData = JSON.parse(localStorage.getItem("usersData")) || [];
const listHTML = document.getElementById("tbody")

function renderUsers() {

    listHTML.innerHTML = usersData.map((val,i)=>{

        return ` <div class="row">
              <div class="col name">
                <img src="../img/av${i+1}.png" />
                <div>
                  <p>${val.firstName} ${val.lastName}</p>
                  <span>${val.email}</span>
                </div>
              </div>
              <div class="col status">${val.status === true ? 'Hoạt động' : 'Không hoạt động'}</div>
              <div class="col-email">${val.email}</div>
              <div class="col actions">
                <span class="block" onclick="blockStatus(${val.id})">block</span>
                <span class="unblock" onclick="unblockStatus(${val.id})">unblock</span>
              </div>
            </div>`
    }).join("")
}

renderUsers()
function blockStatus(id) {
    let found = usersData.findIndex((val)=>{return val.id == id})
    usersData[found].status = false;
    localStorage.setItem("usersData", JSON.stringify(usersData));
    renderUsers()
}
function unblockStatus(id) {
    let found = usersData.findIndex((val)=>{return val.id == id})
    usersData[found].status = true;
    localStorage.setItem("usersData", JSON.stringify(usersData));
    renderUsers()
}
function searchUsers(){
    let searchName = document.getElementById("search-input").value.trim().toLowerCase();
    let filtedName = usersData.filter(val => val.lastName.toLowerCase().includes(searchName) || val.firstName.toLowerCase().includes(searchName))
    listHTML.innerHTML = filtedName.map((val,i)=>{

        return ` <div class="row">
              <div class="col name">
                <img src="../img/av${i+1}.png" />
                <div>
                  <p>${val.firstName} ${val.lastName}</p>
                  <span>${val.email}</span>
                </div>
              </div>
              <div class="col status">${val.status === true ? 'Hoạt động' : 'Không hoạt động'}</div>
              <div class="col-email">${val.email}</div>
              <div class="col actions">
                <span class="block" onclick="blockStatus(${val.id})">block</span>
                <span class="unblock" onclick="unblockStatus(${val.id})">unblock</span>
              </div>
            </div>`
    }).join("")
}