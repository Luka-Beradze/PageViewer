# FB Page Viewer

Hide the sign-in popup and restore scrolling on public Facebook pages. Click the extension button to pause it in the current tab and bring back the login form. Click again to resume. Refreshing resets the switch.

## Installation

Download your browser's package from [GitHub Releases](https://github.com/Luka-Beradze/PageViewer/releases/latest). The ZIPs in the repository root are the original v1.0.0 builds.

- **Firefox desktop** — Remove any temporary copy, then [download the Mozilla-signed XPI](https://github.com/Luka-Beradze/PageViewer/releases/download/v1.0.1/FB-Page-Viewer-Firefox-1.0.1.xpi). Open it in Firefox and click **Add**. If the file downloads, open `about:addons`, click the gear icon and choose **Install Add-on From File…**. Select the XPI. It stays installed after Firefox restarts. The unsigned Firefox ZIP is for temporary testing.
- **Chrome, Edge or Brave** — Extract the Chromium ZIP to a permanent folder. Open chrome://extensions or edge://extensions, enable **Developer mode**, select **Load unpacked** and choose that folder.

Refresh any open Facebook tabs after installation. If prompted, allow the extension to run on Facebook.

## What to expect

FB Page Viewer looks for a sign-in form inside a dialog or full-screen overlay, hides that layer, and adjusts scrolling while the overlay is present. It watches for popups added after the first page load. Facebook may change its layout or stop delivering posts to signed-out visitors. FB Page Viewer cannot show private posts, fetch additional posts behind a login requirement, or remove a full-page login redirect.

## Privacy

Runs locally on facebook.com, www.facebook.com and m.facebook.com over HTTPS. No analytics, external requests, password reads or persistent storage. The extension checks for the presence of form fields without reading their values. Independent project, unaffiliated with Meta.

## Source and tests

The repository root loads directly in Chromium. For Firefox, copy the source files and replace manifest.json with the contents of manifest.firefox.json. Run node mock.cjs from the repository root for seven simulated DOM checks with separate and nested backdrops covering detection, pause, resume, removal, reinsertion, unrelated dialogs and login routes.



