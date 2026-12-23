# Put the Hindi letters site on Firebase

You need a Google account and a computer (not a phone) for the setup. The free Spark plan is enough.

## Set up, once

1. In the [Firebase console](https://console.firebase.google.com), create a new project. Under the project name, check the **project ID** and edit it if you like: it becomes your web address and can't be changed later. You can turn Google Analytics off.
2. In the project, open **Authentication** and choose **Get started**. Under **Sign-in method**, choose **Google**, turn it on, pick a support email and save. Parents may see that email when they sign in.
3. Open `public/privacy.html` in a text editor, search for `CONTACT`, and put in an address where parents can reach you.
4. Install Node.js 22 or newer from https://nodejs.org. If you want to try the site on your computer first, install Java 25 or newer too.
5. Open Terminal (Mac) or Command Prompt (Windows) in this folder, the one that holds `firebase.json`, and run these one at a time. Replace `YOUR-PROJECT-ID` with the ID from step 1.

```
npm install -g firebase-tools
firebase login
firebase apps:create WEB "Hindi letters" --project YOUR-PROJECT-ID
firebase deploy --only firestore,hosting --project YOUR-PROJECT-ID
```

Your site is then at `https://YOUR-PROJECT-ID.web.app`. Open it, choose **For parents**, then **Sign in to keep progress**, and pick a PIN.

**Where the data is kept:** the deploy makes a database in the United States (`nam5`). This can't be changed later. To keep it in Europe instead, change `nam5` to `eur3` in `firebase.json` before the first deploy.

Don't run `firebase init`: this folder is already set up, and init can overwrite the page.

**If the site is already online**, copy everything in the new `public` folder over the `public` folder you deployed from, except `privacy.html`, so your contact address stays. `firebase.json` and `firestore.rules` have not changed. Children keep their progress and stars. Then run:

```
firebase deploy --only hosting --project YOUR-PROJECT-ID
```

If your version has no parent sign-in yet, use this whole folder instead: do steps 2 and 3, then run the last two commands above with the same project ID.

## Later

**To update the site:** replace the files and run the deploy line again. Children's progress is not touched.

**To try it on your computer:** `firebase emulators:start --project demo-hindi`, then open http://localhost:5000. Sign-in and data there are pretend, and vanish when you stop it.

**To take it offline:** `firebase hosting:disable --project YOUR-PROJECT-ID`. This does not delete the stored progress. Deleting the project in the console does.

**Which devices:** iPhones and iPads need iOS 12 or newer (an iPad Air or iPad mini 2 from 2013 can run it). Macs need Safari 12 or newer.

**On a phone:** open the address and choose "Add to Home Screen" to get an icon. It needs the internet to open. If Google sign-in doesn't open from the icon, sign in from the browser.

**If Google sign-in fails in Safari:** open the same site at `https://YOUR-PROJECT-ID.firebaseapp.com` and sign in there. It is the same site, on the address Google's sign-in window uses. The page shows this link too when sign-in fails.

## How the progress tracker works

- Children never need an account. A parent signs in with Google and adds up to six children, with a nickname each.
- Progress is saved on the device and joined with the other devices whenever there is internet. Two devices never overwrite each other's progress.
- The progress view asks for the parent PIN every time, and locks again when it is closed, when the page is hidden, or after three minutes. A child only sees who is learning and the stars on the first page.
- The PIN is a lock on the screen, enough for a child. It is not protection against someone skilled who has the unlocked device. A forgotten PIN is reset by signing in to Google again, so a child who can get into the parent's Google account can get in here too.
- `firestore.rules` lets each parent account reach only its own family's data.

If you open the site to other families, look up the rules on children's data where they live, such as COPPA in the United States and GDPR in Europe. `public/privacy.html` says plainly what is stored, but it is not legal advice.

## Credits to keep

Most of the sounds come from the University of Texas at Austin under CC BY 4.0, which allows public use as long as the credit on the first page and the full credits under **For parents** stay. The fonts, Baloo 2 and Mukta, are free under the SIL Open Font License (see `public/fonts/LICENSES.txt`). The Firebase files in `public/sdk` are under the Apache License 2.0.
