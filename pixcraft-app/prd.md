# PixCraft — Product Requirements Document (PRD)
**Version:** 1.0  
**Date:** May 2026  
**For:** AI coding agents (Cursor, Copilot, Claude Code, v0, etc.)  
**Stack:** React 18 + Vite + Tailwind CSS  

---

## 1. Project Overview

**Product Name:** PixCraft  
**Tagline:** "Every image tool you need. Forever free."  
**Type:** Free online image editing toolkit (web app)  
**Monetization:** Google AdSense (display ads — no subscriptions, no paywalls)  
**Target Users:** Students, content creators, bloggers, social media users, developers  
**Primary Markets:** India, USA, Southeast Asia  
**Competitor:** iLoveIMG.com — PixCraft differentiator is 100% free, no signup required, no file limits on core tools  

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Image Processing | Browser-native Canvas API (no server needed) |
| Routing | React Router v6 |
| State Management | React useState / useReducer (no Redux needed) |
| Ads | Google AdSense (placeholders in code, replace with real ad unit IDs) |
| Hosting | Vercel / Netlify (static deploy) |
| Analytics | Google Analytics 4 (gtag placeholder) |

**Important:** All image processing happens 100% client-side in the browser using Canvas API. No backend, no server, no database. Files never leave the user's device.

---

## 3. Project Folder Structure

