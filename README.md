# FileStreamBot — Vercel Redirect Service

Permanent redirect layer for FileStreamBot.
Vercel URL never changes — update only `SERVER_URL` when your server moves.

## Flow
```
User → https://yourapp.vercel.app/Movie.mkv?hash=AgAD8y
              ↓ 301 redirect
       https://your-bot-server.com/Movie.mkv?hash=AgAD8y
              ↓ streams the file
```

## Deploy

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel --prod
   ```

3. Set environment variable in Vercel Dashboard:
   ```
   SERVER_URL = https://your-actual-bot-server.com
   ```

4. Set BASE_URL in your bot .env:
   ```
   BASE_URL=https://your-project.vercel.app
   ```

## Update server URL (no redeployment needed)
Just change `SERVER_URL` in Vercel → Settings → Environment Variables → Redeploy.
