if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

const buttons = document.querySelectorAll("nav button");
const pages = document.querySelectorAll(".page");

buttons.forEach(button => {
  button.addEventListener("click", (event) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    event.preventDefault();

    const targetPage = button.dataset.page;

    // Update active button
    buttons.forEach(btn => btn.classList.toggle("active", btn.dataset.page === targetPage));


    // Show the selected "page"
    pages.forEach(page => {
      page.classList.toggle("active", page.id === targetPage);
    });
  });
});

const Interactivity = document.querySelector(".int");
function showHide() {
  Interactivity.classList.toggle("show");
}

const answerText = document.getElementById("answer-text");
const answerWrong = document.getElementById("answer-wrong");

document.querySelectorAll("input[name='MultiChoice']").forEach(input => {
  input.addEventListener("change", function () {
    if (input.value !== "ans2") {
      answerWrong.classList.add("show");
      answerText.classList.remove("show");
    } else {
      answerText.classList.add("show");
      answerWrong.classList.remove("show");
    }
  });
});

const img = document.getElementById("Confused");
img.addEventListener("click", () => {
  Interactivity.classList.toggle("show");
});

const HowButton = document.getElementById("HowCanI");
const Votes = document.getElementById("Vote");
HowButton.addEventListener("click", () => {
  Votes.classList.toggle("show");
  document.getElementById("Vote2").classList.toggle("show");
});

const IntHover = document.querySelector(".clickme");
img.addEventListener("mouseenter", () => {
  IntHover.classList.add("on");
});
img.addEventListener("mouseleave", () => {
  IntHover.classList.remove("on");
});

