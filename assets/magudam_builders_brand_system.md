# Magudam Builders — Brand System

**Brand:** Magudam Builders  
**Tagline:** Build Your Dreams With Us  
**Primary contact:** 88257 63632  
**Engineer:** Er. Sri Balaji B.E., L.B.S., and Er. V. Saravanan B.E., L.B.S. SCMC Registered Engineers 
**Address:** 6/223-5, Magizh Arcade, 1st Floor, Perumal Kovil Street, Perumagoundampatty, Elampillai (Po), Salem (Dt) - 637 502.

This brand system is made for website, brochure, visiting card, social media, banners, proposals, and print material.

\---

## 1\. Brand Direction

Magudam Builders should feel like a **professional construction and engineering brand**, not a generic builder template.

### Brand Personality

* Professional
* Trustworthy
* Engineering-focused
* Clean
* Premium
* Practical
* Local, but polished
* Modern without being flashy

### Visual Keywords

* Deep maroon
* Warm white / cream
* Architectural line art
* Thin borders
* Blueprint grids
* Strong spacing
* Clean typography
* Elegant construction visuals
* Registered engineer credibility

### Design Rule

The brand should look like a company that builds with **planning, strength, precision, and responsibility**.

Avoid cheap construction colors like bright yellow, black hazard stripes, random cement textures, and overused stock images.

\---

## 2\. Primary Brand Colors

The main maroon was sampled from the visiting card image. Use this as the base color across all digital and print materials.

|Role|Color Name|HEX|Usage|
|-|-:|-:|-|
|Primary|Magudam Maroon|`#690A0A`|Logo, headings, CTA buttons, borders, icons|
|Primary Dark|Deep Maroon|`#430406`|Footer, dark CTA sections, hover states|
|Primary Soft|Soft Maroon|`#8A1A1A`|Hover accents, secondary icons, small highlights|
|Light Background|Warm White|`#FDFCFB`|Main website background|
|Cream Surface|Builder Cream|`#F8F6F2`|Cards, brochure sections, soft backgrounds|
|Text|Charcoal Black|`#151313`|Main text and headings where maroon is not used|
|Muted Text|Warm Grey|`#6F6660`|Paragraphs, captions, meta text|
|Accent|Muted Gold|`#B9995A`|Very limited premium highlights|

\---

## 3\. Maroon Shade System

Use these shades to keep the brand consistent.

|Shade|HEX|Best Use|
|-|-:|-|
|900|`#2A0203`|Very dark footer overlays, deep backgrounds|
|800|`#430406`|Footer, CTA sections, button hover|
|700|`#540707`|Dark borders, dark section accents|
|600|`#690A0A`|Main brand maroon|
|500|`#7A1010`|Hover states, icons|
|400|`#8A1A1A`|Soft highlights|
|300|`#A33A3A`|Light maroon labels, small details|
|200|`#C87878`|Decorative lines only|
|100|`#F2DCDC`|Very soft maroon background tint|
|50|`#FBF1F1`|Lightest maroon-tinted section background|

### Primary Use

Use `#690A0A` as the main brand color. Use darker shades only for strong backgrounds and hovers.

\---

## 4\. Neutral Shade System

|Shade|HEX|Best Use|
|-|-:|-|
|White|`#FFFFFF`|Clean space, print background|
|Warm White|`#FDFCFB`|Website background|
|Cream|`#F8F6F2`|Cards, panels, brochure blocks|
|Sand|`#EFE9E2`|Subtle section separation|
|Border|`#E3DAD2`|Soft borders|
|Muted|`#6F6660`|Body text, descriptions|
|Charcoal|`#151313`|Main readable text|
|Black|`#050505`|Only for high-contrast print text|

\---

## 5\. Recommended CSS Variables

```css
:root {
  --maroon-900: #2A0203;
  --maroon-800: #430406;
  --maroon-700: #540707;
  --maroon-600: #690A0A;
  --maroon-500: #7A1010;
  --maroon-400: #8A1A1A;
  --maroon-300: #A33A3A;
  --maroon-200: #C87878;
  --maroon-100: #F2DCDC;
  --maroon-50: #FBF1F1;

  --bg: #FDFCFB;
  --surface: #F8F6F2;
  --surface-2: #EFE9E2;
  --text: #151313;
  --muted: #6F6660;
  --border: rgba(105, 10, 10, 0.16);
  --border-strong: rgba(105, 10, 10, 0.32);
  --gold: #B9995A;

  --font-display: "Conthrax", "Orbitron", "Bank Gothic", sans-serif;
  --font-body: "Inter", "Manrope", "Satoshi", system-ui, sans-serif;
}
```

\---

## 6\. Typography

### Primary Display Font

**Conthrax**

Use for:

* Logo text
* Hero heading
* Section titles
* Button labels
* Numbers
* Short labels
* Brochure cover title
* Visiting card title

Do not use Conthrax for long paragraphs. It becomes hard to read in body copy.

### Body Font

Use one of these:

1. **Inter** — safest and cleanest for website
2. **Manrope** — slightly more premium and rounded
3. **Satoshi** — modern brand feel
4. System sans-serif fallback

