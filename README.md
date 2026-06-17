# Afford Medical Technologies - Frontend Evaluation

This is the frontend evaluation project for Afford Medical Technologies. It is a React application built with Vite that fetches and displays campus notifications such as placements, results, and events.

## Features
- **Priority Inbox**: Displays the top 10 latest and highest priority notifications.
- **Dynamic Filtering & Pagination**: Easily filter notifications by type (Placement, Result, Event) and view paginated results.
- **Read/Unread Tracking**: Your browser's local storage remembers which notifications you have already read.
- **Premium Glassmorphism UI**: A beautifully crafted dark-mode interface featuring dynamic gradients, frosted-glass panels, and smooth micro-animations.

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- npm (Node Package Manager)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Ensure you have a `.env.local` file in the root directory (where `package.json` is located). 
   Add your evaluation JWT token like this:
   ```env
   VITE_ACCESS_TOKEN=your_jwt_token_here
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:5173` (or the next available port).

## Project Structure
- `src/pages/PriorityInbox.jsx` - The main dashboard component that fetches and renders notifications.
- `src/components/NotificationCard.jsx` - The individual component for displaying a single notification.
- `src/services/api.js` - Contains the robust fetch logic and logging requirements for the evaluation API.
- `src/App.css` & `src/index.css` - Custom styling files that deliver the high-end dark mode aesthetic.

## Evaluation Codes

```json
{
  "email": "vtu24911@veltech.edu.in",
  "name": "Mudde Jitendra Babu",
  "rollNo": "vtu24911",
  "accessCode": "juFphv",
  "clientID": "39e7a86e-a457-4401-8356-bfe981a39c82",
  "clientSecret": "YyrezfjDBzWatnDb"
}
```

```json
{
    "email": "vtu24911@veltech.edu.in",
    "name": "mudde jitendra babu",
    "rollNo": "vtu24911",
    "accessCode": "juFphv",
    "clientID": "39e7a86e-a457-4401-8356-bfe981a39c82",
    "clientSecret": "YyrezfjDBzWatnDb"
}
```
