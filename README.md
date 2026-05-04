# YouTube Videos Listing UI

This project is a modern and responsive YouTube videos listing interface built with React. It fetches and displays random videos from an API, showcasing detailed information such as video title, channel name, views, upload date, and duration in a visually appealing card format.

## Features
- Dynamic video cards with title, channel name, views, upload date, and duration
- Responsive grid layout (1/2/3 columns based on screen size)
- Smooth hover animations and transitions
- Gradient backgrounds and glassmorphism effects
- Loading spinner while data is being fetched
- Error handling for API failures
- State management with React hooks (`useState`, `useEffect`)

## Technologies Used
- **React 19** - UI library with hooks
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite** - Fast build tool
- **Fetch API** - Data fetching

## Installation
1. Clone the repository:
```bash
git clone <repository-url>
```
2. Navigate to the project directory:
```bash
cd youtube-videos-listing-ui
```
3. Install dependencies:
```bash
npm install
```
4. Start the development server:
```bash
npm run dev
```

## Usage
Once the development server is running, open your browser and navigate to `http://localhost:5173` (or the URL shown in terminal) to see the application in action.
The application will:
1. Display a loading spinner while fetching videos
2. Show video cards with title, channel name, views, upload date, and duration
3. Handle any API errors gracefully with an error message
4. Be fully responsive and visually appealing on all devices.