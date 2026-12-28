// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for English (`en`).
class AppLocalizationsEn extends AppLocalizations {
  AppLocalizationsEn([String locale = 'en']) : super(locale);

  @override
  String get appTitle => 'SwasthyaGuide';

  @override
  String get appTagline => 'World-class health companion in simple words';

  @override
  String get navHome => 'Home';

  @override
  String get navExplore => 'Body Map';

  @override
  String get navAi => 'AI Guide';

  @override
  String get navTrack => 'Tracker';

  @override
  String get navAccess => 'Access';

  @override
  String get simpleMode => 'Simple';

  @override
  String get deepMode => 'Deep Clinical';

  @override
  String get emergencyBanner => 'Emergency? Call 108 / 112 immediately.';

  @override
  String get medicalDisclaimer =>
      'Educational guide only — not a substitute for a licensed doctor.';

  @override
  String get searchHint => 'Search diseases, dental, eye, symptoms...';

  @override
  String get signIn => 'Sign In';

  @override
  String get createAccount => 'Create Account';

  @override
  String get continueOffline => 'Explore Offline Preview';

  @override
  String get emailLabel => 'Email';

  @override
  String get passwordLabel => 'Password';

  @override
  String get nameLabel => 'Full Name';

  @override
  String get serverUrlLabel => 'Backend Server URL';

  @override
  String get logout => 'Sign Out';

  @override
  String trialActiveBadge(int days) {
    return 'Trial: ${days}d left';
  }

  @override
  String get ownerBadge => 'Owner Full Access';

  @override
  String get proBadge => 'Pro Active';

  @override
  String get expiredBadge => 'Trial Expired';

  @override
  String get redeemKeyTitle => 'Activate License Key';

  @override
  String get redeemKeyHint => 'HLTH-XXXX-XXXX-XXXX';

  @override
  String get redeemKeyButton => 'Unlock Full Access';

  @override
  String get aiInputHint =>
      'Ask about any symptom, medicine, dental or eye issue...';

  @override
  String get send => 'Send';

  @override
  String get addLog => 'Add Health Log';

  @override
  String get save => 'Save';

  @override
  String get cancel => 'Cancel';

  @override
  String get symptomsLabel => 'Symptoms';

  @override
  String get causesLabel => 'Causes';

  @override
  String get preventionLabel => 'Prevention';

  @override
  String get homeCareLabel => 'Safe Home Care';

  @override
  String get medicinesLabel => 'Related Medicines';

  @override
  String get seeDoctorLabel => 'When to See a Doctor';

  @override
  String get researchLabel => 'Research Highlights';

  @override
  String get domainAll => 'All';

  @override
  String get domainMedicine => 'Medicine';

  @override
  String get domainCardiology => 'Heart';

  @override
  String get domainDental => 'Dental';

  @override
  String get domainEye => 'Eye';

  @override
  String get domainDermatology => 'Skin';

  @override
  String get domainFirstAid => 'First Aid';

  @override
  String get languageLabel => 'Language';
}
