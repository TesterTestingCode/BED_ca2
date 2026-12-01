
document.addEventListener("DOMContentLoaded", function () {

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  All()

  Completed(token)

  function All() {
    const callback = (responseStatus, responseData) => {

      const all = document.getElementById("All");
      responseData.forEach((item) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
        <div class="card p-3 border border-secondary border-4">
            <p class='line-clamp'>Description: ${item.description}</p>
            <p>Points: ${item.points}</p>
            <button type="submit" class="btn btn-primary btn-block mb-4" onclick='complete(${item.challenge_id}, "")'>Complete</button>
        </div>
        `;
        all.appendChild(displayItem);
      });

    }


    fetchMethod(currentUrl + `/api/challenges`, callback);
  }

  function Completed() {
    const callback = (responseStatus, responseData) => {

      if (responseStatus == 401) {
        alert('Log in')
        localStorage.removeItem('token')
        window.location.href = "login.html"
        return;
      }

      const completed = document.getElementById("Completed");
      responseData.forEach((item) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
        <div class="card py-1 px-2 border border-secondary border-3">
            <p class='line-clamp col'>Description: ${item.description}</p>
            <p class='line-clamp col'>Details: ${item.details}</p>
            <p class='col'>Created On:<br> ${item.created_on}
            </p>
            <button type="submit" class="btn btn-primary btn-block mb-4" onclick='edit(${item.completion_id}, "${item.details}")'>Edit</button>
        </div>
        `;
        completed.appendChild(displayItem);
      });


    }
    fetchMethod(currentUrl + `/api/users/challengeCount`, callback, 'GET', null, token);
  }


})

function complete(item_id, detail) {

  const data = {
    details: detail,
  };

  const token = localStorage.getItem("token");

  // Check if user is logged in
  if (!token) {
    alert('LOG IN!')
    window.location.href = "login.html";
    return;
  }

  const callbackbuy = (responseStatus, responseData) => {

    if (responseStatus !== 201) {
      if (responseStatus == 406) {
        alert('not enough money')
      } else if (responseStatus == 409) {
        alert('already owned by user')
      } else if (responseStatus == 401) {
        alert('Log in')
        localStorage.removeItem('token')
        window.location.href = "login.html"
        return;
      } else {
        alert('Unknown Error')
        location.reload()
      }
    } else {
      window.location.href = "challenges.html";
      alert("completion successful");
      return;
    }
  };

  fetchMethod(currentUrl + `/api/challenges/${item_id}`, callbackbuy, "POST", data, token);
}

function edit(completion_id, detail) {
  const modal = document.getElementById("editModal");
  const input = document.getElementById("editDetailInput");
  const saveBtn = document.getElementById("saveEditBtn");

  // Pre-fill the input with the current details
  input.value = detail === "NIL" ? "" : detail;
  modal.style.display = "block";

  // Handle the Save button
  saveBtn.onclick = function () {
    const detail = input.value;
    const token = localStorage.getItem("token");

    if (!token) {
      alert('LOG IN!')
      window.location.href = "login.html";
      return;
    }

    const data = {
      details: detail
    };

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus == 204) {
        alert("Update successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus == 401) {
        alert('Log in')
        window.location.href = "login.html"
        return;
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    // Assuming your backend uses PUT for updates
    fetchMethod(currentUrl + `/api/users/editRecord/${completion_id}`, callbackEdit, "PUT", data, token);
    modal.style.display = "none";
  };
}