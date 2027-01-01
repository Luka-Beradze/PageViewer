# PageViewer

Hide the sign-in popup and restore scrolling on public Facebook pages. Click the extension button to pause it in the current tab and bring back the login form. Click again to resume. Refreshing resets the switch.

| Browser | Download | Setup |
| --- | --- | --- |
| Chrome, Edge, Brave | [PageViewer-Chromium.zip](https://github.com/Luka-Beradze/PageViewer/raw/refs/heads/main/PageViewer-Chromium.zip) | Extract to a permanent folder. Open chrome://extensions or edge://extensions, enable **Developer mode**, then choose **Load unpacked** and select the extracted folder. |
| Firefox desktop | [PageViewer-Firefox.zip](https://github.com/Luka-Beradze/PageViewer/raw/refs/heads/main/PageViewer-Firefox.zip) | Extract the ZIP. Open about:debugging#/runtime/this-firefox, click **Load Temporary Add-on**, and select manifest.json. This unsigned build needs reloading after Firefox restarts. |

Refresh any open Facebook tabs after installation. If prompted, allow the extension to run on Facebook.

## What to expect

PageViewer looks for a sign-in form inside a dialog or full-screen overlay, hides that layer, and adjusts scrolling while the overlay is present. It watches for popups added after the first page load. Facebook may change its layout or stop delivering posts to signed-out visitors. PageViewer cannot show private posts, fetch additional posts behind a login requirement, or remove a full-page login redirect.

## Privacy

Runs locally on facebook.com, www.facebook.com and m.facebook.com over HTTPS. No analytics, external requests, password reads or persistent storage. The extension checks for the presence of form fields without reading their values. Independent project, unaffiliated with Meta.

## Source and tests

The repository root loads directly in Chromium. For Firefox, copy the source files and replace manifest.json with the contents of manifest.firefox.json. Run node mock.cjs from the repository root for seven simulated DOM checks covering detection, pause, resume, removal, reinsertion, unrelated dialogs and login routes.

