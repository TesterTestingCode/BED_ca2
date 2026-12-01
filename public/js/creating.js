
document.addEventListener("DOMContentLoaded", function () {

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  createdChallenges(token)

  createdPets(token)

  function createdChallenges() {
    const callback = (responseStatus, responseData) => {

      if (responseStatus == 401) {
        alert('Session Expired')
        localStorage.removeItem('token')
        window.location.href = "login.html";
        return;
      }

      const createdChallenges = document.getElementById("createdChallenges");
      const displayItem = document.createElement("div");
      displayItem.className =
        "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
      displayItem.innerHTML = `
        <div class="card px-3 py-5 border border-info border-4 bg-dark">
          <div class='col'></div>

            <button type="submit" class="btn btn-info btn-block mb-2 text-white" onclick='createChallenge()'>Create</button>
          <div class='col'></div>
          
        </div>
        `;
      createdChallenges.appendChild(displayItem);
      responseData.forEach((item) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
        <div class="card p-3 border border-secondary border-4">
            <p>ID: ${item.challenge_id}</p>
            <p class='line-clamp'>Description: ${item.description}</p>
            <p>Points: ${item.points}</p>
            <button type="submit" class="btn btn-primary btn-block mb-1" onclick='editChallenge(${item.challenge_id}, "${item.description}", ${item.points})'>Edit</button>
            <button type="submit" class="btn btn-primary btn-block mb-2" onclick='deleteChallenge(${item.challenge_id})'>Delete</button>
        </div>
        `;
        createdChallenges.appendChild(displayItem);
      });
    }


    fetchMethod(currentUrl + `/api/challenges/created`, callback, "GET", null, token);
  }

  function createdPets() {
    const callback = (responseStatus, responseData) => {

      const createdPets = document.getElementById("createdPets");
      const displayItem = document.createElement("div");
      displayItem.className =
        "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
      displayItem.innerHTML = `
        <div class="card px-3 py-5 border border-info border-4 bg-dark">
          <div class='col'></div>

            <button type="submit" class="btn btn-info btn-block mb-2 text-white" onclick='createPet()'>Create</button>
          <div class='col'></div>
          
        </div>
        `;
      createdPets.appendChild(displayItem);
      responseData.forEach((item) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
        <div class="card py-1 px-2 border border-secondary border-3">
            <p class='col'>Description: ${item.name}</p>
            <p class='line-clamp col'>Price: $${item.price}</p>
            <p class='col'>Modifier: ${item.modifier}
            </p>
            <button type="submit" class="btn btn-primary btn-block mb-1" onclick='editPet(${item.id}, "${item.name}", ${item.price}, ${item.modifier})'>Edit</button>
            <button type="submit" class="btn btn-primary btn-block mb-2" onclick='deletePet(${item.id})'>Delete</button>
        </div>
        `;
        createdPets.appendChild(displayItem);
      });
    }
    fetchMethod(currentUrl + `/api/shops/created`, callback, 'GET', null, token);
  }
})

