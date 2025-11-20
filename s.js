function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120; // adjust sensitivity

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    } else {
      el.classList.remove("active"); // remove if you want reverse animation
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// Detect scroll and reveal section
const slideSection = document.getElementById("slide-section");

window.addEventListener("scroll", () => {
    const sectionPos = slideSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        slideSection.classList.add("show-section");
    }
});

// Loan Amount Slider
const loanRange = document.getElementById("loanRange");
const loanValue = document.getElementById("loanValue");
const emiAmount = document.getElementById("emiAmount");

loanRange.addEventListener("input", () => {
    let amount = loanRange.value;
    loanValue.textContent = "₹" + Number(amount).toLocaleString();

    let interest = Math.round(amount * 0.11); 
    let emi = Math.round((Number(amount) + interest) / 6);

    emiAmount.textContent = "₹" + emi.toLocaleString();
});

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