```
pixcraft/
├── public/
│   ├── favicon.ico
│   └── og-image.jpg
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── AdBanner.jsx          ← AdSense placeholder component
│   │   ├── UI/
│   │   │   ├── ToolCard.jsx          ← Homepage tool grid card
│   │   │   ├── DropZone.jsx          ← Drag & drop file upload (shared)
│   │   │   ├── DownloadButton.jsx
│   │   │   └── Slider.jsx            ← Reusable range slider
│   │   └── SEO/
│   │       └── MetaTags.jsx          ← Dynamic title/description per page
│   ├── tools/
│   │   ├── compress/
│   │   │   ├── CompressPage.jsx
│   │   │   └── compressLogic.js
│   │   ├── resize/
│   │   │   ├── ResizePage.jsx
│   │   │   └── resizeLogic.js
│   │   ├── crop/
│   │   │   ├── CropPage.jsx
│   │   │   └── cropLogic.js
│   │   ├── rotate/
│   │   │   ├── RotatePage.jsx
│   │   │   └── rotateLogic.js
│   │   ├── watermark/
│   │   │   ├── WatermarkPage.jsx
│   │   │   └── watermarkLogic.js
│   │   ├── convert/
│   │   │   ├── ConvertPage.jsx
│   │   │   └── convertLogic.js
│   │   └── meme/
│   │       ├── MemePage.jsx
│   │       └── memeLogic.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── utils/
│   │   ├── canvasHelpers.js          ← Shared canvas utility functions
│   │   └── fileHelpers.js            ← File type check, size format
│   ├── constants/
│   │   └── tools.js                  ← Tool metadata array (name, route, icon, description)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 4. Tools — Phase 1 (Launch)

All 7 tools must be fully working at launch. All processing is client-side Canvas API.

---

### Tool 1: Compress Image
**Route:** `/compress-image`  
**Page Title:** `Compress Image Online Free — PixCraft`  
**Meta Description:** `Compress JPG, PNG, and WebP images online for free. No upload limit. Reduce file size without losing quality.`

**Functionality:**
- Accept: JPG, PNG, WebP, GIF
- Multiple file upload supported (up to 20 files)
- Quality slider: 1–100 (default: 80)
- Show: original size → compressed size → % saved
- Download individual files or "Download All as ZIP"
- Use `canvas.toBlob()` with quality parameter for compression
- For ZIP: use JSZip library (`npm install jszip`)

**UI Elements:**
- DropZone (drag & drop + click to upload)
- Quality slider with live preview
- File list showing original KB → compressed KB → savings badge
- Download button per file + Download All button

---

### Tool 2: Resize Image
**Route:** `/resize-image`  
**Page Title:** `Resize Image Online Free — PixCraft`  
**Meta Description:** `Resize JPG and PNG images by pixels or percentage online. Free, fast, no signup.`

**Functionality:**
- Accept: JPG, PNG, WebP
- Input: width (px), height (px) — with lock aspect ratio toggle (default ON)
- OR resize by percentage (25%, 50%, 75%, custom%)
- Preset buttons: 1920×1080, 1280×720, 800×600, 400×400, Custom
- When aspect ratio locked: changing width auto-calculates height and vice versa
- Show before/after dimensions
- Download as JPG or PNG (user choice)
- Canvas: `ctx.drawImage(img, 0, 0, newWidth, newHeight)`

**UI Elements:**
- DropZone
- Width / Height inputs side by side
- Aspect ratio lock toggle (chain icon)
- Preset size buttons
- Format selector (JPG / PNG)
- Download button

---

### Tool 3: Crop Image
**Route:** `/crop-image`  
**Page Title:** `Crop Image Online Free — PixCraft`  
**Meta Description:** `Crop images online for free. Select any area or use preset aspect ratios like 1:1, 16:9, 4:3.`

**Functionality:**
- Accept: JPG, PNG, WebP, GIF
- Visual crop: render image on canvas, user draws crop rectangle with mouse drag
- Preset aspect ratios: Free, 1:1, 16:9, 4:3, 3:2, 9:16
- Show crop dimensions (W × H px) live as user drags
- Apply crop → new canvas with cropped area
- Download as JPG or PNG
- Canvas: `ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH)`

**UI Elements:**
- DropZone → then full image editor view
- Aspect ratio preset buttons
- Interactive crop overlay on canvas (draggable corners/edges)
- Crop dimensions display
- "Apply Crop" button → Download button

---

### Tool 4: Rotate & Flip Image
**Route:** `/rotate-image`  
**Page Title:** `Rotate Image Online Free — PixCraft`  
**Meta Description:** `Rotate or flip JPG, PNG images online. Rotate 90°, 180°, 270° or flip horizontally and vertically.`

**Functionality:**
- Accept: JPG, PNG, WebP, GIF
- Multiple files supported
- Buttons: Rotate Left 90°, Rotate Right 90°, Rotate 180°, Flip Horizontal, Flip Vertical
- Live preview after each action
- Canvas rotation: translate to center, rotate, draw image
- Download as JPG or PNG

**UI Elements:**
- DropZone
- Action buttons with icons (rotate-left, rotate-right, flip-h, flip-v)
- Live preview canvas
- Download button

---

### Tool 5: Watermark Image
**Route:** `/watermark-image`  
**Page Title:** `Add Watermark to Image Free — PixCraft`  
**Meta Description:** `Add text or image watermark to your photos online. Free watermark tool, no signup needed.`

**Functionality:**
- Accept: JPG, PNG, WebP
- Watermark type: Text OR Image (user uploads watermark PNG)
- Text watermark options:
  - Text input field
  - Font size slider (12–120px)
  - Color picker
  - Opacity slider (0–100%)
  - Position: 9-point grid (top-left, top-center, top-right, center-left, center, center-right, bottom-left, bottom-center, bottom-right)
  - Tile option: repeat watermark across entire image
- Image watermark: upload PNG logo, set size (%) and position
- Canvas: `ctx.globalAlpha = opacity; ctx.fillText(text, x, y)`
- Download as JPG or PNG

**UI Elements:**
- DropZone
- Tab toggle: Text / Image watermark
- Text options panel
- 9-point position grid picker
- Tile toggle
- Live preview
- Download button

---

### Tool 6: Convert Image Format
**Route:** `/convert-image`  
**Page Title:** `Convert Image Format Online Free — PixCraft`  
**Meta Description:** `Convert JPG to PNG, PNG to JPG, WebP to JPG and more. Free image converter online.`

**Functionality:**
- Accept: JPG, PNG, WebP, GIF, BMP, TIFF (via FileReader + Canvas)
- Convert TO: JPG, PNG, WebP
- Multiple files supported (batch convert)
- Quality slider for JPG/WebP output (1–100, default 92)
- Show: filename, original format → output format, file size
- Download individual or Download All as ZIP
- Canvas: `canvas.toBlob(callback, 'image/jpeg', quality)`

**UI Elements:**
- DropZone
- Output format selector (JPG / PNG / WebP) — big toggle buttons
- Quality slider (only show for JPG and WebP)
- File list with conversion status
- Download All button

---

### Tool 7: Meme Generator
**Route:** `/meme-generator`  
**Page Title:** `Free Meme Generator Online — PixCraft`  
**Meta Description:** `Create funny memes online for free. Upload any image, add top and bottom text, customize font and color.`

**Functionality:**
- Accept: JPG, PNG, WebP (or choose from 10 built-in popular meme templates)
- Top text input + Bottom text input
- Font size slider
- Text color picker (default: white)
- Text stroke/outline toggle (default: ON, black outline)
- Font family selector: Impact (classic meme), Arial Bold, Comic Sans
- Live canvas preview with text overlay
- Text is uppercase by default (classic meme style)
- Canvas: `ctx.font`, `ctx.fillText`, `ctx.strokeText` at top and bottom
- Download as JPG

**Built-in meme templates (local images or URLs):**
- Drake, Distracted Boyfriend, This is Fine, Two Buttons, Change My Mind, Gru's Plan, Woman Yelling at Cat, Bernie Sanders, Surprised Pikachu, Expanding Brain

**UI Elements:**
- Template grid OR upload your own
- Top/Bottom text inputs
- Font controls
- Live canvas preview
- Download button

---

## 5. Shared Components

### DropZone.jsx
```
Props: onFilesSelected(files[]), accept(string), multiple(bool), maxSizeMB(number)
- Drag & drop area with dashed border
- Click to open file picker
- Show file type and size restrictions
- Validate file type and size, show error if invalid
- Show selected file name(s) after selection
```

### AdBanner.jsx
```
Props: slot(string), format(string)
- Renders Google AdSense <ins> tag
- slot prop = AdSense ad unit ID (replace "XXXXXXXXXX" with real ID later)
- Formats: "horizontal" (728×90 leaderboard), "rectangle" (300×250), "vertical" (160×600)
- In development: shows a gray placeholder box with "Ad Space" text
- Check if window.adsbygoogle exists before pushing

