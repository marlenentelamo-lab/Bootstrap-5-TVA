const year = document.getElementById("year");

if (year) {
  const currentYear = new Date().getFullYear();
  year.textContent = currentYear;
}

const form = document.getElementById("contactForm");
const button = document.getElementById("submitBtn");
const spinner = document.getElementById("spinner");
const btnText = document.getElementById("btnText");
const successAlert = document.getElementById("successAlert");

form.addEventListener("submit", function () {

  // Show spinner
  spinner.classList.remove("d-none");
  btnText.textContent = "Sending...";
  button.disabled = true;

});

window.addEventListener("load", function () {
  const params = new URLSearchParams(window.location.search);

  if (params.get("success") === "true") {
    successAlert.classList.remove("d-none");
    successAlert.classList.add("show");
  }
});

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("d-none");
  } else {
    scrollBtn.classList.add("d-none");
  }
});

scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

