# 🚀 Start ProjectX Locally

## Quick Start

### 1. Start Development Server

```bash
cd "/Users/aungpyaehein/JobX copy 2"
npm run dev
```

### 2. Open in Browser

The server is now running at:
- **Local:** http://localhost:5174/
- **Network:** http://localhost:5174/

> Note: Port 5173 was in use, so Vite automatically used 5174

---

## 🎯 What to Test

### Landing Page
1. Open http://localhost:5174/
2. You should see the ProjectX landing page
3. Click "Get Started" or "Join Community"

### Authentication
1. Click "Get Started"
2. Try signing up with:
   - Name: Your Name
   - Email: test@example.com
   - Password: password123
   - Location: Yangon, Myanmar
3. You'll be redirected to Browse Projects page

### Browse Projects (Builder View)
1. After login, you'll see a list of projects
2. Click "Apply" on any project
3. Fill in:
   - Your message/pitch
   - Your proposed budget
   - Your timeline
4. Submit application

### My Work
1. Click "My Work" in navigation
2. See your pending applications
3. See active projects (if accepted)
4. See completed projects

### Profile
1. Click "Profile" in navigation
2. View your profile
3. Click "Edit Profile" to update
4. Add past projects (optional)

### Post a Project (Project Owner View)
1. Go to http://localhost:5174/
2. In the URL, manually navigate or use browser console:
   ```javascript
   // This is just for testing - normally you'd have a UI button
   window.location.hash = 'post-project'
   ```
3. Or add a navigation button in the UI
4. Fill in project details:
   - Title
   - Description
   - Budget
   - Deadline
   - Skills needed
5. Submit

### Project Owner Dashboard
1. Navigate to the employer dashboard
2. View posted projects
3. See applications
4. Select a builder
5. Mark project as completed

---

## 🛠️ Development Commands

### Start Dev Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Clean Build
```bash
rm -rf dist
npm run build
```

---

## 🔍 Troubleshooting

### Port Already in Use
If you see "Port 5173 is in use", Vite will automatically use the next available port (5174, 5175, etc.)

### Build Errors
If you get build errors, try:
```bash
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### Hot Reload Not Working
If changes aren't reflecting:
1. Save your file
2. Check terminal for errors
3. Refresh browser (Cmd+R / Ctrl+R)
4. Hard refresh (Cmd+Shift+R / Ctrl+Shift+R)

---

## 📱 Testing on Mobile

### Option 1: Use --host flag
```bash
npm run dev -- --host
```

Then open the Network URL shown in terminal on your phone.

### Option 2: Use ngrok
```bash
ngrok http 5174
```

---

## 🎨 Current Status

✅ **Dev Server Running:** http://localhost:5174/
✅ **Build Successful:** No errors
✅ **All Core Features:** Working
✅ **Navigation:** Updated for ProjectX
✅ **Branding:** ProjectX throughout

---

## 📝 Test Credentials

For testing, you can use any email/password combination since there's no backend yet. Example:

```
Email: test@example.com
Password: password123
```

---

## 🚨 Important Notes

### No Backend Yet
- All data is **mock data** (hardcoded)
- Applications and projects **don't persist** after refresh
- User accounts **don't save** (stored in React state only)

### Before Production
You need to add:
1. Backend API (Node.js, Python, etc.)
2. Database (PostgreSQL, MongoDB, etc.)
3. Authentication service (JWT, OAuth)
4. File storage (for avatars, if needed)
5. Email service (for notifications)

---

## 🎉 Enjoy ProjectX!

The dev server is running. Start testing! 🚀

If you need to stop the server:
- Press `Ctrl+C` in the terminal

To restart:
```bash
npm run dev
```

---

**Happy Building! 💪**
