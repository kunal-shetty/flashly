# FlashMind (Flasly) 🧠✨

FlashMind is a modern, AI-powered flashcard application built with Next.js that helps users master any subject quickly and efficiently. It features automated flashcard generation from text via AI, a spaced repetition system, and detailed study analytics.

## 🚀 Features

- **🤖 AI-Powered Generation**: Instantly generate high-quality flashcards from text, URLs, PDFs, or images using advanced AI (powered by OpenAI's `gpt-4o-mini` and the Vercel AI SDK).
- **🔁 Spaced Repetition**: Master content efficiently with an SM-2 based algorithm that automatically optimizes review timings.
- **📊 Smart Analytics**: Track your learning progress, maintain study streaks, and gain insights with detailed performance statistics.
- **🌐 Social Learning**: Share decks, follow friends, and discover community-created content in the public library.
- **🎯 Multiple Study Modes**: Support for review sessions, quizzes, exam simulations, and timed challenges to suit different learning styles.
- **🌓 Dark Mode**: Fully responsive design with beautifully integrated Light and Dark themes.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling**: 
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - [Radix UI](https://www.radix-ui.com/) (Accessible components)
  - [Lucide React](https://lucide.dev/) (Icons)
- **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/) & OpenAI API
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Authentication**: [SimpleWebAuthn](https://simplewebauthn.dev/) & OAuth integration readiness

## 📂 Project Structure

```text
c:\Kunal\Flasly\
├── app/                  # Next.js App Router (pages and API routes)
│   ├── api/              # Backend API routes (e.g., /api/generate-cards)
│   ├── dashboard/        # User dashboard and analytics
│   ├── decks/            # Deck viewing and management
│   ├── discover/         # Public community decks
│   ├── generate/         # AI flashcard generation UI
│   ├── profile/          # User profiles
│   ├── search/           # Search functionality
│   ├── settings/         # App configuration
│   └── study/            # Study modes and spaced repetition UI
├── components/           # Reusable UI components (Auth, Cards, Layout, etc.)
│   └── ui/               # Base UI components (Buttons, Inputs, Dialogs built with Radix)
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions, mock data, and schemas
├── public/               # Static assets
└── styles/               # Global styling (Tailwind & custom CSS)
```

## 💻 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- `npm`, `yarn`, `pnpm`, or `bun`

### Installation

1. **Clone the repository / Navigate to the project directory**
   ```bash
   cd c:\Kunal\Flasly
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or npm install / yarn install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file in the root directory and add your necessary environment variables.
   ```env
   # Example variables needed:
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Run the Development Server**
   ```bash
   pnpm run dev
   # or npm run dev / yarn dev
   ```

5. **Open the App**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📜 Available Scripts

- `npm run dev` - Starts the development server.
- `npm run build` - Builds the application for production.
- `npm run start` - Starts the production server.
- `npm run lint` - Runs ESLint to catch coding errors and enforce conventions.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/kunal-shetty/flashly/issues) if you want to contribute.

## 📝 License

This project is licensed under the [MIT License](LICENSE).
