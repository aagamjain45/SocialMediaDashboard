# Social Media Dashboard - Deployment Guide

Congratulations on finishing your modern Social Media Dashboard clone! Here is your step-by-step guide to deploying it to the internet for free.

## Step 1: Prepare for Production
1. **Check for errors**: Open your terminal, go to the project directory, and run `npm run build`.
2. Make sure it finishes successfully without errors. This step bundles your code to make it fast and small for production.
3. Test locally by running `npm run preview`. You can visit the URL it gives you to make sure everything looks perfect.

## Step 2: Upload to GitHub
1. Create an account on [GitHub](https://github.com/).
2. Click the `+` icon in the top right and select "New repository".
3. Name your repository (e.g., `social-media-dashboard`), leave it public, and click "Create repository".
4. In your local terminal, initialize git (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - completed dashboard"
   ```
5. Follow the instructions on your new GitHub repo page to push the code (it will look like this):
   ```bash
   git branch -M main
   git remote add origin https://github.com/yourusername/social-media-dashboard.git
   git push -u origin main
   ```

## Step 3: Deploy to Vercel (Recommended)
Vercel is the easiest platform for React/Vite apps.

1. Go to [Vercel](https://vercel.com/) and sign up using your GitHub account.
2. Once logged in, click "Add New..." and select "Project".
3. You will see a list of your GitHub repositories. Click "Import" next to your `social-media-dashboard` repository.
4. Vercel will automatically detect that you are using Vite. You do not need to change any build settings!
5. Click **Deploy**.

Wait for ~1 minute while Vercel builds your project. Once done, you will get a live `.vercel.app` URL that you can share with the world or put on your resume!

## Great Job!
You have successfully built and deployed a modern React application. You used Context API, React Router, CSS Variables, and responsive design patterns. Keep coding!
