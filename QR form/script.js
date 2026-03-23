const BASE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfwFrx4G_yFwFg20zy9xRi868j3RXVDzhYEGiMkO4domUx--A/viewform";

const EVENT_FIELD = "entry.152715086";

function openQR(name, date, time) {
  const formUrl = `${BASE_FORM_URL}?${EVENT_FIELD}=${encodeURIComponent(name)}`;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(formUrl)}`;

  document.getElementById("qrImage").src = qrUrl;

  document.getElementById("eventName").innerText = name;
  document.getElementById("eventTime").innerText = date + " • " + time;

  document.getElementById("qrModal").style.display = "block";
}

function closeQR() {
  document.getElementById("qrModal").style.display = "none";
}
