import 'dart:math';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../data/services/api_client.dart';
import '../../data/services/offline_catalog.dart';
import '../../domain/models/health_models.dart';

class AppController extends ChangeNotifier {
  static const _kServerUrl = 'sg_server_url';
  static const _kToken = 'sg_auth_token';
  static const _kLocale = 'sg_locale';
  static const _kDeviceId = 'sg_device_id';

  static const String defaultProductionApiUrl = 'https://swasthya-guide-api-ziog.onrender.com';

  final ApiClient api = ApiClient(baseUrl: defaultProductionApiUrl);

  bool initialized = false;
  bool isOfflinePreview = false;
  bool isBusy = false;
  String? errorMessage;

  String localeCode = 'en';
  String deviceId = 'android-local-device';
  String serverUrl = defaultProductionApiUrl;

  AppUser? user;
  Entitlement entitlement = Entitlement.offlinePreview;
  List<DiseaseTopic> topics = getOfflineTopics('en');
  List<HealthLogItem> logs = [];
  List<AiMessage> messages = [];
  String announcement = '';

  bool get isAuthenticated => user != null || isOfflinePreview;

  Future<void> init() async {
    final prefs = await SharedPreferences.getInstance();
    localeCode = prefs.getString(_kLocale) ?? 'en';
    final savedUrl = prefs.getString(_kServerUrl)?.trim();
    if (savedUrl == null || savedUrl.isEmpty || savedUrl == 'http://10.0.2.2:4000') {
      serverUrl = defaultProductionApiUrl;
      await prefs.setString(_kServerUrl, serverUrl);
    } else {
      serverUrl = savedUrl;
    }
    deviceId = prefs.getString(_kDeviceId) ?? _generateDeviceId();
    await prefs.setString(_kDeviceId, deviceId);

    api.baseUrl = serverUrl;
    api.token = prefs.getString(_kToken);
    topics = getOfflineTopics(localeCode);

    if (api.token != null && api.token!.isNotEmpty) {
      try {
        final me = await api.get('/api/auth/me');
        user = AppUser.fromJson(me['user'] as Map<String, dynamic>);
        entitlement = Entitlement.fromJson(me['entitlement'] as Map<String, dynamic>);
        await Future.wait([loadTopics(), loadLogs(), loadConfig()]);
      } catch (_) {
        api.token = null;
        await prefs.remove(_kToken);
      }
    }

    initialized = true;
    notifyListeners();
  }

  String _generateDeviceId() {
    final rng = Random.secure();
    final chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    final buf = StringBuffer('sgdev-');
    for (var i = 0; i < 16; i++) {
      buf.write(chars[rng.nextInt(chars.length)]);
    }
    return buf.toString();
  }

  Future<void> setLocale(String code) async {
    localeCode = code;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_kLocale, code);
    topics = getOfflineTopics(code);
    notifyListeners();

