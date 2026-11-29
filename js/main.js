// !------------------VARIABLES---------------------
let fullNameInput = document.getElementById("fullName");
let phoneInput = document.getElementById("phone");
let emailInput = document.getElementById("email");
let addressInput = document.getElementById("address");
let groupInput = document.getElementById("group");
let notesInput = document.getElementById("notes");
let favoriteInput = document.getElementById("favorite");
let emergencyInput = document.getElementById("emergency");
let modal = document.getElementById("addContactModal");

let contactCards = document.getElementById("contact-cards");

let contacts = [];

// !------------------CONDITION------------------------

if (localStorage.getItem("contacts")) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
}

// !------------------FUNCTIONS---------------------

function addContact() {
  let contact = {
    fullName: fullNameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
  };
  contacts.push(contact);
  save();
  displayContacts(contacts);
  clearInputs();
}

function displayContacts(contacts) {
  let contacts_acm = "";
  for (let i = 0; i < contacts.length; i++) {
    contacts_acm += `
            <div class="col-sm-12 col-md-6 col-lg-6">
                <div class="contact-card shadow-lg rounded-4 overflow-hidden">
                    <div class="upper">
                        <div class="header d-flex gap-3">
                            <div
                                class="contact-avatar position-relative rounded-4 d-flex justify-content-center align-items-center">
                                <div class="text-white fs-5 fw-bold">${getInitials(contacts[i].fullName)}</div>
                                <span class="position-absolute rounded-circle ${contacts[i].favorite ? " d-flex" : "d-none"}
                                    justify-content-center align-items-center">
                                    <i class="fa-solid fa-star fa-sm text-white"></i>
                                </span>
                                <span class="position-absolute rounded-circle ${contacts[i].emergency ? " d-flex" : "d-none"}
                                    justify-content-center align-items-center">
                                    <i class="fa-solid fa-heart-pulse fa-sm text-white"></i>
                                </span>
                            </div>
                            <div>
                                <h3>${contacts[i].fullName}</h3>
                                <div class="d-flex">
                                    <div>
                                        <i class="fa-solid fa-phone fa-sm" style="color: #155DFB;"></i>
                                    </div>
                                    <span class="font-14-1">${contacts[i].phone}</span>
                                </div>
                            </div>
                        </div>
                        <div class="body">
                            <div class="d-flex my-2 align-items-center">
                                <div>
                                    <i class="fa-solid fa-envelope" style="color: purple;"></i>
                                </div>
                                <div class="font-14-2">${contacts[i].email}</div>
                            </div>
                            <div class="d-flex mb-2 align-items-center">
                                <div>
                                    <i class="fa-solid fa-location-dot" style="color: green;"></i>
                                </div>
                                <div class="font-14-2">${contacts[i].address}</div>
                            </div>
                            <div class="d-flex gap-2">
                                <div
                                    class="${contacts[i].group === "" ? "d-none" : "d-flex"} family font-14-2 text-primary fw-bold rounded-3 align-items-center bg-primary-subtle">
                                    ${contacts[i].group}
                                </div>
                                <div class="emergency-p rounded-3 ${contacts[i].emergency ? " d-flex" : "d-none"}
                                    align-items-center bg-danger-subtle">
                                    <i class="fa-solid fa-heart-pulse" style="color: red;"></i>
                                    <span class="font-14-2 fw-bold">Emergency</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="footer d-flex justify-content-between border-top flex-wrap gap-2">
                        <div class="right d-flex gap-2">
                            <a href="tel:+2${contacts[i].phone}" class="rounded-3 p-1">
                                <i class="fa-solid fa-phone" style="color: green;"></i>
                            </a>
                            <a href="mailto:${contacts[i].email}" class="rounded-3 p-1">
                                <i class="fa-solid fa-envelope" style="color: purple;"></i>
                            </a>
                        </div>
                        <div class="left d-flex gap-2">
                            <button onclick="toggleFavoriteContact(${i})" class="rounded-3 ">
                                <i class="fa-solid fa-star" style="color: #FFB900;"></i>
                            </button>
                            <button onclick="toggleEmergencyContact(${i})" class="rounded-3 ">
                                <i class="fa-solid fa-heart-pulse" style="color: red;"></i>
                            </button>
                            <button onclick="handleEditContact(${i})" class="rounded-3 ">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button onclick="deleteContact(${i})" class="rounded-3 ">
                                <i class="fa-solid fa-trash" style="color: orangered;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
  }
  contactCards.innerHTML = contacts_acm;
  displayEmergency();
  displayFavorites();
  updateStatues();
}

function save() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function toggleFavoriteContact(index) {
  contacts[index].favorite = !contacts[index].favorite;
  displayFavorites();
  displayContacts(contacts);
  save();
}

function toggleEmergencyContact(index) {
  contacts[index].emergency = !contacts[index].emergency;
  displayEmergency();
  displayContacts(contacts);
  save();
}

let currentIndex = -1;

function handleEditContact(index) {
  currentIndex = index;
  let c = contacts[index];

  fullNameInput.value = c.fullName;
  phoneInput.value = c.phone;
  emailInput.value = c.email;
  addressInput.value = c.address;
  groupInput.value = c.group;
  notesInput.value = c.notes;
  favoriteInput.checked = c.favorite;
  emergencyInput.checked = c.emergency;

  document.getElementById("modalTitle") = "Edit Contact";
  modal.classList.add("show");
  editBtn.classList.remove("d-none");
  saveBtn.classList.add("d-none");
}

function editContact() {
  let c = contacts[currentIndex];

  c.fullName = fullNameInput.value;
  c.phone = phoneInput.value;
  c.email = emailInput.value;
  c.address = addressInput.value;
  c.group = groupInput.value;
  c.notes = notesInput.value;
  c.favorite = favoriteInput.checked;
  c.emergency = emergencyInput.checked;

  editBtn.classList.add("d-none");
  saveBtn.classList.remove("d-none");

  save();
  displayContacts(contacts);
  displayFavorites();
  displayEmergency();
  clearInputs();
}

function deleteContact(index) {
  contacts.splice(index, 1);
  save();
  displayContacts(contacts);
  displayFavorites();
  displayEmergency();
}

function clearInputs() {
  fullNameInput.value = null;
  phoneInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  groupInput.selectedIndex = 0;
  notesInput.value = null;
  favoriteInput.checked = false;
  emergencyInput.checked = false;
}

function updateStatues() {
  document.getElementById("totalContacts").innerHTML = contacts.length;
  document.getElementById("favoriteContacts").innerHTML = favCount;
  document.getElementById("emergencyContacts").innerHTML = emCount;
}
let emCount = 0;
function displayEmergency() {
  let cartona = "";
  let em = [];
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].emergency === true) {
      em.push(contacts[i]);
    }
  }
  emCount = em.length;
  for (var i = 0; i < emCount; i++) {
    cartona += `
            <a class="contact urgent" href="tel:+2${em[i].phone}">
                <div class="avatar blue">${getInitials(em[i].fullName)}</div>
                <div class="info">
                    <div class="name">${em[i].fullName}</div>
                <div class="number">${em[i].phone}</div>
                </div>
                <div class="call">📞</div>
            </a>
        `;
  }
  document.getElementById("emergencyList").innerHTML = cartona;
}
let favCount = 0;
function displayFavorites() {
  let cartona = "";
  let fav = [];
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite === true) {
      fav.push(contacts[i]);
    }
  }
  favCount = fav.length;
  for (var i = 0; i < favCount; i++) {
    cartona += `
            <a class="contact" href="tel:+2${fav[i].phone}">
                <div class="avatar purple">${getInitials(fav[i].fullName)}</div>
                <div class="info">
                    <div class="name">${fav[i].fullName}</div>
                    <div class="number">${fav[i].phone}</div>
                </div>
                <div class="call">📞</div>
            </a>
        `;
  }
  document.getElementById("favoriteList").innerHTML = cartona;
}

function getInitials(name) {
  return name
    .trim()
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

displayEmergency();
displayFavorites();
displayContacts(contacts);
