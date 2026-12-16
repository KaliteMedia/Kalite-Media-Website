/* Shared settings for the free tools.
   EDIT HERE when the offer changes (for example after January 31). Both tool pages read this. */
window.KALITE = {
  offer: {
    tag: "January Only",
    title: "Grab a Free Social Check-Up",
    text: "We'll look at your page and send you 3 specific fixes within 48 hours. No pitch-fest, no strings, just a second set of eyes.",
    fine: "10 spots · Ends January 31",
    button: "Claim My Free Check-Up"
  },
  packages: {
    sidekick: { name: "The Sidekick", price: "from $350/mo" },
    copilot:  { name: "The Co-Pilot", price: "from $650/mo" },
    fullteam: { name: "The Full Team", price: "from $1,000/mo" }
  },
  /* Response log: paste the Google Apps Script web app URL here (ends in /exec).
     Leave it empty and nothing is sent anywhere. */
  sheetUrl: "https://script.google.com/macros/s/AKfycbw2CmWiIMNty2FBLzhWDSBpZYTHFhuxQUVo39urJBelvACEj5PHyo25MqcdJCxBGP8heQ/exec",
  /* Builds a link to the contact form on the home page and pre-fills the message,
     so the person doesn't have to explain where they came from. */
  contactUrl: function (from, message) {
    var p = new URLSearchParams({ from: from, msg: message });
    return "/?" + p.toString() + "#contact";
  }
};

/* Sends one anonymous event to the Google Sheet. Never blocks the page. */
window.KALITE.track = function (payload) {
  var url = window.KALITE.sheetUrl;
  if (!url) return;
  var body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: "text/plain;charset=utf-8" }))) return;
  } catch (e) {}
  try { fetch(url, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body }); } catch (e) {}
};
window.KALITE.newId = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
/* Where the visitor came from: ?utm_source=... if present, else the referring site, else "direct". */
window.KALITE.source = function () {
  var utm = new URLSearchParams(location.search).get("utm_source");
  if (utm) return utm;
  try { var h = new URL(document.referrer).hostname.replace(/^www\./, ""); if (h && h !== location.hostname) return h; } catch (e) {}
  return "direct";
};

/* Fills an .offer box from the settings above. */
window.renderOffer = function (el, opts) {
  var o = window.KALITE.offer, pk = opts.pkg ? window.KALITE.packages[opts.pkg] : null;
  el.innerHTML =
    '<span class="tag">' + o.tag + '</span>' +
    '<h3>' + o.title + '</h3>' +
    '<p>' + o.text + '</p>' +
    '<a class="btn orange" href="' + window.KALITE.contactUrl(opts.from, opts.message) + '">' + o.button + ' →</a>' +
    '<p class="fine">' + o.fine + '</p>' +
    (pk ? '<p class="fit">' + opts.fitLine.replace('{pkg}', '<strong>' + pk.name + '</strong>') + ' (' + pk.price + ')</p>' : '');
  if (opts.id) el.querySelector("a.btn").addEventListener("click", function () {
    window.KALITE.track({ event: "checkup", id: opts.id });
  });
};
