```markdown
# 💌 Who Is Your Only Male Best Friend?

A cute, interactive, multi-page web experience — a playful little questionnaire that asks one very important question: **"Who is your only male best friend?"** 🤭

Built with pure **HTML, CSS, and JavaScript** — no frameworks, no build steps, just open and enjoy.

---

## ✨ Features

- 🐱 Adorable cat images and a soft pink aesthetic
- 🎯 A "Yes / No" choice where **No doesn't work** (by design 🤭)
- 🔍 Smart name matching — accepts `Shivam`, `shivam`, `SHIVAM`, `Shivam Mishra`, etc.
- 😾 A funny "sad/angry" page for wrong answers
- 💖 A sweet thank-you page for the right answer
- 📱 Fully responsive — looks great on phones and desktops
- 🎨 Smooth hover/focus animations on inputs and buttons
- 🚫 Empty input handled with a gentle alert (no redirect)

---

## 🗺️ Flow

```
Page 1 (Greeting)
   │  "Are you ready for my favorite question?"
   ▼
Page 2 (Enter Name)
   │
   ├── ✅ Correct name  ➜  Page 3 ("Really?")  ➜  Page 4 (Thank you 💌)
   │
   └── ❌ Wrong name    ➜  Sad/Angry Page  ➜  "Tell Me!" back to Page 2
```

---

## 📁 Project Structure

```
├── index.html                                      # Page 1 – Greeting
├── Who_is_your_only_mail_best_friend_page1.css
├── Who_is_your_only_mail_best_friend_page1.js
│
├── Who_is_your_only_mail_best_friend_page2.html    # Page 2 – Name input
├── Who_is_your_only_mail_best_friend_page2.css
├── Who_is_your_only_mail_best_friend_page2.js      # Name validation logic
│
├── Who_is_your_only_mail_best_friend_page3.html    # Page 3 – "Really?"
├── Who_is_your_only_mail_best_friend_page3.css
├── Who_is_your_only_mail_best_friend_page3.js
│
├── Who_is_your_only_mail_best_friend_page4.html    # Page 4 – Thank you
├── Who_is_your_only_mail_best_friend_page4.css
│
├── Who_is_your_only_mail_best_friend_pagesad.html  # Wrong answer page
├── Who_is_your_only_mail_best_friend_pagesad.css
│
└── assats/                                         # 🖼️ Image assets
    ├── hicutie.JPG
    ├── bg2.jpg
    ├── shycat.JPG
    ├── shycat2.JPG
    ├── shycat3.JPG
    ├── shycat4.JPG
    ├── angrycat.JPG
    ├── angrycat2.JPG
    └── sadpanda.JPG
```

> ⚠️ **Note:** The asset folder is named `assats/` in the code. Make sure your images are inside a folder with that exact name (case-sensitive on Linux/GitHub Pages). Some HTML files reference `Assats/` with a capital **A** — fix the casing to match your actual folder so images load correctly.

---

## 🚀 Getting Started

### Run locally
1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   ```
2. Open `index.html` in your browser — that's it!

### Deploy with GitHub Pages
1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select the `main` branch and `/ (root)` folder.
4. Save — your site will be live at:
   ```
   https://<your-username>.github.io/<repo-name>/
   ```

---

## 🛠️ Customization

### Change the accepted name
Edit `Who_is_your_only_mail_best_friend_page2.js`:

```js
const acceptedNames = [
    "shivam",
    "shivam mishra"
];
```

Add or change entries to whatever name(s) you want to accept. Matching is **case-insensitive**, ignores extra spaces, and strips punctuation.

### Change the greeting / messages
Each page's text lives directly in its `.html` file — just edit the `<h2>`, `<h3>`, or `<p>` tags.

### Change colors
The pink theme is built around:
- Primary: `#ec4899`
- Hover: `#db2777`
- Soft border: `#f9a8d4`

Find-and-replace these values in the CSS files to re-theme.

---

## 🧠 How It Works

The core logic lives in `Who_is_your_only_mail_best_friend_page2.js`:

1. User types a name and clicks **Submit**.
2. The input is trimmed and normalized:
   - Lowercased
   - Multiple spaces collapsed
   - Non-letter characters stripped
3. The normalized name is compared against an `acceptedNames` array.
4. ✅ Match → redirect to **Page 3**
5. ❌ No match → redirect to the **sad page**

Empty input shows a friendly alert instead of redirecting.

---

## 📌 Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5      | Page structure |
| CSS3       | Styling, flexbox layout, responsive design |
| JavaScript | Name validation & navigation logic |

No dependencies. No npm. No build tools.

---

## 💡 Ideas for Future Enhancements

- [ ] Add a confetti animation on the final "Thank you" page 🎉
- [ ] Store the visitor's name in `localStorage` to personalize later pages
- [ ] Add background music toggle 🎵
- [ ] Make the "No" button playfully dodge the cursor 🏃
- [ ] Add dark mode 🌙
- [ ] Convert to a single-page app with smooth transitions

---

## 🤝 Contributing

This is a personal, fun project — but feel free to fork it and make your own version for someone special! 💕

---

## 📜 License

This project is open for personal use. Feel free to modify and share. ❤️

---

## 👨‍💻 Author

Made with 💖 and a lot of 🤭 by **Shivam Mishra**

> *"May you glow like the sun glows in the day and like the moon glows in the night — but all though, they don't glow as you."* ✨
```

---

## ⚡ Quick fixes you should make before pushing

A few small issues I spotted while reviewing your code — worth fixing before you push to GitHub:

1. **Asset folder casing is inconsistent.**
   - Most files use `assats/` (lowercase)
   - `page4.html` and `pagesad.html` use `Assats/` (capital A)
   - **Fix:** Standardize to one casing (recommend `assets/` — the correct spelling) and update all references. GitHub Pages is case-sensitive, so this **will break images** otherwise.

2. **`page2.html` is missing a button-group wrapper** — it's fine as-is, but the layout relies on `.Name` flexbox.

3. **`page3.js` isn't shown** — make sure the file exists or remove the `<script>` tag from `page3.html` to avoid a 404 in the console.

4. **`page1.html` has stray `text-align="justify"` on a `<p>`** — that's an invalid attribute (should be CSS, which you already have in the CSS file). You can delete it.

5. **`page1.js` isn't shown** — same as #3, either add the file or remove the script tag.

6. **Add a `.gitignore`** if you ever add tooling, and consider renaming `assats` → `assets` in a single commit for cleanliness.
