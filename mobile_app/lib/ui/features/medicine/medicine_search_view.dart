import 'package:material_ui/material_ui.dart';
import '../../core/app_controller.dart';
import '../../core/infographics.dart';
import '../../core/theme.dart';

class MedicineSearchView extends StatefulWidget {
  const MedicineSearchView({super.key, required this.controller, this.onAskMentor});

  final AppController controller;
  final ValueChanged<String>? onAskMentor;

  @override
  State<MedicineSearchView> createState() => _MedicineSearchViewState();
}

class _MedicineSearchViewState extends State<MedicineSearchView> {
  final _searchCtrl = TextEditingController();
  bool _loading = false;
  String? _autoCorrectedTo;
  List<String> _didYouMean = [];
  List<Map<String, dynamic>> _matches = [];
  List<Map<String, dynamic>> _similar = [];
  List<Map<String, dynamic>> _fdaDrugs = [];
  String? _error;

  @override
  void initState() {
    super.initState();
    _search('');
  }

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  Future<void> _search(String query) async {
    setState(() {
      _loading = true;
      _error = null;
    });
    final q = query.trim();
    try {
      final path = q.isEmpty
          ? '/api/research/medicines'
          : '/api/research/drug?name=${Uri.encodeQueryComponent(q)}';
      final res = await widget.controller.api.get(path);
      final rawMatches = q.isEmpty ? res['matches'] : res['medicines'];
      setState(() {
        _autoCorrectedTo = res['autoCorrectedTo'] as String?;
        _didYouMean = (res['didYouMean'] as List?)?.map((e) => e.toString()).toList() ?? [];
        _matches = rawMatches is List ? rawMatches.whereType<Map<String, dynamic>>().toList() : [];
        _similar = res['similarAlternatives'] is List
            ? (res['similarAlternatives'] as List).whereType<Map<String, dynamic>>().toList()
            : [];
        _fdaDrugs = res['drugs'] is List
            ? (res['drugs'] as List).whereType<Map<String, dynamic>>().toList()
            : [];
      });
    } catch (_) {
      setState(() {
        _error = 'Connect to the backend server for live brand autocorrect & OpenFDA lookup.';
      });
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  List<String> _strList(Object? v) => v is List ? v.map((e) => e.toString()).toList() : const [];

  void _openDetail(Map<String, dynamic> med) {
    final brands = _strList(med['brandNames']);
    final uses = _strList(med['commonUses']);
    final commonSe = _strList(med['sideEffectsCommon']);
    final seriousSe = _strList(med['sideEffectsSerious']);
    final interactions = _strList(med['majorInteractions']);
    final questions = _strList(med['doctorQuestions']);
    final ppp = med['prePresentPost'] as Map<String, dynamic>?;
    final rx = med['prescriptionRequired'] == true;

    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      builder: (ctx) => DraggableScrollableSheet(
        expand: false,
        initialChildSize: 0.88,
        maxChildSize: 0.96,
        builder: (_, scrollCtrl) => ListView(
          controller: scrollCtrl,
          padding: const EdgeInsets.all(20),
          children: [
            Row(
              children: [
                CircleAvatar(
                  backgroundColor: SwasthyaTheme.primaryTeal.withValues(alpha: 0.14),
                  child: const Icon(Icons.medication_rounded, color: SwasthyaTheme.primaryTeal),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text((med['genericName'] ?? '').toString(), style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w900)),
                      Text((med['drugClass'] ?? '').toString(), style: TextStyle(fontSize: 12.5, color: Theme.of(ctx).colorScheme.onSurfaceVariant)),
                    ],
                  ),
                ),
                Chip(
                  label: Text(rx ? 'Rx' : 'OTC', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 11, color: rx ? SwasthyaTheme.emergencyRed : SwasthyaTheme.primaryTeal)),
                ),
              ],
            ),
            const SizedBox(height: 12),
            if (brands.isNotEmpty) ...[
              const Text('Popular Brand Names', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 13.5)),
              const SizedBox(height: 6),
              Wrap(
                spacing: 6,
                runSpacing: 6,
                children: brands.map((b) => Chip(label: Text(b, style: const TextStyle(fontSize: 12)))).toList(),
              ),
              const SizedBox(height: 12),
            ],
            Card(
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('How It Works', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                    const SizedBox(height: 4),
                    Text((med['mechanism'] ?? '').toString(), style: const TextStyle(fontSize: 13, height: 1.4)),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 10),
            if (ppp != null)
              JourneyTimelineCard(
                title: 'Pre → Present → Post Medicine Guide',
                preText: (ppp['pre'] ?? '').toString(),
                presentText: (ppp['present'] ?? '').toString(),
                postText: (ppp['post'] ?? '').toString(),
              ),
            const SizedBox(height: 10),
            _bulletCard('Common Uses', uses, Icons.check_circle_outline_rounded, SwasthyaTheme.primaryTeal),
            _bulletCard('Major Interactions & Warnings', interactions, Icons.warning_amber_rounded, SwasthyaTheme.emergencyRed),
            _bulletCard('Common Side Effects', commonSe, Icons.info_outline_rounded, SwasthyaTheme.warmAmber),
            _bulletCard('Serious Red-Flag Side Effects', seriousSe, Icons.error_outline_rounded, SwasthyaTheme.emergencyRed),
            Card(
              margin: const EdgeInsets.only(bottom: 10),
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Food, Alcohol & Precautions', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                    const SizedBox(height: 6),
                    Text((med['foodAndAlcohol'] ?? '').toString(), style: const TextStyle(fontSize: 13)),
                    const SizedBox(height: 6),
                    Text((med['specialPrecautions'] ?? '').toString(), style: TextStyle(fontSize: 12.5, color: Theme.of(ctx).colorScheme.onSurfaceVariant)),
                  ],
                ),
              ),
            ),
            _bulletCard('Questions to Ask Your Doctor', questions, Icons.help_outline_rounded, const Color(0xFF0284C7)),
            const SizedBox(height: 6),
            if (widget.onAskMentor != null)
              FilledButton.icon(
                onPressed: () {
                  Navigator.pop(ctx);
                  widget.onAskMentor!('Give me a deep clinical & simple explanation of ${med['genericName']} (brands: ${brands.join(", ")}) including safety, precautions, and alternatives.');
                },
                style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal, padding: const EdgeInsets.symmetric(vertical: 14)),
                icon: const Icon(Icons.auto_awesome_rounded),
                label: const Text('Ask AI Mentor Deep Analysis'),
              ),
          ],
        ),
      ),
    );
  }

  Widget _bulletCard(String title, List<String> items, IconData icon, Color color) {
    if (items.isEmpty) return const SizedBox.shrink();
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, size: 17, color: color),
                const SizedBox(width: 7),
                Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
              ],
            ),
            const SizedBox(height: 6),
            ...items.map(
              (item) => Padding(
                padding: const EdgeInsets.symmetric(vertical: 2),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('• ', style: TextStyle(color: color, fontWeight: FontWeight.bold)),
                    Expanded(child: Text(item, style: const TextStyle(fontSize: 12.8))),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            gradient: const LinearGradient(colors: [Color(0xFF0F766E), Color(0xFF0284C7)]),
            borderRadius: BorderRadius.circular(20),
          ),
          child: const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Smart Medicine Search', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w900)),
              SizedBox(height: 4),
              Text(
                'Search by Indian brand or generic name (e.g. Dolo 650, Pan 40, Glycomet). Spelling mistakes auto-correct automatically!',
                style: TextStyle(color: Colors.white70, fontSize: 12.5, height: 1.35),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: TextField(
                controller: _searchCtrl,
                onSubmitted: _search,
                decoration: InputDecoration(
                  hintText: 'Try "paracetmol", "dolo", "pan 40", "telma"...',
                  prefixIcon: const Icon(Icons.search_rounded),
                  suffixIcon: _searchCtrl.text.isNotEmpty
                      ? IconButton(
                          icon: const Icon(Icons.clear_rounded),
                          onPressed: () {
                            _searchCtrl.clear();
                            _search('');
                          },
                        )
                      : null,
                ),
              ),
            ),
            const SizedBox(width: 8),
            FilledButton(
              onPressed: _loading ? null : () => _search(_searchCtrl.text),
              style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal),
              child: const Text('Go'),
            ),
          ],
        ),
        if (_loading) const Padding(padding: EdgeInsets.only(top: 10), child: LinearProgressIndicator()),
        if (_autoCorrectedTo != null) ...[
          const SizedBox(height: 10),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            decoration: BoxDecoration(
              color: SwasthyaTheme.accentCyan.withValues(alpha: 0.14),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Row(
              children: [
                const Icon(Icons.auto_fix_high_rounded, size: 17, color: SwasthyaTheme.primaryTeal),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    'Showing closest match for "$_autoCorrectedTo"',
                    style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 12.5),
                  ),
                ),
              ],
            ),
          ),
        ],
        if (_didYouMean.length > 1) ...[
          const SizedBox(height: 8),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: _didYouMean
                .map((d) => ActionChip(
                      label: Text('Did you mean: $d', style: const TextStyle(fontSize: 11.5)),
                      onPressed: () {
                        _searchCtrl.text = d;
                        _search(d);
                      },
                    ))
                .toList(),
          ),
        ],
        if (_error != null) ...[
          const SizedBox(height: 12),
          Text(_error!, style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
        ],
        const SizedBox(height: 12),
        ..._matches.map((med) {
          final brands = _strList(med['brandNames']);
          final rx = med['prescriptionRequired'] == true;
          return Card(
            margin: const EdgeInsets.only(bottom: 10),
            child: ListTile(
              onTap: () => _openDetail(med),
              leading: CircleAvatar(
                backgroundColor: SwasthyaTheme.primaryTeal.withValues(alpha: 0.14),
                child: const Icon(Icons.medication_rounded, color: SwasthyaTheme.primaryTeal),
              ),
              title: Text((med['genericName'] ?? '').toString(), style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14.5)),
              subtitle: Text('${med['drugClass'] ?? ''}\nBrands: ${brands.take(4).join(", ")}', maxLines: 2, overflow: TextOverflow.ellipsis),
              isThreeLine: true,
              trailing: Chip(
                label: Text(rx ? 'Rx' : 'OTC', style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w800, color: rx ? SwasthyaTheme.emergencyRed : SwasthyaTheme.primaryTeal)),
              ),
            ),
          );
        }),
        if (_similar.isNotEmpty) ...[
          const SizedBox(height: 10),
          const Text('Similar Same-Class Alternatives', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
          const SizedBox(height: 8),
          ..._similar.map(
            (med) => Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                onTap: () => _openDetail(med),
                leading: const Icon(Icons.compare_arrows_rounded, color: Color(0xFF0284C7)),
                title: Text((med['genericName'] ?? '').toString(), style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                subtitle: Text(_strList(med['brandNames']).take(3).join(', ')),
              ),
            ),
          ),
        ],
        if (_fdaDrugs.isNotEmpty) ...[
          const SizedBox(height: 12),
          const Text('Live OpenFDA Label References', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
          const SizedBox(height: 8),
          ..._fdaDrugs.map(
            (d) => Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('${d['name'] ?? ''} (${d['genericName'] ?? ''})', style: const TextStyle(fontWeight: FontWeight.w800)),
                    if ((d['purpose'] ?? '').toString().isNotEmpty) ...[
                      const SizedBox(height: 4),
                      Text('${d['purpose']}', style: const TextStyle(fontSize: 12.5)),
                    ],
                    if ((d['warnings'] ?? '').toString().isNotEmpty) ...[
                      const SizedBox(height: 6),
                      Text('Warnings: ${d['warnings']}', style: const TextStyle(fontSize: 11.8, color: SwasthyaTheme.emergencyRed)),
                    ],
                  ],
                ),
              ),
            ),
          ),
        ],
      ],
    );
  }
}
