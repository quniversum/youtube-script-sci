// 1. SIMULATED API RESPONSE (JSON Data)
// In a real app, this would come from a fetch() call.
const scriptData = {
  metadata: {
    title: "The Terrifying Reason They Shut Down the Large Hadron Collider",
    author: "Q",
    views: "20K+",
    videoUrl: "https://www.youtube.com/watch?v=gHzJCs9-fC4",
  },
  content: [
    {
      type: "scene-heading",
      text: "TEASER: THE QUESTION OF EXISTENCE",
    },
    {
      type: "narration",
      text: "Before the most powerful machine ever built by human hands was allowed to fire its first shot, a question had to be answered. It was not a question of budget, or engineering. It was a question of existence itself: When we turn this machine on, will it destroy the world?",
    },
    {
      type: "scene-heading",
      text: "PART 1: THE ANATOMY OF A WORLD-EATER",
    },
    {
      type: "narration",
      text: "To understand the strangelet, we must first descend into the subatomic realm. We know protons and neutrons are made of 'up' and 'down' quarks. But physicists discovered a heavier, exotic sibling: the 'strange' quark.",
    },
    {
      type: "narration",
      text: "In 1984, Edward Witten proposed a radical idea. He theorized that under extreme pressure, a mixture of up, down, and strange quarks—'Strange Matter'—might be more stable than ordinary matter. This created a terrifying hypothesis: The Strangelet Contagion.",
    },
    {
      type: "action",
      text: "[Visual: Animation of a strangelet touching a nucleus and turning it into strange matter, spreading like a infection]",
    },
    {
      type: "narration",
      text: "If a strangelet carries a negative charge, it would attract ordinary nuclei. Upon contact, it would 'eat' the nucleus, converting it into strange matter. This would start a runaway chain reaction... converting the entire Earth into a hot, dead ball of strange matter roughly 100 meters across.",
    },
  ],
};

// 2. DOM MANIPULATION
document.addEventListener("DOMContentLoaded", () => {
  // A. Populate Metadata
  document.getElementById("script-title").textContent =
    scriptData.metadata.title;
  document.getElementById("script-author").textContent =
    scriptData.metadata.author;
  document.getElementById("script-views").textContent =
    scriptData.metadata.views;
  document.getElementById("script-video-link").href =
    scriptData.metadata.videoUrl;

  // B. Populate Script Body
  const container = document.getElementById("script-body");

  scriptData.content.forEach((block) => {
    const el = document.createElement("div");
    el.classList.add("script-block", block.type);

    // Add label for context
    if (block.type === "scene-heading") {
      el.innerHTML = `<h3>${block.text}</h3>`;
    } else if (block.type === "action") {
      el.innerHTML = `<span class="cue">[ACTION]</span> ${block.text}`;
    } else {
      el.innerHTML = `<p>${block.text}</p>`;
    }

    container.appendChild(el);
  });
});
