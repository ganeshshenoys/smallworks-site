// Google Analytics, shared by all of Ganesh's sites (measurement ID G-PG03BSTCS1).
// Load this before the Google tag. Advertising is off for everyone, and analytics cookies are off in the
// EEA, the UK and Switzerland, where visitors would have to agree first.
window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
(function () {
  var noCookies = [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
    "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
  ];
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", region: noCookies });
  gtag("js", new Date());
})();
