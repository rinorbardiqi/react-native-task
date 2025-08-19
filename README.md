# Custom Tracker App

A React Native Expo application for creating and tracking custom health habits with data visualization.

## Features

- **Custom Tracker Form**: Create new trackers with custom icons, names, units, and habit type
- **Tracker List**: View all created trackers with edit/delete options
- **BONUS TASK: Data Visualization**: Interactive graphs showing tracking progress over time
- **Habit Types**: Support for both Habit Builder and Habit Breaker trackers

## Tech Stack

- **Frontend**: React Native with Expo (TypeScript)
- **Backend**: Express.js API (TypeScript)
- **Database**: PostgreSQL with Prisma ORM
- **Containerization**: Docker

## Project Structure

```
├── mobile/                 # React Native Expo app (TypeScript)
│   ├── src/
│   │   ├── types/          # TypeScript type definitions
│   │   └── screens/        # App screens (you create these)
│   ├── App.tsx
│   ├── package.json
│   └── tsconfig.json
├── backend/                # Express.js API server (TypeScript)
│   ├── src/
│   │   ├── routes/         # API routes
│   │   └── server.ts       # Main server file
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── package.json
│   └── tsconfig.json
├── docker-compose.yml      # Docker services configuration
└── .gitignore
```

## Screen Requirements


### 1. Tracker List Screen
![Tracker List](https://files.catbox.moe/1f7lty.png)

**What it should do:**
- Show "Custom Trackers" section header with padlock icon
- Display "+ New Tracker" button prominently
- List all existing trackers with:
  - Tracker icon (emoji)
  - Tracker name
  - Last tracked timestamp
  - Habit type tag (Habit Builder = green, Habit Breaker = red)
  - View and Edit action buttons
- Include the healththread™ header with navigation icons

### 2. Custom Tracker Form
![Custom Tracker Form](https://files.catbox.moe/82vs1d.png)

**What it should do:**
- Display "Custom Tracker" title
- Select Icon from your choice of icon library (e.g., Font Awesome, Ionicons, etc.)
- Text input for "I want to track:" (e.g., "Water")
- Text input for "Units:" (e.g., "Cups (12 fl. oz.)")
- Two buttons for habit type:
  - Green "Habit Builder" button
  - Red "Habit Breaker" button
- Cancel and Save buttons at the bottom
- Include the healththread™ header

### 3. BONUS TASK: Tracker Detail Screen with Graph
![Tracker Detail](https://files.catbox.moe/nxtlk9.png)

**What it should do:**
- Show back navigation to "+ All Trackers"
- Display tracker name (e.g., "Water") with large icon
- Show habit type tag (Habit Builder/Breaker)
- Include "Track" button
- Week navigation with arrows (e.g., "< May 7-14 >")
- Interactive line chart showing:
  - Y-axis: 0-6 scale (representing units)
  - X-axis: Days of the week (Mon, Tue, Wed, Thu, Fri, Sat, Sun)
  - Data line with tooltips showing values
  - Light blue gradient fill below the line for habit builders and red gradient for habit breakers
- Quick track input field with submit button
- Delete button at the bottom
- Include the healththread™ header

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Docker and Docker Compose
- Expo CLI (`npm install -g @expo/cli`)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd custom-tracker-app
   ```

2. **Start the database**
   ```bash
   docker-compose up -d postgres
   ```

3. **Setup the backend**
   ```bash
   cd backend
   npm install
   npx prisma generate
   npx prisma db push
   npm run dev
   ```

4. **Setup the mobile app**
   ```bash
   cd mobile
   npm install
   npx expo start
   ```

5. **Create your screens**
   - Create screen files in `mobile/src/screens/` based on the requirements above
   - Use the provided types and navigation structure
   - Implement the UI matching the design images

6. **Run on device/simulator**
   - Scan the QR code with Expo Go app (iOS/Android)
   - Or press 'i' for iOS simulator, 'a' for Android emulator

## API Endpoints

- `POST /api/trackers` - Create a new tracker
- `GET /api/trackers` - Get all trackers
- `GET /api/trackers/:id` - Get tracker by ID
- `PUT /api/trackers/:id` - Update tracker
- `DELETE /api/trackers/:id` - Delete tracker
- `POST /api/trackers/:id/entries` - Add tracking entry
- `GET /api/trackers/:id/entries` - Get tracker entries

## Database Schema

The app uses PostgreSQL with the following main entities:
- **Trackers**: Custom tracker definitions
- **Entries**: Individual tracking data points

## TypeScript

Both the backend and mobile app are written in TypeScript for better type safety and developer experience. The backend includes proper Express.js types, and the mobile app includes React Native and navigation types.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License



