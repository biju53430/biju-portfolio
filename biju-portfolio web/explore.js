window.onload = function() {
    setTimeout (function() {
        alert("Ohh,you are still in this web(Biju-portfolio).Thankyou!!")
    },60000);
};

let question = document.querySelectorAll(".question h3");

question.forEach((item) => {
  item.addEventListener("click", () => {
    // First close all answers
    question.forEach((other) => {
      if (other !== item) {
        other.lastElementChild.innerHTML = "+"; // reset sign
        other.nextElementSibling.classList.remove("showtext"); // hide answer
      }
    });

    // Toggle current clicked item
    if (item.lastElementChild.innerHTML === "+") {
      item.lastElementChild.innerHTML = "-";
    } else {
      item.lastElementChild.innerHTML = "+";
    }

    item.nextElementSibling.classList.toggle("showtext");
  });
});
    