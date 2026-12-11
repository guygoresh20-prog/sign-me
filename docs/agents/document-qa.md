# Document formatting and visual QA (S27–S31, S36, S37)

Text engine: `Common.html` `layout()`. One layout serves the editor, the signing page and the PDF.
- Editor text is sized in page `cqw` (the `.page` element is the container).
- **Never make `.f` a size container.** That was the S31 regression: tiny text, and rows drifting onto the printed lines.

What exists:
- `labelKeys` maps unkeyed blanks by printed labels.
- `autoLines` and `detectLines` measure printed lines.
- `adfRefer`: with an ADF in the package, the HIC says "Please see attached Additional Description Form".
- `integrityCheck` compares lost ink against the original and blocks Send.
- `dropHiddenLayers` handles the logo bug: pdf-lib loses /OCProperties.
- `sendCheck` is the pre-send gate.

Regression tests:
- t39: editor font size in page units, 390/820/1300 px.
- t40: logo / hidden layer.
- t42: six-page package. Covers mapping, finance, salesperson, ADF, line alignment, font size ≥ 7 pt, and the pre-send gate.

Not built yet (S36/S37):
- A field-level rendered inspection with safe auto-fix: baseline too high or low, size, overflow → move to ADF.
- A re-render to verify each fix.
- A multimodal page review for the cases deterministic checks cannot judge.
- Bounded loops, and re-checking only the pages a fix touched.

Never change contractual meaning when correcting.
