---
title: "PDF Digital Signage: Show Documents & Flyers on TVs"
date: "2026-12-26"
dateModified: "2026-12-26"
category: "Screen Playbooks"
summary: "Illustrated guide to displaying PDF flyers, menus, and multi-page decks on Android TV and Windows signage with page selection, Fit/Fill, and caching."
coverImage: "/blog/pdf-digital-signage/pdf-digital-signage-live-tv-preview-screen.webp"
author:
  name: "Sam Reed"
  picture: "/author/editorial.png"
  role: "Solutions Architecture at Variabl Screens"
tags:
  - "PDF Digital Signage"
  - "Display PDF on TV"
  - "PDF Menu Board"
  - "Digital Signage Documents"
  - "Android TV PDF Signage"
  - "Windows Digital Signage"
faqs:
  - question: "Can I display a specific page from a multi-page PDF on my TV screen?"
    answer: "Yes. When you upload or pick a PDF in Variabl Screens, the Pages tab generates thumbnails for every page (up to 60 pages) so you can choose the exact single page you want on that slide — and add additional slides for other pages if you want to rotate through a deck."
  - question: "What is the maximum PDF file size supported?"
    answer: "You can upload PDF files up to 50 MB directly into your cloud Media Library (Assets) and reuse them across multiple playlists and screens."
  - question: "How do I avoid cropping important text on a vertical or letter-sized PDF?"
    answer: "Open the Style tab inside the PDF dialog and set Document Fit to Fit inside frame. That keeps 100% of the page visible while letting you pick a clean matching background color (Black, Slate, Charcoal, White, Soft Gray, or any custom hex code)."
  - question: "How are PDFs rendered on Android TV and Windows displays?"
    answer: "Both players cache PDF files locally on the device. On Android TV, the native PdfRenderer rasterizes your selected page into a crisp local PNG cache so subsequent rotations display instantaneously offline with zero lag."
  - question: "Should I use the PDF app or the Image app for flyers and menus?"
    answer: "Use the PDF app whenever your team exports menus, schedules, safety sheets, or slide decks directly from Canva, PowerPoint, Google Docs, or Word as PDFs. Use the Image app for standalone PNG/JPG photos or web graphics."
  - question: "Can I rotate PDF slides alongside Power BI dashboards and YouTube videos?"
    answer: "Yes. PDF slides sit inside the exact same playlist engine as Power BI reports, YouTube videos and live streams, static images, weather, and custom announcements."
---

# PDF Digital Signage: Show Documents & Flyers on TVs

Menus, shift schedules, HR notices, compliance posters, conference agendas, and executive slide decks almost always start life as **PDFs**. Trying to open a PDF inside a regular TV browser usually leaves you stuck with PDF viewer toolbars, tiny unzoomed pages, scrollbars, and broken offline behavior.

