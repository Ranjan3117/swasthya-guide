class Entitlement {
  const Entitlement({
    required this.tier,
    required this.hasFullAccess,
    required this.daysRemaining,
    required this.trialEndsAt,
    required this.isLifetimePro,
    required this.aiUsedToday,
    required this.aiDailyLimit,
    required this.deepModeAllowed,
    this.proExpiresAt,
  });

  final String tier; // owner | pro | trial | expired
  final bool hasFullAccess;
  final int daysRemaining;
  final String trialEndsAt;
  final String? proExpiresAt;
  final bool isLifetimePro;
  final int aiUsedToday;
  final int aiDailyLimit;
  final bool deepModeAllowed;

  factory Entitlement.fromJson(Map<String, dynamic> json) {
    return Entitlement(
      tier: (json['tier'] as String?) ?? 'trial',
      hasFullAccess: (json['hasFullAccess'] as bool?) ?? true,
      daysRemaining: (json['daysRemaining'] as num?)?.toInt() ?? 0,
      trialEndsAt: (json['trialEndsAt'] as String?) ?? '',
      proExpiresAt: json['proExpiresAt'] as String?,
      isLifetimePro: (json['isLifetimePro'] as bool?) ?? false,
      aiUsedToday: (json['aiUsedToday'] as num?)?.toInt() ?? 0,
      aiDailyLimit: (json['aiDailyLimit'] as num?)?.toInt() ?? 10,
      deepModeAllowed: (json['deepModeAllowed'] as bool?) ?? true,
    );
  }

  static const Entitlement offlinePreview = Entitlement(
    tier: 'trial',
    hasFullAccess: true,
    daysRemaining: 7,
    trialEndsAt: '',
    isLifetimePro: false,
    aiUsedToday: 0,
    aiDailyLimit: 10,
    deepModeAllowed: true,
  );
}

class AppUser {
  const AppUser({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
    required this.preferredLanguage,
    this.redeemedKeyCode,
  });

  final String id;
  final String name;
  final String email;
  final String role;
  final String preferredLanguage;
  final String? redeemedKeyCode;

  bool get isAdmin => role == 'admin';

  factory AppUser.fromJson(Map<String, dynamic> json) {
    return AppUser(
      id: (json['id'] as String?) ?? '',
      name: (json['name'] as String?) ?? 'Guest',
      email: (json['email'] as String?) ?? '',
      role: (json['role'] as String?) ?? 'user',
      preferredLanguage: (json['preferredLanguage'] as String?) ?? 'en',
      redeemedKeyCode: json['redeemedKeyCode'] as String?,
    );
  }
}

class ResearchHighlight {
  const ResearchHighlight({
    required this.title,
    required this.source,
    required this.year,
    required this.url,
    required this.takeaway,
  });

  final String title;
  final String source;
  final int year;
  final String url;
  final String takeaway;

  factory ResearchHighlight.fromJson(Map<String, dynamic> json) {
    return ResearchHighlight(
      title: (json['title'] as String?) ?? '',
      source: (json['source'] as String?) ?? '',
      year: (json['year'] as num?)?.toInt() ?? 2024,
      url: (json['url'] as String?) ?? '',
      takeaway: (json['takeaway'] as String?) ?? '',
    );
  }
}

class DiseaseTopic {
  const DiseaseTopic({
    required this.id,
    required this.domain,
    required this.bodyRegion,
    required this.severity,
    required this.title,
    required this.summarySimple,
    required this.clinicalOverview,
    required this.symptoms,
    required this.causes,
    required this.prevention,
    required this.homeCare,
    required this.relatedMedicines,
    required this.whenToSeeDoctor,
    required this.researchHighlights,
  });

  final String id;
  final String domain;
  final String bodyRegion;
  final String severity;
  final String title;
  final String summarySimple;
  final String clinicalOverview;
  final List<String> symptoms;
  final List<String> causes;
  final List<String> prevention;
  final List<String> homeCare;
  final List<String> relatedMedicines;
  final String whenToSeeDoctor;
  final List<ResearchHighlight> researchHighlights;

  factory DiseaseTopic.fromJson(Map<String, dynamic> json) {
    List<String> strList(Object? value) {
      if (value is List) {
        return value.map((e) => e.toString()).toList();
      }
      return const [];
    }

    final highlightsRaw = json['researchHighlights'];
    final highlights = highlightsRaw is List
        ? highlightsRaw
            .whereType<Map<String, dynamic>>()
            .map(ResearchHighlight.fromJson)
            .toList()
        : const <ResearchHighlight>[];

    return DiseaseTopic(
      id: (json['id'] as String?) ?? '',
      domain: (json['domain'] as String?) ?? 'medicine',
      bodyRegion: (json['bodyRegion'] as String?) ?? 'full_body',
      severity: (json['severity'] as String?) ?? 'routine',
      title: (json['title'] as String?) ?? '',
      summarySimple: (json['summarySimple'] as String?) ?? '',
      clinicalOverview: (json['clinicalOverview'] as String?) ?? '',
      symptoms: strList(json['symptoms']),
      causes: strList(json['causes']),
      prevention: strList(json['prevention']),
      homeCare: strList(json['homeCare']),
      relatedMedicines: strList(json['relatedMedicines']),
      whenToSeeDoctor: (json['whenToSeeDoctor'] as String?) ?? '',
      researchHighlights: highlights,
    );
  }
}

class HealthLogItem {
  const HealthLogItem({
    required this.id,
    required this.type,
    required this.value,
    required this.unit,
    required this.note,
    required this.recordedAt,
  });

  final String id;
  final String type;
  final String value;
  final String unit;
  final String note;
  final String recordedAt;

  factory HealthLogItem.fromJson(Map<String, dynamic> json) {
    return HealthLogItem(
      id: (json['id'] as String?) ?? '',
      type: (json['type'] as String?) ?? 'symptom',
      value: (json['value'] as String?) ?? '',
      unit: (json['unit'] as String?) ?? '',
      note: (json['note'] as String?) ?? '',
      recordedAt: (json['recordedAt'] as String?) ?? '',
    );
  }
}

class AiMessage {
  const AiMessage({
    required this.isUser,
    required this.text,
    required this.mode,
    this.isEmergency = false,
    this.provider = '',
    this.disclaimer = '',
  });

  final bool isUser;
  final String text;
  final String mode;
  final bool isEmergency;
  final String provider;
  final String disclaimer;
}
