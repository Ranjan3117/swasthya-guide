// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Gujarati (`gu`).
class AppLocalizationsGu extends AppLocalizations {
  AppLocalizationsGu([String locale = 'gu']) : super(locale);

  @override
  String get appTitle => 'સ્વાસ્થ્યગાઈડ';

  @override
  String get appTagline => 'સરળ શબ્દોમાં તમારો સંપૂર્ણ આરોગ્ય સાથી';

  @override
  String get navHome => 'હોમ';

  @override
  String get navExplore => 'બોડી મેપ';

  @override
  String get navAi => 'AI ગાઈડ';

  @override
  String get navTrack => 'ટ્રેકર';

  @override
  String get navAccess => 'એક્સેસ';

  @override
  String get simpleMode => 'સરળ';

  @override
  String get deepMode => 'ઊંડું તબીબી';

  @override
  String get emergencyBanner => 'કટોકટી? તરત જ 108 / 112 પર કૉલ કરો.';

  @override
  String get medicalDisclaimer =>
      'ફક્ત શૈક્ષણિક માર્ગદર્શન — ડૉક્ટરનો વિકલ્પ નથી.';

  @override
  String get searchHint => 'બીમારી, દાંત, આંખ, લક્ષણો શોધો...';

  @override
  String get signIn => 'સાઇન ઇન';

  @override
  String get createAccount => 'એકાઉન્ટ બનાવો';

  @override
  String get continueOffline => 'ઓફલાઇન પ્રિવ્યૂ જુઓ';

  @override
  String get emailLabel => 'ઈમેલ';

  @override
  String get passwordLabel => 'પાસવર્ડ';

  @override
  String get nameLabel => 'પૂરું નામ';

  @override
  String get serverUrlLabel => 'બેકએન્ડ સર્વર URL';

  @override
  String get logout => 'લોગ આઉટ';

  @override
  String trialActiveBadge(int days) {
    return 'ટ્રાયલ: $days દિવસ બાકી';
  }

  @override
  String get ownerBadge => 'ઓનર ફૂલ એક્સેસ';

  @override
  String get proBadge => 'પ્રો સક્રિય';

  @override
  String get expiredBadge => 'ટ્રાયલ સમાપ્ત';

  @override
  String get redeemKeyTitle => 'લાઇસન્સ કી સક્રિય કરો';

  @override
  String get redeemKeyHint => 'HLTH-XXXX-XXXX-XXXX';

  @override
  String get redeemKeyButton => 'ફૂલ એક્સેસ અનલોક કરો';

  @override
  String get aiInputHint => 'કોઈપણ લક્ષણ, દવા, દાંત કે આંખની સમસ્યા પૂછો...';

  @override
  String get send => 'મોકલો';

  @override
  String get addLog => 'હેલ્થ લોગ ઉમેરો';

  @override
  String get save => 'સેવ કરો';

  @override
  String get cancel => 'રદ કરો';

  @override
  String get symptomsLabel => 'લક્ષણો';

  @override
  String get causesLabel => 'કારણો';

  @override
  String get preventionLabel => 'બચાવ';

  @override
  String get homeCareLabel => 'સુરક્ષિત ઘરગથ્થુ સંભાળ';

  @override
  String get medicinesLabel => 'સંબંધિત દવાઓ';

  @override
  String get seeDoctorLabel => 'ડૉક્ટરને ક્યારે બતાવવું';

  @override
  String get researchLabel => 'સંશોધન સારાંશ';

  @override
  String get domainAll => 'બધા';

  @override
  String get domainMedicine => 'સામાન્ય તબીબી';

  @override
  String get domainCardiology => 'હૃદય';

  @override
  String get domainDental => 'દાંત';

  @override
  String get domainEye => 'આંખ';

  @override
  String get domainDermatology => 'ચામડી';

  @override
  String get domainFirstAid => 'પ્રાથમિક સારવાર';

  @override
  String get languageLabel => 'ભાષા';
}
