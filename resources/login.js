const USERNAME = "dbk";
const PASSWORD = "123456";

function checkLogin() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === USERNAME && p === PASSWORD) {
    document.getElementById("loginModal").style.display = "none";
    } else {
    document.getElementById("error").style.display = "block";
    }
}