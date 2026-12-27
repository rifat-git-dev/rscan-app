<div align="center">

<img src="docs/banner.png" alt="RScan: scan documents, ID cards and passports at their real size" width="100%">

<h1>RScan</h1>

<b>A document scanner that prints things at the size they really are.</b><br>
Pages, ID cards, passports and deeds. Cropped clean, saved as PDF, and fully offline.

<br>

<img alt="Version 1.4.1" src="https://img.shields.io/badge/Version-1.4.1-D9412A?style=for-the-badge">
<img alt="Works offline" src="https://img.shields.io/badge/Works-offline-1F1D1A?style=for-the-badge">
<img alt="No account" src="https://img.shields.io/badge/Account-not%20needed-00A86B?style=for-the-badge">
<img alt="Price: free" src="https://img.shields.io/badge/Price-free-F5B81C?style=for-the-badge">

<br>

<a href="https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-1.4.1.apk"><img alt="Download for Android" height="42" src="https://img.shields.io/badge/Download-Android%20(APK%2C%20100%20MB)-3DDC84?style=for-the-badge&logo=android&logoColor=white"></a>
<a href="https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-Setup-1.4.1.exe"><img alt="Download for Windows" height="42" src="https://img.shields.io/badge/Download-Windows%20(setup%2C%20117%20MB)-0078D4?style=for-the-badge&logo=windows&logoColor=white"></a>
<a href="https://rifat-git-dev.github.io/rscan-app/"><img alt="Open the iPhone and web app" height="42" src="https://img.shields.io/badge/Open-iPhone%20and%20web%20app-0A84FF?style=for-the-badge&logo=apple&logoColor=white"></a>

<br><br>

<a href="https://github.com/rifat-git-dev/rscan-app/releases"><img alt="Total downloads of every RScan release" src="https://img.shields.io/github/downloads/rifat-git-dev/rscan-app/total?style=for-the-badge&label=Total%20downloads&color=D9412A&labelColor=1F1D1A&cacheSeconds=3600" height="46"></a>
&nbsp;
<a href="https://github.com/rifat-git-dev/rscan-app/stargazers"><img alt="Stars on GitHub" src="https://img.shields.io/github/stars/rifat-git-dev/rscan-app?style=for-the-badge&label=Stars&color=F5B81C&labelColor=1F1D1A&cacheSeconds=3600" height="46"></a>

<br><br>

