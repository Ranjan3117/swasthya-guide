import 'package:material_ui/material_ui.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/shared_widgets.dart';
import '../../core/theme.dart';

class AuthScreen extends StatefulWidget {
  const AuthScreen({super.key, required this.controller});

  final AppController controller;

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  final _nameCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _passwordCtrl = TextEditingController();
  final _serverCtrl = TextEditingController();
  bool _isRegister = false;
  bool _showServerConfig = false;
  bool _obscurePassword = true;

  @override
  void initState() {
    super.initState();
    _serverCtrl.text = widget.controller.serverUrl;
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _emailCtrl.dispose();
    _passwordCtrl.dispose();
    _serverCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    await widget.controller.updateServerUrl(_serverCtrl.text);
    if (_isRegister) {
      await widget.controller.register(
        name: _nameCtrl.text.trim(),
        email: _emailCtrl.text.trim(),
        password: _passwordCtrl.text.trim(),
      );
    } else {
      await widget.controller.login(
        email: _emailCtrl.text.trim(),
        password: _passwordCtrl.text.trim(),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final ctrl = widget.controller;

    return Scaffold(
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          gradient: const LinearGradient(
                            colors: [SwasthyaTheme.primaryTeal, SwasthyaTheme.accentCyan],
                          ),
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: const Icon(Icons.health_and_safety_rounded, color: Colors.white, size: 24),
                      ),
                      const SizedBox(width: 10),
                      Text(
                        l10n.appTitle,
                        style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800),
                      ),
                    ],
                  ),
                  LanguageSwitcherPill(controller: ctrl),
                ],
              ),
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(22),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [SwasthyaTheme.deepEmerald, SwasthyaTheme.primaryTeal],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  borderRadius: BorderRadius.circular(26),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      l10n.appTagline,
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 22,
                        fontWeight: FontWeight.w800,
                        height: 1.25,
                      ),
                    ),
                    const SizedBox(height: 10),
                    const Text(
                      'Medicine • Dental • Eye • Dermatology • First Aid\nEnglish • हिन्दी • ગુજરાતી',
                      style: TextStyle(color: Colors.white70, fontSize: 13, height: 1.5),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(18),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      SegmentedButton<bool>(
                        segments: [
                          ButtonSegment(value: false, label: Text(l10n.signIn)),
                          ButtonSegment(value: true, label: Text(l10n.createAccount)),
                        ],
                        selected: {_isRegister},
                        onSelectionChanged: (set) => setState(() => _isRegister = set.first),
                      ),
                      const SizedBox(height: 16),
                      if (_isRegister) ...[
                        TextField(
                          controller: _nameCtrl,
                          decoration: InputDecoration(
                            labelText: l10n.nameLabel,
                            prefixIcon: const Icon(Icons.person_outline_rounded),
                          ),
                        ),
                        const SizedBox(height: 12),
                      ],
                      TextField(
                        controller: _emailCtrl,
                        keyboardType: TextInputType.emailAddress,
                        decoration: InputDecoration(
                          labelText: l10n.emailLabel,
                          prefixIcon: const Icon(Icons.email_outlined),
                        ),
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _passwordCtrl,
                        obscureText: _obscurePassword,
                        decoration: InputDecoration(
                          labelText: l10n.passwordLabel,
                          prefixIcon: const Icon(Icons.lock_outline_rounded),
                          suffixIcon: IconButton(
                            icon: Icon(_obscurePassword ? Icons.visibility_rounded : Icons.visibility_off_rounded),
                            onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                          ),
                        ),
                      ),
                      const SizedBox(height: 8),
                      Align(
                        alignment: Alignment.centerRight,
                        child: TextButton.icon(
                          onPressed: () => setState(() => _showServerConfig = !_showServerConfig),
                          icon: const Icon(Icons.dns_rounded, size: 16),
                          label: Text(l10n.serverUrlLabel, style: const TextStyle(fontSize: 12)),
                        ),
                      ),
                      if (_showServerConfig) ...[
                        TextField(
                          controller: _serverCtrl,
                          decoration: InputDecoration(
                            labelText: l10n.serverUrlLabel,
                            hintText: 'https://swasthya-guide-api-ziog.onrender.com',
                          ),
                        ),
                        const SizedBox(height: 12),
                      ],
                      if (ctrl.errorMessage != null) ...[
                        Text(
                          ctrl.errorMessage!,
                          style: const TextStyle(color: SwasthyaTheme.emergencyRed, fontSize: 13),
                        ),
                        const SizedBox(height: 10),
                      ],
                      FilledButton(
                        onPressed: ctrl.isBusy ? null : _submit,
                        style: FilledButton.styleFrom(
                          padding: const EdgeInsets.symmetric(vertical: 15),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                        ),
                        child: ctrl.isBusy
                            ? const SizedBox(
                                height: 18,
                                width: 18,
                                child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                              )
                            : Text(_isRegister ? l10n.createAccount : l10n.signIn),
                      ),
                      const SizedBox(height: 10),
                      OutlinedButton.icon(
                        onPressed: ctrl.enterOfflinePreview,
                        icon: const Icon(Icons.offline_bolt_rounded),
                        label: Text(l10n.continueOffline),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),
              const EmergencyStrip(),
              const SizedBox(height: 10),
              Text(
                l10n.medicalDisclaimer,
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 11.5, color: Theme.of(context).colorScheme.onSurfaceVariant),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
