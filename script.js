// Add a dedicated, adult-managed ONSA business WhatsApp number here after it is confirmed.
const ONSA_WHATSAPP_NUMBER = "";
const form = document.getElementById("bookingForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!ONSA_WHATSAPP_NUMBER) {
    document.getElementById("formNote").textContent =
      "Booking contact is not active yet. The ONSA team must add its dedicated business WhatsApp number.";
    return;
  }
  const data = new FormData(form);
  const message = `ONSA booking request\nName: ${data.get("name")}\nExperience: ${data.get("service")}\nDuration: ${data.get("duration")}\nDate: ${data.get("date")}\nTime: ${data.get("time")}\nPlease confirm availability.`;
  window.open(`https://wa.me/${ONSA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