Recommended body stack:

```css
font-family: "Inter", "Manrope", "Satoshi", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

\---

## 7\. Website Typography Scale

|Element|Font|Size Desktop|Size Mobile|Weight|Line Height|
|-|-|-:|-:|-:|-:|
|Hero Heading|Conthrax|64–84px|38–46px|700|0.95–1.05|
|Page Heading|Conthrax|56–72px|34–42px|700|1.05|
|Section Title|Conthrax|38–52px|28–34px|700|1.1|
|Card Title|Conthrax|18–24px|17–21px|600|1.2|
|Eyebrow / Label|Conthrax|11–13px|10–12px|600|1.4|
|Body Large|Body Font|19–22px|17–19px|400|1.6|
|Body Regular|Body Font|16–18px|15–16px|400|1.65|
|Small Text|Body Font|13–14px|12–13px|400|1.5|
|Button Text|Conthrax|12–14px|12–13px|600|1|

\---

## 8\. Print Typography Scale

Use this for brochure, visiting card, letterhead, quotation, and proposal PDF.

|Element|Font|Size|
|-|-|-:|
|Brochure Cover Title|Conthrax|34–48 pt|
|Brochure Section Title|Conthrax|18–26 pt|
|Subheading|Conthrax / Manrope Semibold|12–16 pt|
|Body Text|Manrope / Inter|9.5–11.5 pt|
|Caption|Manrope / Inter|7.5–9 pt|
|Contact Number|Conthrax or strong serif/sans|16–24 pt|
|Address|Manrope / Inter|8.5–10 pt|

\---

## 9\. Font Usage Rules

### Use Conthrax For

* `MAGUDAM BUILDERS`
* Hero heading
* Service card titles
* Process numbers like `01`, `02`, `03`
* CTA text
* Strong labels like `SCMC REGISTERED ENGINEER`

### Use Body Font For

* Paragraphs
* Service descriptions
* Contact details
* Address
* Form labels
* FAQ answers
* Brochure body copy

### Letter Spacing

Conthrax works better with spacing.

```css
.heading-conthrax {
  font-family: var(--font-display);
  letter-spacing: -0.03em;
}

