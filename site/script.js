const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".site-nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

const rsvpForm = document.querySelector("#rsvp-form");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#rsvp-status");
    const email = window.WEDDING_CONFIG?.rsvpEmail;

    if (!email) {
      status.textContent = "The couple's RSVP email has not been set up yet. Please contact them directly.";
      return;
    }

    const formData = new FormData(rsvpForm);
    const subject = encodeURIComponent(`Wedding RSVP — ${formData.get("name")}`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.get("name")}`,
        `Attendance: ${formData.get("attendance")}`,
        `Number of guests: ${formData.get("guests")}`,
        `Dietary needs or notes: ${formData.get("notes") || "None"}`,
      ].join("\n"),
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    status.textContent = "Your email app should open with your RSVP ready to send.";
  });
}
