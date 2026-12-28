import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:swasthya_guide/main.dart';

void main() {
  testWidgets('SwasthyaGuide v3.0 boots into 5-tab Mentor Shell with Infographics', (tester) async {
    SharedPreferences.setMockInitialValues({});

    await tester.pumpWidget(const SwasthyaGuideApp());
    await tester.pumpAndSettle();

    expect(find.text('SwasthyaGuide'), findsWidgets);
    final offlineBtn = find.text('Explore Offline Preview');
    expect(offlineBtn, findsOneWidget);

    await tester.ensureVisible(offlineBtn);
    await tester.pumpAndSettle();
    await tester.tap(offlineBtn);
    await tester.pumpAndSettle();

    expect(find.text('Body Map'), findsWidgets);
    expect(find.text('Mentor'), findsOneWidget);
    expect(find.text('Medicine'), findsOneWidget);
    expect(find.text('Vault'), findsOneWidget);

    await tester.tap(find.text('Body Map').last);
    await tester.pump(const Duration(milliseconds: 400));
    expect(find.text('Interactive Body Map'), findsOneWidget);
  });

  testWidgets('Switches localization dynamically between English, Hindi, and Gujarati', (tester) async {
    SharedPreferences.setMockInitialValues({});

    await tester.pumpWidget(const SwasthyaGuideApp());
    await tester.pumpAndSettle();

    await tester.tap(find.text('हि'));
    await tester.pumpAndSettle();
    expect(find.text('स्वास्थ्यगाइड'), findsOneWidget);

    await tester.tap(find.text('ગુ'));
    await tester.pumpAndSettle();
    expect(find.text('સ્વાસ્થ્યગાઈડ'), findsOneWidget);
  });
}
