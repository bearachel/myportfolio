# Function Explanations — Bea Rachel Portfolio

## JavaScript (main.js)

**IIFE Wrapper** — Keeps all the code private so it doesn't conflict with other scripts.

**Reduced Motion Check** — Checks if the user disabled animations on their device. If yes, skip all animations.

**onScroll()** — Updates the scroll progress bar at the top and shrinks the header when scrolling down.

**Scroll Listener (Throttling)** — Limits how often onScroll runs so the page stays smooth and doesn't lag.

**Reveal-on-Scroll** — Makes elements fade in one by one when you scroll down to them.

**closeNav()** — Closes the mobile menu.

**Nav Toggle (Click)** — Opens the menu if closed, closes it if open when the hamburger button is clicked.

**Close on Link Click** — Closes the mobile menu after tapping a navigation link.

**Close on Escape Key** — Closes the mobile menu when you press Escape.

**Close on Resize** — Closes the mobile menu automatically when the screen becomes desktop size.

**Scroll Spy** — Highlights the navigation link that matches the section you're currently viewing.

---

## HTML (index.html)

**Header** — Logo, navigation links, and hamburger button.

**Hero Section** — Big intro with name, photo, and buttons.

**Marquee** — Auto-scrolling text banner for decoration.

**About Section** — Short bio and quick facts.

**Hobbies Section** — Five hobby cards with icons.

**Pets Section** — Photos of five pets.

**Multimedia Section** — Photo gallery and music player.

**Contact Section** — Phone, email, and address.

**Footer** — Copyright and back-to-top link.

---

## CSS (style.css)

**.is-scrolled** — Makes the header smaller when scrolling.

**.is-visible** — Triggers the fade-in animation.

**.is-open** — Shows the mobile menu.

**.active** — Highlights the current nav link.

**.img-missing** — Shows a placeholder when an image fails to load.