.label-conthrax {
  font-family: var(--font-display);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
```

\---

## 10\. Logo Usage

### Main Logo

Use the logo from the visiting card as the primary identity.

### Logo Color

Use the primary maroon: `#690A0A`.

### Logo Background

Preferred backgrounds:

* `#FFFFFF`
* `#FDFCFB`
* `#F8F6F2`

Avoid placing the logo on noisy images, gradients, or dark backgrounds unless a white/reversed logo version is created.

### Clear Space

Keep clear space around the logo equal to at least the height of the letter **M** in the logo.

### Do Not

* Stretch the logo(You can scale it)
* Add random shadows
* Add gradients inside the logo
* Put the logo on bright colors
* Change the maroon to red, orange, yellow, or black
* Add construction helmet icons near the logo

\---

## 11\. Layout Style

### Website Layout

Use:

* Large hero section
* Two-column sections on desktop
* Single-column sections on mobile
* Wide spacing
* Minimalist yet professional design
* Invisible graph like patterns which show around cursor(Only on cream bg sections)
* Thin maroon dividers
* Cream cards
* Rounded corners
* Subtle shadows
* Architectural background line arts which have drawing like entry animation

### Spacing System

|Token|Value|Usage|
|-|-:|-|
|xs|6px|Tiny gaps|
|sm|12px|Label gaps|
|md|20px|Card inner spacing|
|lg|32px|Section groups|
|xl|56px|Section spacing|
|2xl|88px|Large desktop section padding|
|3xl|120px|Hero / premium spacing|

Recommended section padding:

```css
.section {
  padding: clamp(72px, 10vw, 140px) 0;
}
```

\---

## 12\. Border Radius

|Element|Radius|
|-|-:|
|Small pills|999px|
|Buttons|999px or 14px|
|Cards|22–30px|
|Image frames|28–36px|
|Form fields|14–18px|
|Large sections|36–48px|

\---

## 13\. Buttons

### Primary Button

Maroon background with warm white text.

```css
.btn-primary {
  background: var(--maroon-600);
  color: var(--warm-white, #FDFCFB);
  border: 1px solid var(--maroon-600);
}

.btn-primary:hover {
  background: var(--maroon-800);
  border-color: var(--maroon-800);
}
```

### Secondary Button

Cream background with maroon border and maroon text.

```css
.btn-secondary {
  background: transparent;
  color: var(--maroon-600);
  border: 1px solid var(--border-strong);
}

.btn-secondary:hover {
  background: var(--maroon-50);
  border-color: var(--maroon-600);
}
```

### Button Copy

Good CTA labels:

* Get Free Consultation
* Call Now
* Start Your Project
* Get Directions
* Send Enquiry
* View Services

Avoid:

* Click Here
* Submit Now!!!
* Best Construction Ever
* Cheap Price Guaranteed

\---

## 14\. Card System

Cards should look premium and controlled.

```css
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 28px;
  box-shadow: 0 24px 80px rgba(67, 4, 6, 0.08);
}

.card:hover {
  border-color: rgba(105, 10, 10, 0.35);
  transform: translateY(-6px);
}
```

Card design rules:

* Use thin maroon borders
* Use lots of breathing space
* Use small icons
* Use short descriptions
* Avoid heavy drop shadows
* Avoid too many colors

\---

## 15\. Image Style

Website and brochure images should feel:

* Realistic
* Premium
* Warm
* Clean
* Architectural
* Not overly saturated
* Not generic stock-like

### Recommended Visual Types

* Modern residential exterior
* Independent house elevation
* Construction site supervision
* Blueprint / planning table
* Maroon architectural line art
* Building silhouettes
* Interior/exterior finish details

### Image Treatment

Use:

```css
.image-frame {
  border-radius: 32px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--surface);
}
```

Optional overlay:

```css
.image-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent, rgba(67, 4, 6, 0.18));
  pointer-events: none;
}
```

\---

## 16\. Line Art / Pattern Style

Use architectural line drawings inspired by the visiting card.

Best places:

* Hero background edge
* Footer background
* Brochure cover side border
* Service section background
* CTA section overlay

Line art color:

```css
rgba(105, 10, 10, 0.12)
```

Stronger line art:

```css
rgba(105, 10, 10, 0.22)
```

Do not make line art too dark. It should support the design, not fight with text.

\---

## 17\. Website Section System

Recommended section order:

1. Hero
2. Trust / Highlights
3. About
4. Services
5. Process with stacking cards
6. Projects
7. Why Choose Us
8. CTA
9. Contact
10. Footer

\---

## 18\. Animation Direction

Animations should feel smooth, premium, and controlled.

### Recommended GSAP Animations

* Hero text split reveal
* Fade-up section reveals
* Image mask reveals
* Staggered service cards
* Stacking process cards
* Horizontal scroll feature cards
* Subtle parallax line art
* Magnetic buttons
* Hover shine on cards

### Animation Timing

```js
const ease = "power3.out";
const duration = 0.9;
const stagger = 0.08;
```

### Animation Rule

Animations should improve the feeling of quality. They should not distract the user from the construction service.

\---

## 19\. Website Copy Tone

Use direct, clear, confident copy.

### Tone

* Professional
* Grounded
* Reliable
* Easy to understand
* No overpromising
* No fake luxury words everywhere

### Good Phrases

* Professional construction guidance
* Practical planning
* Quality-focused execution
* Clear communication
* Site supervision
* Residential and commercial construction
* Build with strength and clarity
* From planning to handover

### Avoid

* No.1 builder in the world
* Cheapest construction
* 100% guaranteed everything
* Luxury beyond imagination
* Overly dramatic marketing words

\---

## 20\. Service Names

Use these across website, brochure, and proposal.

1. Residential Building Construction
2. Commercial Building Construction
3. Building Planning
4. Site Supervision
5. Renovation Works
6. Structural Guidance
7. Estimation \& Material Guidance
8. Interior \& Exterior Works

\---

## 21\. Process Names

Use this process structure consistently.

1. Consultation
2. Site Visit
3. Planning \& Estimation
4. Construction Execution
5. Site Supervision
6. Handover

\---

## 22\. Key Trust Points

Use these in website cards, brochure sections, and sales material.

* Led by a registered engineer
* Clear communication
* Practical site planning
* Quality-focused execution
* Transparent estimation guidance
* Proper supervision
* Local Salem-based service
* Residential and commercial support

\---

## 27\. Accessibility Rules

* Maroon text on warm white is safe for headings
* Body text should mostly be charcoal, not maroon
* Do not use light maroon for small text
* Keep buttons high contrast
* Minimum body size on website: 15px
* Minimum body size in print: 9.5pt

\---

## 28\. Quick Brand Checklist

Before finalizing any Magudam Builders design, check:

* Is the main maroon `#690A0A` used correctly?
* Is the background warm white / cream?
* Is Conthrax used only for display text?
* Is body copy easy to read?
* Does it feel professional and trustworthy?
* Are the borders thin and elegant?
* Is the logo clean and undistorted?
* Is there enough whitespace?
* Are the visuals architectural and premium?
* Does it avoid generic yellow/black construction styling?

\---

## 29\. Recommended Website Design Tokens

```css
:root {
  --container: 1180px;
  --section-padding: clamp(72px, 10vw, 140px);
  --radius-sm: 14px;
  --radius-md: 22px;
  --radius-lg: 32px;
  --radius-xl: 44px;
  --shadow-soft: 0 24px 80px rgba(67, 4, 6, 0.08);
  --shadow-card: 0 16px 48px rgba(67, 4, 6, 0.10);
  --ease-premium: cubic-bezier(0.22, 1, 0.36, 1);
}
```

\---

## 30\. Final Brand Summary

Magudam Builders should always look like a **registered engineer-led construction brand** with a strong maroon identity, warm cream background, clean typography, architectural line art, and a premium but practical layout.

The design should communicate:

**Strength. Planning. Trust. Professional execution.**

