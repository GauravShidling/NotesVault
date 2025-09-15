# NotesVault 📝

A lightweight notes app with smart tagging and search functionality built with React + Vite frontend and Node.js + MongoDB backend.

## Features

- ✨ Create, edit, and delete notes
- 🏷️ Tag-based organization
- 🔍 Search through notes and tags
- 📱 Responsive design
- 🎨 Modern, beautiful UI

## Tech Stack

**Frontend:**
- React 18
- Vite
- CSS3 with modern styling

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:5173`

## API Endpoints

- `GET /api/notes` - Get all notes (optional: `?tag=work`)
- `POST /api/notes` - Create a new note
- `PATCH /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/tags` - Get all unique tags

## Usage

1. Open the app in your browser
2. Click "New Note" to create your first note
3. Add tags to organize your notes
4. Use the search bar to find specific notes
5. Click on tags in the sidebar to filter notes
6. Edit or delete notes using the action buttons

Enjoy organizing your notes! 🎉
