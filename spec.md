# Specification

## Summary
**Goal:** Build a personal website builder app with a form-based editor, live preview, HTML export, and backend save/restore functionality.

**Planned changes:**
- Split-panel UI with a dark editorial theme: editor form on the left, live preview on the right, using dark background (~#0f0f0f), off-white text, and warm amber/gold accents with bold typography
- Editor form with fields for name, tagline/bio, profile photo URL, social/contact links, skills (add/remove tags), and projects (add/remove entries with title, description, link)
- Live preview panel that updates in real time as the user types, rendering a personal website layout including the hero banner image
- Hero banner image displayed at the top of the live preview, loaded from `frontend/public/assets/generated/site-hero-banner.dim_1200x400.png`, scaling responsively
- "Copy HTML" button that copies a fully self-contained HTML page (with inline CSS) to the clipboard and shows a confirmation toast
- "Save" button that stores form data to the backend (single Motoko actor); on page load, the app fetches and restores the last saved data with success/failure notifications

**User-visible outcome:** Users can fill in their personal website details and see a live preview update instantly, then either save their progress to restore later or copy the self-contained HTML to host independently.
