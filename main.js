const photoLink = document.querySelector('#photoName')
const photoName = document.querySelector("#photoName");
const button = document.querySelector("#btn");
const result = document.querySelector("#result");

button.addEventListener("click", function () {
  const link = photoLink.value;
  const name = photoName.value;
   if (link === "" || name === "") {
    alert("Поле пустое");
    return;
  }

  result.innerHTML = `
    <img src="${link}" width="300">
    <h2>${name}</h2>
  `;
});