Example usage:
<AdBanner slot="1234567890" format="horizontal" />
```

### Ad Placement Strategy (per tool page):
1. **Top of page** — below tool title, above drop zone: 728×90 leaderboard
2. **Middle of page** — between controls and preview: 300×250 rectangle  
3. **Bottom of page** — after download button: 728×90 leaderboard
4. **Sidebar** (desktop only, >1024px): 160×600 vertical skyscraper

---

## 6. Homepage (HomePage.jsx)

**Route:** `/`  
**Title:** `PixCraft — Free Online Image Tools. No Signup. Forever Free.`

**Sections:**
1. **Hero Section**
   - Headline: "Every Image Tool You Need"
   - Subheadline: "Free forever. No signup. No file size limits. Works in your browser."
   - CTA button: "Get Started — It's Free"

2. **Tools Grid**
   - 7 tool cards in responsive grid (4 columns desktop, 2 tablet, 1 mobile)
   - Each ToolCard: icon, tool name, short description, "Use Tool →" link
   - Tool data imported from `src/constants/tools.js`

3. **Why PixCraft Section**
   - 4 feature highlights: 100% Free, No Signup, Works in Browser, Privacy Safe (files never uploaded)

4. **Ad Banner** — between tools grid and features section

---

## 7. Navigation (Navbar.jsx)

- Logo: "PixCraft" with small icon
- Desktop: show all 7 tool names as dropdown under "Tools"
- Mobile: hamburger menu with full tool list
- Sticky top navbar
- No login/signup button (not needed)

---

## 8. Footer (Footer.jsx)

Links:
- All 7 tool pages
- About
- Privacy Policy (simple page — just text)
- Contact (email link)
- "All processing happens in your browser. We never store your files."

---

## 9. SEO Requirements

Each tool page must have:
- Unique `<title>` tag
- Unique `<meta name="description">`
- `<h1>` with tool name
- Short paragraph below h1 explaining what the tool does (100–150 words) — this is important for AdSense approval and SEO
- FAQ section at bottom of each page (5 questions minimum) — critical for AdSense approval

Example FAQ for Compress page:
- Q: What image formats can I compress?
- Q: Is there a file size limit?
- Q: Does compressing reduce image quality?
- Q: Are my images uploaded to a server?
- Q: How do I compress multiple images at once?

---

## 10. Performance Requirements

- Lighthouse score target: 90+ (Performance, SEO, Accessibility)
- First Contentful Paint: < 1.5s
- Images on homepage: use WebP format, lazy load
- Code splitting: each tool page is a lazy-loaded route (`React.lazy + Suspense`)
- No unnecessary npm packages — Canvas API only, no heavy image processing libraries except JSZip for batch download

---

## 11. AdSense Integration Guide

**Step 1 — Add AdSense script to index.html:**
```html
<!-- Replace ca-pub-XXXXXXXXXXXXXXXX with real publisher ID -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

**Step 2 — AdBanner component renders this:**
```jsx
<ins className="adsbygoogle"
  style={{ display: 'block' }}
  data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
  data-ad-slot={slot}
  data-ad-format="auto"
  data-full-width-responsive="true" />
```

**Step 3 — Push ad in useEffect:**
```js
useEffect(() => {
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch(e) {}
}, []);
```

**During development:** AdBanner shows a placeholder gray box. Replace `XXXXXXXXXXXXXXXX` with real IDs after AdSense approval.

---

## 12. Routing (App.jsx)

