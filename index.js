function checkCode() {
  const password = "Kayla";
  const input = document.getElementById("code-input");

  if (input.value === password) {
    document.getElementById("lock-screen").style.display = "none";
  } else {
    document.getElementById("error-msg").style.display = "block";
  }
}

document.getElementById("code-input").addEventListener("keyup", function(e) {
  if (e.key === "Enter") {
    checkCode();
  }
});
