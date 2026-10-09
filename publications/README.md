# Publication archive

## Editing and checking

The full archive uses an expanded ACS-style website citation, with the complete
title, every author in published order, the unabbreviated journal name, year,
volume (issue), full page range or article number, and a DOI link where available.
Titles, authors, publication details, and DOI links are separate readable lines.
No graphics or browser-side metadata requests are used.

Edit `bibliography.json`, then run from the repository root:

```sh
node scripts/render-publications.cjs
node scripts/render-publications.cjs --check
```

The renderer updates only the marked journal and preprint lists in `index.html`.
The resulting HTML is committed and served directly by GitHub Pages. Search and
year filtering work without fetching this JSON. Homepage summaries remain curated
separately and are not changed by this renderer.

Keep `titleHtml` limited to escaped text and inline `sub`, `sup`, `i`, or `em`
markup. `pages` contains actual journal pagination, not PDF viewer page counts.
Use `articleNumber` for e-locators. Leave unassigned fields empty; do not fabricate
page ranges for articles published with an article number.

## Metadata verification: 9 October 2026

All 109 journal articles and four preprints were retained. Publisher-deposited
Crossref records were retrieved for all 112 DOI-bearing entries. Each record's
`sources` stores its verification URLs. Publisher pages, the journal PDF,
institutional records, and authors' publication lists supplement incomplete or
incorrect Crossref fields. Complete publisher pages were not accessible for every
article; the audit must not be described as a manual inspection of all full texts.

Notable corrections include:

- Sustainable Energy & Fuels: volume 10, issue 13, pages 3240-3251.
- Zonisamide / Indian Journal of Biochemistry and Biophysics: volume 62,
  issue 7, pages 786-797, and all three authors.
- Four older RSC entries: completed their missing end-page numbers.
- The 2013 and 2012 Synthesis papers: corrected author order against the
  publisher and an author's publication list, rather than the erroneous deposit.
- The 2003 JACS paper: restored Henry F. Schaefer III's name.
- Organic & Biomolecular Chemistry: expanded the journal abbreviation.
- Small: recorded the assigned article number e75958; volume and issue remain
  unassigned in the retrieved record.

The 2019 Journal of the Indian Chemical Society article is retained without a
DOI. Its published title, authors, volume 96, and pages 909-919 were checked
against the society's July 2019 PDF. An issue number has not been inferred from
the month.

Full author names are used where supported by the sources. Initials that are
part of an author's published/preferred name remain, rather than being expanded
by guesswork. In particular, the following forms still need author confirmation
if expanded legal names are desired: V. V. Indrajith, A. Abhijith,
P. M. Hari Prasad, K. Syam Krishnan, T. K. Manojkumar,
N. Ashwanikumar, A. R. Biju, N. Sivaraman, M. Joseph, and S. Karthick.
Other published names include middle or family initials, for example
N. D. Pradeep Singh, K. N. Narayanan Unni, and C. Retna Raj.
