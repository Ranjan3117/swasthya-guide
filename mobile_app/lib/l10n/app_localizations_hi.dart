// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Hindi (`hi`).
class AppLocalizationsHi extends AppLocalizations {
  AppLocalizationsHi([String locale = 'hi']) : super(locale);

  @override
  String get appTitle => 'स्वास्थ्यगाइड';

  @override
  String get appTagline => 'सरल शब्दों में आपका संपूर्ण स्वास्थ्य साथी';

  @override
  String get navHome => 'होम';

  @override
  String get navExplore => 'बॉडी मैप';

  @override
  String get navAi => 'AI गाइड';

  @override
  String get navTrack => 'ट्रैकर';

  @override
  String get navAccess => 'एक्सेस';

  @override
  String get simpleMode => 'सरल';

  @override
  String get deepMode => 'गहन क्लिनिकल';

  @override
  String get emergencyBanner => 'आपातकाल? तुरंत 108 / 112 पर कॉल करें।';

  @override
  String get medicalDisclaimer =>
      'केवल शैक्षिक मार्गदर्शन — योग्य डॉक्टर का विकल्प नहीं।';

  @override
  String get searchHint => 'बीमारी, दांत, आंख, लक्षण खोजें...';

  @override
  String get signIn => 'साइन इन';

  @override
  String get createAccount => 'खाता बनाएं';

  @override
  String get continueOffline => 'ऑफलाइन प्रीव्यू देखें';

  @override
  String get emailLabel => 'ईमेल';

  @override
  String get passwordLabel => 'पासवर्ड';

  @override
  String get nameLabel => 'पूरा नाम';

  @override
  String get serverUrlLabel => 'बैकएंड सर्वर URL';

  @override
  String get logout => 'लॉग आउट';

  @override
  String trialActiveBadge(int days) {
    return 'ट्रायल: $days दिन शेष';
  }

  @override
  String get ownerBadge => 'ओनर फुल एक्सेस';

  @override
  String get proBadge => 'प्रो सक्रिय';

  @override
  String get expiredBadge => 'ट्रायल समाप्त';

  @override
  String get redeemKeyTitle => 'लाइसेंस की सक्रिय करें';

  @override
  String get redeemKeyHint => 'HLTH-XXXX-XXXX-XXXX';

  @override
  String get redeemKeyButton => 'फुल एक्सेस अनलॉक करें';

  @override
  String get aiInputHint =>
      'किसी भी लक्षण, दवा, दांत या आंख की समस्या पूछें...';

  @override
  String get send => 'भेजें';

  @override
  String get addLog => 'हेल्थ लॉग जोड़ें';

  @override
  String get save => 'सेव करें';

  @override
  String get cancel => 'रद्द करें';

  @override
  String get symptomsLabel => 'लक्षण';

  @override
  String get causesLabel => 'कारण';

  @override
  String get preventionLabel => 'बचाव';

  @override
  String get homeCareLabel => 'सुरक्षित घरेलू देखभाल';

  @override
  String get medicinesLabel => 'संबंधित दवाएं';

  @override
  String get seeDoctorLabel => 'डॉक्टर को कब दिखाएं';

  @override
  String get researchLabel => 'शोध मुख्य बिंदु';

  @override
  String get domainAll => 'सभी';

  @override
  String get domainMedicine => 'सामान्य चिकित्सा';

  @override
  String get domainCardiology => 'हृदय';

  @override
  String get domainDental => 'दंत';

  @override
  String get domainEye => 'नेत्र';

  @override
  String get domainDermatology => 'त्वचा';

  @override
  String get domainFirstAid => 'प्राथमिक उपचार';

  @override
  String get languageLabel => 'भाषा';
}
