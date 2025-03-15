const nameInput = document
  .getElementById("name-input")
  .addEventListener("keyup", (e) => {
    console.log(e.target.value);
  });

const passInput = document.getElementById("pass-input").value;
console.log(passInput);
