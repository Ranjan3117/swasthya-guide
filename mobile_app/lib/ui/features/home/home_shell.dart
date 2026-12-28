import 'package:material_ui/material_ui.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/shared_widgets.dart';
import '../../core/theme.dart';
import '../ai_companion/ai_companion_view.dart';
import '../body_explorer/body_explorer_view.dart';
import '../license/access_view.dart';
import '../tracker/tracker_view.dart';

class HomeShell extends StatefulWidget {
  const HomeShell({super.key, required this.controller});

  final AppController controller;

  @override
  State<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends State<HomeShell> {
  int _index = 0;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final ctrl = widget.controller;

    final pages = [
      _HomeDashboard(controller: ctrl, onNavigate: (i) => setState(() => _index = i)),
      BodyExplorerView(controller: ctrl),
      AiCompanionView(controller: ctrl),
      TrackerView(controller: ctrl),
      AccessView(controller: ctrl),
    ];

    return Scaffold(
      appBar: AppBar(
        title: Text(l10n.appTitle, style: const TextStyle(fontWeight: FontWeight.w800)),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: Center(child: EntitlementChip(controller: ctrl)),
          ),
        ],
      ),
      body: AnimatedSwitcher(
        duration: const Duration(milliseconds: 220),
        child: pages[_index],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _index,
        onDestinationSelected: (i) => setState(() => _index = i),
        destinations: [
          NavigationDestination(icon: const Icon(Icons.home_rounded), label: l10n.navHome),
          NavigationDestination(icon: const Icon(Icons.accessibility_new_rounded), label: l10n.navExplore),
          NavigationDestination(icon: const Icon(Icons.auto_awesome_rounded), label: l10n.navAi),
          NavigationDestination(icon: const Icon(Icons.monitor_heart_rounded), label: l10n.navTrack),
          NavigationDestination(icon: const Icon(Icons.vpn_key_rounded), label: l10n.navAccess),
        ],
      ),
    );
  }
}

class _HomeDashboard extends StatelessWidget {
  const _HomeDashboard({required this.controller, required this.onNavigate});

  final AppController controller;
  final ValueChanged<int> onNavigate;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final quickDomains = [
      (l10n.domainMedicine, Icons.local_hospital_rounded, SwasthyaTheme.primaryTeal),
      (l10n.domainDental, Icons.mood_rounded, const Color(0xFF0284C7)),
      (l10n.domainEye, Icons.visibility_rounded, const Color(0xFF7C3AED)),
      (l10n.domainCardiology, Icons.favorite_rounded, SwasthyaTheme.emergencyRed),
      (l10n.domainDermatology, Icons.spa_rounded, SwasthyaTheme.warmAmber),
      (l10n.domainFirstAid, Icons.medical_services_rounded, const Color(0xFFEA580C)),
    ];

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [SwasthyaTheme.deepEmerald, SwasthyaTheme.primaryTeal, SwasthyaTheme.accentCyan],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text('Namaste', style: TextStyle(color: Colors.white70, fontSize: 13)),
                  LanguageSwitcherPill(controller: controller),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                l10n.appTagline,
                style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 14),
              FilledButton.icon(
                onPressed: () => onNavigate(2),
                style: FilledButton.styleFrom(
                  backgroundColor: Colors.white,
                  foregroundColor: SwasthyaTheme.deepEmerald,
                ),
                icon: const Icon(Icons.auto_awesome_rounded),
                label: Text(l10n.navAi),
              ),
            ],
          ),
        ),
        if (controller.announcement.isNotEmpty) ...[
          const SizedBox(height: 12),
          Card(
            child: ListTile(
              leading: const Icon(Icons.campaign_rounded, color: SwasthyaTheme.primaryTeal),
              title: Text(controller.announcement, style: const TextStyle(fontSize: 13)),
            ),
          ),
        ],
        const SizedBox(height: 14),
        const EmergencyStrip(),
        const SizedBox(height: 18),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: 12,
            crossAxisSpacing: 12,
            childAspectRatio: 1.45,
          ),
          itemCount: quickDomains.length,
          itemBuilder: (_, idx) {
            final item = quickDomains[idx];
            return Card(
              child: InkWell(
                borderRadius: BorderRadius.circular(20),
                onTap: () => onNavigate(1),
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      CircleAvatar(
                        backgroundColor: item.$3.withValues(alpha: 0.14),
                        child: Icon(item.$2, color: item.$3),
                      ),
                      Text(item.$1, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14.5)),
                    ],
                  ),
                ),
              ),
            );
          },
        ),
        const SizedBox(height: 14),
        Text(
          l10n.medicalDisclaimer,
          textAlign: TextAlign.center,
          style: TextStyle(fontSize: 11.5, color: Theme.of(context).colorScheme.onSurfaceVariant),
        ),
      ],
    );
  }
}
