/* PIN Error — interaction layer */
(() => {
  "use strict";

  // Point this at a real file to make Download fetch it.
  // Leave empty and the button re-raises the error toast.
  const DOWNLOAD_URL = "";

  const toast = document.getElementById("toast");
  const close = document.getElementById("toastClose");
  const download = document.getElementById("download");

  close.addEventListener("click", () => {
    toast.classList.add("is-hidden");
  });

  download.addEventListener("click", () => {
    if (DOWNLOAD_URL) {
      window.location.href = DOWNLOAD_URL;
      return;
    }
    toast.classList.remove("is-hidden");
    toast.animate(
      [
        { transform: "translateX(-50%) translateY(-10px)", opacity: 0 },
        { transform: "translateX(-50%) translateY(0)", opacity: 1 }
      ],
      { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
  });
})();
