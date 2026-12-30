const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#main-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
const labels = {
  about: ["About us", "Our full story is coming soon."],
  contact: ["Contact us", "Our contact page is coming soon."],
  shop: ["Our coffee", "Our coffee details and shop are coming soon."],
  sample: ["Request a Sample", "The sample request page is not yet available."],
  availability: ["Ask About Availability", "Our availability inquiry page is coming soon."],
  facebook: ["Follow Us on Facebook", "Our official Facebook page link has not been added yet."]
};
const dialog = document.querySelector("#pending-dialog");
document.querySelectorAll("a[data-page]").forEach(link => {
  const key = link.dataset.page;
  const address = window.WILLABY[key];
  if (address) {
    link.href = address;
    if (key === "facebook") { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    return;
  }
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    document.querySelector("#dialog-title").textContent = labels[key][0];
    document.querySelector("#dialog-text").textContent = labels[key][1];
    dialog.showModal();
  });
});
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
