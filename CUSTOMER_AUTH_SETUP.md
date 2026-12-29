# Customer authentication setup

1. Create a Firebase project and register a Web app. Use the Spark (free) plan if appropriate; do not enable paid billing without approval.
2. Enable Email/Password and Google sign-in in Authentication > Sign-in method, configure the project support email, enable email enumeration protection and add the production and stable preview domains under Authorized domains.
3. Configure these build-time variables in Vercel for the intended environment: NEXT_PUBLIC_FIREBASE_API_KEY, NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, NEXT_PUBLIC_FIREBASE_PROJECT_ID, NEXT_PUBLIC_FIREBASE_APP_ID. These are Firebase public web app configuration, not service account credentials.
4. Deploy and verify registration, email verification, password reset, Google sign-in and sign-out. Do not publish before a working provider is tested. The account page disables authentication when configuration is absent.
5. This phase does not yet store order history, addresses or synchronize wishlists. Orders continue via WhatsApp. Before adding any private server data, enforce server-side Firebase ID token verification and database access rules; the client account screen is not a security boundary.
