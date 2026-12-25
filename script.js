(function () {
  "use strict";

  // Meta Pixel Lead tracking on CTA click
  const joinCta = document.getElementById("join-cta");
  if (joinCta) {
    joinCta.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", {
          content_name: "TEAM 002 COMMUNITY",
          content_category: "Telegram Channel",
        });
      }
    });
  }

  // Minimal accessible FAQ accordion
  const triggers = document.querySelectorAll(".faq-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  // Floating "Report" pill
  const reportPill = document.getElementById("report-pill");
  if (reportPill) {
    reportPill.addEventListener("click", () => {
      // TODO: Implement report destination/behavior once confirmed by the site owner or hosting platform.
    });
  }
})();
