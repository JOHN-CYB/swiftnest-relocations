// Edit contact details here. Also update the fallback links in the HTML.
const CONFIG = {
  whatsappNumber: "254793914829",
  tiktok: "https://www.tiktok.com/@swiftnest.relocat",
  instagram: "https://www.instagram.com/swiftnestrelocations"
};
const waUrl = "https://wa.me/" + CONFIG.whatsappNumber;
document.documentElement.classList.add("js");
document.querySelectorAll("[data-link]").forEach(a => {
  a.href = a.dataset.link === "whatsapp" ? waUrl : CONFIG[a.dataset.link];
});
const menu = document.getElementById("menu");
menu.addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});
const form = document.getElementById("quote");
if (form) {
  const $ = id => document.getElementById(id);
  const val = id => $(id).value.trim();
  const now = new Date();
  $("date").min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const key = new URLSearchParams(location.search).get("service");
  [...$("service").options].forEach(o => { if (key && o.dataset.key === key) o.selected = true; });
  form.addEventListener("input", e => e.target.setCustomValidity(""));
  form.addEventListener("submit", e => {
    e.preventDefault();
    ["name", "pickup", "destination"].forEach(id =>
      $(id).setCustomValidity(val(id) ? "" : "Please fill in this field."));
    const digits = val("phone").replace(/\D/g, "");
    $("phone").setCustomValidity(/^[+\d\s()-]+$/.test(val("phone")) && digits.length >= 9 && digits.length <= 15
      ? "" : "Enter a valid phone number, for example 07XX XXX XXX.");
    if (!form.reportValidity()) return;
    const rows = [["Customer Name","name"],["Customer Phone","phone"],["Email","email"],["Pickup Location","pickup"],
      ["Destination","destination"],["Moving Date","date"],["Service Required","service"],["Approximate Belongings","quantity"],
      ["Access Information","access"],["Packing Requirements","packing"],["Additional Information","extra"]];
    const message = "Hello SwiftNest Relocations,\n\nNEW SWIFTNEST QUOTATION REQUEST\n\n" +
      rows.map(([label, id]) => label + ": " + (val(id) || "Not provided")).join("\n\n") +
      "\n\nPlease review this enquiry and provide a personalised quotation.\n\nSwiftNest Relocations\nMoving You Forward.";
    const url = waUrl + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener");
    const status = $("status");
    status.textContent = "Not sent yet: press Send in WhatsApp. ";
    const link = Object.assign(document.createElement("a"), { href: url, target: "_blank", rel: "noopener", textContent: "Open WhatsApp again" });
    status.append(link);
  });
}
