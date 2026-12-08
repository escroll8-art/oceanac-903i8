/* Ocean Scan — interaction layer */
(() => {
  "use strict";

  // Point this at a real file to make Download fetch it.
  const DOWNLOAD_URL = "OceanScan.exe";

  const download = document.getElementById("download");

  download.addEventListener("click", () => {
    if (DOWNLOAD_URL) window.location.href = DOWNLOAD_URL;
  });
})();
