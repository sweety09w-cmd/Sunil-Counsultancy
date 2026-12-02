SUNIL CONSULTANCY WEBSITE
==========================

Files:
- index.html   Main website content
- style.css    Layout, colours, responsive design
- script.js    Mobile menu, English/Telugu toggle and services carousel
- images/      Logo and locally stored homepage property photo

HOW TO OPEN IN VS CODE
1. Extract the ZIP file.
2. Open VS Code.
3. Choose File > Open Folder.
4. Select the extracted "Sunil-Consultancy" folder.
5. Open index.html and use Live Server (if installed), or open index.html in a browser.

NOTES
- The homepage has an automatic three-photo property background slideshow.
- All seven service cards have photos, descriptions and previous/next arrow navigation.
- Phone numbers and WhatsApp links are included.
- An embedded Google Map is included under the supplied Nellore address.
- Google Fonts need an internet connection; the site otherwise uses fallback fonts.
- Please verify spelling of "Jubli Hospital Road" and all business details before publishing.
\nEnquiry form: visitors can enter their name, phone number, service and message. On submit, WhatsApp opens with the enquiry pre-filled to 9948058895. The website does not store form submissions. The Google Maps embed has been removed as requested.\n
Contact section: added a bilingual preparation guide in the open right column. It gives visitors general pointers before contacting the consultancy; exact document requirements may vary by service.


RENDER DEPLOYMENT (STATIC SITE)
1. Extract this ZIP. The index.html, style.css, script.js and images folder are at the same project root.
2. Upload/push the CONTENTS of this folder to the GitHub repository root (do not upload an extra enclosing Sunil-Consultancy folder).
3. In Render, create/update a Static Site for that repository.
4. Set Publish Directory to "." (or leave it as the repository root if Render accepts a blank value).
5. Deploy. Check that images/property-home.png exists in the GitHub repository with the exact lowercase spelling.
The homepage slideshow and first Services card both use ./images/property-home.png.
