//your JS code here. If required.
const select = document.getElementById("colorSelect");
const button = document.querySelector('input[type="button"]');

button.addEventListener("click", () => {
  if (select.selectedIndex !== -1) {
    select.remove(select.selectedIndex);
  }
});