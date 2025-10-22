# Deployment Guide for Weeb Messenger

## Prerequisites

1. A GitHub account
2. A Vercel account (can be created with GitHub)
3. A Supabase account

## Step 1: Prepare Your Code

1. Ensure all files are committed to a GitHub repository:
   - `index.html`
   - `style.css`
   - `app.js`
   - `sqle.sql`
   - `README.md`
   - `package.json`
   - `vercel.json`

2. Make sure your Supabase credentials are properly configured in `app.js`:
   ```javascript
   const SUPABASE_URL = 'your-supabase-url';
   const SUPABASE_KEY = 'your-supabase-anon-key';
   ```

## Step 2: Set Up Supabase

1. Create a new Supabase project at https://supabase.io
2. Get your project URL and anon key from the project settings
3. Update `app.js` with your Supabase credentials
4. Run the SQL commands from `sqle.sql` in the Supabase SQL editor

## Step 3: Deploy to Vercel

1. Go to https://vercel.com and sign in with your GitHub account
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: Other
   - Root Directory: Leave empty (or set to the directory containing your files)
   - Build and Output Settings:
     - Build Command: `npm run build` (or leave empty as we're using static files)
     - Output Directory: Leave as default
5. Add environment variables if needed (though we're using client-side configuration)
6. Click "Deploy"

## Step 4: Configure Environment Variables (Optional)

If you prefer to use environment variables for Supabase credentials:

1. In your Vercel project dashboard, go to Settings > Environment Variables
2. Add:
   - `NEXT_PUBLIC_SUPABASE_URL` with your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_KEY` with your Supabase anon key
3. Update `app.js` to use these variables:
   ```javascript
   const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'your-default-url';
   const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY || 'your-default-key';
   ```

## Step 5: Set Up Redirects and Rewrites

The `vercel.json` file already includes the necessary configuration for a single-page application:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

This ensures that all routes redirect to your main `index.html` file.

## Step 6: Custom Domain (Optional)

1. In your Vercel project dashboard, go to Settings > Domains
2. Add your custom domain
3. Follow the instructions to configure DNS records with your domain provider

## Step 7: Monitoring and Analytics

Vercel provides built-in analytics and monitoring:
1. Visit your project dashboard
2. Check the Analytics tab for performance metrics
3. Use the Logs tab to monitor application errors

## Troubleshooting

### Common Issues:

1. **Blank page after deployment**
   - Check browser console for JavaScript errors
   - Verify Supabase credentials are correct
   - Ensure all files were deployed properly

2. **Authentication not working**
   - Check Supabase project settings
   - Verify redirect URLs are configured correctly
   - Ensure your Supabase auth providers are enabled

3. **Database errors**
   - Verify SQL tables were created correctly
   - Check that Row Level Security policies are properly configured
   - Ensure your Supabase database connection is working

### Useful Vercel Commands:

If you prefer to deploy using the Vercel CLI:

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. For subsequent deployments:
   ```bash
   vercel --prod
   ```

## Updating Your Deployment

To update your deployed application:

1. Push changes to your GitHub repository
2. Vercel will automatically deploy the new version (if auto-deploy is enabled)
3. Or manually trigger a deployment from the Vercel dashboard

## Best Practices

1. **Security**: Never expose sensitive keys in client-side code for production applications
2. **Performance**: Optimize images and assets for faster loading
3. **Monitoring**: Set up error tracking and performance monitoring
4. **Backups**: Regularly backup your Supabase database
5. **Testing**: Test your application on different devices and browsers before deploying