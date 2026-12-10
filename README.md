# Who Is Your Only Male Best Friend?

A playful, interactive multi-page web experience built with pure HTML, CSS, and JavaScript. It presents a lighthearted questionnaire asking one all-important question — "Who is your only male best friend?" — with a cute pink-themed UI, animated interactions, and smart name validation.

## Overview

This project is a fun, personal web application designed as a digital greeting card. It guides the visitor through a four-page flow, complete with adorable cat imagery, friendly prompts, and a gentle "wrong answer" page for incorrect responses.

The application is entirely front-end, requiring no build tools, dependencies, or server-side logic. Simply open index.html in any modern browser to run it.

## Key Features

- Elegant UI: Soft pink palette with rounded corners, subtle shadows, and smooth animations
- Fully Responsive: Optimized for mobile, tablet, and desktop viewports
- Smart Name Matching: Case-insensitive, whitespace-normalized validation accepts multiple name variations
- Custom Imagery: Curated cat illustrations to enhance the emotional tone of each page
- Guided Flow: The "No" button is intentionally non-functional for a playful effect
- Zero Dependencies: No frameworks, no libraries, no build step — just open and use
- Accessible Inputs: Focus states, hover feedback, and gentle empty-input alerts

## User Flow

Page 1 (Greeting) → Click "Yes" → Page 2 (Name Input) → If valid name → Page 3 (Confirmation) → Page 4 (Thank You). If invalid name → Sad Page → "Tell Me!" → back to Page 2.

## Project Structure

- index.html — Page 1 Greeting
- Who_is_your_only_mail_best_friend_page1.css
- Who_is_your_only_mail_best_friend_page1.js
- Who_is_your_only_mail_best_friend_page2.html — Page 2 Name Input
- Who_is_your_only_mail_best_friend_page2.css
- Who_is_your_only_mail_best_friend_page2.js — Name validation logic
- Who_is_your_only_mail_best_friend_page3.html — Page 3 Confirmation
- Who_is_your_only_mail_best_friend_page3.css
- Who_is_your_only_mail_best_friend_page3.js
- Who_is_your_only_mail_best_friend_page4.html — Page 4 Thank You
- Who_is_your_only_mail_best_friend_page4.css
- Who_is_your_only_mail_best_friend_pagesad.html — Invalid-answer page
- Who_is_your_only_mail_best_friend_pagesad.css
- assets/ — Image assets folder containing hicutie.JPG, bg2.jpg, shycat.JPG, shycat2.JPG, shycat3.JPG, shycat4.JPG, angrycat.JPG, angrycat2.JPG, sadpanda.JPG

Important: The original source references the asset folder as "assats" (lowercase) and "Assats" (capitalized). GitHub Pages is case-sensitive on Linux — standardize the folder name to "assets" and update all references in the HTML files before deployment to prevent broken images.

## Getting Started

Prerequisites: A modern web browser (Chrome, Firefox, Edge, Safari). No installation, Node.js, or package manager required.

Run Locally:
1. Clone the repository: git clone https://github.com/your-username/repo-name.git
2. Navigate into the project folder: cd repo-name
3. Open index.html in your browser — either double-click the file or run: open index.html (macOS), start index.html (Windows), or xdg-open index.html (Linux)

Deploy with GitHub Pages:
1. Push the project to a GitHub repository.
2. Navigate to Settings → Pages.
3. Under Source, select the main branch and the / (root) directory.
4. Click Save.
5. Your site will be published at https://your-username.github.io/repo-name/

## Customization Guide

Configure the Accepted Name: Open Who_is_your_only_mail_best_friend_page2.js and modify the acceptedNames array. Matching is case-insensitive, extra whitespace is collapsed, punctuation and special characters are stripped automatically. Add or remove entries to define acceptable responses.

Update Greeting and Message Text: All copy is written directly in each page's .html file. Locate the relevant h2, h3, or p tags and edit the text as desired.

Re-Theme the Color Palette: The visual identity is built on three core colors — Primary #ec4899, Hover State #db2777, Soft Border #f9a8d4. Perform a find-and-replace across all .css files to apply a new theme.

## How It Works

The validation logic resides in Who_is_your_only_mail_best_friend_page2.js:
1. The user enters a name and clicks Submit.
2. The input is normalized: converted to lowercase, consecutive spaces collapsed into one, non-alphabetic characters removed, leading/trailing whitespace trimmed.
3. The normalized name is compared against the acceptedNames array.
4. Match found → redirect to Page 3.
5. No match → redirect to the Sad Page.
6. Empty input → friendly alert displayed; no redirect.

## Technology Stack

HTML5 for semantic page structure, CSS3 for flexbox layout, animations, and responsive design, JavaScript (ES6) for input validation and page navigation.

No build tools. No external libraries. No runtime dependencies.

## Browser Support

Chrome (latest), Firefox (latest), Safari (latest), Edge (latest), and all modern mobile browsers.

## Roadmap and Enhancements

- Confetti animation on the final Thank You page
- Persist visitor input via localStorage for personalization
- Optional background music toggle
- Playful dodging behavior for the No button
- Dark mode support
- Convert to a single-page application with smooth transitions
- Migrate to a component-based framework (React/Vue) for scalability

## Contributing

This is a personal project, but forks and adaptations are welcome. If you'd like to propose improvements:
1. Fork the repository.
2. Create a feature branch: git checkout -b feature/your-feature-name
3. Commit your changes: git commit -m "Add: brief description of change"
4. Push to your branch: git push origin feature/your-feature-name
5. Open a Pull Request.

## License

This project is provided for personal and educational use. You are free to modify, adapt, and share it. Attribution is appreciated but not required.

## Author

Shivam Mishra

"May you glow like the sun glows in the day and like the moon glows in the night — but all though, they don't glow as you."

## Acknowledgements

Cat illustrations and imagery sourced from personal assets. Inspired by classic digital greeting card web experiences. Built with love, curiosity, and a healthy dose of humor.
