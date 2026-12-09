"use strict";
// Discourages basic email harvesters; not protection against determined scrapers.
const email = String.fromCharCode(...[63,50,48,59,63,50,61,57,49,33,58,55,52,54,32,19,52,62,50,58,63,125,48,60,62].map(n => n ^ 83));
const link = document.getElementById("contact-email");
link.textContent = email;
link.href = "mailto:" + email;
link.hidden = false;
