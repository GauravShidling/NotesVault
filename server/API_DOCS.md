# NotesVault API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token"
  }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <jwt-token>
```

### Notes Routes

#### Get All Notes
```http
GET /api/notes
Authorization: Bearer <jwt-token>
```

**Query Parameters:**
- `tag` (optional): Filter by tag
- `search` (optional): Search in title, content, and tags
- `sort` (optional): Sort field (default: -createdAt)

**Example:**
```http
GET /api/notes?tag=work&search=meeting&sort=-createdAt
```

#### Get Single Note
```http
GET /api/notes/:id
Authorization: Bearer <jwt-token>
```

#### Create Note
```http
POST /api/notes
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "title": "Meeting Notes",
  "content": "Discussed project timeline and deliverables",
  "tags": ["work", "meeting"],
  "color": "#ffffff",
  "isPinned": false
}
```

#### Update Note
```http
PUT /api/notes/:id
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "title": "Updated Meeting Notes",
  "content": "Updated content here",
  "tags": ["work", "urgent"],
  "isPinned": true
}
```

#### Delete Note
```http
DELETE /api/notes/:id
Authorization: Bearer <jwt-token>
```

#### Get All Tags
```http
GET /api/notes/tags
Authorization: Bearer <jwt-token>
```

#### Get Notes Statistics
```http
GET /api/notes/stats
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalNotes": 25,
    "pinnedNotes": 3,
    "totalTags": 12,
    "recentNotes": 8
  }
}
```

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information (optional)"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/notesvault
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```
