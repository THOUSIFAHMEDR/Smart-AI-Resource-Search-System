# BIBLIO-SEARCH // Digital Library Book & Novel Search 📚
### A Simple and Highly Effective College Mini-Project for Resource Cataloging & Reading Access

![Project Status](https://img.shields.io/badge/Project_Status-COMPLETE-brightgreen?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Tech_Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-orange?style=for-the-badge)
![Evaluation Grade](https://img.shields.io/badge/Project_Grade-EXCELLENT-blue?style=for-the-badge)

BIBLIO-SEARCH is a clean, modern, and highly elegant library database search kiosk designed as an interactive college mini-project. The primary goal is to help users search a comprehensive database of popular novels, books, and articles, and instantly **access and read** them digitally without manual effort.

Users can type in a single search bar to dynamically search titles, authors, genres, or keywords, click on any book to read its synopsis, browse multi-chapter text pages in an interactive e-reader, bookmark books to a local personal bookshelf, and post live user reviews.

---

## 🌟 Key Features

### 🔍 Unified Search & Dynamic Catalog
*   **Live Query Filtering:** Instantly filters a curated collection of 8 popular novels and books across four genres (Sci-Fi, Classics, Technology, Biography) as you type.
*   **Genre Quick Filters:** Single-click category tabs to narrow focus immediately.
*   **Star rating badges:** Displays real-time community averages for each novel in the listing.

### 📖 Instant Digital Access Card
*   **Graphical CSS Cover Mockups:** Dynamically renders themed book covers using CSS backgrounds and typography layouts.
*   **Full Synopsis & Telemetry:** Displays author, pages count, publish year, community stars rating, and a synopsis.

### 📱 Interactive Chapter E-Reader
*   **Chapter Selector Dropdown:** Select between multiple chapters (e.g. Chapter 1, Chapter 2) containing readable story text segments.
*   **Paper Scroll Pane:** Scrollable, high-contrast reading window optimized for reading comfort.

### 💾 Local Saved Bookshelf
*   **Personal Reading Shelf:** Toggle the bookmark button to save books to a personal shelf, persisted across sessions via browser `localStorage`.
*   **Quick Recall:** Click favorites in the shelf to open them instantly, or click the trash icon to remove them.

### 💬 Active Reviews & Comments Feed
*   **Rating Picker:** Interactive 5-star rating picker with hovering highlights.
*   **Live Reviews Log:** Type comments and submit to append them live to the community feed, recalculating book averages instantly.

---

## 🛠️ Technology Stack
*   **Structure:** Semantic HTML5
*   **Styling:** Modern Vanilla CSS featuring responsive grid panels, glassmorphism card interfaces, star ratings icons, scroll bounds, and flex structures.
*   **Logic:** Vanilla ES6 Javascript (Catalog arrays, text filtering, e-reader chapter pagination, localStorage favorites, and review log binding).
*   **Icons:** Lucide Icons (CDN)
*   **Typography:** Google Fonts (Orbitron, Inter, Share Tech Mono)

---

## 💻 Local Setup & Installation

The application runs entirely on the client side in any modern web browser. No external servers, packages, or build compilers are required.

1.  **Download the Folder:**
    Ensure `index.html`, `style.css`, and `app.js` are in the same directory.
2.  **Open in Browser:**
    Double-click `index.html` to open it in Chrome, Edge, or Firefox.
    *   On Windows:
        ```powershell
        Start-Process index.html
        ```
    *   Or open using the Visual Studio Code *Live Server* extension.

---

## 🎛️ Operations Manual
*   **Browse & Search:** Type "dune", "orwell", or "code" in the search box.
*   **Read Online:** Click a book. Review its details on the right panel, select a chapter in the drop-down, and read it in the scrollable viewport.
*   **Save to Shelf:** Click **Bookmark to Bookshelf**. The book will instantly appear in the bottom-left favorites drawer.
*   **Review Books:** Click a star rating, type your comment in the review box, and click **Post**. Your review will appear instantly in the feed.
