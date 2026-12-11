const hireBtn = document.getElementById("hireBtn");

const emailBox = document.getElementById("emailBox");

hireBtn.addEventListener("click", function () {

    emailBox.hidden = !emailBox.hidden;

});
const tabLinks = document.querySelectorAll(".tab-link");/*This collects the Skills, Experience and Education buttons.*/
const tabContents = document.querySelectorAll(".tab-content");/*This collects all three content containers.*/

tabLinks.forEach(link => {       /*forEach() visits each button, and addEventListener() waits for the user to click it.*/

    link.addEventListener("click", () => {  /*This removes the previous purple underline and hides all tab contents.*/

        tabLinks.forEach(item => {
            item.classList.remove("active-link");
        });

        tabContents.forEach(content => {
            content.classList.remove("active-tab");
        });

        link.classList.add("active-link"); /*This applies the purple underline to the newly selected button.*/

        const target = link.dataset.tab; /*Remember the data-tab attribute we created earlier?*/

        document.getElementById(target) /*JavaScript finds the content with the matching ID and adds active-tab, which makes it visible.*/
                .classList.add("active-tab");

    });

});
const navSkills = document.getElementById("nav-skills");

navSkills.addEventListener("click", () => {

    document.querySelector('[data-tab="about-skills"]').click();

});
// Contact Form Submission

const contactForm = document.getElementById("contact-form");

const successMessage = document.getElementById("success-message");

const formStatus = document.getElementById("form-status");

const sendBtn = document.querySelector(".send-btn");

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();
    const formData = new FormData(contactForm);
    successMessage.style.display = "none";

formStatus.textContent = "Sending your message...";
formStatus.className = "sending";

sendBtn.disabled = true;
sendBtn.textContent = "Sending...";
try {

    const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
            "Accept": "application/json"
        }
    });

    if (response.ok) {

        successMessage.style.display = "block";
        formStatus.textContent = "";
        contactForm.reset();

    } else {

        formStatus.textContent =
            "Something went wrong. Please try again.";

        formStatus.className = "error";

    }

} catch (error) {

    formStatus.textContent =
        "Network error. Please check your internet connection.";

    formStatus.className = "error";

} finally {

    sendBtn.disabled = false;

    sendBtn.innerHTML =
        'Send Message <i class="fa-solid fa-paper-plane"></i>';

}

});/*JavaScript handles submission Visitor stays on your website*/