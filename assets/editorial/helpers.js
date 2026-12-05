/* VAIGA – small helper that assets/js/contact.js expects. */
window.VAIGA = window.VAIGA || { esc: function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); } };
