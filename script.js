const countBadge = document.getElementById("notification-count");
const btnRead = document.getElementById("mark-read");

function countNotification() {
  let unreadNotifs = document.querySelectorAll("li[data-read=false]");
  countBadge.textContent = unreadNotifs.length;
}

countNotification();

btnRead.addEventListener("click", () => {
  let unreadNotifs = document.querySelectorAll("li[data-read=false]");
  unreadNotifs.forEach((item) => {
    item.dataset.read = "true";
  });
  countNotification();
});
