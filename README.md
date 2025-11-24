# Dynamic Script Renderer (JSON-to-DOM)

A Proof-of-Concept (PoC) demonstrating **"Content-as-Data"** principles. This lightweight application fetches structured text from a JSON object and dynamically renders it into a readable UI using vanilla JavaScript.

The content used in this demo is my technical script **"The Terrifying Reason They Shut Down the Large Hadron Collider,"** which generated **20K+ views** on YouTube.

## 🎯 Project Goal
To demonstrate how technical documentation and media scripts can be decoupled from the presentation layer (HTML) and managed as structured data (JSON). This approach mimics Headless CMS architectures used in modern technical writing environments.

## 🚀 Key Features

*   **Client-Side Rendering:** Content is generated programmatically via DOM manipulation rather than hard-coded HTML.
*   **Data Modeling:** The script is structured as a JSON object with distinct types (`metadata`, `scene-heading`, `narration`, `action`), allowing for conditional styling based on content type.
*   **Responsive UI:** A clean, card-based layout using CSS3 Flexbox/Grid principles.
*   **Zero Dependencies:** Built entirely with native browser technologies (No frameworks required).

## 🛠️ Tech Stack

*   **HTML5:** Semantic structure and containerization.
*   **CSS3:** Custom typography and responsive layout.
*   **JavaScript (ES6+):** Array iteration (`forEach`), DOM injection, and object manipulation.

## 📂 Project Structure

```text
.
├── index.html    # Application entry point
├── style.css     # Presentation layer
├── script.js     # Data store (JSON) and rendering logic
├── logo.JPG      # Assets
└── README.md     # Documentation
