const btn = document.querySelectorAll(".btn");
const para = document.querySelector(".para");

btn.forEach((btn) => {
  btn.addEventListener("click", function () {
    para.textContent = `You clicked ${btn.textContent}`;
  });
});
