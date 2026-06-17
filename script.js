const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navGroups = document.querySelectorAll(".nav-group");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("open", !expanded);
  });
}

navGroups.forEach((group) => {
  const button = group.querySelector(".nav-node");
  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const isOpen = group.classList.contains("open");
    navGroups.forEach((item) => {
      item.classList.remove("open");
      const trigger = item.querySelector(".nav-node");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    group.classList.toggle("open", !isOpen);
    button.setAttribute("aria-expanded", String(!isOpen));
  });
});

document.addEventListener("click", (event) => {
  navGroups.forEach((group) => {
    if (!group.contains(event.target)) {
      group.classList.remove("open");
      const button = group.querySelector(".nav-node");
      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    }
  });
});
