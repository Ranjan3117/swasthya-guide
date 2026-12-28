import 'package:material_ui/material_ui.dart';
import '../../../l10n/app_localizations.dart';
import '../../core/app_controller.dart';
import '../../core/theme.dart';

class AiCompanionView extends StatefulWidget {
  const AiCompanionView({super.key, required this.controller});

  final AppController controller;

  @override
  State<AiCompanionView> createState() => _AiCompanionViewState();
}

class _AiCompanionViewState extends State<AiCompanionView> {
  final _inputCtrl = TextEditingController();
  String _mode = 'simple';

  @override
  void dispose() {
    _inputCtrl.dispose();
    super.dispose();
  }

  Future<void> _send([String? preset]) async {
    final text = preset ?? _inputCtrl.text;
    if (text.trim().isEmpty) return;
    _inputCtrl.clear();
    await widget.controller.askAi(question: text, mode: _mode);
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final ctrl = widget.controller;
    final ent = ctrl.entitlement;

    final prompts = ctrl.localeCode == 'hi'
        ? ['दांत दर्द और कैविटी से बचाव', 'आंख लाल होने पर क्या करें?', 'टाइप 2 मधुमेह के लक्षण']
        : ctrl.localeCode == 'gu'
            ? ['દાંતના દુખાવામાં શું કરવું?', 'આંખ લાલ થાય તો ઉપાય', 'હાઈ બ્લડ પ્રેશર બચાવ']
            : ['How to prevent tooth cavities?', 'Pink eye home care safety', 'Early signs of Type 2 Diabetes'];

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: Row(
            children: [
              Expanded(
                child: SegmentedButton<String>(
                  segments: [
                    ButtonSegment(value: 'simple', label: Text(l10n.simpleMode)),
                    ButtonSegment(value: 'deep', label: Text(l10n.deepMode)),
                  ],
                  selected: {_mode},
                  onSelectionChanged: (set) => setState(() => _mode = set.first),
                ),
              ),
              const SizedBox(width: 10),
              Chip(
                label: Text(
                  ent.tier == 'owner' ? '∞' : '${ent.aiUsedToday}/${ent.aiDailyLimit}',
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: ctrl.messages.isEmpty
              ? ListView(
                  padding: const EdgeInsets.all(20),
                  children: [
                    const SizedBox(height: 24),
                    Center(
                      child: Container(
                        padding: const EdgeInsets.all(18),
                        decoration: BoxDecoration(
                          color: SwasthyaTheme.primaryTeal.withValues(alpha: 0.12),
                          shape: BoxShape.circle,
                        ),
                        child: const Icon(Icons.auto_awesome_rounded, size: 38, color: SwasthyaTheme.primaryTeal),
                      ),
                    ),
                    const SizedBox(height: 16),
                    Text(
                      l10n.appTitle,
                      textAlign: TextAlign.center,
                      style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      l10n.medicalDisclaimer,
                      textAlign: TextAlign.center,
                      style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant, fontSize: 13),
                    ),
                    const SizedBox(height: 20),
                    ...prompts.map(
                      (p) => Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: ActionChip(
                          avatar: const Icon(Icons.bolt_rounded, size: 16, color: SwasthyaTheme.primaryTeal),
                          label: Text(p),
                          onPressed: () => _send(p),
                        ),
                      ),
                    ),
                  ],
                )
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: ctrl.messages.length,
                  itemBuilder: (_, idx) {
                    final msg = ctrl.messages[idx];
                    return Align(
                      alignment: msg.isUser ? Alignment.centerRight : Alignment.centerLeft,
                      child: Container(
                        margin: const EdgeInsets.only(bottom: 10),
                        padding: const EdgeInsets.all(14),
                        constraints: const BoxConstraints(maxWidth: 320),
                        decoration: BoxDecoration(
                          color: msg.isUser
                              ? SwasthyaTheme.primaryTeal
                              : msg.isEmergency
                                  ? SwasthyaTheme.emergencyRed.withValues(alpha: 0.12)
                                  : Theme.of(context).cardTheme.color,
                          borderRadius: BorderRadius.circular(18),
                          border: msg.isEmergency
                              ? Border.all(color: SwasthyaTheme.emergencyRed, width: 1.5)
                              : null,
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              msg.text,
                              style: TextStyle(
                                color: msg.isUser ? Colors.white : null,
                                fontSize: 14,
                                height: 1.4,
                              ),
                            ),
                            if (msg.disclaimer.isNotEmpty && !msg.isUser) ...[
                              const SizedBox(height: 8),
                              Text(
                                msg.disclaimer,
                                style: TextStyle(
                                  fontSize: 10.5,
                                  color: Theme.of(context).colorScheme.onSurfaceVariant,
                                ),
                              ),
                            ],
                          ],
                        ),
                      ),
                    );
                  },
                ),
        ),
        if (ctrl.isBusy) const LinearProgressIndicator(minHeight: 2),
        SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(12, 8, 12, 12),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _inputCtrl,
                    textInputAction: TextInputAction.send,
                    onSubmitted: (_) => _send(),
                    decoration: InputDecoration(
                      hintText: l10n.aiInputHint,
                      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                IconButton.filled(
                  onPressed: ctrl.isBusy ? null : _send,
                  icon: const Icon(Icons.send_rounded),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
