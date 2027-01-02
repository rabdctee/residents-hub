/* ============================================================
   bookings-switch.js — shows or hides the booking links
   ============================================================
   Controls "Book the MRC" and "Book the Gym" on the Home page,
   in the menu on every page, and in the Hub's search.

   To SHOW them: change 'no' to 'yes' on the next line.
   To HIDE them: change it back to 'no'.
   ============================================================ */
var SHOW_BOOKING_LINKS = 'no';

if (String(SHOW_BOOKING_LINKS).trim().toLowerCase() === 'yes') document.documentElement.classList.add('show-bookings');
