/* 404: GitHub Pages let op hoofdletters. vaiga.eu/Latinova -> vaiga.eu/latinova */
(function () {
  var p = location.pathname, low = p.toLowerCase();
  if (p !== low && /^\/[a-z0-9._\/-]*$/.test(low)) {
    location.replace(low + location.search + location.hash);
  }
})();
