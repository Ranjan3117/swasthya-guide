import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' as intl;

import 'app_localizations_en.dart';
import 'app_localizations_gu.dart';
import 'app_localizations_hi.dart';

// ignore_for_file: type=lint

/// Callers can lookup localized strings with an instance of AppLocalizations
/// returned by `AppLocalizations.of(context)`.
///
/// Applications need to include `AppLocalizations.delegate()` in their app's
/// `localizationDelegates` list, and the locales they support in the app's
/// `supportedLocales` list. For example:
///
/// ```dart
/// import 'l10n/app_localizations.dart';
///
/// return MaterialApp(
///   localizationsDelegates: AppLocalizations.localizationsDelegates,
///   supportedLocales: AppLocalizations.supportedLocales,
///   home: MyApplicationHome(),
/// );
/// ```
///
/// ## Update pubspec.yaml
///
/// Please make sure to update your pubspec.yaml to include the following
/// packages:
///
/// ```yaml
/// dependencies:
///   # Internationalization support.
///   flutter_localizations:
///     sdk: flutter
///   intl: any # Use the pinned version from flutter_localizations
///
///   # Rest of dependencies
/// ```
///
/// ## iOS Applications
///
/// iOS applications define key application metadata, including supported
/// locales, in an Info.plist file that is built into the application bundle.
/// To configure the locales supported by your app, you’ll need to edit this
/// file.
///
/// First, open your project’s ios/Runner.xcworkspace Xcode workspace file.
/// Then, in the Project Navigator, open the Info.plist file under the Runner
/// project’s Runner folder.
///
/// Next, select the Information Property List item, select Add Item from the
/// Editor menu, then select Localizations from the pop-up menu.
///
/// Select and expand the newly-created Localizations item then, for each
/// locale your application supports, add a new item and select the locale
/// you wish to add from the pop-up menu in the Value field. This list should
/// be consistent with the languages listed in the AppLocalizations.supportedLocales
/// property.
abstract class AppLocalizations {
  AppLocalizations(String locale)
    : localeName = intl.Intl.canonicalizedLocale(locale.toString());

  final String localeName;