[Why](#-the-problem) &nbsp;•&nbsp; [Features](#-what-it-does) &nbsp;•&nbsp; [New](#-new-in-141) &nbsp;•&nbsp; [How it flows](#-how-a-scan-flows) &nbsp;•&nbsp; [Screens](#-screens) &nbsp;•&nbsp; [Real size](#-real-size-proven) &nbsp;•&nbsp; [Try it](#-try-it-in-two-minutes) &nbsp;•&nbsp; [Download](#-download) &nbsp;•&nbsp; [Tested](#-test-results) &nbsp;•&nbsp; [Privacy](#-privacy) &nbsp;•&nbsp; [Limits](#-known-limits) &nbsp;•&nbsp; [Developer](#-developer)

<br>

<table>
<tr>
<td align="center" width="140"><h3>8</h3>camera modes</td>
<td align="center" width="140"><h3>13</h3>PDF tools</td>
<td align="center" width="140"><h3>85.6&nbsp;×&nbsp;54</h3>mm ID card copy</td>
<td align="center" width="140"><h3>3</h3>platforms</td>
<td align="center" width="140"><h3>0</h3>internet permission</td>
</tr>
</table>

<img alt="Kotlin" src="https://img.shields.io/badge/Kotlin-1.9-7F52FF?logo=kotlin&logoColor=white">
<img alt="Android 8+" src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white">
<img alt="CameraX" src="https://img.shields.io/badge/CameraX-1.3-4285F4">
<img alt="ML Kit" src="https://img.shields.io/badge/ML%20Kit-on--device-FF6F00">
<img alt="iText 7" src="https://img.shields.io/badge/iText-7.2.5-1C1A17">
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-iPhone%20%26%20PC-3178C6?logo=typescript&logoColor=white">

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

### 📷 Scan

| | Feature | What you get |
|:-:|---|---|
| 📄 | **Page scan** | Finds the page edges even on a white table, a busy floor or with a shadow across the page, a frame you fine-tune by dragging, and Magic Color / Grayscale / B&W filters that even out lamp glare and shadows |
| 🗃️ | **Batch scan** | Tap the shutter page after page. Each page is cut to its own edges while you keep going. At the end, tap a page to fix it, or **Add pages** from the camera or the gallery |
| 🪪 | **ID card mode** | Front, then "now turn it over", then back. Exported at real size (85.6 × 54 mm) on one A4 page |
| 🛂 | **Passport mode** | Both open pages in a single shot, with a fold guide. Printed at 125 × 176 mm |
| 📚 | **Book mode** | One photo of an open book becomes two pages, split down the spine |
| 🔤 | **Extract text** | Copy the words off a page, sign or notice. Edit them, copy, share or save as .txt. English and other Latin-letter text |
| 🕒 | **Timestamp camera** | Time, date, an optional note and your GPS position stamped on the photo, for site visits and clock-ins |
| 🔳 | **QR & barcode** | Point the camera, read the code, open the link or copy the text |

### 🛠️ Convert and fix

| | Feature | What you get |
|:-:|---|---|
| 🧰 | **13 PDF tools** | Merge, split, organize, rotate, compress, make searchable, repair, watermark, page numbers, protect, unlock, images → PDF, PDF → images |
| 📝 | **Word & Excel** | Word → PDF keeps headings, lists, tables, pictures and Bangla text. PDF → Word joins lines back into paragraphs and reads scanned pages. Word ⇄ Excel tables, and a photo of a table → Excel. Pick Times New Roman or Calibri for the Word files it makes |
| 🔎 | **Searchable PDF (OCR)** | Turn it on while saving. The text layer lets you search and copy words. Works offline |
| 📂 | **Open with RScan** | Tap a PDF or a picture in your file manager, WhatsApp or Drive, choose RScan, and it opens in the app. It is in the Share list too |

### 🎨 Make

| | Feature | What you get |
|:-:|---|---|
| 🎓 | **Cover page maker** | Assignment and report covers: one student or a group, your teacher, course details and your varsity logo (background removed). Four designs, seven colours, Times New Roman or Calibri, A4 or Letter. Save as PDF, picture or Word |
| 🧑‍💼 | **ID photo maker** | Passport, visa, one-inch and stamp sizes, a face guide, background swap (white, blue, red…), light fix, and a print sheet: 8 on 4 × 6 in or 28 on A4, at real size |
| 📜 | **Deed paper size** | A4, Fit-to-image, and Legal (8.5 × 14 in), the size of deeds (dolil), court papers and stamp paper |

### 🗂️ Keep

| | Feature | What you get |
|:-:|---|---|
| 🗂️ | **Library** | Sort, filter by type, search by name, share or open anything you saved |
| 🌀 | **Motion that feels right** | Animated logo on launch, sliding segmented controls, a magnifier while you drag a corner |

> **Offline by design.** Scanning, cropping, filters, OCR, barcodes and every PDF tool run on the phone. The manifest asks for the camera, your photos and, only if you switch it on for a timestamp, your location. Nothing else.

---

## 🆕 New in 1.4.1

| | What changed |
|:-:|---|
| 🛠️ | **No more crash on big pictures.** Phones with 48 MP cameras, and pages made by PDF → images, made pictures too big for Android to draw. RScan now shrinks them for the screen first |
| 🪶 | **Smaller files, same look.** PDF → images saves at quality 90 instead of 100 and stops at 4200 px (300 dpi on A4 is 3508 px). A test page went from 3.9 MB to 1.4 MB, and the pictures still match at SSIM 0.999 |
| 📂 | **Open with RScan.** PDFs and pictures can be opened in RScan from any file manager on Android, and from "Open with" on Windows (it never takes over your default app). On a PC, the browser-installed RScan can open them too |
| ➕ | **Add pages.** The Review screen has a clear **Add pages** button: take more photos or pick them from the gallery. On iPhone and PC too |
| 🎯 | **Steadier batch edges.** When the photo finds a smaller shape inside the page, such as a table, RScan keeps the outline you saw on screen. Auto capture waits a little longer for the page to be still |

New in 1.4.0: Times New Roman and Calibri, and the Windows version.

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

- **Installer.** Download **[RScan-Setup-1.4.1.exe](https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-Setup-1.4.1.exe)** and run it. It adds RScan to the Start menu and the desktop.
- **No install.** Download **[RScan-Portable-1.4.1.exe](https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-Portable-1.4.1.exe)** and just open it, from a pen drive if you like.
- **From the browser.** Open [rifat-git-dev.github.io/rscan-app](https://rifat-git-dev.github.io/rscan-app/) in Edge or Chrome and click the install icon at the right end of the address bar. This copy updates itself.

The download isn't signed by a paid certificate yet, so Windows may show "Windows protected your PC". Click **More info**, then **Run anyway**. On a PC you can drag files onto the window to add them, and a webcam works as the scanner camera.

---

## ⬇️ Download

| For | File | Size | How |
|---|---|--:|---|
| Android 8 and newer | [**RScan-1.4.1.apk**](https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-1.4.1.apk) | 100&nbsp;MB | Open it and allow "install unknown apps" when Android asks. It installs over any older RScan and keeps your files |
| Windows 10/11, installer | [**RScan-Setup-1.4.1.exe**](https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-Setup-1.4.1.exe) | 117&nbsp;MB | Run it. Adds Start menu and desktop icons |
| Windows 10/11, no install | [**RScan-Portable-1.4.1.exe**](https://github.com/rifat-git-dev/rscan-app/releases/download/v1.4.1/RScan-Portable-1.4.1.exe) | 106&nbsp;MB | Runs from any folder or a pen drive |
| iPhone, iPad, any browser | [**rifat-git-dev.github.io/rscan-app**](https://rifat-git-dev.github.io/rscan-app/) | – | Safari → Share → **Add to Home Screen** |

Windows may say "Windows protected your PC" because the files aren't signed with a paid certificate yet. Download them only from this page and compare the fingerprint below. If it matches, choose **More info**, then **Run anyway**.

<details>
<summary><b>Fingerprints (SHA-256)</b></summary>

```
47762ae78568a69ba71b834dcd5092e385ed0f3f7aecc95ed5a0162e412bad9d  RScan-1.4.1.apk
827f5e5ab664e4c5a25ad45c5e0d828c3377b7e770228051fe6a224b482fc3c4  RScan-Setup-1.4.1.exe
9f0b2313c172e0c8d9b1a28ba75150bbe6a430dc832d69ab21b5d937079a4b90  RScan-Portable-1.4.1.exe
```

On Windows: `Get-FileHash file.exe`. On Linux or a Mac: `sha256sum file`.

</details>

---

## ✅ Test results

What was checked for this version, and how.

| Checked | Result |
|---|---|
| **Real phone** | POCO M2 Pro, Android 12: the 4958 × 7008 px page that used to crash RScan opens and shows clearly. RScan is listed for opening PDFs and pictures and in the Share list |
| **Android 15 emulator** | Batch of two shots, then **Add pages** from the gallery with the big page: it joins as page 3 and opens in Crop without a crash |
| **Web app** | PDF → images on an A2 page: 2971 × 4200 px, 1.2 MB. Photo import, crop, filter and the new **Add pages** button in the browser |
| **File size** | The same page saved four ways and compared pixel by pixel: quality 90 at 4200 px is 1.4 MB instead of 3.9 MB, and matches the original at SSIM 0.999 |
| **Fonts (1.4.0)** | Word → PDF with Times New Roman and Calibri in regular, bold and italic, offline. PDF → Word writes the font you chose |
| **Windows app** | 1.4.1: installed silently; RScan joined "Open with" for PDF, JPG and PNG while the default app stayed the same; a PDF and a picture opened straight in the viewer; uninstalling removed every entry. 1.4.0: read text from a photo, made and showed a PDF |
| **Real size** | ID card and passport PDFs measured with PyMuPDF: 85.6 × 54.0 mm and 125.0 × 176.0 mm |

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

## ⚠️ Known limits

- **Batch edges were tuned without your papers.** The new batch rule ran on the emulator's test scene, not on real pages yet. If a page comes out cut wrong, tap it in Review and drag the corners.
- **Text reading** covers English and other Latin-letter languages. Bangla text is kept in Word → PDF, but not read from photos yet.
- **iPhone** runs as a web app in Safari, so there is no face finder in the ID photo maker; you place the face in the oval yourself.
- **Windows** files are not signed yet, so Windows asks once before the first start. There is no Mac or Linux app yet.
- **Times New Roman and Calibri** are drawn with free look-alikes of the same letter widths. A Word file still names the real font, so it looks right where those fonts are installed.

---

## 👤 Developer

<table><tr>
<td width="150"><img src="docs/maker.jpg" alt="Md Shahriar Rifat" width="130"></td>
<td><h3>Md Shahriar Rifat</h3>Designer and developer of RScan<br>Department of CSE, Bangladesh University<br><br><a href="https://github.com/rifat-git-dev"><img alt="GitHub: rifat-git-dev" src="https://img.shields.io/badge/GitHub-rifat--git--dev-181717?logo=github&logoColor=white"></a> <a href="mailto:msrifat1@gmail.com"><img alt="Email: msrifat1@gmail.com" src="https://img.shields.io/badge/Email-msrifat1%40gmail.com-D21F2F?logo=gmail&logoColor=white"></a><br><br>msrifat1@gmail.com</td>
</tr></table>

If RScan saved you a trip to the photocopy shop, a ⭐ on this page helps other people find it.

<div align="center">

<sub>Sample cards, booklet and notices in the screenshots are fictional specimens.</sub>

</div>