```jsx
// All tool routes are lazy loaded for performance
const CompressPage = lazy(() => import('./tools/compress/CompressPage'));
const ResizePage = lazy(() => import('./tools/resize/ResizePage'));
const CropPage = lazy(() => import('./tools/crop/CropPage'));
const RotatePage = lazy(() => import('./tools/rotate/RotatePage'));
const WatermarkPage = lazy(() => import('./tools/watermark/WatermarkPage'));
const ConvertPage = lazy(() => import('./tools/convert/ConvertPage'));
const MemePage = lazy(() => import('./tools/meme/MemePage'));

Routes:
/ → HomePage
/compress-image → CompressPage
/resize-image → ResizePage
/crop-image → CropPage
/rotate-image → RotatePage
/watermark-image → WatermarkPage
/convert-image → ConvertPage
/meme-generator → MemePage
/about → AboutPage
* → NotFoundPage
```

---

## 13. constants/tools.js

```js
export const TOOLS = [
  {
    id: 'compress',
    name: 'Compress Image',
    route: '/compress-image',
    icon: 'minimize',         // use any icon library icon name
    description: 'Reduce image file size without losing quality.',
    color: '#3B82F6',         // blue
  },
  {
    id: 'resize',
    name: 'Resize Image',
    route: '/resize-image',
    icon: 'expand',
    description: 'Change image dimensions by pixels or percentage.',
    color: '#8B5CF6',         // purple
  },
  {
    id: 'crop',
    name: 'Crop Image',
    route: '/crop-image',
    icon: 'crop',
    description: 'Crop any area of your image with presets.',
    color: '#10B981',         // green
  },
  {
    id: 'rotate',
    name: 'Rotate & Flip',
    route: '/rotate-image',
    icon: 'rotate',
    description: 'Rotate 90°/180° or flip your images instantly.',
    color: '#F59E0B',         // amber
  },
  {
    id: 'watermark',
    name: 'Watermark Image',
    route: '/watermark-image',
    icon: 'stamp',
    description: 'Add text or logo watermark to your photos.',
    color: '#EF4444',         // red
  },
  {
    id: 'convert',
    name: 'Convert Image',
    route: '/convert-image',
    icon: 'switch',
    description: 'Convert between JPG, PNG, and WebP formats.',
    color: '#06B6D4',         // cyan
  },
  {
    id: 'meme',
    name: 'Meme Generator',
    route: '/meme-generator',
    icon: 'emoji',
    description: 'Create funny memes with custom text in seconds.',
    color: '#EC4899',         // pink
  },
];
```

---

## 14. Privacy & Legal Pages

### Privacy Policy page must state:
- We do not upload, store, or process images on any server
- All image processing is done locally in your browser
- We use Google Analytics for anonymous traffic data
- We use Google AdSense which may use cookies for ad personalization
- Users can opt out of personalized ads via Google's settings

---

## 15. Future Tools (Phase 2 — add when earning starts)

These require either third-party APIs or heavier libraries — add after initial revenue:

| Tool | What's needed |
|---|---|
| Remove Background | Remove.bg API or Transformers.js (WASM) |
| Upscale Image | Real-ESRGAN via WASM or Replicate API |
| Blur Face | face-api.js or MediaPipe |
| Image to PDF | jsPDF library |
| Add Border/Frame | Canvas (easy, can add in Phase 1.5) |
| Color Picker from Image | Canvas getImageData (easy, Phase 1.5) |

---

## 16. Design Guidelines

**Visual Style:** Clean, modern, minimal. White background. Bright accent colors per tool.  
**Font:** System font stack or Google Fonts — suggest `DM Sans` for UI, `Space Mono` for numbers/stats  
**Primary Color:** `#2563EB` (blue)  
**Success Color:** `#10B981` (green — used for download buttons, savings badges)  
**Border Radius:** 12px for cards, 8px for buttons  
**Shadows:** Soft `box-shadow: 0 2px 12px rgba(0,0,0,0.08)`

**Tool Page Layout (desktop):**
```
[Navbar]
[Ad — 728x90 leaderboard]
[H1 + description paragraph]
[DropZone — large, centered]
[Tool Controls — left panel or below dropzone]
[Ad — 300x250 rectangle]
[Preview / Output area]
[Download button]
[FAQ section]
[Ad — 728x90 leaderboard]
[Footer]
```

---

## 17. package.json Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "jszip": "^3.10.1"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.2.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

**No heavy image processing libraries.** Canvas API handles everything. JSZip only for batch ZIP download.

---

## 18. Deployment

**Recommended: Vercel (free tier)**
1. Push code to GitHub
2. Connect repo to Vercel
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add custom domain (optional) — `pixcraft.app` or similar

**Important before going live:**
- Replace all `XXXXXXXXXXXXXXXX` AdSense placeholders with real publisher/ad unit IDs
- Add Google Analytics 4 measurement ID
- Submit sitemap to Google Search Console
- Add `robots.txt`

---

*End of PRD — PixCraft v1.0*