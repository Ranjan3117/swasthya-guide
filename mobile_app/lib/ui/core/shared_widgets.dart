import 'package:material_ui/material_ui.dart';
import '../../l10n/app_localizations.dart';
import '../core/app_controller.dart';
import '../core/theme.dart';

class LanguageSwitcherPill extends StatelessWidget {
  const LanguageSwitcherPill({super.key, required this.controller});

  final AppController controller;

  @override
  Widget build(BuildContext context) {
    final options = const [
      ('en', 'EN'),
      ('hi', 'हि'),
      ('gu', 'ગુ'),
    ];
    return Container(
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surfaceContainerHighest.withValues(alpha: 0.7),
        borderRadius: BorderRadius.circular(24),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: options.map((entry) {
          final selected = controller.localeCode == entry.$1;
          return GestureDetector(
            onTap: () => controller.setLocale(entry.$1),
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 220),
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
              decoration: BoxDecoration(
                color: selected ? SwasthyaTheme.primaryTeal : Colors.transparent,
                borderRadius: BorderRadius.circular(20),
              ),
              child: Text(
                entry.$2,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: selected ? Colors.white : Theme.of(context).colorScheme.onSurfaceVariant,
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }
}

class EntitlementChip extends StatelessWidget {
  const EntitlementChip({super.key, required this.controller});

  final AppController controller;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final ent = controller.entitlement;

    final (label, color) = switch (ent.tier) {
      'owner' => (l10n.ownerBadge, SwasthyaTheme.deepEmerald),
      'pro' => (l10n.proBadge, SwasthyaTheme.primaryTeal),
      'trial' => (l10n.trialActiveBadge(ent.daysRemaining), SwasthyaTheme.warmAmber),
      _ => (l10n.expiredBadge, SwasthyaTheme.emergencyRed),
    };

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.14),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: color.withValues(alpha: 0.4)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(
            ent.tier == 'owner' || ent.tier == 'pro'
                ? Icons.verified_rounded
                : ent.tier == 'trial'
                    ? Icons.hourglass_top_rounded
                    : Icons.lock_rounded,
            size: 14,
            color: color,
          ),
          const SizedBox(width: 5),
          Text(
            label,
            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: color),
          ),
        ],
      ),
    );
  }
}

class EmergencyStrip extends StatelessWidget {
  const EmergencyStrip({super.key});

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: SwasthyaTheme.emergencyRed.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: SwasthyaTheme.emergencyRed.withValues(alpha: 0.3)),
      ),
      child: Row(
        children: [
          const Icon(Icons.emergency_rounded, color: SwasthyaTheme.emergencyRed, size: 18),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              l10n.emergencyBanner,
              style: const TextStyle(
                color: SwasthyaTheme.emergencyRed,
                fontWeight: FontWeight.w700,
                fontSize: 12.5,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
