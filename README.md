# ProjectsTasks (Expo React Native)

Small app with two screens: Projects and Tasks. Uses Firebase Firestore with realtime listeners, global context for selected project, and navigation with a bottom tab + stack.

## Requirements satisfied
- Projects screen shows list of projects with live task counts
- Tap a project to open Tasks screen
- Tasks screen lists tasks for the selected project, allows add/delete
- Empty state: “No tasks found for this project.”
- Selected project is stored globally via Context
- If the project is deleted remotely while on Tasks, the app navigates back to Projects safely

## Setup
1. Install dependencies
```bash
npm install
```

2. Create Firebase project and Firestore
- Create collections `projects` and `tasks`
- Example document shapes:
  - `projects/{id}`: `{ name: string }`
  - `tasks/{id}`: `{ title: string, projectId: string, createdAt: number }`

3. Configure Firebase env vars in app config or environment
- For Expo public env variables, set the following so they are available as `process.env.EXPO_PUBLIC_*` at runtime:
  - `EXPO_PUBLIC_FIREBASE_API_KEY`
  - `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
  - `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - `EXPO_PUBLIC_FIREBASE_APP_ID`
- The app reads these in `src/firebase/config.ts`.

4. Run the app
```bash
npm run start
```

## Notes
- Task counts on Projects screen are live via per-project task subscriptions.
- The selected project persists in memory while the app runs using Context. If you navigate around, the Tasks screen will continue to reflect the selected project.
- If you need a quick way to seed data, add a project doc directly in Firestore.
