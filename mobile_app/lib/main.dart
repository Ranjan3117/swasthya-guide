import 'package:material_ui/material_ui.dart';
import 'l10n/app_localizations.dart';
import 'ui/core/app_controller.dart';
import 'ui/core/theme.dart';
import 'ui/features/auth/auth_screen.dart';
import 'ui/features/home/home_shell.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const SwasthyaGuideApp());
}

class SwasthyaGuideApp extends StatefulWidget {
  const SwasthyaGuideApp({super.key});

  @override
  State<SwasthyaGuideApp> createState() => _SwasthyaGuideAppState();
}

class _SwasthyaGuideAppState extends State<SwasthyaGuideApp> {
  final AppController _controller = AppController();

  @override
  void initState() {
    super.initState();
    _controller.init();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: _controller,
      builder: (context, _) {
        return MaterialApp(
          title: 'SwasthyaGuide',
          debugShowCheckedModeBanner: false,
          theme: SwasthyaTheme.light(),
          darkTheme: SwasthyaTheme.dark(),
          locale: Locale(_controller.localeCode),
          localizationsDelegates: const [
            AppLocalizations.delegate,
            ...GlobalMaterialLocalizations.delegates,
          ],
          supportedLocales: const [
            Locale('en'),
            Locale('hi'),
            Locale('gu'),
          ],
          home: !_controller.initialized
              ? const Scaffold(body: Center(child: CircularProgressIndicator()))
              : _controller.isAuthenticated
                  ? HomeShell(controller: _controller)
                  : AuthScreen(controller: _controller),
        );
      },
    );
  }
}
