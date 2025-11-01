# Email Setup Instructions

To enable the contact form to send emails directly, follow these steps:

## 1. Get Your Free Web3Forms Access Key

1. Go to [https://web3forms.com](https://web3forms.com)
2. Click "Get Started" or "Create Access Key"
3. Enter your email: `mikoshimizutanibusiness@gmail.com`
4. Verify your email address
5. Copy your access key

## 2. Add Access Key to Your Project

1. Open the `.env.local` file in your project root
2. Replace `your_access_key_here` with your actual access key:
   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_actual_access_key_here
   ```

## 3. Restart Your Development Server

```bash
npm run dev
```

## How It Works

- Web3Forms is a free service for static websites
- No backend server needed
- Emails are sent directly to your Gmail
- 250 submissions per month on free plan
- No credit card required

## Features

✅ Direct email delivery to your inbox
✅ No email client popup
✅ Form validation
✅ Success/error messages
✅ Spam protection included
✅ Works on any hosting (Vercel, Netlify, etc.)

## Alternative: FormSpree

If you prefer FormSpree instead:
1. Go to [https://formspree.io](https://formspree.io)
2. Sign up and get your form endpoint
3. Update the fetch URL in `components/sections/Contact.tsx`

That's it! Your contact form will now send emails directly.
