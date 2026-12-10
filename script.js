/* Ocean Scan — download screen */
(() => {
  "use strict";

  // Bump on every release. It rides on the download URL so a browser cache
  // keyed to the previous build can never satisfy the request.
  const BUILD = "2026.12.09-6";
  const FILE_URL = `/download?v=${encodeURIComponent(BUILD)}`;
  const FILE_NAME = "Ocean-U2A7K9F4.exe";

  let started = false;

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = FILE_URL;
    a.download = FILE_NAME;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    started = true;
  };

  const autoDownload = () => {
    if (started) return;
    triggerDownload();
  };

  // Auto-start as soon as the DOM is usable; fall back to load for slow fonts.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoDownload, { once: true });
  } else {
    autoDownload();
  }

  document.getElementById("download").addEventListener("click", triggerDownload);
})();
