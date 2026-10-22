# Java IV - Festivali qe pershtatet ne cdo ekran

## Cfar u realizua
Ne kete detyre kam ndertuar faqen e programit te festivalit duke perdorur CSS Grid dhe Flexbox per pamje responsive:
- Kam krijuar 6 karta me foto fleksibile, kategori, orar dhe lidhje.
- Kam perdorur CSS Grid per me i nda kartat ne 1 kolone (nen 600px), 2 kolona (600px-899px) dhe 3 kolona (mbi 900px).
- Kam perdorur Flexbox te menuja e navigimit dhe brenda te permbajtja e kartave.
- Te titulli i gjate me mbi 100 karaktere kam vendosur `overflow-wrap: break-word` ne CSS qe mos me dale teksti jashte kartes.

## Hapat e hapjes
1. Shkarko projektin ose hap dosjen `JavaIV/`.
2. Hap skedarin `index.html` ne shfletues (browser).

## Testimi i pamjes responsive

| Hyrja (Gjeresia) | Rezultati i pritur | Rezultati i marre | Statusi |
|---|---|---|---|
| **360 px** | 1 kolone, pa scroll horizontal | Shfaqet ne 1 kolone te vetme, teksti i gjate nuk del jashte | Kalon |
| **768 px** | 2 kolona te barabarta | Kartat ndahen ne 2 kolona me grid | Kalon |
| **1280 px** | 3 kolona te barabarta | Kartat shfaqen ne 3 kolona te barabarta | Kalon |
| **Tastiera (Tab)** | Fokus i dukshem ne lidhje | Shfaqet kuadri me ngjyre te kalter kur leviz me Tab | Kalon |

## Reflektim individual

### Kur do te zgjidhje Flexbox dhe kur Grid?
- **Flexbox** e perdori per elemente 1-dimensionale (vetem ne rresht ose vetem ne kolone), si per shembull te menuja e navigimit ose rreshtimi i butonave te karta.
- **CSS Grid** e perdori per struktura 2-dimensionale (rreshta dhe kolona bashke), si per shembull te galeria e kartave ku me duhet me caktuar sakte numrin e kolonave sipas madhesise se ekranit.

## Deklarimi i AI dhe burimeve
- Kam lexuar Kapitujt 6-7 nga libri i lendes per Grid dhe Media Queries.
- Kam perdorur AI per me testuar titullin e gjate me 100 karaktere.