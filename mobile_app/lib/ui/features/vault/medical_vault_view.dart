import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import '../../core/app_controller.dart';
import '../../core/theme.dart';
import '../tracker/tracker_view.dart';

class MedicalVaultView extends StatefulWidget {
  const MedicalVaultView({super.key, required this.controller});

  final AppController controller;

  @override
  State<MedicalVaultView> createState() => _MedicalVaultViewState();
}

class _MedicalVaultViewState extends State<MedicalVaultView> {
  int _subTab = 0; // 0=History, 1=Tracker, 2=Reminders
  String _phaseFilter = 'all';
  List<Map<String, dynamic>> _history = [];
  List<Map<String, dynamic>> _reminders = [];

  @override
  void initState() {
    super.initState();
    _loadAll();
  }

  Future<void> _loadAll() async {
    if (widget.controller.user == null) return;
    try {
      final hRes = await widget.controller.api.get('/api/mentor/history');
      final rRes = await widget.controller.api.get('/api/mentor/reminders');
      if (mounted) {
        setState(() {
          _history = hRes['items'] is List ? (hRes['items'] as List).whereType<Map<String, dynamic>>().toList() : [];
          _reminders = rRes['reminders'] is List ? (rRes['reminders'] as List).whereType<Map<String, dynamic>>().toList() : [];
        });
      }
    } catch (_) {}
  }

