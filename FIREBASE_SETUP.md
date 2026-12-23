# Firebase Google sign-in setup

The sign-in button uses Firebase Authentication's Google provider with the modular Firebase Web SDK.

1. In [Firebase Console](https://console.firebase.google.com/), create or open a project and register a **Web app**.
2. Copy the web app config values into `firebase-config.js` (`apiKey`, `authDomain`, `projectId`, and `appId`). These browser config values identify your Firebase project; secure your data with Firebase Security Rules if you add a database.
3. Open **Authentication → Sign-in method** and enable **Google**.
4. In **Authentication → Settings → Authorized domains**, add the hostname where this app runs. For local development, add `localhost`.
5. Serve the app from a local web server or hosting service. ES module imports and Google popup authentication do not work reliably when opening `index.html` directly as a `file://` URL.

When Firebase config is filled in, the header button opens Google sign-in. The header then shows the signed-in user's name and profile photo, with a sign-out button. If the config is still a placeholder, the button explains how to enable it.

Firebase's Google provider setup is documented in [Authenticate Using Google with JavaScript](https://firebase.google.com/docs/auth/web/google-signin).

## GitHub Pages

If the site is published at `username.github.io/repository-name/`, add `username.github.io` under **Firebase Console → Authentication → Settings → Authorized domains**. Add only the hostname, without `https://` or the repository path. For a custom domain, add that hostname too. The domain must be authorized before Google sign-in can complete.

If the popup still fails, check the browser console for the Firebase error code. `auth/unauthorized-domain` means the deployed hostname is missing from Authorized domains; `auth/operation-not-allowed` means the Google provider is not enabled. Allow popups for the site if the browser blocks the sign-in window.
