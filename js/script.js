// ===== Jay Mataji Aluminium - shared script (used on every page) =====

// Remember that this visitor has already seen the site (so the splash shows only once per visit)
try { sessionStorage.setItem('jmaVisited', '1'); } catch (e) {}

// Loading splash: hide after the page loads (about 1.4 seconds at most)
(function () {
  var loader = document.getElementById('loader');
  if (!loader) return;
  var hidden = false;
  function hideLoader() {
    if (hidden) return;
    hidden = true;
    loader.classList.add('hide');
  }
  window.addEventListener('load', function () { setTimeout(hideLoader, 1300); });
  setTimeout(hideLoader, 3000); // safety: never block the page
})();

// Mobile menu
(function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  // Close the menu after tapping a link
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Footer year
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
