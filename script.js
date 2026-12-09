/* Ocean Scan — download screen */
(() => {
  "use strict";

  const FILE_URL = "OceanScan.exe";

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = FILE_URL;
    a.download = "OceanScan.exe";
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  // Kick off the download as soon as the page is ready.
  window.setTimeout(triggerDownload, 400);

  document.getElementById("download").addEventListener("click", triggerDownload);
})();
