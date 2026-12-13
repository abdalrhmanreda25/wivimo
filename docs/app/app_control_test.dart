import 'package:flutter_test/flutter_test.dart';
import 'package:wivimo/core/services/app_control.dart';

void main() {
  test('versions', () {
    expect(AppControl.isOlder('1.0.8', '1.0.10'), true);
    expect(AppControl.isOlder('1.0.10', '1.0.9'), false);
    expect(AppControl.isOlder('1.0.8', '1.0.8'), false);
    expect(AppControl.isOlder('1.0', '1.0.1'), true);
    expect(AppControl.isOlder('2', '1.9.9'), false);
    for (final bad in ['', 'abc', '1..2', '1.x']) {
      expect(AppControl.isOlder('1.0.8', bad), false, reason: bad);
    }
  });
  test('gate and values', () {
    final c = AppControl();
    expect(c.gate, AppGate.open);
    expect(c.feature('contact'), true);
    expect(c.storeUrl, null);
    final v = {
      'android_min_version': '1.0.9', 'android_latest_version': '1.1.0',
      'android_store_url': 'https://play.google.com/x', 'maintenance_on': 'true',
      'feature_contact': 'false', 'banner_text_en': 'Hi', 'banner_text_ar': '', 'banner_link': 'http://x.com',
    };
    c.load(v);
    expect(c.gate, AppGate.updateRequired);
    expect(c.offeredVersion, '1.1.0');
    expect(c.feature('contact'), false);
    expect(c.textFor('banner_text', 'ar'), 'Hi');
    expect(c.bannerLink, null);
    c.load({...v, 'android_min_version': '1.0.8'});
    expect(c.gate, AppGate.maintenance);
    c.load(v, online: false);
    expect(c.gate, AppGate.open);
  });
}
