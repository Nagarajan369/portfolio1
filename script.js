
console.log("Portfolio Loaded");

const popup = document.getElementById("imagePopup");
const popupImg = document.getElementById("popupImg");
const images = document.querySelectorAll(".zoom-img");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
  img.addEventListener("click", function () {
    popup.style.display = "block";
    popupImg.src = this.src;
  });
});

closeBtn.addEventListener("click", function () {
  popup.style.display = "none";
});

// Close when clicking outside the image
popup.addEventListener("click", function (e) {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});




