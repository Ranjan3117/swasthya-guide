import 'package:material_ui/material_ui.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/health_rings.dart';
import '../../core/infographics.dart';
import '../../core/shared_widgets.dart';
import '../../core/theme.dart';
import '../body_explorer/body_explorer_view.dart';
import '../license/access_view.dart';
import '../medicine/medicine_search_view.dart';
import '../mentor/mentor_hub_view.dart';
import '../research/research_lookup_sheet.dart';
import '../vault/medical_vault_view.dart';

class HomeShell extends StatefulWidget {
  const HomeShell({super.key, required this.controller});

  final AppController controller;

  @override
  State<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends State<HomeShell> {
  int _index = 0;
  int _mentorSubTab = 0;

  void _openMentor(int subTab) {
    setState(() {
      _mentorSubTab = subTab;
      _index = 2;
    });
  }

  void _openAccessSheet() {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      builder: (_) => SizedBox(
        height: 560,
        child: AccessView(controller: widget.controller),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final ctrl = widget.controller;

    final pages = [
      _HomeDashboard(
        controller: ctrl,
        onNavigate: (i) => setState(() => _index = i),
        onOpenMentor: _openMentor,
        onOpenAccess: _openAccessSheet,
      ),
      BodyExplorerView(controller: ctrl),
      MentorHubView(key: ValueKey('mentor_$_mentorSubTab'), controller: ctrl, initialTab: _mentorSubTab),
      MedicineSearchView(
        controller: ctrl,
        onAskMentor: (prompt) {
          _openMentor(0);
          ctrl.askAi(question: prompt, mode: 'deep');
        },
      ),
      MedicalVaultView(controller: ctrl),
    ];

    return Scaffold(
      appBar: AppBar(
        title: Text(l10n.appTitle, style: const TextStyle(fontWeight: FontWeight.w800)),
        actions: [
          IconButton(
            tooltip: 'Emergency SOS',
            icon: const Icon(Icons.emergency_rounded, color: SwasthyaTheme.emergencyRed),
            onPressed: () => showEmergencySosSheet(context),
          ),
          Padding(
            padding: const EdgeInsets.only(right: 10),
            child: GestureDetector(
              onTap: _openAccessSheet,
              child: Center(child: EntitlementChip(controller: ctrl)),
            ),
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
          const NavigationDestination(icon: Icon(Icons.auto_awesome_rounded), label: 'Mentor'),
          const NavigationDestination(icon: Icon(Icons.medication_rounded), label: 'Medicine'),
          const NavigationDestination(icon: Icon(Icons.folder_shared_rounded), label: 'Vault'),
        ],
      ),
    );
  }
}

class _HomeDashboard extends StatelessWidget {
  const _HomeDashboard({
    required this.controller,
    required this.onNavigate,
    required this.onOpenMentor,
    required this.onOpenAccess,
  });

  final AppController controller;
  final ValueChanged<int> onNavigate;
  final ValueChanged<int> onOpenMentor;
  final VoidCallback onOpenAccess;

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
              colors: [SwasthyaTheme.deepEmerald, SwasthyaTheme.primaryTeal, Color(0xFF0284C7)],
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
                  const Text('SwasthyaGuide v3.0 • Mentor', style: TextStyle(color: Colors.white70, fontSize: 12, fontWeight: FontWeight.w600)),
                  LanguageSwitcherPill(controller: controller),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                l10n.appTagline,
                style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 14),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  FilledButton.icon(
                    onPressed: () => onOpenMentor(0),
                    style: FilledButton.styleFrom(backgroundColor: Colors.white, foregroundColor: SwasthyaTheme.deepEmerald),
                    icon: const Icon(Icons.auto_awesome_rounded, size: 18),
                    label: const Text('AI Mentor'),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => onOpenMentor(2),
                    style: OutlinedButton.styleFrom(foregroundColor: Colors.white, side: const BorderSide(color: Colors.white54)),
                    icon: const Icon(Icons.restaurant_rounded, size: 18),
                    label: const Text('Dietitian'),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => onOpenMentor(1),
                    style: OutlinedButton.styleFrom(foregroundColor: Colors.white, side: const BorderSide(color: Colors.white54)),
                    icon: const Icon(Icons.analytics_rounded, size: 18),
                    label: const Text('Habit Risk'),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),
        Row(
          children: [
            Expanded(
              child: AnimatedHealthRing(
                label: l10n.navTrack,
                valueText: '${controller.logs.length}',
                progress: (controller.logs.length / 5).clamp(0.15, 1.0),
                color: SwasthyaTheme.primaryTeal,
                icon: Icons.monitor_heart_rounded,
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: AnimatedHealthRing(
                label: l10n.navExplore,
                valueText: '${controller.topics.length}',
                progress: (controller.topics.length / 12).clamp(0.25, 1.0),
                color: const Color(0xFF7C3AED),
                icon: Icons.accessibility_new_rounded,
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: AnimatedHealthRing(
                label: l10n.navAi,
                valueText: controller.entitlement.tier == 'owner'
                    ? '∞'
                    : '${controller.entitlement.aiUsedToday}/${controller.entitlement.aiDailyLimit}',
                progress: controller.entitlement.tier == 'owner'
                    ? 1.0
                    : controller.entitlement.aiDailyLimit > 0
                        ? 1 - (controller.entitlement.aiUsedToday / controller.entitlement.aiDailyLimit)
                        : 0,
                color: SwasthyaTheme.accentCyan,
                icon: Icons.auto_awesome_rounded,
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        const JourneyTimelineCard(
          title: 'Your Complete Pre • Present • Post Health Mentor',
          preText: 'Map habits to spot Diabetes, BP, Dental, Eye & Stress risks early + build custom preventive diet charts.',
          presentText: 'Fuzzy brand medicine search (typos auto-fix!), symptom triage, PubMed/OpenFDA research & AI guidance.',
          postText: 'Personal medical vault (Add/Edit/Delete), reminders, vitals sparklines & copyable doctor visit reports.',
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: Card(
                child: ListTile(
                  leading: const Icon(Icons.medication_rounded, color: SwasthyaTheme.primaryTeal),
                  title: const Text('Medicine Search', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 13.5)),
                  subtitle: const Text('Brands & auto-fix', style: TextStyle(fontSize: 11.5)),
                  onTap: () => onNavigate(3),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Card(
                child: ListTile(
                  leading: const Icon(Icons.science_rounded, color: Color(0xFF0284C7)),
                  title: const Text('Research', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 13.5)),
                  subtitle: const Text('PubMed & FDA', style: TextStyle(fontSize: 11.5)),
                  onTap: () => showResearchLookupSheet(context, controller),
                ),
              ),
            ),
          ],
        ),
        if (controller.announcement.isNotEmpty) ...[
          const SizedBox(height: 10),
          Card(
            child: ListTile(
              leading: const Icon(Icons.campaign_rounded, color: SwasthyaTheme.primaryTeal),
              title: Text(controller.announcement, style: const TextStyle(fontSize: 12.5)),
            ),
          ),
        ],
        const SizedBox(height: 12),
        const EmergencyStrip(),
        const SizedBox(height: 16),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 1.5,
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
                      Text(item.$1, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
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
