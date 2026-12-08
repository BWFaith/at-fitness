# A&T Fitness Gym website

Open `index.html` in a browser. No build step needed.

## Pages (18, incl. 5 legal pages)
index, about, services, personal-training, group-classes, yoga-hiit, taekwondo, weight-loss, kids-teens, gallery, locations, booking, contact.

## Replace the placeholders
All pictures are in `img/` as `.svg` placeholders. Swap with your photos and update the file extension in the HTML.
Hero: put your hero photo at `img/hero.jpg` and change `img/hero.svg` in `index.html` (id="hi"). Large "A&T" text sits behind the photo.
Add your logo file and replace the text logo in the header/footer if you want the exact mark.

## Prices, branches, emails (js/main.js, top of file, CFG)
- `plans` daily and monthly prices (placeholders, set real prices)
- `locs` branch names, `owner` your email

## Booking emails (important)
A static site cannot send email by itself. To get the 2-email flow:
1. Create a free EmailJS account, add a service, and two templates:
   - client template: "Awaiting confirmation" (sent automatically at booking)
   - owner template: "New booking request" (sent to you)
2. Paste service id, template ids and public key into `CFG.emailjs` and add
   `<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js"></script>` before `js/main.js` in booking.html.
3. The second email (confirmation with payment/visit instructions) is sent by you after you confirm: reply from your inbox, or use a backend (Node/PHP) with a confirm link. Ask me and I will build that.
Until configured, the form falls back to opening an email draft to you.

## Hero
Put a transparent-background PNG of a person at `img/hero-person.png` and change the src in `index.html` (id="pr"). Text sits over the person like the reference design.
Testimonials, timetable and timeline are SAMPLES: replace with real content.

## Social handles
Facebook is linked to facebook.com/Aandtfitness. Instagram, TikTok and WhatsApp links use @aandtfitness and 08101355298 as placeholders: correct them in the footer of every page (search "aandtfitness").
## Legal pages
privacy, terms, membership-policy, health-waiver, cookies are draft text. Have a lawyer review them.
## Booking options
Programmes, times, extras and prices are set at the top of the booking block in js/main.js (LOCS, EX, CFG).
