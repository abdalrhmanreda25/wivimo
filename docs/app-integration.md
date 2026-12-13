# What the app needs to do for the dashboard

The dashboard at `/admin` on the website manages Firebase project `wivimo-ef0e0`. This guide lists what the Wivimo app must add for each part to work. It is written against app version 1.0.8 as of 13 December 2026.

The code here was tried in a copy of the app: `flutter analyze` is clean and all tests pass. Nothing was sent to a real phone yet, so do the [phone checks](#check-on-a-real-phone) before release.

| Dashboard part | Version 1.0.8 | What to add |
| --- | --- | --- |
| Messages and email replies | Works | Nothing |
| Notifications to everyone | Reach nobody | [1. Topics](#1-notifications-join-a-language-topic) |
| Updates, maintenance, announcement, feature switches | Do nothing | [2. Remote Config](#2-remote-config) |
| Reply by notification | Not offered | [3. Installation ID](#3-reply-by-notification-optional) (optional) |

Also change [the website address and privacy texts](#4-website-address-and-privacy).

Topic names, keys and fields below are shared with the website's `lib/appControl.ts`. Don't rename them once an app version that uses them is released.

## 1. Notifications: join a language topic

The dashboard sends to three topics: `lang_en`, `lang_ar` and `lang_fr`. A phone with notifications on must be in exactly one: the language the app is showing.

In `lib/core/services/push_service.dart`, add:

```dart
static const _topics = ['lang_en', 'lang_ar', 'lang_fr'];
static const _topicLimit = Duration(seconds: 10);
String? _following;

/// Puts this phone in the topic of the app's language and takes it out of
/// the others. Android keeps retrying by itself if the phone is offline.
Future<void> followLanguage(String code) async {
  if (!isOn || code == _following) return;
  try {
    await _connect();
    final fm = FirebaseMessaging.instance;
    await Future.wait([
      for (final t in _topics)
        t == 'lang_$code' ? fm.subscribeToTopic(t) : fm.unsubscribeFromTopic(t),
    ]).timeout(_topicLimit);
    _following = code;
  } catch (e) {
    debugPrint('[push] topics failed: $e');
  }
}
```

In `turnOff()`, leave the topics before unregistering:

```diff
       final fm = FirebaseMessaging.instance;
+      await Future.wait(_topics.map(fm.unsubscribeFromTopic))
+          .timeout(_topicLimit);
+      _following = null;
       await fm.setAutoInitEnabled(false);
       await fm.unregister();
```

Call it in two places:

- `_MainLayoutScreenState` in `main_layout_screen.dart`. This covers app start, a language change, and people who turned notifications on in an older version:

  ```dart
  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    getIt<PushService>().followLanguage(context.locale.languageCode);
  }
  ```

- `turnOnNotifications` in `notifications_item.dart`, under `case PushResult.done:`:

  ```dart
  unawaited(getIt<PushService>().followLanguage(context.locale.languageCode));
  ```

The message data is what `PushMessage` already reads: `page` (a key of `pushPages`) or `link` (https only). The dashboard sends one or the other, never both. If `pushPages` gets a new page, add it to `pushPages` in the website's `lib/appControl.ts` too.

### Sending a test to one phone

The app registers with `register()`, so a phone is addressed by its **Firebase installation ID**, not an FCM token. `getToken()` throws an error with the app's current manifest settings; don't use it.

Print the ID in debug builds, for example in `_connect()` after Firebase starts. Guard it so it is added only once:

```dart
if (kDebugMode) {
  FirebaseMessaging.instance.onRegistered.listen(
    (id) => debugPrint('[push] installation ID: $id'),
  );
}
```

Turn notifications on, copy the ID from the log, and paste it in the dashboard under الإشعارات → "جرّب على موبايلك الأول".

## 2. Remote Config

```bash
flutter pub add firebase_remote_config   # 7.1.0 works with the app's firebase_core 5.2
```

Copy these two files from the website's repository:

- [docs/app/app_control.dart](app/app_control.dart) to `lib/core/services/app_control.dart`
- [docs/app/app_control_test.dart](app/app_control_test.dart) to `test/app_control_test.dart`

`AppControl` fetches the values, keeps the last ones it got, and answers the questions below. Then:

1. Register it in `registerCubits()`: `getIt.registerLazySingleton<AppControl>(() => AppControl());`
2. In `bootstrapApp()`, call `getIt<AppControl>().refresh();` without `await`, as `PushService` does. Call it again in `onResume` in `main_layout_screen.dart`.
3. Build the screens below. Wrap each one in a `ListenableBuilder` on `getIt<AppControl>()` so it updates when the answer arrives.

### Rule: no internet never blocks the app

People open Wivimo to fix their connection, often while the internet is down. `AppControl.gate` therefore blocks only when the latest check reached Google. Keep that, and never hold the first screen for the answer.

### What to show

| Read | Show | Where |
| --- | --- | --- |
| `gate == updateRequired` | A full screen that can't be closed, with `textFor('update_message', lang)` and one button that opens `storeUrl` | Above the navigator: the `Stack` in `lib/wivimo_app.dart` that holds `RouterTaskOverlay` |
| `gate == maintenance` | A full screen with `textFor('maintenance_message', lang)` and a retry button that calls `refresh()` | Same place |
| `offeredVersion != null` | A dialog with "Update" and "Later". After "Later", save that version in `StorageService` and stay quiet until it changes | `MainLayoutScreen` |
| `bannerOn` | `textFor('banner_text', lang)` in a small strip. A tap opens `bannerLink` if there is one | `DevicesScreen`, above `NetworkHeroCard` |
| `!feature(name)` | Hide the feature's entry points | Table below |

The Android back button must not get past the two full screens. Each needs its own fallback sentence in the app's translations, because the dashboard text can be empty.

| `feature(name)` | Hide |
| --- | --- |
| `speed_test` | The speed test card in `ToolsScreen` |
| `network_tools` | The ping, traceroute, DNS and port scan tiles in `ToolsScreen` |
| `daily_report` | The report tile in `ToolsScreen`, and the `report` page in `pushPages` |
| `router_controls` | Blocking devices, and changing Wi-Fi settings on the router |
| `contact` | The form in `ContactScreen` and its `contact` page; keep the email address visible |

A notification that leads to a hidden page should open its tab only.

### All keys

Everything is optional. A missing key means the default.

| Key | Type | Default |
| --- | --- | --- |
| `android_latest_version`, `ios_latest_version` | string, such as `1.0.8` | empty: no update message |
| `android_min_version`, `ios_min_version` | string | empty: nobody is blocked |
| `android_store_url`, `ios_store_url` | string | empty in the app. The dashboard fills in the Google Play page of `com.alsafwa.parent` |
| `update_message_en`, `_ar`, `_fr` | string | empty |
| `maintenance_on` | boolean | `false` |
| `maintenance_message_en`, `_ar`, `_fr` | string | empty |
| `banner_on` | boolean | `false` |
| `banner_text_en`, `_ar`, `_fr` | string | empty |
| `banner_link` | string | empty |
| `feature_speed_test`, `feature_network_tools`, `feature_daily_report`, `feature_router_controls`, `feature_contact` | boolean | `true` |

An empty Arabic or French text falls back to the English one. Below the minimum version the update is required; from the minimum up to the latest it is optional. The dashboard refuses a minimum above the latest.

Release builds fetch at most once an hour, so a change can take that long to reach an open app.

## 3. Reply by notification (optional)

People who leave no email can only be reached this way. Do it in this order, or messages will be refused:

1. In `firestore.rules`, add `'installationId'` to the `hasOnly` list and this line to `valid()`, then deploy:

   ```
   && d.get('installationId', '') is string && d.get('installationId', '').size() <= 200
   ```

   ```bash
   firebase deploy --only firestore:rules --project wivimo-ef0e0
   ```

2. Keep the latest ID from `onRegistered`, and clear it in `turnOff()`.
3. In `ContactService.send`, add `'installationId'` only when notifications are on.

The dashboard then shows "ابعت كإشعار" on those messages. A tap on the reply opens the contact page; the notification holds the first 500 characters of the reply. The contact screen and the privacy policy must say that the ID is stored with the message.

Deploy the rules again after every change to `firestore.rules`. That file is the only copy, and it also covers the website's contact form.

## 4. Website address and privacy

- `sitePage` in `lib/core/app_info.dart` points to the old GitHub Pages address. Change the start to `https://wivimo.vercel.app/`. The `.html` endings keep working.
- **Remote Config changes what the app sends.** Today Google hears from the app only after someone turns notifications on. With Remote Config, every start sends Google an installation ID, the app version, the language and the IP address. Before releasing that version:
  - update the "Google Firebase" line in the website's privacy pages (`content/pages/en-privacy.tsx` and `ar-privacy.tsx`)
  - update the Data safety form in Google Play
  - correct the comment in `AndroidManifest.xml` and any text in the app that says nothing is sent before notifications are on

## Check on a real phone

1. Turn notifications on, then send a test from the dashboard using the installation ID.
2. Send to one language only. The phone must get it only when the app is in that language. Firebase's documents don't say outright that topics work with `register()`, so this check matters most. A new subscription can take a few minutes.
3. Change the app's language and repeat. Then turn notifications off and confirm that nothing arrives.
4. Set the latest version above 1.0.8 for an optional update. Then raise the minimum as well for a required one. Until the app is public, this affects only testers.
5. With the required update showing, turn off the internet and reopen the app after an hour. It must open.
6. Set the versions back when you finish.
