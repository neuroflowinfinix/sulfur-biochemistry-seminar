# Sulfur Biochemical Functions — MBBS Seminar Portal

Interactive seminar directory and presentation app built with React, Vite, Express, and custom animated SVGs.

- **Presenter:** Ujjwal V.V.
- **Roll No:** 26025
- **Course:** First Year MBBS (Biochemistry)

## Seminar Directory

1. **neuroflowinfinix** — *Sulfur: Biochemical Functions* (Password protected)
   - 4 spacious slides (12 animated beats total) designed for a 5-minute seminar:
     1. **Structural Cross-Linking & Connective Matrices:** Disulfide (`-S-S-`) bridges in Human Insulin & IgG, cysteine-rich alpha-keratin in hair & nails, and chondroitin-4/6-sulfate hydration in cartilage & bone.
     2. **Sulfhydryl Catalysis & Cellular Redox Shield:** Nucleophilic `-SH` enzyme active sites, heavy-metal (`Hg++`, `Pb++`) mercaptide inhibition, and the Glutathione (`GSH <=> GSSG`) peroxide shield.
     3. **Sulfur Co-Enzymes & Universal Transmethylation:** Thiamine (B1 / TPP), Biotin (B7), Lipoic acid, CoA-SH (`~S-CoA` thioesters), and S-Adenosyl Methionine (SAM) methyl donation.
     4. **PAPS — Sole Active Sulfate Donor & Detoxification:** Sulfate activation (`ATP -> APS -> PAPS`), GAG & steroid sulfation, and hepatic detoxification of gut phenols & indoles into Indoxyl Sulfate.

## Controls

- **Portal:** Select seminar `1. neuroflowinfinix`, enter the seminar password, and click **Start neuroflowinfinix Seminar**
- **Click anywhere on the stage / `Space` / `Right Arrow`:** Advance to next animation beat or next slide
- **Right-click / `Left Arrow`:** Step backward
- **Top-right corner dock:** Seminar Directory / Previous / Next / Fullscreen controls

## Running Locally

```bash
npm install
npm run build
npm start
```

For hot-reload development:

```bash
npm run dev
```

Run verification suite:

```bash
npm test
```
