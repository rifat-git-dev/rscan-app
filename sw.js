// RScan offline worker: keeps every app file on the phone so it opens with no internet.
// Scans and files themselves never pass through here; they stay in the phone's own storage (IndexedDB).
const VERSION = '529efb4fbd99'
const FILES = ["./","assets/_commonjsHelpers-IkB594pC.js","assets/browser-CSf-caal.js","assets/camera-B2l74Vv5.js","assets/codes-DNQQr3J2.js","assets/codesheet-D9YwVhuD.js","assets/convert-iJFkKBwb.js","assets/cover-rsRvhBNn.js","assets/crop-B9ofruYi.js","assets/desktop-pyVwH-su.js","assets/dm-sans-latin-400-normal-CW0RaeGs.woff2","assets/dm-sans-latin-500-normal-B9HHJjqV.woff2","assets/dm-sans-latin-600-normal-Aqo67rzb.woff2","assets/dm-sans-latin-700-normal-DvUfVpUG.woff2","assets/document-BbEExmA0.js","assets/docxLayout-V36zuV5o.js","assets/docxRead-BypvrpmZ.js","assets/docxWrite-Bm1SwvdO.js","assets/es-avk5dXcO.js","assets/export-C1RwpySA.js","assets/filter-hypguDqA.js","assets/fonts-D5ZAElf9.js","assets/fraunces-latin-600-normal-BFCDtZfi.woff2","assets/fraunces-latin-700-normal-CEOla-zY.woff2","assets/history-AXx0k_NY.js","assets/home-DeHjQwOr.js","assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2","assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2","assets/ibm-plex-mono-latin-600-normal-BIgdCK9e.woff2","assets/idphoto-B0L_80YS.js","assets/importer-Bl6fOGu5.js","assets/index-C2uw2StH.js","assets/index-CWS1uTm-.js","assets/index-CmAqaMHD.css","assets/items-8boevkXH.js","assets/library-B-0e35oc.js","assets/ocr-pkxJNuuF.js","assets/ooxml-BZbOCZ2x.js","assets/organize-C9Hi85wa.js","assets/output-BpUdS-Pn.js","assets/pdf-B6l4o9cf.js","assets/pdf-hDrQ0l2Z.js","assets/pdf.worker.min-B5Yc7dP4.mjs","assets/pdf.worker.min-kg7KTZJr.js","assets/pdfOps-AuJqNvNH.js","assets/pdfjs-BkaKIRAB.js","assets/pdftool-DtIldFDp.js","assets/reader-Dh6qqTmg.js","assets/settings-DdSyxbho.js","assets/share-Co3uwugU.js","assets/tabs-DvFRLM_q.js","assets/text-Cz-eHgWQ.js","assets/toolkit-CvP6mdw_.js","assets/tools-BCi1qHHS.js","assets/viewer-C5nqajRy.js","assets/worker-2gJ2d0_P.js","assets/xlsx-C1b82X8s.js","fonts/OFL-office-sans.txt","fonts/OFL-tinos.txt","fonts/OfficeSans-Bold.woff","fonts/OfficeSans-BoldItalic.woff","fonts/OfficeSans-Italic.woff","fonts/OfficeSans-Regular.woff","fonts/Tinos-Bold.woff","fonts/Tinos-BoldItalic.woff","fonts/Tinos-Italic.woff","fonts/Tinos-Regular.woff","icons/apple-touch-icon.png","icons/favicon-64.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","img/developer.jpg","img/logo-mark.png","index.html","manifest.webmanifest","zxing/zxing_reader.wasm"]
const CACHE = 'rscan-' + VERSION
// The extras (text reader, PDF fonts and decoders) are big, so they are kept the first time they
// are used, and they stay across app updates. Bump the name when a library update changes them.
const OCR_CACHE = 'rscanextra-1'

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => (k.startsWith('rscan-') && k !== CACHE) || (k.startsWith('rscanextra-') && k !== OCR_CACHE)).map(k => caches.delete(k))))
      .then(() => self.clients.claim()))
})

self.addEventListener('fetch', event => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    // The app is one page: always answer with it, from the phone first.
    event.respondWith(caches.match('index.html').then(hit => hit || fetch(req)))
    return
  }
  if (url.pathname.includes('/extra/')) {
    event.respondWith(caches.open(OCR_CACHE).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true })
      if (hit) return hit
      const res = await fetch(req)
      if (res.ok) await c.put(req, res.clone())
      return res
    }))
    return
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)))
})
