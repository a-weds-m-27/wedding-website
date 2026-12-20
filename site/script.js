const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });
}

// GitHub Pages serves "/repo/", "/repo/about" and "/repo/about.html" for the same pages,
// so compare page names without the ".html" extension.
const pageName = (path) => (path.split("/").pop() || "index").replace(/\.html$/, "");
const currentPage = pageName(window.location.pathname);
document.querySelectorAll(".site-nav a").forEach((link) => {
  if (pageName(link.getAttribute("href")) === currentPage) {
    link.setAttribute("aria-current", "page");
  } else {
    link.removeAttribute("aria-current");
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