**Variabl Screens** (powered by the **Variabl** console shown below) includes a dedicated **PDF** digital signage app with an instant live preview, visual page picker for multi-page documents, **Fit / Fill** framing, custom background colors, and local offline caching across [Android TV and Windows players](/#players).

---

## Why Use the Native PDF App Instead of Screenshots?

- **Upload PDFs up to 50 MB directly** — no need to export every page of a presentation or menu into separate PNG files.
- **Pick any exact page visually** — progressive thumbnails let you select Page 1, Page 3, or any specific page of a multi-page deck while previewing it live in `16:9` Landscape or `9:16` Portrait.
- **Zero PDF viewer chrome** — no browser toolbar, page-counter overlay, zoom bar, or download icons on your wall TV.
- **Native offline rendering** — Android TV caches the PDF locally and pre-renders your selected page via Android's native `PdfRenderer` into a crisp local image cache so every rotation loop switches instantaneously, even during Wi-Fi drops.

---

## Step 1: Open the PDF App Inside Playlists

1. Click **Playlists (1)** in the left sidebar.
2. Choose the playlist you want to edit from the playlist dropdown **(2)** (for example, `Sample Office Display`), or create a new playlist with **+ New**.
3. In the **Apps** panel on the right, click **PDF (3)** (*Documents & flyers*).

![Variabl Screens Playlists view highlighting the Playlists sidebar, playlist selector dropdown, and PDF app card in the Apps panel](/blog/pdf-digital-signage/open-pdf-app-digital-signage-playlist.webp)

---

## Step 2: Upload a PDF or Choose One from Assets

The **PDF** modal opens on the **Pages** tab:

1. Click **+ Upload PDF (1)** to upload any `.pdf` file up to **50 MB** from your computer. Uploaded documents are automatically saved to your cloud **Media Library (Assets)** with their page count and file size so you can reuse them across playlists.
2. Or click an existing PDF from your **Assets** list **(2)** to load it immediately.

![PDF app modal showing the Upload PDF button and cloud Assets PDF library list alongside the Live Preview pane](/blog/pdf-digital-signage/upload-choose-pdf-assets-library-digital-signage.webp)

---

## Step 3: Pick Your Page and Verify the Live Screen Preview

Once your document loads, the left rail displays every page thumbnail in the PDF alongside a high-resolution **Live Preview** on the right (`Landscape 16:9` or `Portrait 9:16` depending on your playlist orientation):

1. Stay on the **Pages (1)** tab (you can swap documents anytime via **Change PDF**).
2. Click the thumbnail for the specific page you want to display **(2)** (for example, **Page 1** — highlighted with the green **Selected** pill). The right-hand **Live Preview** updates immediately so you can check readability from across the room.
3. If your layout already looks right, click **Save** (or **Update Slide** when editing an existing slide) **(3)** — or switch to the **Style** tab in Step 4 to customize framing and background colors first.

![PDF dialog Pages tab highlighting the Pages tab, selected Page 1 thumbnail card, Save button, and crisp Landscape 16:9 Live Preview](/blog/pdf-digital-signage/select-pdf-page-thumbnail-live-preview-signage.webp)

> **Rotating through a multi-page PDF deck:** Because each slide maps cleanly to a single page, you can add Page 1, Page 2, and Page 3 as consecutive slides in your playlist — giving each page its own exact display duration (for instance, `10s` for a cover page and `25s` for a dense schedule table) or weaving other content between pages.

---

## Step 4: Customize Slide Title, Document Fit & Background Colour

Switch to the **Style** tab whenever you want to fine-tune how the document sits on screen:

1. Click the **Style (1)** tab at the top of the left rail.
2. Adjust **Slide Title** and **Document Fit (2)**:
   - **Fit inside frame:** Shows 100% of the PDF page with zero cropping — best for menus, compliance sheets, and A4/Letter documents on 16:9 screens.
   - **Fill frame:** Scales the page edge-to-edge across the entire TV — best when your PDF slide was designed at exact 16:9 (landscape) or 9:16 (portrait) dimensions.
3. Set **Background Colour (3):** Pick one of the five built-in presets (**Black**, **Slate**, **Charcoal**, **White**, **Soft Gray**) or enter any custom hex color (like `#faf9f6`) so the area around a fitted document matches the page margin cleanly.
4. Click **Save / Update Slide (4)** to publish the slide to your playlist.

![PDF dialog Style tab highlighting the Style tab, Slide Title and Document Fit controls, Background Colour picker with preset swatches, and Save button](/blog/pdf-digital-signage/style-pdf-document-fit-background-color-digital-signage.webp)

---

## Combine PDFs with Dashboards, Images & Live Video

Your PDF slide rotates seamlessly alongside every other app in Variabl Screens. Build complete lobby, cafeteria, or command-room playlists by pairing PDF notices with:

- Static brand banners and menus using our [Image digital signage guide](/blog/display-images-posters-digital-signage-tv-screens)
- Live BI metrics using our [Power BI SSO & Service Principal integration guide](/blog/how-to-integrate-power-bi-with-variabl-screens)
- Promotional clips, news feeds, and 24/7 broadcasts using our [YouTube digital signage guide](/blog/youtube-videos-live-streams-playlists-digital-signage)

---

## Tips for Crisp, Readable PDF Wallboards

- **Design landscape slides in 16:9:** When exporting from PowerPoint, Google Slides, or Canva for a horizontal TV, use a **16:9 widescreen** canvas so the page fills the display naturally with minimal margins.
- **Use Portrait mode for vertical flyers:** If you are putting A4 or US Letter vertical posters on a wall, mount the screen vertically and switch the playlist orientation to **Portrait** — the PDF preview automatically switches to `9:16` so you can verify legibility before going live.
- **Keep file sizes lean:** Although uploads support up to **50 MB**, exporting print-ready PDFs at standard screen resolution (`150–200 DPI`) keeps initial sync fast across remote locations while staying razor-sharp on 4K displays.
- **Avoid password-protected PDFs:** Encrypted PDFs requiring a password prompt cannot be parsed for unattended displays — export an unlocked copy before uploading to Assets.