  static AppLocalizations? of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations);
  }

  static const LocalizationsDelegate<AppLocalizations> delegate =
      _AppLocalizationsDelegate();

  /// A list of this localizations delegate along with the default localizations
  /// delegates.
  ///
  /// Returns a list of localizations delegates containing this delegate along with
  /// GlobalMaterialLocalizations.delegate, GlobalCupertinoLocalizations.delegate,
  /// and GlobalWidgetsLocalizations.delegate.
  ///
  /// Additional delegates can be added by appending to this list in
  /// MaterialApp. This list does not have to be used at all if a custom list
  /// of delegates is preferred or required.
  static const List<LocalizationsDelegate<dynamic>> localizationsDelegates =
      <LocalizationsDelegate<dynamic>>[
        delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
      ];

  /// A list of this localizations delegate's supported locales.
  static const List<Locale> supportedLocales = <Locale>[
    Locale('en'),
    Locale('gu'),
    Locale('hi'),
  ];

  /// No description provided for @appTitle.
  ///
  /// In en, this message translates to:
  /// **'SwasthyaGuide'**
  String get appTitle;

  /// No description provided for @appTagline.
  ///
  /// In en, this message translates to:
  /// **'World-class health companion in simple words'**
  String get appTagline;

  /// No description provided for @navHome.
  ///
  /// In en, this message translates to:
  /// **'Home'**
  String get navHome;

  /// No description provided for @navExplore.
  ///
  /// In en, this message translates to:
  /// **'Body Map'**
  String get navExplore;

  /// No description provided for @navAi.
  ///
  /// In en, this message translates to:
  /// **'AI Guide'**
  String get navAi;

  /// No description provided for @navTrack.
  ///
  /// In en, this message translates to:
  /// **'Tracker'**
  String get navTrack;

  /// No description provided for @navAccess.
  ///
  /// In en, this message translates to:
  /// **'Access'**
  String get navAccess;

  /// No description provided for @simpleMode.
  ///
  /// In en, this message translates to:
  /// **'Simple'**
  String get simpleMode;

  /// No description provided for @deepMode.
  ///
  /// In en, this message translates to:
  /// **'Deep Clinical'**
  String get deepMode;

  /// No description provided for @emergencyBanner.
  ///
  /// In en, this message translates to:
  /// **'Emergency? Call 108 / 112 immediately.'**
  String get emergencyBanner;

  /// No description provided for @medicalDisclaimer.
  ///
  /// In en, this message translates to:
  /// **'Educational guide only — not a substitute for a licensed doctor.'**
  String get medicalDisclaimer;

  /// No description provided for @searchHint.
  ///
  /// In en, this message translates to:
  /// **'Search diseases, dental, eye, symptoms...'**
  String get searchHint;

  /// No description provided for @signIn.
  ///
  /// In en, this message translates to:
  /// **'Sign In'**
  String get signIn;

  /// No description provided for @createAccount.
  ///
  /// In en, this message translates to:
  /// **'Create Account'**
  String get createAccount;

  /// No description provided for @continueOffline.
  ///
  /// In en, this message translates to:
  /// **'Explore Offline Preview'**
  String get continueOffline;

  /// No description provided for @emailLabel.
  ///
  /// In en, this message translates to:
  /// **'Email'**
  String get emailLabel;

  /// No description provided for @passwordLabel.
  ///
  /// In en, this message translates to:
  /// **'Password'**
  String get passwordLabel;

  /// No description provided for @nameLabel.
  ///
  /// In en, this message translates to:
  /// **'Full Name'**
  String get nameLabel;

  /// No description provided for @serverUrlLabel.
  ///
  /// In en, this message translates to:
  /// **'Backend Server URL'**
  String get serverUrlLabel;

  /// No description provided for @logout.
  ///
  /// In en, this message translates to:
  /// **'Sign Out'**
  String get logout;

  /// No description provided for @trialActiveBadge.
  ///
  /// In en, this message translates to:
  /// **'Trial: {days}d left'**
  String trialActiveBadge(int days);

  /// No description provided for @ownerBadge.
  ///
  /// In en, this message translates to:
  /// **'Owner Full Access'**
  String get ownerBadge;

  /// No description provided for @proBadge.
  ///
  /// In en, this message translates to:
  /// **'Pro Active'**
  String get proBadge;

  /// No description provided for @expiredBadge.
  ///
  /// In en, this message translates to:
  /// **'Trial Expired'**
  String get expiredBadge;

  /// No description provided for @redeemKeyTitle.
  ///
  /// In en, this message translates to:
  /// **'Activate License Key'**
  String get redeemKeyTitle;

  /// No description provided for @redeemKeyHint.
  ///
  /// In en, this message translates to:
  /// **'HLTH-XXXX-XXXX-XXXX'**
  String get redeemKeyHint;

  /// No description provided for @redeemKeyButton.
  ///
  /// In en, this message translates to:
  /// **'Unlock Full Access'**
  String get redeemKeyButton;

  /// No description provided for @aiInputHint.
  ///
  /// In en, this message translates to:
  /// **'Ask about any symptom, medicine, dental or eye issue...'**
  String get aiInputHint;

  /// No description provided for @send.
  ///
  /// In en, this message translates to:
  /// **'Send'**
  String get send;

  /// No description provided for @addLog.
  ///
  /// In en, this message translates to:
  /// **'Add Health Log'**
  String get addLog;

  /// No description provided for @save.
  ///
  /// In en, this message translates to:
  /// **'Save'**
  String get save;

  /// No description provided for @cancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get cancel;

  /// No description provided for @symptomsLabel.
  ///
  /// In en, this message translates to:
  /// **'Symptoms'**
  String get symptomsLabel;

  /// No description provided for @causesLabel.
  ///
  /// In en, this message translates to:
  /// **'Causes'**
  String get causesLabel;

  /// No description provided for @preventionLabel.
  ///
  /// In en, this message translates to:
  /// **'Prevention'**
  String get preventionLabel;

  /// No description provided for @homeCareLabel.
  ///
  /// In en, this message translates to:
  /// **'Safe Home Care'**
  String get homeCareLabel;

  /// No description provided for @medicinesLabel.
  ///
  /// In en, this message translates to:
  /// **'Related Medicines'**
  String get medicinesLabel;

  /// No description provided for @seeDoctorLabel.
  ///
  /// In en, this message translates to:
  /// **'When to See a Doctor'**
  String get seeDoctorLabel;

  /// No description provided for @researchLabel.
  ///
  /// In en, this message translates to:
  /// **'Research Highlights'**
  String get researchLabel;

  /// No description provided for @domainAll.
  ///
  /// In en, this message translates to:
  /// **'All'**
  String get domainAll;

  /// No description provided for @domainMedicine.
  ///
  /// In en, this message translates to:
  /// **'Medicine'**
  String get domainMedicine;

  /// No description provided for @domainCardiology.
  ///
  /// In en, this message translates to:
  /// **'Heart'**
  String get domainCardiology;

  /// No description provided for @domainDental.
  ///
  /// In en, this message translates to:
  /// **'Dental'**
  String get domainDental;

  /// No description provided for @domainEye.
  ///
  /// In en, this message translates to:
  /// **'Eye'**
  String get domainEye;

  /// No description provided for @domainDermatology.
  ///
  /// In en, this message translates to:
  /// **'Skin'**
  String get domainDermatology;

  /// No description provided for @domainFirstAid.
  ///
  /// In en, this message translates to:
  /// **'First Aid'**
  String get domainFirstAid;

  /// No description provided for @languageLabel.
  ///
  /// In en, this message translates to:
  /// **'Language'**
  String get languageLabel;
}

class _AppLocalizationsDelegate
    extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  Future<AppLocalizations> load(Locale locale) {
    return SynchronousFuture<AppLocalizations>(lookupAppLocalizations(locale));
  }

  @override
  bool isSupported(Locale locale) =>
      <String>['en', 'gu', 'hi'].contains(locale.languageCode);

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}

AppLocalizations lookupAppLocalizations(Locale locale) {
  // Lookup logic when only language code is specified.
  switch (locale.languageCode) {
    case 'en':
      return AppLocalizationsEn();
    case 'gu':
      return AppLocalizationsGu();
    case 'hi':
      return AppLocalizationsHi();
  }

  throw FlutterError(
    'AppLocalizations.delegate failed to load unsupported locale "$locale". This is likely '
    'an issue with the localizations generation tool. Please file an issue '
    'on GitHub with a reproducible sample app and the gen-l10n configuration '
    'that was used.',
  );
}
