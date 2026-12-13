import 'dart:async';
import 'dart:io';

import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_remote_config/firebase_remote_config.dart';
import 'package:flutter/foundation.dart';

import '../../firebase_options.dart';
import '../app_info.dart';

enum AppGate { open, updateRequired, maintenance }

/// What the dashboard controls, read from Remote Config. Until the first
/// answer, and whenever a value can't be read, the app works as normal.
class AppControl extends ChangeNotifier {
  Map<String, String> _values = const {};

  /// The last check reached Google. Wivimo must stay usable without internet
  /// (restarting the router is how people fix it), so nothing blocks offline.
  bool _online = false;

  static String get _os => Platform.isIOS ? 'ios' : 'android';

  /// Call at start-up and on resume. Never awaited before the first frame.
  Future<void> refresh() async {
    try {
      if (Firebase.apps.isEmpty) {
        await Firebase.initializeApp(
          options: DefaultFirebaseOptions.currentPlatform,
        );
      }
      final rc = FirebaseRemoteConfig.instance;
      await rc.setConfigSettings(
        RemoteConfigSettings(
          fetchTimeout: const Duration(seconds: 10),
          minimumFetchInterval: kDebugMode
              ? Duration.zero
              : const Duration(hours: 1),
        ),
      );
      try {
        await rc.fetchAndActivate();
        _online = true;
      } catch (e) {
        debugPrint('[control] offline: $e');
        _online = false;
      }
      _values = rc.getAll().map((k, v) => MapEntry(k, v.asString()));
      notifyListeners();
    } catch (e) {
      debugPrint('[control] failed: $e');
    }
  }

  @visibleForTesting
  void load(Map<String, String> values, {bool online = true}) {
    _values = values;
    _online = online;
    notifyListeners();
  }

  String _text(String key) => (_values[key] ?? '').trim();
  bool _on(String key) => _text(key) == 'true';

  /// The text for [lang], or the English one when that is empty.
  String textFor(String key, String lang) {
    final own = _text('${key}_$lang');
    return own.isNotEmpty ? own : _text('${key}_en');
  }

  AppGate get gate {
    if (!_online) return AppGate.open;
    if (isOlder(appVersion, _text('${_os}_min_version'))) {
      return AppGate.updateRequired;
    }
    return _on('maintenance_on') ? AppGate.maintenance : AppGate.open;
  }

  /// The version to offer, or null. Remember it when the user taps "Later",
  /// and stay quiet until it changes.
  String? get offeredVersion {
    final latest = _text('${_os}_latest_version');
    return isOlder(appVersion, latest) ? latest : null;
  }

  Uri? get storeUrl => _https('${_os}_store_url');

  bool get bannerOn => _on('banner_on');
  Uri? get bannerLink => _https('banner_link');

  /// On unless the dashboard switched it off.
  bool feature(String name) => _text('feature_$name') != 'false';

  Uri? _https(String key) {
    final u = Uri.tryParse(_text(key));
    return u != null && u.scheme == 'https' && u.host.isNotEmpty ? u : null;
  }

  /// Compares numbers, not text: 1.0.10 is newer than 1.0.9. An empty or
  /// unreadable version is never newer.
  static bool isOlder(String installed, String other) {
    List<int>? parts(String v) {
      final n = v.split('+').first.split('.').map(int.tryParse).toList();
      return n.contains(null) ? null : n.cast<int>();
    }

    final a = parts(installed), b = parts(other);
    if (a == null || b == null) return false;
    for (var i = 0; i < 3; i++) {
      final x = i < a.length ? a[i] : 0, y = i < b.length ? b[i] : 0;
      if (x != y) return x < y;
    }
    return false;
  }
}
