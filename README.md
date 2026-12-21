# Put the Hindi letters site on Firebase

You need a Google account and a computer (not a phone) for the setup.

1. In the [Firebase console](https://console.firebase.google.com), create a new project. Under the project name, check the **project ID** and edit it if you like: it becomes your web address and can't be changed later. You can turn Google Analytics off, and the free Spark plan is enough.
2. Install Node.js 22 or newer from https://nodejs.org.
3. Open Terminal (Mac) or Command Prompt (Windows) in this folder, the one that holds `firebase.json`, and run:

```
npm install -g firebase-tools
firebase login
firebase deploy --only hosting --project YOUR-PROJECT-ID
```

Replace `YOUR-PROJECT-ID` with the ID from step 1. That is the only thing to fill in.

Your site is then at `https://YOUR-PROJECT-ID.web.app`.

Don't run `firebase init`: this folder is already set up, and init can overwrite the page.

**To try it on your computer first:** `firebase emulators:start --only hosting --project demo-hindi`, then open the address it prints.

**To update the site:** replace the files in `public` and run the deploy line again.

**To take it offline:** `firebase hosting:disable --project YOUR-PROJECT-ID`

**On a phone:** open the address and choose "Add to Home Screen" to get an icon. It still needs the internet.

## Credits to keep

Most of the sounds come from the University of Texas at Austin under CC BY 4.0, which allows public use as long as the credit at the bottom of the page stays. The fonts, Baloo 2 and Mukta, are free under the SIL Open Font License (see `public/fonts/LICENSES.txt`).
