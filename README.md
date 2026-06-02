# Standing Out: Frontend-Only React Portfolio for Gouthami Macharla

A highly customized, premium-looking, serverless personal portfolio website designed for **Gouthami Macharla**, a 2nd-year B.Tech AIML (CSM) student at Narsimha Reddy Engineering College. Equipped with dark/light transitions, glassmorphic layout tokens, responsive grids, certified Coursera listings, hackathon award trophies, a client-side PDF resume previewer/downloader, and a fully sandboxed administrative CRUD dashboard powered completely by **`localStorage`**!

---

## ⚡ Tech Stack & Features

- **Framework**: React.js + Vite (standalone 100% client-side compilation)
- **Styling**: Tailwind CSS + custom glowing backdrops
- **Icons**: Lucide Icons + React Icons
- **State Layer**: Client-Side Storage Engine (`localStorage` + static JSON seeds)
- **Local File Uploads**: Base64 FileReader API (enabling actual PDF resume uploads and image uploads completely serverless)
- **Micro-Animations**: Animated progress bars, typed hero headings, and full-screen confetti bursts!

---

## ⚙️ Installation & Running Locally

This portfolio requires **no database, no backend server, and no cloud dependencies** to run. Setup is fully self-contained:

1. Open a terminal and navigate to the project directory:
   ```bash
   cd gouthami-portfolio
   ```
2. Install the necessary packages:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open the displayed address (usually [http://localhost:3000](http://localhost:3000)) in your web browser!

---

## 🔒 Sandbox Admin Gateway
Access the Admin Dashboard by clicking the **"Admin Panel"** button in the top navigation:
- **Default Credentials**: `admin@gouthami.com` / `admingouthami`
- **Dashboard Utilities**:
  - Add, edit, update, and delete projects, certificates, and achievements in real-time.
  - Upload a new PDF resume file (automatically converts to a base64 URL inside `localStorage` for immediate previews and downloads).
  - Read incoming contact form inquires sent by guests.

---

## 📦 Static Seed Configurations (`src/data/`)
If `localStorage` is empty, the application automatically seeds itself with high-quality academic profiles:
- `projects.json`: Deep learning crops identifier, YOLOv8 traffic controller, and NLP sentiment analyzer.
- `certificates.json`: DeepLearning.AI ML/DL certifications.
- `achievements.json`: Smart India Hackathon internal winner podium.
- `skills.json`: Interactive technical tags with percentage metrics.