    if (user != null) {
      try {
        await api.patch('/api/auth/language', {'preferredLanguage': code});
        await loadTopics();
        await loadConfig();
      } catch (_) {
        // Keep offline localized topics when server unavailable.
      }
    }
  }

  Future<void> updateServerUrl(String url) async {
    serverUrl = url.trim();
    api.baseUrl = serverUrl;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_kServerUrl, serverUrl);
    notifyListeners();
  }

  Future<void> enterOfflinePreview() async {
    isOfflinePreview = true;
    user = null;
    entitlement = Entitlement.offlinePreview;
    topics = getOfflineTopics(localeCode);
    errorMessage = null;
    notifyListeners();
  }

  Future<bool> login({required String email, required String password}) async {
    isBusy = true;
    errorMessage = null;
    notifyListeners();
    try {
      final res = await api.post('/api/auth/login', {
        'email': email.trim(),
        'password': password,
        'deviceId': deviceId,
      });
      await _persistSession(res);
      return true;
    } catch (e) {
      errorMessage = e.toString();
      return false;
    } finally {
      isBusy = false;
      notifyListeners();
    }
  }

  Future<bool> register({
    required String name,
    required String email,
    required String password,
  }) async {
    isBusy = true;
    errorMessage = null;
    notifyListeners();
    try {
      final res = await api.post('/api/auth/register', {
        'name': name.trim(),
        'email': email.trim(),
        'password': password,
        'deviceId': deviceId,
        'preferredLanguage': localeCode,
      });
      await _persistSession(res);
      return true;
    } catch (e) {
      errorMessage = e.toString();
      return false;
    } finally {
      isBusy = false;
      notifyListeners();
    }
  }

  Future<void> _persistSession(Map<String, dynamic> res) async {
    final token = res['token'] as String;
    api.token = token;
    isOfflinePreview = false;
    user = AppUser.fromJson(res['user'] as Map<String, dynamic>);
    entitlement = Entitlement.fromJson(res['entitlement'] as Map<String, dynamic>);

    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_kToken, token);
    await Future.wait([loadTopics(), loadLogs(), loadConfig()]);
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_kToken);
    api.token = null;
    user = null;
    isOfflinePreview = false;
    logs = [];
    messages = [];
    entitlement = Entitlement.offlinePreview;
    notifyListeners();
  }

  Future<void> loadConfig() async {
    try {
      final cfg = await api.get('/api/app/config');
      final enabled = (cfg['announcementEnabled'] as bool?) ?? false;
      final annMap = cfg['announcement'] as Map<String, dynamic>?;
      announcement = enabled && annMap != null ? ((annMap[localeCode] as String?) ?? '') : '';
      notifyListeners();
    } catch (_) {}
  }

  Future<void> loadTopics({String? domain, String? region, String? query}) async {
    try {
      final params = <String>['lang=$localeCode'];
      if (domain != null && domain.isNotEmpty && domain != 'all') {
        params.add('domain=$domain');
      }
      if (region != null && region.isNotEmpty) {
        params.add('region=$region');
      }
      if (query != null && query.trim().isNotEmpty) {
        params.add('q=${Uri.encodeQueryComponent(query.trim())}');
      }
      final res = await api.get('/api/encyclopedia?${params.join('&')}');
      final raw = res['items'];
      if (raw is List) {
        topics = raw.whereType<Map<String, dynamic>>().map(DiseaseTopic.fromJson).toList();
      }
      notifyListeners();
    } catch (_) {
      final fallback = getOfflineTopics(localeCode);
      topics = fallback.where((t) {
        final matchDomain = domain == null || domain == 'all' || t.domain == domain;
        final matchRegion = region == null || region.isEmpty || t.bodyRegion == region;
        final matchQ = query == null ||
            query.trim().isEmpty ||
            t.title.toLowerCase().contains(query.toLowerCase()) ||
            t.summarySimple.toLowerCase().contains(query.toLowerCase());
        return matchDomain && matchRegion && matchQ;
      }).toList();
      notifyListeners();
    }
  }

  Future<void> loadLogs() async {
    if (user == null) return;
    try {
      final res = await api.get('/api/tracker/logs');
      final raw = res['logs'];
      if (raw is List) {
        logs = raw.whereType<Map<String, dynamic>>().map(HealthLogItem.fromJson).toList();
      }
      notifyListeners();
    } catch (_) {}
  }

  Future<bool> addLog({
    required String type,
    required String value,
    required String unit,
    String note = '',
  }) async {
    if (isOfflinePreview || user == null) {
      logs = [
        HealthLogItem(
          id: 'local-${DateTime.now().millisecondsSinceEpoch}',
          type: type,
          value: value,
          unit: unit,
          note: note,
          recordedAt: DateTime.now().toIso8601String(),
        ),
        ...logs,
      ];
      notifyListeners();
      return true;
    }

    try {
      final res = await api.post('/api/tracker/logs', {
        'type': type,
        'value': value,
        'numericValue': double.tryParse(value),
        'unit': unit,
        'note': note,
      });
      logs = [HealthLogItem.fromJson(res['log'] as Map<String, dynamic>), ...logs];
      notifyListeners();
      return true;
    } catch (e) {
      errorMessage = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateLog({
    required String id,
    required String value,
    String note = '',
  }) async {
    if (isOfflinePreview || user == null) {
      logs = logs
          .map((l) => l.id == id
              ? HealthLogItem(id: l.id, type: l.type, value: value, unit: l.unit, note: note, recordedAt: l.recordedAt)
              : l)
          .toList();
      notifyListeners();
      return true;
    }
    try {
      final res = await api.patch('/api/tracker/logs/$id', {
        'value': value,
        'numericValue': double.tryParse(value),
        'note': note,
      });
      final updated = HealthLogItem.fromJson(res['log'] as Map<String, dynamic>);
      logs = logs.map((l) => l.id == id ? updated : l).toList();
      notifyListeners();
      return true;
    } catch (e) {
      errorMessage = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<void> deleteLog(String id) async {
    if (isOfflinePreview || user == null) {
      logs = logs.where((l) => l.id != id).toList();
      notifyListeners();
      return;
    }
    try {
      await api.delete('/api/tracker/logs/$id');
      logs = logs.where((l) => l.id != id).toList();
      notifyListeners();
    } catch (_) {}
  }

  Future<void> askAi({required String question, required String mode}) async {
    final cleanQ = question.trim();
    if (cleanQ.isEmpty) return;

    messages = [
      ...messages,
      AiMessage(isUser: true, text: cleanQ, mode: mode),
    ];
    isBusy = true;
    notifyListeners();

    if (isOfflinePreview || user == null) {
      final lower = cleanQ.toLowerCase();
      final isEmergency = lower.contains('chest pain') ||
          lower.contains('cannot breathe') ||
          lower.contains('stroke') ||
          lower.contains('सीने में दर्द') ||
          lower.contains('છાતીમાં દુખાવો');
      messages = [
        ...messages,
        AiMessage(
          isUser: false,
          mode: mode,
          isEmergency: isEmergency,
          provider: 'offline_preview',
          text: isEmergency
              ? 'EMERGENCY WARNING: Call 108 / 112 immediately for life-threatening symptoms.'
              : 'Offline preview active. Sign in against your SwasthyaGuide backend to use live Gemini AI answers in English, Hindi, and Gujarati.',
        ),
      ];
      isBusy = false;
      notifyListeners();
      return;
    }

    try {
      final res = await api.post('/api/ai/ask', {
        'question': cleanQ,
        'mode': mode,
        'language': localeCode,
      });
      final triage = res['triage'] as Map<String, dynamic>?;
      if (res['entitlement'] is Map<String, dynamic>) {
        entitlement = Entitlement.fromJson(res['entitlement'] as Map<String, dynamic>);
      }
      messages = [
        ...messages,
        AiMessage(
          isUser: false,
          text: (res['answer'] as String?) ?? '',
          mode: mode,
          isEmergency: (triage?['isEmergency'] as bool?) ?? false,
          provider: (res['provider'] as String?) ?? '',
          disclaimer: (res['disclaimer'] as String?) ?? '',
        ),
      ];
    } catch (e) {
      messages = [
        ...messages,
        AiMessage(
          isUser: false,
          text: e.toString(),
          mode: mode,
        ),
      ];
    } finally {
      isBusy = false;
      notifyListeners();
    }
  }

  Future<String> redeemLicenseKey(String code) async {
    isBusy = true;
    notifyListeners();
    try {
      final res = await api.post('/api/license/redeem', {
        'code': code.trim().toUpperCase(),
        'deviceId': deviceId,
      });
      user = AppUser.fromJson(res['user'] as Map<String, dynamic>);
      entitlement = Entitlement.fromJson(res['entitlement'] as Map<String, dynamic>);
      return (res['message'] as String?) ?? 'Activated!';
    } finally {
      isBusy = false;
      notifyListeners();
    }
  }
}
