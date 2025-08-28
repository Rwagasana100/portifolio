// Typing Effect
const typingText = ["a Web Developer", "a Designer", "a Freelancer"];
let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
  if (charIndex < typingText[index].length) {
    typingElement.textContent += typingText[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}
function eraseEffect() {
  if (charIndex > 0) {
    typingElement.textContent = typingText[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % typingText.length;
    setTimeout(typeEffect, 500);
  }
}
typeEffect();

// Counter Animation
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  counter.innerText = "0";

  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 100;

    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 30);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});

// Download Resume
document.querySelector(".resume-btn").addEventListener("click", () => {
  window.open("resume.pdf", "_blank");
});

// ✅ Navigation Fix
// Removed smooth-scroll blocking code.
// Links now work and navigate to about.html, service.html, etc.
// Toggle "Learn More"
function toggleMore() {
  const moreInfo = document.getElementById("moreInfo");
  const button = document.querySelector(".continue");

  if (moreInfo.style.display === "block") {
    moreInfo.style.display = "none";
    button.textContent = "Learn More";
  } else {
    moreInfo.style.display = "block";
    button.textContent = "Show Less";

    // Animate skill bars
    const progressBars = document.querySelectorAll(".progress");
    progressBars.forEach(bar => {
      bar.style.width = bar.style.width;
    });

    // Animate counters
    const counters = document.querySelectorAll(".number");
    counters.forEach(counter => {
      counter.innerText = '0';
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = Math.ceil(target / 50);

        if(count < target){
          counter.innerText = count + increment;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      }
      updateCount();
    });
  }
}
function showMore(serviceName){
    alert(`You clicked More for ${serviceName}. \nContact me to learn more about this service!`);
}
function orderPlan(plan, price) {
    let confirmOrder = confirm(`Do you want to order the ${plan} plan for $${price}?`);
    if(confirmOrder){
        alert(`Thank you! You have successfully ordered the ${plan} plan.`);
    }
}
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === "") {
        alert("Please fill all fields before submitting!");
        return;
    }

    alert(`Thank you, ${name}! Your message has been sent successfully. We will contact you soon.`);
    
    // Clear form after submit
    document.getElementById("contactForm").reset();
});

