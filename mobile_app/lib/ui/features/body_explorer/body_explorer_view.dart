import 'package:material_ui/material_ui.dart';
import '../../../domain/models/health_models.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/infographics.dart';
import '../../core/theme.dart';
import '../research/research_lookup_sheet.dart';
import 'anatomical_body_map.dart';

class BodyExplorerView extends StatefulWidget {
  const BodyExplorerView({super.key, required this.controller});

  final AppController controller;

  @override
  State<BodyExplorerView> createState() => _BodyExplorerViewState();
}

class _BodyExplorerViewState extends State<BodyExplorerView> {
  String _selectedDomain = 'all';
  String? _selectedRegion;
  final _searchCtrl = TextEditingController();

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  void _applyFilter({String? domain, String? region, bool clearRegion = false, String? query}) {
    final nextDomain = domain ?? _selectedDomain;
    final nextRegion = clearRegion ? null : (region ?? _selectedRegion);
    setState(() {
      _selectedDomain = nextDomain;
      _selectedRegion = nextRegion;
    });
    widget.controller.loadTopics(
      domain: nextDomain,
      region: nextRegion,
      query: query ?? _searchCtrl.text,
    );
  }

  Color _domainColor(String domain) {
    return switch (domain) {
      'dental' => const Color(0xFF0284C7),
      'eye' => const Color(0xFF7C3AED),
      'cardiology' => const Color(0xFFDC2626),
      'dermatology' => const Color(0xFFD97706),
      'mental_health' => const Color(0xFF8B5CF6),
      'first_aid' => const Color(0xFFEA580C),
      _ => SwasthyaTheme.primaryTeal,
    };
  }

  IconData _domainIcon(String domain) {
    return switch (domain) {
      'dental' => Icons.mood_rounded,
      'eye' => Icons.visibility_rounded,
      'cardiology' => Icons.favorite_rounded,
      'dermatology' => Icons.spa_rounded,
      'mental_health' => Icons.self_improvement_rounded,
      'first_aid' => Icons.medical_services_rounded,
      _ => Icons.local_hospital_rounded,
    };
  }

