const menuItems = document.querySelectorAll(".navbar-gw .nav-link a");

const currentPage = window.location.pathname.split("/").pop();

menuItems.forEach((item) => {
  item.classList.remove("active");

  if (item.getAttribute("href") === currentPage) {
    item.classList.add("active");
  }
});

menuItems.forEach((item) => {
  item.addEventListener("click", function () {
    menuItems.forEach((btn) => btn.classList.remove("active"));

    this.classList.add("active");
  });
});
