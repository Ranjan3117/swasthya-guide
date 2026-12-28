import 'package:material_ui/material_ui.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/shared_widgets.dart';
import '../../core/theme.dart';

class AccessView extends StatefulWidget {
  const AccessView({super.key, required this.controller});

  final AppController controller;

  @override
  State<AccessView> createState() => _AccessViewState();
}

class _AccessViewState extends State<AccessView> {
  final _keyCtrl = TextEditingController();
  String? _statusMsg;
  bool _isError = false;

  @override
  void dispose() {
    _keyCtrl.dispose();
    super.dispose();
  }

  Future<void> _redeem() async {
    try {
      final msg = await widget.controller.redeemLicenseKey(_keyCtrl.text);
      setState(() {
        _statusMsg = msg;
        _isError = false;
      });
      _keyCtrl.clear();
    } catch (e) {
      setState(() {
        _statusMsg = e.toString();
        _isError = true;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final ctrl = widget.controller;
    final ent = ctrl.entitlement;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      ctrl.user?.name ?? 'Offline Preview',
                      style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800),
                    ),
                    EntitlementChip(controller: ctrl),
                  ],
                ),
                if (ctrl.user != null) ...[
                  const SizedBox(height: 4),
                  Text(ctrl.user!.email, style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
                ],
                const SizedBox(height: 12),
                Text(
                  ent.tier == 'owner'
                      ? 'Owner account has permanent unrestricted access. Manage users, keys, and settings from the Admin Panel web console.'
                      : ent.tier == 'pro'
                          ? 'Full Pro access is active${ent.isLifetimePro ? ' (Lifetime)' : ' (${ent.daysRemaining} days left)'}.'
                          : ent.tier == 'trial'
                              ? 'Your server-verified 7-day trial has ${ent.daysRemaining} day(s) remaining. Redeem a license key after payment to unlock full access.'
                              : 'Your 7-day trial has ended. Redeem a license key from the admin to continue full access.',
                  style: const TextStyle(height: 1.45),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),
        if (ctrl.user != null && !ctrl.user!.isAdmin)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text(l10n.redeemKeyTitle, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
                  const SizedBox(height: 10),
                  TextField(
                    controller: _keyCtrl,
                    textCapitalization: TextCapitalization.characters,
                    decoration: InputDecoration(
                      hintText: l10n.redeemKeyHint,
                      prefixIcon: const Icon(Icons.vpn_key_rounded),
                    ),
                  ),
                  const SizedBox(height: 12),
                  FilledButton(
                    onPressed: ctrl.isBusy ? null : _redeem,
                    style: FilledButton.styleFrom(
                      backgroundColor: SwasthyaTheme.primaryTeal,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    child: Text(l10n.redeemKeyButton),
                  ),
                  if (_statusMsg != null) ...[
                    const SizedBox(height: 10),
                    Text(
                      _statusMsg!,
                      style: TextStyle(
                        color: _isError ? SwasthyaTheme.emergencyRed : SwasthyaTheme.deepEmerald,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        const SizedBox(height: 14),
        Card(
          child: ListTile(
            leading: const Icon(Icons.translate_rounded, color: SwasthyaTheme.primaryTeal),
            title: Text(l10n.languageLabel, style: const TextStyle(fontWeight: FontWeight.w700)),
            trailing: LanguageSwitcherPill(controller: ctrl),
          ),
        ),
        const SizedBox(height: 10),
        Card(
          child: ListTile(
            leading: const Icon(Icons.devices_rounded, color: SwasthyaTheme.primaryTeal),
            title: const Text('Device ID', style: TextStyle(fontWeight: FontWeight.w700)),
            subtitle: Text(ctrl.deviceId, style: const TextStyle(fontSize: 12)),
          ),
        ),
        const SizedBox(height: 16),
        OutlinedButton.icon(
          onPressed: ctrl.logout,
          icon: const Icon(Icons.logout_rounded),
          label: Text(l10n.logout),
        ),
      ],
    );
  }
}