  void _openHistoryModal([Map<String, dynamic>? existing]) {
    final titleCtrl = TextEditingController(text: (existing?['title'] ?? '').toString());
    final docCtrl = TextEditingController(text: (existing?['doctorName'] ?? '').toString());
    final medCtrl = TextEditingController(text: (existing?['medicines'] ?? '').toString());
    final noteCtrl = TextEditingController(text: (existing?['notes'] ?? '').toString());
    var category = (existing?['category'] ?? 'condition').toString();
    var phase = (existing?['phase'] ?? 'present').toString();
    var status = (existing?['status'] ?? 'active').toString();

    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModal) => Padding(
          padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 20),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(existing == null ? 'Add Medical Record' : 'Edit Medical Record', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
                const SizedBox(height: 12),
                TextField(controller: titleCtrl, decoration: const InputDecoration(labelText: 'Condition / Allergy / Lab Name')),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: category,
                        decoration: const InputDecoration(labelText: 'Category'),
                        items: const [
                          DropdownMenuItem(value: 'condition', child: Text('Condition')),
                          DropdownMenuItem(value: 'allergy', child: Text('Allergy')),
                          DropdownMenuItem(value: 'surgery', child: Text('Surgery')),
                          DropdownMenuItem(value: 'lab_report', child: Text('Lab Report')),
                          DropdownMenuItem(value: 'family_history', child: Text('Family History')),
                          DropdownMenuItem(value: 'vaccination', child: Text('Vaccination')),
                          DropdownMenuItem(value: 'prescription', child: Text('Prescription')),
                        ],
                        onChanged: (v) { if (v != null) setModal(() => category = v); },
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: phase,
                        decoration: const InputDecoration(labelText: 'Phase'),
                        items: const [
                          DropdownMenuItem(value: 'pre', child: Text('PRE (Prevention)')),
                          DropdownMenuItem(value: 'present', child: Text('PRESENT (Active)')),
                          DropdownMenuItem(value: 'post', child: Text('POST (Recovery)')),
                        ],
                        onChanged: (v) { if (v != null) setModal(() => phase = v); },
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                DropdownButtonFormField<String>(
                  initialValue: status,
                  decoration: const InputDecoration(labelText: 'Status'),
                  items: const [
                    DropdownMenuItem(value: 'active', child: Text('Active')),
                    DropdownMenuItem(value: 'monitoring', child: Text('Monitoring')),
                    DropdownMenuItem(value: 'resolved', child: Text('Resolved')),
                  ],
                  onChanged: (v) { if (v != null) setModal(() => status = v); },
                ),
                const SizedBox(height: 10),
                TextField(controller: docCtrl, decoration: const InputDecoration(labelText: 'Doctor / Hospital (optional)')),
                const SizedBox(height: 10),
                TextField(controller: medCtrl, decoration: const InputDecoration(labelText: 'Medicines (optional)')),
                const SizedBox(height: 10),
                TextField(controller: noteCtrl, maxLines: 2, decoration: const InputDecoration(labelText: 'Notes / Lab values')),
                const SizedBox(height: 14),
                FilledButton(
                  style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal),
                  onPressed: () async {
                    if (titleCtrl.text.trim().isEmpty) return;
                    if (widget.controller.user == null) {
                      if (ctx.mounted) {
                        Navigator.pop(ctx);
                        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Sign in to sync your personal medical vault.')));
                      }
                      return;
                    }
                    final body = {
                      'title': titleCtrl.text.trim(),
                      'category': category,
                      'phase': phase,
                      'status': status,
                      'doctorName': docCtrl.text.trim(),
                      'medicines': medCtrl.text.trim(),
                      'notes': noteCtrl.text.trim(),
                    };
                    if (existing == null) {
                      await widget.controller.api.post('/api/mentor/history', body);
                    } else {
                      await widget.controller.api.patch('/api/mentor/history/${existing['id']}', body);
                    }
                    if (ctx.mounted) Navigator.pop(ctx);
                    await _loadAll();
                  },
                  child: Text(existing == null ? 'Save Record' : 'Update Record'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Future<void> _deleteHistory(String id) async {
    await widget.controller.api.delete('/api/mentor/history/$id');
    await _loadAll();
  }

  void _openReminderModal([Map<String, dynamic>? existing]) {
    final titleCtrl = TextEditingController(text: (existing?['title'] ?? '').toString());
    final timeCtrl = TextEditingController(text: (existing?['time'] ?? '08:00').toString());
    final noteCtrl = TextEditingController(text: (existing?['note'] ?? '').toString());
    var category = (existing?['category'] ?? 'medication').toString();

    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModal) => Padding(
          padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(existing == null ? 'Add Reminder' : 'Edit Reminder', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
              const SizedBox(height: 12),
              TextField(controller: titleCtrl, decoration: const InputDecoration(labelText: 'Title (e.g. Morning BP Pill)')),
              const SizedBox(height: 10),
              Row(
                children: [
                  Expanded(child: TextField(controller: timeCtrl, decoration: const InputDecoration(labelText: 'Time (HH:MM)'))),
                  const SizedBox(width: 8),
                  Expanded(
                    child: DropdownButtonFormField<String>(
                      initialValue: category,
                      decoration: const InputDecoration(labelText: 'Type'),
                      items: const [
                        DropdownMenuItem(value: 'medication', child: Text('Medication')),
                        DropdownMenuItem(value: 'checkup', child: Text('Checkup')),
                        DropdownMenuItem(value: 'hydration', child: Text('Water')),
                        DropdownMenuItem(value: 'exercise', child: Text('Exercise')),
                        DropdownMenuItem(value: 'diet', child: Text('Diet')),
                      ],
                      onChanged: (v) { if (v != null) setModal(() => category = v); },
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              TextField(controller: noteCtrl, decoration: const InputDecoration(labelText: 'Note (optional)')),
              const SizedBox(height: 14),
              FilledButton(
                style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal),
                onPressed: () async {
                  if (titleCtrl.text.trim().isEmpty || widget.controller.user == null) return;
                  final body = {
                    'title': titleCtrl.text.trim(),
                    'time': timeCtrl.text.trim(),
                    'category': category,
                    'note': noteCtrl.text.trim(),
                  };
                  if (existing == null) {
                    await widget.controller.api.post('/api/mentor/reminders', body);
                  } else {
                    await widget.controller.api.patch('/api/mentor/reminders/${existing['id']}', body);
                  }
                  if (ctx.mounted) Navigator.pop(ctx);
                  await _loadAll();
                },
                child: const Text('Save Reminder'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _copyDoctorSummary() async {
    if (widget.controller.user == null) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Sign in to export your Doctor Visit Report.')));
      return;
    }
    try {
      final s = await widget.controller.api.get('/api/mentor/doctor-summary');
      final hist = (s['history'] as List?)?.whereType<Map<String, dynamic>>().toList() ?? [];
      final logs = (s['recentLogs'] as List?)?.whereType<Map<String, dynamic>>().toList() ?? [];
      final buf = StringBuffer()
        ..writeln('=== SwasthyaGuide Pre-Doctor Visit Report ===')
        ..writeln('Patient: ${s['patientName']} | Wellness Score: ${s['overallWellnessScore']}/100')
        ..writeln('Records: PRE=${s['counts']['pre']} NOW=${s['counts']['present']} POST=${s['counts']['post']}')
        ..writeln('\nMedical History:');
      for (final h in hist) {
        buf.writeln('- [${h['phase'].toString().toUpperCase()}] ${h['title']} (${h['category']}) ${h['medicines'].toString().isNotEmpty ? "• Meds: ${h['medicines']}" : ""}');
      }
      buf.writeln('\nRecent Vitals:');
      for (final l in logs) {
        buf.writeln('- ${l['type']}: ${l['value']} ${l['unit']}');
      }
      await Clipboard.setData(ClipboardData(text: buf.toString()));
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Doctor Visit Report copied! Share via WhatsApp/Print.')));
      }
    } catch (e) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
    }
  }

  Color _phaseColor(String phase) => phase == 'pre'
      ? const Color(0xFF0284C7)
      : phase == 'post'
          ? const Color(0xFF8B5CF6)
          : SwasthyaTheme.primaryTeal;

  @override
  Widget build(BuildContext context) {
    final filtered = _history.where((h) => _phaseFilter == 'all' || h['phase'] == _phaseFilter).toList();

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 10, 16, 4),
          child: SegmentedButton<int>(
            segments: const [
              ButtonSegment(value: 0, icon: Icon(Icons.folder_shared_rounded, size: 16), label: Text('History')),
              ButtonSegment(value: 1, icon: Icon(Icons.monitor_heart_rounded, size: 16), label: Text('Tracker')),
              ButtonSegment(value: 2, icon: Icon(Icons.alarm_rounded, size: 16), label: Text('Reminders')),
            ],
            selected: {_subTab},
            onSelectionChanged: (s) => setState(() => _subTab = s.first),
          ),
        ),
        Expanded(
          child: _subTab == 1
              ? TrackerView(controller: widget.controller)
              : _subTab == 0
                  ? Stack(
                      children: [
                        ListView(
                          padding: const EdgeInsets.fromLTRB(16, 10, 16, 92),
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Wrap(
                                  spacing: 6,
                                  children: ['all', 'pre', 'present', 'post']
                                      .map((p) => ChoiceChip(
                                            label: Text(p.toUpperCase(), style: const TextStyle(fontSize: 10.5)),
                                            selected: _phaseFilter == p,
                                            onSelected: (_) => setState(() => _phaseFilter = p),
                                          ))
                                      .toList(),
                                ),
                                IconButton.filledTonal(
                                  tooltip: 'Copy Doctor Report',
                                  onPressed: _copyDoctorSummary,
                                  icon: const Icon(Icons.description_rounded, size: 18),
                                ),
                              ],
                            ),
                            const SizedBox(height: 10),
                            if (filtered.isEmpty)
                              const Card(
                                child: Padding(
                                  padding: EdgeInsets.all(20),
                                  child: Text(
                                    'Your personal cloud-saved medical vault.\nTap "+ Add Record" to save conditions, allergies, labs, prescriptions & surgeries (Add / Edit / Delete).',
                                    textAlign: TextAlign.center,
                                    style: TextStyle(height: 1.45),
                                  ),
                                ),
                              )
                            else
                              ...filtered.map((h) {
                                final phase = (h['phase'] ?? 'present').toString();
                                final pc = _phaseColor(phase);
                                return Card(
                                  margin: const EdgeInsets.only(bottom: 10),
                                  child: ListTile(
                                    leading: CircleAvatar(
                                      backgroundColor: pc.withValues(alpha: 0.14),
                                      child: Text(phase == 'pre' ? 'PRE' : phase == 'post' ? 'PST' : 'NOW', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w900, color: pc)),
                                    ),
                                    title: Text((h['title'] ?? '').toString(), style: const TextStyle(fontWeight: FontWeight.w800)),
                                    subtitle: Text(
                                      '${h['category'].toString().toUpperCase()} • ${h['status']}'
                                      '${(h['medicines'] ?? '').toString().isNotEmpty ? '\nMeds: ${h['medicines']}' : ''}'
                                      '${(h['notes'] ?? '').toString().isNotEmpty ? '\n${h['notes']}' : ''}',
                                    ),
                                    isThreeLine: true,
                                    trailing: Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        IconButton(icon: const Icon(Icons.edit_rounded, size: 18), onPressed: () => _openHistoryModal(h)),
                                        IconButton(icon: const Icon(Icons.delete_outline_rounded, size: 18, color: SwasthyaTheme.emergencyRed), onPressed: () => _deleteHistory(h['id'].toString())),
                                      ],
                                    ),
                                  ),
                                );
                              }),
                          ],
                        ),
                        Positioned(
                          right: 18,
                          bottom: 18,
                          child: FloatingActionButton.extended(
                            backgroundColor: SwasthyaTheme.primaryTeal,
                            foregroundColor: Colors.white,
                            onPressed: () => _openHistoryModal(),
                            icon: const Icon(Icons.add_rounded),
                            label: const Text('Add Record'),
                          ),
                        ),
                      ],
                    )
                  : Stack(
                      children: [
                        ListView(
                          padding: const EdgeInsets.fromLTRB(16, 12, 16, 92),
                          children: [
                            if (_reminders.isEmpty)
                              const Card(
                                child: Padding(
                                  padding: EdgeInsets.all(20),
                                  child: Text('No reminders yet. Add medication, hydration, exercise, or checkup reminders.', textAlign: TextAlign.center),
                                ),
                              )
                            else
                              ..._reminders.map(
                                (r) => Card(
                                  margin: const EdgeInsets.only(bottom: 10),
                                  child: ListTile(
                                    leading: CircleAvatar(
                                      backgroundColor: SwasthyaTheme.primaryTeal.withValues(alpha: 0.14),
                                      child: const Icon(Icons.alarm_rounded, color: SwasthyaTheme.primaryTeal),
                                    ),
                                    title: Text((r['title'] ?? '').toString(), style: const TextStyle(fontWeight: FontWeight.w800)),
                                    subtitle: Text('${r['time']} • ${r['category'].toString().toUpperCase()}'),
                                    trailing: Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        Switch(
                                          value: r['enabled'] == true,
                                          onChanged: (v) async {
                                            await widget.controller.api.patch('/api/mentor/reminders/${r['id']}', {'enabled': v});
                                            await _loadAll();
                                          },
                                        ),
                                        IconButton(
                                          icon: const Icon(Icons.delete_outline_rounded, size: 18, color: SwasthyaTheme.emergencyRed),
                                          onPressed: () async {
                                            await widget.controller.api.delete('/api/mentor/reminders/${r['id']}');
                                            await _loadAll();
                                          },
                                        ),
                                      ],
                                    ),
                                    onTap: () => _openReminderModal(r),
                                  ),
                                ),
                              ),
                          ],
                        ),
                        Positioned(
                          right: 18,
                          bottom: 18,
                          child: FloatingActionButton.extended(
                            backgroundColor: SwasthyaTheme.primaryTeal,
                            foregroundColor: Colors.white,
                            onPressed: () => _openReminderModal(),
                            icon: const Icon(Icons.add_alarm_rounded),
                            label: const Text('Add Reminder'),
                          ),
                        ),
                      ],
                    ),
        ),
      ],
    );
  }
}
