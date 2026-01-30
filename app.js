function register() {
  const user = {
    name: name.value,
    phone: phone.value,
    password: password.value,
    country: country.value,
    state: state.value,
    city: city.value
  };
  localStorage.setItem("user", JSON.stringify(user));
  window.location = "profile.html";
}

function login() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return alert("No user found");

  if (
    loginPhone.value === user.phone &&
    loginPass.value === user.password
  ) {
    window.location = "profile.html";
  } else {
    alert("Invalid login");
  }
}

function loadProfile() {
  const user = JSON.parse(localStorage.getItem("user"));
  profileData.innerHTML = `
    Name: ${user.name}<br>
    Phone: ${user.phone}<br>
    ${user.city}, ${user.state}
  `;
}

function goToCrops() {
  window.location = "crops.html";
}

function selectCrop(crop) {
  localStorage.setItem("crop", crop);
  window.location = "price.html";
}

function loadPrice() {
  cropName.innerText = localStorage.getItem("crop");
}

function backToCrops() {
  window.location = "crops.html";
}
