const $ = selector => document.querySelector(selector);

// Basic alert close control.
$(".dismiss-basic").addEventListener("click", () => {
  $(".basic-alert").hidden = true;
});

// Expand and collapse the premium recommendation details.
$("#recommendation-toggle").addEventListener("click", () => {
  const button = $("#recommendation-toggle");
  const details = $("#recommend-details");
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  details.hidden = expanded;
});

// Dismiss premium alert.
$("#dismiss-premium").addEventListener("click", () => {
  $("#premium-alert").classList.add("dismissed");
  $("#alert-feedback").textContent = "Alert dismissed.";
});

// Demo action buttons provide visible feedback; no storage API is connected.
$("#manage-storage").addEventListener("click", () => {
  $("#alert-feedback").textContent = "Storage management action selected (demo).";
});

$("#remind-later").addEventListener("click", () => {
  $("#alert-feedback").textContent = "We'll remind you later (demo).";
  $("#premium-alert").classList.add("reminded");
  window.setTimeout(() => $("#premium-alert").classList.remove("reminded"), 450);
});
