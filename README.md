<div align="center">

<img src="docs/banner.png" alt="RScan: scan documents, ID cards and passports at their real size" width="100%">

<h1>RScan</h1>

<b>A document scanner that prints things at the size they really are.</b><br>
Pages, ID cards, passports and deeds. Cropped clean, saved as PDF, and fully offline.

<br>

<a href="https://github.com/rifat-git-dev/rscan-app/releases/latest"><img alt="Android: download RScan 1.4.0 APK" src="https://img.shields.io/badge/Android-Download%20APK-3DDC84?style=for-the-badge&logo=android&logoColor=white"></a>
&nbsp;
<a href="#-on-windows"><img alt="Windows: download the RScan installer" src="https://img.shields.io/badge/Windows-Download%20for%20PC-0078D4?style=for-the-badge&logo=windows&logoColor=white"></a>
&nbsp;
<a href="https://rifat-git-dev.github.io/rscan-app/"><img alt="iPhone: open RScan in Safari" src="https://img.shields.io/badge/iPhone-Open%20in%20Safari-0A84FF?style=for-the-badge&logo=apple&logoColor=white"></a>
&nbsp;
<img alt="Works offline" src="https://img.shields.io/badge/Works-offline-1F1D1A?style=for-the-badge">

<br><br>

<a href="https://github.com/rifat-git-dev/rscan-app/releases"><img alt="Total downloads of every RScan release" src="https://img.shields.io/github/downloads/rifat-git-dev/rscan-app/total?style=for-the-badge&label=Total%20downloads&color=D9412A&labelColor=1F1D1A&cacheSeconds=3600" height="46"></a>

<br><br>

<img alt="Kotlin" src="https://img.shields.io/badge/Kotlin-1.9-7F52FF?logo=kotlin&logoColor=white">
<img alt="Android 8+" src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white">
<img alt="CameraX" src="https://img.shields.io/badge/CameraX-1.3-4285F4">
<img alt="ML Kit" src="https://img.shields.io/badge/ML%20Kit-on--device-FF6F00">
<img alt="iText 7" src="https://img.shields.io/badge/iText-7.2.5-1C1A17">
<img alt="No internet permission" src="https://img.shields.io/badge/INTERNET%20permission-none-00A86B">

<br><br>

