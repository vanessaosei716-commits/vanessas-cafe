// 1. Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
 menuToggle.addEventListener("click", () => {
   const isOpen = mainNav.classList.toggle("open");
   menuToggle.setAttribute("aria-expanded"), String(isOpen));
 });   
}

// 2. Menu Content Filtering (on menu.html)
const filterButtons = document.querySelectorAll("filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

if (filterButtons.length> 0){
  filterButtons.forEach(button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn) => btn.classList.remove("active"));
      button.classList.add("active");
      
      const category = button.dataset.category;

      menuItems.forEach(item) => {
        if (category === "all") || item.datast.category ===category){
          item.classList.remove("hidden");  
        } else{
          item.classList.add("hidden");  
        }
    });
  }); 
});  
}

// 3. Contact Form Validation (on menu.html)
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementBtId("name").value.trim();
    const email = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@[6\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.className = "form-feedback error";
    return;
}
formFeedback.textContent ='Thanks, ${name}! Your message has been received';
formFeedback.className = "form-feedback success";
contactForm.requestFullscreen();
  })  
}