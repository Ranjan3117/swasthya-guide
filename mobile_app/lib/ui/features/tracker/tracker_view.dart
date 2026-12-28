import 'package:material_ui/material_ui.dart';
import '../../../domain/models/health_models.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/health_rings.dart';
import '../../core/theme.dart';

class TrackerView extends StatelessWidget {
  const TrackerView({super.key, required this.controller});

  final AppController controller;

  void _showAddOrEditModal(BuildContext context, [HealthLogItem? existing]) {
    final l10n = AppLocalizations.of(context)!;
    final valueCtrl = TextEditingController(text: existing?.value ?? '');
    final noteCtrl = TextEditingController(text: existing?.note ?? '');
    var selectedType = existing?.type ?? 'blood_sugar';

    const typeMeta = {
      'blood_pressure': ('Blood Pressure', 'mmHg'),
      'blood_sugar': ('Blood Sugar', 'mg/dL'),
      'heart_rate': ('Heart Rate', 'bpm'),
      'weight': ('Weight', 'kg'),
      'temperature': ('Temperature', '°F'),
      'water': ('Water Intake', 'glasses'),
      'symptom': ('Symptom', ''),
      'medication': ('Medication', 'dose'),
    };

    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModalState) => Padding(
          padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(existing == null ? l10n.addLog : 'Edit Health Log', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
              const SizedBox(height: 14),
              if (existing == null) ...[
                DropdownButtonFormField<String>(
                  initialValue: selectedType,
                  items: typeMeta.entries
                      .map((e) => DropdownMenuItem(value: e.key, child: Text(e.value.$1)))
                      .toList(),
                  onChanged: (v) {
                    if (v != null) setModalState(() => selectedType = v);
                  },
                ),
                const SizedBox(height: 12),
              ],
              TextField(
                controller: valueCtrl,
                decoration: InputDecoration(
                  labelText: 'Value (${typeMeta[selectedType]?.$2 ?? existing?.unit ?? ''})',
                  hintText: selectedType == 'blood_pressure' ? '120/80' : '105',
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: noteCtrl,
                decoration: const InputDecoration(labelText: 'Note (optional)'),
              ),
              const SizedBox(height: 16),
              FilledButton(
                style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal),
                onPressed: () async {
                  if (valueCtrl.text.trim().isEmpty) return;
                  if (existing == null) {
                    await controller.addLog(
                      type: selectedType,
                      value: valueCtrl.text.trim(),
                      unit: typeMeta[selectedType]?.$2 ?? '',
                      note: noteCtrl.text.trim(),
                    );
                  } else {
                    await controller.updateLog(
                      id: existing.id,
                      value: valueCtrl.text.trim(),
                      note: noteCtrl.text.trim(),
                    );
                  }
                  if (ctx.mounted) Navigator.pop(ctx);
                },
                child: Text(l10n.save),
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
    final logs = controller.logs;

    return Stack(
      children: [
        if (logs.isEmpty)
          Center(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(Icons.monitor_heart_rounded, size: 54, color: SwasthyaTheme.primaryTeal.withValues(alpha: 0.6)),
                  const SizedBox(height: 12),
                  Text(l10n.addLog, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
                  const SizedBox(height: 6),
                  const Text('Track BP, blood sugar, heart rate, temperature, symptoms, and medicines (Add / Edit / Delete).', textAlign: TextAlign.center),
                ],
              ),
            ),
          )
        else
          Builder(
            builder: (_) {
              final numericLogs = logs
                  .map((l) => (l, double.tryParse(l.value)))
                  .where((pair) => pair.$2 != null)
                  .toList()
                  .reversed
                  .toList();
              final sparkValues = numericLogs.map((p) => p.$2!).toList();
              final sparkTitle = numericLogs.isNotEmpty
                  ? numericLogs.last.$1.type.replaceAll('_', ' ').toUpperCase()
                  : '';
              final sparkUnit = numericLogs.isNotEmpty ? numericLogs.last.$1.unit : '';

              return ListView(
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 90),
                children: [
                  if (sparkValues.isNotEmpty)
                    TrendSparklineCard(
                      title: 'Latest Trend • $sparkTitle',
                      values: sparkValues,
                      unit: sparkUnit,
                    ),
                  ...logs.map(
                    (log) => Card(
                      margin: const EdgeInsets.only(bottom: 10),
                      child: ListTile(
                        leading: const CircleAvatar(
                          backgroundColor: Color(0x1F0D9488),
                          child: Icon(Icons.favorite_outline_rounded, color: SwasthyaTheme.primaryTeal),
                        ),
                        title: Text(
                          '${log.value} ${log.unit}'.trim(),
                          style: const TextStyle(fontWeight: FontWeight.w800),
                        ),
                        subtitle: Text('${log.type.replaceAll('_', ' ').toUpperCase()}${log.note.isNotEmpty ? ' • ${log.note}' : ''}'),
                        trailing: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            IconButton(icon: const Icon(Icons.edit_rounded, size: 18), onPressed: () => _showAddOrEditModal(context, log)),
                            IconButton(icon: const Icon(Icons.delete_outline_rounded, size: 18, color: SwasthyaTheme.emergencyRed), onPressed: () => controller.deleteLog(log.id)),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              );
            },
          ),
        Positioned(
          right: 18,
          bottom: 18,
          child: FloatingActionButton.extended(
            onPressed: () => _showAddOrEditModal(context),
            backgroundColor: SwasthyaTheme.primaryTeal,
            foregroundColor: Colors.white,
            icon: const Icon(Icons.add_rounded),
            label: Text(l10n.addLog),
          ),
        ),
      ],
    );
  }
}
