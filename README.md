# QuickPoll

A React voting/poll application built with Vite. Features animated progress bars, localStorage persistence, and a beautiful purple/indigo gradient theme.

## Features

- Display poll questions with multiple voting options
- One vote per user (stored in localStorage)
- Animated progress bars showing vote percentages
- Real-time vote count updates
- Purple/indigo gradient theme
- Fully responsive for mobile devices
- Reset functionality to clear votes

## Tech Stack

- React 18
- Vite
- CSS3 (with animations and gradients)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gatolgaj/quickpoll.git
   cd quickpoll
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## Project Structure

```
quickpoll/
├── src/
│   ├── components/
│   │   ├── PollQuestion.jsx    # Displays the poll question
│   │   ├── PollQuestion.css
│   │   ├── PollOption.jsx      # Vote option with progress bar
│   │   ├── PollOption.css
│   │   ├── VoteResults.jsx     # Vote count and status display
│   │   └── VoteResults.css
│   ├── App.jsx                 # Main container component
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## License

MIT
