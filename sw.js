// RScan offline worker: keeps every app file on the phone so it opens with no internet.
// Scans and files themselves never pass through here; they stay in the phone's own storage (IndexedDB).
const VERSION = '01745bd30100'
const FILES = ["./","assets/_commonjsHelpers-IkB594pC.js","assets/browser-DELBLw1i.js","assets/camera-DtdDKoLJ.js","assets/codes-Dq0ZrUEH.js","assets/codesheet-B_UVQ1zA.js","assets/convert-Cyn4N4N8.js","assets/cover-u0mf2n5Q.js","assets/crop-CaiosDad.js","assets/desktop-FIm9Kfx0.js","assets/dm-sans-latin-400-normal-CW0RaeGs.woff2","assets/dm-sans-latin-500-normal-B9HHJjqV.woff2","assets/dm-sans-latin-600-normal-Aqo67rzb.woff2","assets/dm-sans-latin-700-normal-DvUfVpUG.woff2","assets/document-BElML26g.js","assets/docxLayout-BU6DvKPt.js","assets/docxRead-DHlWtHao.js","assets/docxWrite-BMUj8nSy.js","assets/es-DmdTrJHk.js","assets/export-8OitHFOX.js","assets/filter-MLt3RkAL.js","assets/fonts-QpWlvBSU.js","assets/fraunces-latin-600-normal-BFCDtZfi.woff2","assets/fraunces-latin-700-normal-CEOla-zY.woff2","assets/history-Bn1NS2Iz.js","assets/home-7XD0qvw6.js","assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2","assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2","assets/ibm-plex-mono-latin-600-normal-BIgdCK9e.woff2","assets/idphoto-BxOfUej4.js","assets/importer-gW-UL3oZ.js","assets/index-BPz-EXQt.css","assets/index-CWS1uTm-.js","assets/index-DN3bMSwR.js","assets/items-DWBR1MFk.js","assets/library-42SD6DKS.js","assets/ocr-DZyF98qV.js","assets/ooxml-DpGLSQwW.js","assets/organize-WlEOvuyo.js","assets/output-D8V3qiac.js","assets/pdf-B6l4o9cf.js","assets/pdf-hDrQ0l2Z.js","assets/pdf.worker.min-B5Yc7dP4.mjs","assets/pdf.worker.min-kg7KTZJr.js","assets/pdfOps-BBQ79sxj.js","assets/pdfjs-DlztnMUV.js","assets/pdftool-QRR6f0Kp.js","assets/reader-Dh6qqTmg.js","assets/settings--Sx-47OE.js","assets/share-B5XPjSIg.js","assets/tabs-CcynlCVX.js","assets/text-Msbkaw_n.js","assets/toolkit-BRdaCVp2.js","assets/tools-DyNagApN.js","assets/viewer-BgYfhpQq.js","assets/worker-2gJ2d0_P.js","assets/xlsx-B4D9CoWM.js","fonts/OFL-office-sans.txt","fonts/OFL-tinos.txt","fonts/OfficeSans-Bold.woff","fonts/OfficeSans-BoldItalic.woff","fonts/OfficeSans-Italic.woff","fonts/OfficeSans-Regular.woff","fonts/Tinos-Bold.woff","fonts/Tinos-BoldItalic.woff","fonts/Tinos-Italic.woff","fonts/Tinos-Regular.woff","icons/apple-touch-icon.png","icons/favicon-64.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","img/developer.jpg","img/logo-mark.png","index.html","manifest.webmanifest","zxing/zxing_reader.wasm"]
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
