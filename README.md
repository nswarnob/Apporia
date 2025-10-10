📱 Hero.IO — Your Ultimate App Discovery Platform
📝 Description

Hero.IO is a responsive web application that helps users explore, install, and manage their favorite apps easily.
It includes interactive app cards, detailed analytics charts, local storage–based installation tracking, and smooth navigation between pages.
Built with modern front-end technologies and clean UI design inspired by Figma.


🔧 Main Features
🧱 Layout & Data Design



Header:

Logo (navigates to Home)

Navigation links: Home, Apps, Installation

Active route highlighting

Contribution button linking to GitHub profile



Footer:

Custom creative footer design

Data Structure:
JSON Array with 12–20 app objects using this schema:



🏠 Home Page

Banner: Heading, text, and two buttons

App Store → redirects to App Store

Play Store → redirects to Play Store

States Section: Three informative state cards

Top Apps Section:

Displays 8 app cards (title, image, downloads, rating)

“Show All” → navigates to All Apps page




📱 All Apps Page

Title + subtitle section

Search bar with live search (case-insensitive)

Displays all apps with image, downloads, and rating

Shows “No App Found” message when no match

Clicking a card → navigates to App Details Page




📊 App Details Page

Shows app image, title, downloads, rating, and reviews

Install Button:

Changes to Installed after click

Shows success toast

Stores installation in LocalStorage

Recharts Chart: Displays review data

App Description: As per Figma layout




❌ Error & Loading Pages

Custom 404 error page

Loading animation during:

Page navigation

Search operation

Displays “Not Found” message when no app details





💾 LocalStorage Features

Install App: Saves to localStorage

Installed apps: Shown on My Installation page

Uninstall: Removes app from localStorage and UI

Toast messages on install/uninstall actions

⚙️ Sort by Downloads

Dropdown includes:

High → Low (descending order)

Low → High (ascending order)




🚀 Deployment

Deployed on Vercel / Netlify / Cloudflare

Routes work correctly on reload (no 404 error)





🧰 Technologies Used

React.js (with React Router DOM)

Tailwind CSS

Recharts (for chart visualization)

LocalStorage API

Vite (build tool)






🧑‍💻 Developer Info

👨‍💻 Developed by: Sharif Uddin Arnob
🔗 GitHub: (https://github.com/nswarnob)