[What it fixes](#-the-problem) · [Features](#-what-it-does) · [How a scan flows](#-how-a-scan-flows) · [Screens](#-screens) · [Real size, proven](#-real-size-proven) · [Try it](#-try-it-in-two-minutes) · [iPhone](#-on-iphone) · [Windows](#-on-windows) · [Privacy](#-privacy)

</div>

---

## 🧾 The problem

Every office in Bangladesh still asks for a **photocopy of your NID**, a **passport copy**, or a printed **deed page**. Phone scanners give you a photo stretched to fill an A4 page:

- the NID prints at the size of a postcard, so the clerk sends you back;
- the passport has to be folded flat, and one page always comes out curved;
- the scan app wants an account, uploads your ID to a server, and stamps a watermark on it.

**RScan is built for that queue.** An ID card comes out at **85.6 × 54 mm**, front above back, exactly like a photocopy. A passport is captured as **both open pages in one shot** and printed at **125 × 176 mm**. Nothing leaves your phone, because the app has no internet permission at all.

---

## ✨ What it does

| | Feature | What you get |
|:-:|---|---|
| 📄 | **Page scan** | Finds the page edges even on a white table, a busy floor or with a shadow across the page, a frame you fine-tune by dragging, and Magic Color / Grayscale / B&W filters that even out lamp glare and shadows |
| 🪪 | **ID card mode** | Front, then "now turn it over", then back. Exported at real size (85.6 × 54 mm) on one A4 page |
| 🛂 | **Passport mode** | Both open pages in a single shot, with a fold guide. Printed at 125 × 176 mm |
| 📚 | **Book mode** | One photo of an open book becomes two pages, split down the spine |
| 🗃️ | **Batch scan** | Tap the shutter page after page. Each page is cut to its own edges while you keep going. Tap any page at the end to fix its crop or filter |
| 🔤 | **Extract text** | Copy the words off a page, sign or notice. Edit them, copy, share or save as .txt. English and other Latin-letter text |
| 🕒 | **Timestamp camera** | Time, date, an optional note and your GPS position stamped on the photo, for site visits and clock-ins |
| 🧑‍💼 | **ID photo maker** | Passport, visa, one-inch and stamp sizes, a face guide, background swap (white, blue, red…), light fix, and a print sheet: 8 on 4 × 6 in or 28 on A4, at real size |
| 📜 | **Deed paper size** | A4, Fit-to-image, and Legal (8.5 × 14 in), the size of deeds (dolil), court papers and stamp paper |
| 🔎 | **Searchable PDF (OCR)** | Turn it on while saving. The text layer lets you search and copy words. Works offline |
| 🧰 | **13 PDF tools** | Merge, split, organize, rotate, compress, make searchable, repair, watermark, page numbers, protect, unlock, images → PDF, PDF → images |
| 🎓 | **Cover page maker** | Assignment and report covers: one student or a group, your teacher, course details and your varsity logo (background removed). Four designs, seven colours, Times New Roman or Calibri, A4 or Letter. Save as PDF, picture or Word |
| 📝 | **Word & Excel** | Word → PDF keeps headings, lists, tables, pictures and Bangla text. PDF → Word joins lines back into paragraphs and reads scanned pages. Word ⇄ Excel tables, and a photo of a table → Excel. Pick Times New Roman or Calibri for the Word files it makes |
| 🔳 | **QR & barcode** | Point the camera, read the code, open the link or copy the text |
| 🗂️ | **Library** | Sort, filter by type, search by name, share or open anything you saved |
| 🌀 | **Motion that feels right** | Animated logo on launch, sliding segmented controls, a magnifier while you drag a corner |

> **Offline by design.** Scanning, cropping, filters, OCR, barcodes and every PDF tool run on the phone. The manifest asks for the camera, your photos and, only if you switch it on for a timestamp, your location. Nothing else.

---

## 🔁 How a scan flows

```mermaid
flowchart LR
    A([Open RScan]) --> B{Pick a mode}
    B -->|Page / Book| C[Camera or<br/>Import photo]
    B -->|ID card| D[Front → turn over → back]
    B -->|Passport| E[Both pages,<br/>one shot]
    C --> F[Crop<br/>drag dots & sides]
    D --> F
    E --> F
    F --> G[Filter<br/>Magic Color · B&W]
    G --> H[Review<br/>reorder · delete · add]
    H --> I{Save}
    I -->|PDF| J[Real size or Large<br/>A4 · Legal · Fit<br/>optional OCR]
    I -->|JPG| K[One image per page]
    J --> L[(Library)]
    K --> L
    L --> M[Share · open · PDF tools]
```

---

## 📱 Screens

<p align="center">
  <img src="docs/strip.png" alt="Home, passport camera, crop, filter and library screens" width="100%">
</p>

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/screenshots/splash.png" alt="Animated launch screen" width="200"><br><sub><b>Launch</b><br>The mark builds itself: rings, laser scan, wordmark</sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/camera_id.png" alt="ID card camera guide" width="200"><br><sub><b>ID card</b><br>A card-shaped guide that tells you which side is next</sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/crop.png" alt="Crop screen" width="200"><br><sub><b>Crop</b><br>Small dots, a magnifier, and the frame never leaves the photo</sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/review_id.png" alt="Review pages" width="200"><br><sub><b>Review</b><br>Drag to reorder, tap to delete, add more pages</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/export_id.png" alt="Save sheet with real size option" width="200"><br><sub><b>Save</b><br>Real size or Large, paper size, searchable text</sub></td>
    <td align="center"><img src="docs/screenshots/filter.png" alt="Filters" width="200"><br><sub><b>Filters</b><br>Magic Color whitens paper and keeps the ink</sub></td>
    <td align="center"><img src="docs/screenshots/library.png" alt="Library" width="200"><br><sub><b>Library</b><br>Everything you saved, sorted and searchable</sub></td>
    <td align="center"><img src="docs/screenshots/tools.png" alt="PDF tools" width="200"><br><sub><b>PDF tools</b><br>Thirteen tools, grouped by what you want to do</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/batch_review.png" alt="Batch scan review" width="200"><br><sub><b>Batch scan</b><br>Four imports, each cut to its own edges</sub></td>
    <td align="center"><img src="docs/screenshots/extract_text.png" alt="Extracted text" width="200"><br><sub><b>Extract text</b><br>Edit, copy, share or save as .txt</sub></td>
    <td align="center"><img src="docs/screenshots/timestamp.png" alt="Timestamp camera" width="200"><br><sub><b>Timestamp</b><br>Time and date on the photo, place if you want</sub></td>
    <td align="center"><img src="docs/screenshots/id_photo.png" alt="ID photo maker" width="200"><br><sub><b>ID photo</b><br>New background, light fix, print sheet</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/cover.png" alt="Cover page maker" width="200"><br><sub><b>Cover page</b> · new<br>Your logo, group or single, four designs</sub></td>
    <td></td><td></td><td></td>
  </tr>
</table>

---

## 📏 Real size, proven

These are the actual PDFs the app wrote on a test phone, measured with PyMuPDF. The cards and booklet are made-up specimens.

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/pdf_id_page.png" alt="ID card PDF page" width="300"></td>
    <td align="center" width="50%"><img src="docs/screenshots/pdf_passport_page.png" alt="Passport PDF page" width="300"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>ID card on A4</b><br>front and back, each <code>85.6 × 54.0 mm</code></sub></td>
    <td align="center"><sub><b>Passport on A4</b><br>both pages, <code>125.0 × 176.0 mm</code></sub></td>
  </tr>
</table>

| Output | Page | Placed image |
|---|---|---|
| ID card · Real size · A4 | 210 × 297 mm | 2 × **85.6 × 54.0 mm**, centred, front above back |
| Passport · Real size · A4 | 210 × 297 mm | **125.0 × 176.0 mm**, centred |
| Page scan · A4 · OCR on | 210 × 297 mm | full page, with a selectable text layer |

Print at **100% / Actual size** (not "Fit to page") and the copy matches the original card.

---

## 🚀 Try it in two minutes

1. **Install.** Download the APK from [Releases](https://github.com/rifat-git-dev/rscan-app/releases/latest) and open it. Allow "install unknown apps" if Android asks.
2. **Scan your NID.** Tap **ID card**, shoot the front, turn it over, shoot the back.
3. **Fix the frame.** Drag a dot to a corner, or a side bar to move a whole edge. A magnifier shows what is under your finger.
4. **Save.** Keep **Real size** and **A4**, then tap **Save PDF**. Want to search it later? Switch on **Searchable text** first.
5. **Print or share.** It's in **Library**. Print at actual size, or share it straight to WhatsApp or email.

<details>
<summary><b>📶 Turn on airplane mode and try again</b></summary>
<br>
Everything above still works: camera, crop, filters, OCR, barcodes and all the PDF tools. The app does not even ask for internet permission. The only optional extra that needs a one-time download is <b>Smart</b> scan (Google's document scanner, installed through Play Services). Without it, the normal camera still finds the edges by itself.
</details>

### <img src="https://cdn.simpleicons.org/apple/0A84FF" width="18" alt=""> On iPhone

There is no App Store download. RScan for iPhone runs in Safari and can sit on your Home Screen like any other app.

1. Open **[rifat-git-dev.github.io/rscan-app](https://rifat-git-dev.github.io/rscan-app/)** in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open it from the Home Screen and allow the camera.

After the first visit it works with no internet. It has the same tools and the same look as the Android app: every camera mode, the Library and History, the cover page and ID photo makers, all the PDF tools, and the Word and Excel converters. What it can't do yet: it has no face finder in the ID photo maker (you place the face in the oval yourself), and text reading covers English and other Latin-letter languages only.

### <img src="https://cdn.simpleicons.org/windows/0078D4" width="18" alt=""> On Windows

RScan also runs on a Windows PC, with the same tools. Pick one way:

- **Installer.** From the [latest release](https://github.com/rifat-git-dev/rscan-app/releases/latest), download **RScan-Setup-1.4.0.exe** and run it. It adds RScan to the Start menu and the desktop.
- **No install.** Download **RScan-Portable-1.4.0.exe** from the same page and just open it, from a pen drive if you like.
- **From the browser.** Open [rifat-git-dev.github.io/rscan-app](https://rifat-git-dev.github.io/rscan-app/) in Edge or Chrome and click the install icon at the right end of the address bar. This copy updates itself.

The download isn't signed by a paid certificate yet, so Windows may show "Windows protected your PC". Click **More info**, then **Run anyway**. On a PC you can drag files onto the window to add them, and a webcam works as the scanner camera.

---

## 🔒 Privacy

- **No internet permission.** Android itself blocks the app from going online.
- **Location only when you ask.** The timestamp camera asks for it only when you switch on "Add where I am". It is read from the phone's GPS and written into that one photo, nowhere else.
- **No account, no ads, no tracking.** Your scans stay in the app's own folder on your phone.
- **Your ID stays yours.** Nothing is uploaded, ever.
- **Same on iPhone and Windows.** The iPhone and PC versions keep scans on the device. Nothing is sent to any server; the website only delivers the app itself.

<details>
<summary><b>📚 Built with</b></summary>

Kotlin · CameraX · ML Kit (on-device text and barcode recognition) · iText 7 · Material Components. The iPhone and Windows versions are TypeScript, with pdf.js, pdf-lib, Tesseract.js and ZXing, and the Windows app is wrapped with Electron.

Times New Roman and Calibri are shown with free look-alikes that have the same letter widths: [Tinos](https://github.com/googlefonts/tinos) and [Carlito](https://github.com/googlefonts/carlito) (renamed RScan Office Sans in the app), both under the SIL Open Font License.

</details>
**Saved files:** `Android/data/com.rscan.app/files/RScan/` (and a copy in Downloads if you turn that on).

---

<div align="center">

Made by **Md Shahriar Rifat** · CSE, Bangladesh University

<sub>Sample cards, booklet and notices in the screenshots are fictional specimens.</sub>

</div>
