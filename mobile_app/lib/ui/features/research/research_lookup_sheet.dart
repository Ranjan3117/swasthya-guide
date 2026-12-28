import 'package:material_ui/material_ui.dart';
import '../../core/app_controller.dart';
import '../../core/theme.dart';

void showResearchLookupSheet(BuildContext context, AppController controller) {
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
    ),
    builder: (ctx) => _ResearchLookupBody(controller: controller),
  );
}

class _ResearchLookupBody extends StatefulWidget {
  const _ResearchLookupBody({required this.controller});
  final AppController controller;

  @override
  State<_ResearchLookupBody> createState() => _ResearchLookupBodyState();
}

class _ResearchLookupBodyState extends State<_ResearchLookupBody> {
  final _queryCtrl = TextEditingController();
  bool _isDrugMode = false;
  bool _loading = false;
  String? _error;
  List<Map<String, dynamic>> _results = [];

  @override
  void dispose() {
    _queryCtrl.dispose();
    super.dispose();
  }

  Future<void> _search() async {
    final q = _queryCtrl.text.trim();
    if (q.length < 2) return;
    setState(() {
      _loading = true;
      _error = null;
      _results = [];
    });

    try {
      final path = _isDrugMode
          ? '/api/research/drug?name=${Uri.encodeQueryComponent(q)}'
          : '/api/research/pubmed?q=${Uri.encodeQueryComponent(q)}&limit=5';
      final res = await widget.controller.api.get(path);
      final raw = _isDrugMode ? res['drugs'] : res['articles'];
      if (raw is List) {
        _results = raw.whereType<Map<String, dynamic>>().toList();
      }
      if (_results.isEmpty) {
        _error = 'No live results found for "$q".';
      }
    } catch (e) {
      _error = 'Connect to your backend server to query live PubMed / OpenFDA records.';
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(context).viewInsets.bottom + 20),
      child: SizedBox(
        height: 520,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              'Live Research & Medicine Reference',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 10),
            SegmentedButton<bool>(
              segments: const [
                ButtonSegment(value: false, icon: Icon(Icons.menu_book_rounded), label: Text('PubMed')),
                ButtonSegment(value: true, icon: Icon(Icons.medication_rounded), label: Text('OpenFDA Drug')),
              ],
              selected: {_isDrugMode},
              onSelectionChanged: (s) => setState(() {
                _isDrugMode = s.first;
                _results = [];
                _error = null;
              }),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _queryCtrl,
                    onSubmitted: (_) => _search(),
                    decoration: InputDecoration(
                      hintText: _isDrugMode ? 'e.g. Metformin, Paracetamol' : 'e.g. Diabetes prevention, Dengue',
                      prefixIcon: const Icon(Icons.search_rounded),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                FilledButton(
                  onPressed: _loading ? null : _search,
                  style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal),
                  child: const Text('Go'),
                ),
              ],
            ),
            const SizedBox(height: 12),
            if (_loading) const LinearProgressIndicator(),
            if (_error != null)
              Padding(
                padding: const EdgeInsets.all(10),
                child: Text(_error!, style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
              ),
            Expanded(
              child: ListView.builder(
                itemCount: _results.length,
                itemBuilder: (_, idx) {
                  final item = _results[idx];
                  if (_isDrugMode) {
                    return Card(
                      margin: const EdgeInsets.only(bottom: 10),
                      child: Padding(
                        padding: const EdgeInsets.all(14),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              '${item['name'] ?? ''} (${item['genericName'] ?? ''})',
                              style: const TextStyle(fontWeight: FontWeight.w800),
                            ),
                            if ((item['purpose'] ?? '').toString().isNotEmpty) ...[
                              const SizedBox(height: 6),
                              Text('Purpose: ${item['purpose']}', style: const TextStyle(fontSize: 12.5)),
                            ],
                            if ((item['warnings'] ?? '').toString().isNotEmpty) ...[
                              const SizedBox(height: 6),
                              Text(
                                'Warnings: ${item['warnings']}',
                                style: const TextStyle(fontSize: 12, color: SwasthyaTheme.emergencyRed),
                              ),
                            ],
                          ],
                        ),
                      ),
                    );
                  }
                  return Card(
                    margin: const EdgeInsets.only(bottom: 10),
                    child: ListTile(
                      leading: const Icon(Icons.science_rounded, color: SwasthyaTheme.primaryTeal),
                      title: Text((item['title'] ?? '').toString(), style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13.5)),
                      subtitle: Text('${item['journal'] ?? 'PubMed'} • ${item['year'] ?? ''} • PMID ${item['pmid'] ?? ''}'),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
