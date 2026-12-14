# How the app and the dashboard work together

The dashboard at `/admin` on the website manages Firebase project `wivimo-ef0e0`. This page lists what the Wivimo app reads from it, what must not change, and what is left to do before a release.

The app side is built, on top of version 1.0.8 as of 13 December 2026. It is not released: people with an older version see none of it. `flutter analyze` and all 81 tests pass, but nothing has been tried on a real phone yet.

| Dashboard part | In the app | Code in the app |
| --- | --- | --- |
| Messages and replies | Contact page | `lib/features/contact/` |
| Notifications | Phones that turned them on, by language | `lib/core/services/push_service.dart` |
| Updates, maintenance | Full screens, or a dialog for an optional update | `lib/features/control/ui/app_gate_overlay.dart`, `main_layout_screen.dart` |
| Announcement | Strip on the devices tab | `lib/features/control/ui/news_banner.dart` |
| Feature switches | Hidden entry points | `AppControl.feature()` in `lib/core/services/app_control.dart` |
| Alert when a reply arrives | Not built | [Optional](#optional-alert-when-a-reply-arrives) |

Topic names, keys and fields below are shared with the website's `lib/appControl.ts`. Don't rename them once an app version that uses them is released.

## Replies inside the app

The app has no accounts and needs none. Each message gets a random 20-character ID on the phone that wrote it. The phone keeps that ID and asks the website for the replies to it:

```
GET https://wivimo.vercel.app/api/replies?ids=<id>,<id>     up to 20 IDs
{"replies": {"<id>": [{"text": "…", "at": 1797100000000}]}}
```

Messages with no reply are left out. The answer never holds the message, an email or who replied, and `firestore.rules` stays closed for reading. Treat the ID as private: don't log it or show it.

The app asks at start, when it comes back to the front, and when the contact page opens. Someone who never wrote asks nothing. A new reply puts a dot on the Settings tab and a "New reply" label on "Contact us".

The phone keeps the latest 20 messages. Clearing the app's data or changing phones loses them.

## Notifications

The dashboard sends to three topics: `lang_en`, `lang_ar` and `lang_fr`. A phone with notifications on is in exactly one: the language the app is showing.

The message data is `page` (a key of `pushPages` in `push_pages.dart`) or `link` (https only), never both. If `pushPages` gets a new page, add it to `pushPages` in the website's `lib/appControl.ts` too.

To send a test to one phone, use its **Firebase installation ID**. A debug build prints it in the log as `[push] installation ID: …` after notifications are turned on. Paste it in the dashboard under الإشعارات → "جرّب على موبايلك الأول". Don't use `getToken()`: it throws an error with the app's manifest settings.

## Remote Config

**No internet never blocks the app.** People open Wivimo to fix their connection, often while the internet is down. `AppControl` covers the app only when Google has just answered, and the first screen never waits for it. Keep both.

An open app asks at most once an hour, so a change can take that long to arrive.

| Switch | What it hides |
| --- | --- |
| `feature_speed_test` | The speed test card |
| `feature_network_tools` | Ping, traceroute, DNS and port scan |
| `feature_kids_protection` | The "Kids protection" page: the adult-site check and the steps for a child's phone |
| `feature_daily_report` | The daily report |
| `feature_signal_monitor` | The signal monitor (Android) |
| `feature_channel_finder` | The Wi-Fi channel tool (Android) |
| `feature_ping_monitor` | The ping monitor |
| `feature_device_history` | The device history |
| `feature_wake_device` | Wake-on-LAN |
| `feature_contact` | The contact form. Replies and the email address stay |
| `feature_router_controls` | The five below, all at once. What is already blocked, paused or locked can still be undone |
| `feature_pause_bedtime` | Pausing a device's internet, and its bedtime |
| `feature_block_devices` | The button that blocks a device from the Wi-Fi |
| `feature_approved_only` | Approved devices only, and the card that offers it |
| `feature_stop_strangers` | Only the "Stop strangers" card on the devices tab |
| `feature_wifi_changes` | The Wi-Fi name, password, hiding, bands, on/off and device limit |
| `feature_restart_router` | Restarting the router, in Settings. It does not follow `feature_router_controls` |

A notification that leads to a hidden tool opens the tools tab. Versions of the app from before 14 December 2026 know only `speed_test`, `network_tools`, `daily_report`, `router_controls` and `contact`.

Everything is optional. A missing key means the default.

| Key | Type | Default |
| --- | --- | --- |
| `android_latest_version`, `ios_latest_version` | string, such as `1.0.8` | empty: no update message |
| `android_min_version`, `ios_min_version` | string | empty: nobody is blocked |
| `android_store_url`, `ios_store_url` | string | empty in the app: no optional update is offered. The dashboard fills in the Google Play page of `com.alsafwa.parent` |
| `update_message_en`, `_ar`, `_fr` | string | empty: the app's own sentence |
| `maintenance_on` | boolean | `false` |
| `maintenance_message_en`, `_ar`, `_fr` | string | empty: the app's own sentence |
| `banner_on` | boolean | `false` |
| `banner_text_en`, `_ar`, `_fr` | string | empty |
| `banner_link` | string | empty |
| `feature_*` above | boolean | `true` |

An empty Arabic or French text falls back to the English one. Below the minimum version the update is required; from the minimum up to the latest it is optional. The dashboard refuses a minimum above the latest. "Later" keeps the app quiet until the latest version changes.

## Before releasing

1. Put the website live first: replies need `/api/replies`, and the privacy pages describe this version of the app.
2. Raise `version:` in `pubspec.yaml` and `appVersion` in `lib/core/app_info.dart` together.
3. Update the Data safety form in Google Play. Every start now sends Google an installation ID, the app version, the language and the IP address, not only when notifications are on.
4. Do the phone checks below.

### Check on a real phone

1. Send a message without an email, reply from the dashboard, then reopen the app. The reply must be on the contact page.
2. Turn notifications on, then send a test from the dashboard using the installation ID.
3. Send to one language only. The phone must get it only when the app is in that language. Firebase's documents don't say outright that topics work with `register()`, so this check matters most. A new subscription can take a few minutes.
4. Change the app's language and repeat. Then turn notifications off and confirm that nothing arrives.
5. Set the latest version above the installed one for an optional update. Then raise the minimum as well for a required one. This reaches everyone whose app has this code, so do it before the release.
6. With the required update showing, turn off the internet, close the app and open it again. It must open.
7. Set the versions back when you finish.

## Optional: alert when a reply arrives

Without this, people see a reply the next time they open the app. With it, the phone also gets a notification. Do it in this order, or messages will be refused:

1. In the app's `firestore.rules`, add `'installationId'` to the `hasOnly` list and this line to `valid()`, then deploy:

   ```
   && d.get('installationId', '') is string && d.get('installationId', '').size() <= 200
   ```

   ```bash
   firebase deploy --only firestore:rules --project wivimo-ef0e0
   ```

2. Keep the latest ID from `onRegistered`, and clear it in `turnOff()`.
3. In `ContactService.send`, add `'installationId'` only when notifications are on.

Replying in the dashboard then sends the notification too, with the first 500 characters of the reply. A tap opens the contact page, where the whole reply is. The contact page and the privacy policy must say that the ID is stored with the message.

Deploy the rules again after every change to `firestore.rules`. That file is the only copy, and it also covers the website's contact form.
