# 🎮 LevelUp: Player Profile System

A simple NestJS and Vanilla JavaScript project practicing **One-to-One (1:1)** database relationships. This project links a **User** to a unique **GamerProfile** containing stats like rank and level.

## 🛠️ Features
- **One-to-One Relationship**: Uses TypeORM `@OneToOne` with `cascade: true`.
- **Search by Username**: Custom endpoint to find players without using IDs.
- **Zod Validation**: Ensures level is positive and rank matches specific types.
- **Vanilla JS Frontend**: Clean UI to create and view players in real-time.

## 📂 Project Structure
- `src/users/entities/`: Contains `User` and `Profile` entities.
- `src/users/dto/`: Zod schemas for data validation.
- `index.html`: The frontend dashboard.

## 🚀 Getting Started

### 1. Backend Setup
```bash
# Install dependencies
npm install

# Start the server
npm run start:dev
```

> **Note:** Ensure `app.enableCors()` is added in `main.ts` to allow the HTML file to communicate with the API.

### 2. Frontend Setup
Simply open `index.html` in your browser (Double-click the file).

## 🔌 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users` | Create a user and profile together |
| GET | `/users` | List all players with their profiles |
| GET | `/users/search/:username` | Find a specific player's stats |

---
*Built with NestJS, TypeORM, and TypeScript.*
