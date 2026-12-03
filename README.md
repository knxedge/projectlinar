# Knxedge contact form

A simple Express server that serves the contact form and sends inquiries by email.

## Requirements

- Node.js
- A Gmail account with a Google app password for sending email

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set your email address and Google app password.
   Keep `.env` private; it is excluded from Git.

3. Start the development server:

   ```sh
   npm run dev
   ```

   Open `http://localhost:3000`. To start without the development watcher, run
   `npm start`.

## Push to GitHub

Create an empty repository on GitHub, then from this project directory run:

```sh
git init
git add .
git commit -m "Prepare contact form app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your repository's URL. Confirm `.env` is not included
in the files being committed.