function editChallenge(id, description, points) {

  const modal = document.getElementById("editChallengeModal");
  const inputDesc = document.getElementById("editDescInput");
  const inputPts = document.getElementById("editPointsInput");
  const saveBtn = document.getElementById("saveEditBtnChallenge");

  // Pre-fill the input with the current details
  inputDesc.value = description === "NIL" ? "" : description;
  inputPts.value = points === null ? 0 : points;

  modal.style.display = "block";
  function validateForm() {
    // .trim() prevents users from just typing spaces
    const isInvalid = inputDesc.value.trim() === "" || inputPts.value === "";
    saveBtn.disabled = isInvalid;

    // Optional: Visual cue
    saveBtn.style.opacity = isInvalid ? "0.5" : "1";
  }

  // Check every time the user types
  inputDesc.addEventListener('input', validateForm);
  inputPts.addEventListener('input', validateForm);
  // Handle the Save button
  saveBtn.onclick = function () {
    const description = inputDesc.value;
    const points = inputPts.value;
    const token = localStorage.getItem("token");

    const data = {
      description: description,
      points: parseFloat(points)
    };

    if (!token) {
      alert('LOG IN!')
      window.location.href = "login.html";
      return;
    }

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 200) {
        alert("Update successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus === 401) {
        alert("Update successful!");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    fetchMethod(currentUrl + `/api/challenges/${id}`, callbackEdit, "PUT", data, token);
    modal.style.display = "none";
  }
}
function deleteChallenge(id) {

  const modal = document.getElementById("deleteModal");
  const Btn = document.getElementById("delete");

  // Pre-fill the input with the current details
  modal.style.display = "block";

  // Handle the Save button
  Btn.onclick = function () {
    const token = localStorage.getItem("token");

    if (!token) {
      alert('LOG IN!')
      window.location.href = "login.html";
      return;
    }

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 204) {
        alert("Delete successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus === 401) {
        alert("Update successful!");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    fetchMethod(currentUrl + `/api/challenges/${id}`, callbackEdit, "DELETE", null, token);
    modal.style.display = "none";
  }
}
function editPet(id, name, price, modifier) {
  const modal = document.getElementById("editPetModal");
  const inputName = document.getElementById("editNameInput");
  const inputPrice = document.getElementById("editPriceInput");
  const inputMod = document.getElementById("editModInput");
  const saveBtn = document.getElementById("saveEditBtnPet");

  // Pre-fill the input with the current details
  inputName.value = name === "NIL" ? "" : name;
  inputPrice.value = price === null ? 0 : price;
  inputMod.value = modifier === null ? 0 : modifier;
  modal.style.display = "block";

  validateForm()


  function validateForm() {
    // .trim() prevents users from just typing spaces
    const isInvalid = inputName.value.trim() === "" || inputPrice.value === "" || inputMod.value === "";
    saveBtn.disabled = isInvalid;

    // Optional: Visual cue
    saveBtn.style.opacity = isInvalid ? "0.5" : "1";
  }

  // Check every time the user types
  inputName.addEventListener('input', validateForm);
  inputPrice.addEventListener('input', validateForm);
  inputMod.addEventListener('input', validateForm);

  // Handle the Save button
  saveBtn.onclick = function () {
    const name = inputName.value;
    const price = inputPrice.value;
    const mod = inputMod.value;
    const token = localStorage.getItem("token");

    if (!token) {
      alert('Log In!')
      window.location.href = "login.html";
      return;
    }

    const data = {
      name: name,
      price: parseFloat(price),
      modifier: parseFloat(mod),
    };

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 200) {
        alert("Update successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus === 401) {
        alert("Log In");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    // Assuming your backend uses PUT for updates
    fetchMethod(currentUrl + `/api/shops/${id}`, callbackEdit, "PUT", data, token);
    modal.style.display = "none";
  };
}
function deletePet(id) {

  const modal = document.getElementById("deleteModal");
  const Btn = document.getElementById("delete");

  // Pre-fill the input with the current details
  modal.style.display = "block";

  // Handle the Save button
  Btn.onclick = function () {
    const token = localStorage.getItem("token");

    if (!token) {
      alert('LOG IN!')
      window.location.href = "login.html";
      return;
    }

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 204) {
        alert("Delete successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus === 401) {
        alert("Log in!");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    fetchMethod(currentUrl + `/api/shops/${id}`, callbackEdit, "DELETE", null, token);
    modal.style.display = "none";
  }
}
function createChallenge(description, points) {

  const modal = document.getElementById("editChallengeModal");
  const inputDesc = document.getElementById("editDescInput");
  const inputPts = document.getElementById("editPointsInput");
  const saveBtn = document.getElementById("saveEditBtnChallenge");

  validateForm()

  // Pre-fill the input with the current details
  inputDesc.value = description === "NIL" ? "" : "";
  inputPts.value = points === null ? 0 : points;

  modal.style.display = "block";

  function validateForm() {
    // .trim() prevents users from just typing spaces
    const isInvalid = inputDesc.value.trim() === "" || inputPts.value === "";
    saveBtn.disabled = isInvalid;

    // Optional: Visual cue
    saveBtn.style.opacity = isInvalid ? "0.5" : "1";
  }

  // Check every time the user types
  inputDesc.addEventListener('input', validateForm);
  inputPts.addEventListener('input', validateForm);
  // Handle the Save button
  saveBtn.onclick = function () {
    const description = inputDesc.value;
    const points = inputPts.value;
    const token = localStorage.getItem("token");

    const data = {
      description: description,
      points: parseFloat(points)
    };

    if (!token) {
      alert('LOG IN!')
      window.location.href = "login.html";
      return;
    }

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 201) {
        alert("Create successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus === 401) {
        alert("Log In");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    fetchMethod(currentUrl + `/api/challenges/`, callbackEdit, "POST", data, token);
    modal.style.display = "none";
  }
}
function createPet(name, price, modifier) {
  const modal = document.getElementById("editPetModal");
  const inputName = document.getElementById("editNameInput");
  const inputPrice = document.getElementById("editPriceInput");
  const inputMod = document.getElementById("editModInput");
  const saveBtn = document.getElementById("saveEditBtnPet");

  validateForm()

  // Pre-fill the input with the current details
  inputName.value = name === "NIL" ? "" : "";
  inputPrice.value = price === null ? 0 : price;
  inputMod.value = modifier === null ? 0 : modifier;
  modal.style.display = "block";

  function validateForm() {
    // .trim() prevents users from just typing spaces
    const isInvalid = inputName.value.trim() === "" || inputPrice.value === "" || inputMod.value === "";
    saveBtn.disabled = isInvalid;

    // Optional: Visual cue
    saveBtn.style.opacity = isInvalid ? "0.5" : "1";
  }

  // Check every time the user types
  inputName.addEventListener('input', validateForm);
  inputPrice.addEventListener('input', validateForm);
  inputMod.addEventListener('input', validateForm);

  // Handle the Save button
  saveBtn.onclick = function () {
    const name = inputName.value;
    const price = inputPrice.value;
    const mod = inputMod.value;
    const token = localStorage.getItem("token");

    if (!token) {
      alert('Log In!')
      window.location.href = "login.html";
      return;
    }

    const data = {
      name: name,
      price: parseFloat(price),
      modifier: parseFloat(mod),
    };

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 201) {
        alert("Create successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus === 401) {
        alert("Log In");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error creating: " + (responseData.error || "Unknown error"));
      }
    };

    fetchMethod(currentUrl + `/api/shops`, callbackEdit, "POST", data, token);
    modal.style.display = "none";
  };
}
