const login = () => {
  const startBtn = document.getElementById("start-btn");
  const nameInput = document.getElementById("name-input");
  const passInput = document.getElementById("pass-input");

  startBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const password = passInput.value.trim();

    if (name === "" || name === "null") {
      alert("Please Tell your Name First");
      return;
    }

    if (password === "123456") {
      Swal.fire({
        title: "অভিনন্দন!",
        text: "চলুন আজ নতুন কিছু শেখা যাক।",
        icon: "success",
      });
    } else {
      alert("Wrong Password! Contact admin to get your Login Code.");
      return;
    }
  });
};

login();
