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
  const events = [...rsvpForm.querySelectorAll("[data-event]")].map((group) => ({
    name: group.dataset.event,
    attendance: group.querySelector("select"),
    guests: group.querySelector("input"),
  }));
  const isDeclined = ({ attendance }) => attendance.value === "Regretfully declines";

  // A guest count only applies to events the guest is attending.
  const updateGuestFields = () => events.forEach((item) => {
    item.guests.disabled = isDeclined(item);
  });
  events.forEach(({ attendance }) => attendance.addEventListener("change", updateGuestFields));
  // Browsers can restore earlier answers when a guest returns to the page.
  window.addEventListener("pageshow", updateGuestFields);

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
        "",
        ...events.map((item) =>
          isDeclined(item)
            ? `${item.name}: ${item.attendance.value}`
            : `${item.name}: ${item.attendance.value} (guests: ${item.guests.value})`,
        ),
        "",
        `Dietary needs or notes: ${formData.get("notes") || "None"}`,
      ].join("\n"),
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    status.textContent = "Your email app should open with your RSVP ready to send.";
  });
}
