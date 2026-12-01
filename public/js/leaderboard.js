const callback1 = (responseStatus, responseData) => {

  const Wealth = document.getElementById("Wealth");
  i = 1;
  responseData.forEach((item) => {
    const displayItem = document.createElement("li");
    displayItem.className = "list-group-item";
    displayItem.innerHTML = `
          <div class='col'>${i}. ${item.username}</div>
          <div class='col text-end'>$${item.value}</div>
        `;
    i++;
    Wealth.appendChild(displayItem);
  });
};

fetchMethod(currentUrl + "/api/ranks/wealth", callback1);

const callback2 = (responseStatus, responseData) => {

  const Points = document.getElementById("Points");
  i = 1;
  responseData.forEach((item) => {
    const displayItem = document.createElement("li");
    displayItem.className = "list-group-item";
    displayItem.innerHTML = `
          <div class='col'>${i}. ${item.username}</div>
          <div class='col text-end'>${item.value} Points</div>
        `;
    i++;
    Points.appendChild(displayItem);
  });
};

fetchMethod(currentUrl + "/api/ranks/points", callback2);

const callback3 = (responseStatus, responseData) => {

  const Pets = document.getElementById("Pets");
  i = 1;
  responseData.forEach((item) => {
    const displayItem = document.createElement("li");
    displayItem.className = "list-group-item";
    displayItem.innerHTML = `
          <div class='col'>${i}. ${item.username}</div>
          <div class='col text-end'>${item.value} Pets</div>
        `;
    i++;
    Pets.appendChild(displayItem);
  });
};

fetchMethod(currentUrl + "/api/ranks/pets", callback3);
