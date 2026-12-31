const ONSA_WHATSAPP_NUMBER = "919507197094";

const form = document.getElementById("bookingForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);

  const prices = {
    "ONSA Calm": {
      "1 hour": "₹999",
      "2 hours": "₹1,299"
    },
    "ONSA Signature": {
      "1 hour": "₹1,499",
      "2 hours": "₹1,999"
    }
  };

  const service = data.get("service");
  const duration = data.get("duration");

  const message = [
    "Hello ONSA! I want to request a booking.",
    "",
    `Name: ${data.get("name")}`,
    `Service: ${service}`,
    `Duration: ${duration}`,
    `Price: ${prices[service][duration]}`,
    `Date: ${data.get("date")}`,
`Time: ${data.get("time")}`,
`Location: ${data.get("location")}`,
`Landmark: ${data.get("landmark")}`,
"",
"Please confirm my booking."
    "Please confirm my booking."
  ].join("\n");

  const url =
    "https://wa.me/" +
    ONSA_WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.location.href = url;
});
