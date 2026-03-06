document.getElementById('loginBtn').addEventListener('click', () => {
  const nameInput = getValue('nameInput').trim();
  if (nameInput === "") {
    alert("Write your Name First");
    return;
  }
  if (nameInput !== "admin") {
    alert("Name isn't correct");
    return;
  }
  const passwordInput = getValue('passwordInput');
  if (passwordInput === "") {
    alert('Write your password first')
  }
  if (passwordInput === "admin123") {
    location.assign('../home.html');
  } else {
    console.log("Password isn't correct");
    return;
  }
})

const getValue = (inp) => {
  let input = document.getElementById(`${inp}`);
  let value = input.value;
  return value;
}