  void _openDetail(BuildContext context, DiseaseTopic topic) {
    final l10n = AppLocalizations.of(context)!;
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
      ),
      builder: (ctx) {
        return DraggableScrollableSheet(
          expand: false,
          initialChildSize: 0.85,
          maxChildSize: 0.95,
          minChildSize: 0.5,
          builder: (_, scrollCtrl) => ListView(
            controller: scrollCtrl,
            padding: const EdgeInsets.all(20),
            children: [
              Row(
                children: [
                  CircleAvatar(
                    backgroundColor: _domainColor(topic.domain).withValues(alpha: 0.14),
                    child: Icon(_domainIcon(topic.domain), color: _domainColor(topic.domain)),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      topic.title,
                      style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Text(topic.summarySimple, style: const TextStyle(fontSize: 15, height: 1.45)),
              const SizedBox(height: 12),
              JourneyTimelineCard(
                title: 'Pre → Present → Post Mentor Plan',
                preText: topic.prevention.isNotEmpty ? topic.prevention.join(' • ') : 'Early screening & healthy daily habits.',
                presentText: topic.homeCare.isNotEmpty ? topic.homeCare.join(' • ') : 'Monitor symptoms & follow safe care.',
                postText: topic.whenToSeeDoctor,
              ),
              const SizedBox(height: 12),
              _section(l10n.symptomsLabel, topic.symptoms, Icons.sick_rounded, SwasthyaTheme.warmAmber),
              _section(l10n.causesLabel, topic.causes, Icons.biotech_rounded, Colors.indigo),
              _section(l10n.preventionLabel, topic.prevention, Icons.shield_rounded, SwasthyaTheme.primaryTeal),
              _section(l10n.homeCareLabel, topic.homeCare, Icons.home_rounded, Colors.green),
              _section(l10n.medicinesLabel, topic.relatedMedicines, Icons.medication_rounded, Colors.blue),
              Container(
                margin: const EdgeInsets.only(top: 8, bottom: 14),
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: SwasthyaTheme.emergencyRed.withValues(alpha: 0.08),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: SwasthyaTheme.emergencyRed.withValues(alpha: 0.3)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      l10n.seeDoctorLabel,
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        color: SwasthyaTheme.emergencyRed,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(topic.whenToSeeDoctor),
                  ],
                ),
              ),
              if (topic.researchHighlights.isNotEmpty) ...[
                Text(l10n.researchLabel, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                const SizedBox(height: 8),
                ...topic.researchHighlights.map(
                  (r) => Card(
                    child: ListTile(
                      leading: const Icon(Icons.menu_book_rounded, color: SwasthyaTheme.primaryTeal),
                      title: Text(r.title, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                      subtitle: Text('${r.source} (${r.year})\n${r.takeaway}'),
                    ),
                  ),
                ),
              ],
            ],
          ),
        );
      },
    );
  }

  Widget _section(String title, List<String> items, IconData icon, Color color) {
    if (items.isEmpty) return const SizedBox.shrink();
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Card(
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(icon, size: 18, color: color),
                  const SizedBox(width: 8),
                  Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14.5)),
                ],
              ),
              const SizedBox(height: 8),
              ...items.map(
                (item) => Padding(
                  padding: const EdgeInsets.symmetric(vertical: 2),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('• ', style: TextStyle(color: color, fontWeight: FontWeight.bold)),
                      Expanded(child: Text(item, style: const TextStyle(fontSize: 13.5))),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final domains = [
      ('all', l10n.domainAll, Icons.apps_rounded),
      ('medicine', l10n.domainMedicine, Icons.local_hospital_rounded),
      ('cardiology', l10n.domainCardiology, Icons.favorite_rounded),
      ('dental', l10n.domainDental, Icons.mood_rounded),
      ('eye', l10n.domainEye, Icons.visibility_rounded),
      ('dermatology', l10n.domainDermatology, Icons.spa_rounded),
      ('mental_health', widget.controller.localeCode == 'hi' ? 'मन' : widget.controller.localeCode == 'gu' ? 'મન' : 'Mind', Icons.self_improvement_rounded),
      ('first_aid', l10n.domainFirstAid, Icons.medical_services_rounded),
    ];

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        AnatomicalBodyMap(
          selectedRegion: _selectedRegion,
          localeCode: widget.controller.localeCode,
          onSelectRegion: (regionId, domain) {
            if (regionId == null) {
              _applyFilter(domain: 'all', clearRegion: true);
            } else {
              _applyFilter(domain: domain ?? 'all', region: regionId);
            }
          },
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: TextField(
                controller: _searchCtrl,
                onChanged: (q) => _applyFilter(query: q),
                decoration: InputDecoration(
                  hintText: l10n.searchHint,
                  prefixIcon: const Icon(Icons.search_rounded),
                  suffixIcon: _searchCtrl.text.isNotEmpty
                      ? IconButton(
                          icon: const Icon(Icons.clear_rounded),
                          onPressed: () {
                            _searchCtrl.clear();
                            _applyFilter(query: '');
                          },
                        )
                      : null,
                ),
              ),
            ),
            const SizedBox(width: 8),
            IconButton.filledTonal(
              tooltip: 'PubMed / OpenFDA',
              onPressed: () => showResearchLookupSheet(context, widget.controller),
              icon: const Icon(Icons.science_rounded),
            ),
          ],
        ),
        const SizedBox(height: 14),
        SizedBox(
          height: 44,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            itemCount: domains.length,
            separatorBuilder: (_, _) => const SizedBox(width: 8),
            itemBuilder: (_, idx) {
              final d = domains[idx];
              final selected = _selectedDomain == d.$1;
              return ChoiceChip(
                selected: selected,
                onSelected: (_) => _applyFilter(domain: d.$1, clearRegion: true),
                avatar: Icon(d.$3, size: 16),
                label: Text(d.$2),
              );
            },
          ),
        ),
        const SizedBox(height: 16),
        ...widget.controller.topics.map(
          (topic) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Card(
              child: InkWell(
                borderRadius: BorderRadius.circular(20),
                onTap: () => _openDetail(context, topic),
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    children: [
                      Container(
                        width: 48,
                        height: 48,
                        decoration: BoxDecoration(
                          color: _domainColor(topic.domain).withValues(alpha: 0.14),
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: Icon(_domainIcon(topic.domain), color: _domainColor(topic.domain)),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(topic.title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15.5)),
                            const SizedBox(height: 4),
                            Text(
                              topic.summarySimple,
                              maxLines: 2,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(fontSize: 13, color: Theme.of(context).colorScheme.onSurfaceVariant),
                            ),
                          ],
                        ),
                      ),
                      const Icon(Icons.chevron_right_rounded),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
