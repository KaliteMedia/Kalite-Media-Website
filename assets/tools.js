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
  /* Builds a link to the contact form on the home page and pre-fills the message,
     so the person doesn't have to explain where they came from. */
  contactUrl: function (from, message) {
    var p = new URLSearchParams({ from: from, msg: message });
    return "/?" + p.toString() + "#contact";
  }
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
};
