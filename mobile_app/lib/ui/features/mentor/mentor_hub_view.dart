import 'package:material_ui/material_ui.dart';
import '../../core/app_controller.dart';
import '../../core/infographics.dart';
import '../../core/theme.dart';
import '../ai_companion/ai_companion_view.dart';

class MentorHubView extends StatefulWidget {
  const MentorHubView({super.key, required this.controller, this.initialTab = 0});

  final AppController controller;
  final int initialTab;

  @override
  State<MentorHubView> createState() => _MentorHubViewState();
}

class _MentorHubViewState extends State<MentorHubView> {
  late int _subTab;

  // Habit mapper state
  double _sleepHours = 7;
  double _exerciseMin = 120;
  double _waterGlasses = 7;
  double _screenHours = 5;
  double _brushing = 2;
  String _sugar = 'moderate';
  String _salt = 'moderate';
  String _stress = 'moderate';
  String _alcohol = 'none';
  String _sun = 'moderate';
  bool _smoking = false;
  bool _habitLoading = false;
  Map<String, dynamic>? _habitAnalysis;

  // Dietitian state
  String _goal = 'wellness';
  String _preference = 'veg';
  String _sex = 'male';
  String _activity = 'light';
  final _ageCtrl = TextEditingController(text: '30');
  final _weightCtrl = TextEditingController(text: '68');
  final _heightCtrl = TextEditingController(text: '168');
  final _allergyCtrl = TextEditingController();
  bool _dietLoading = false;
  List<Map<String, dynamic>> _dietPlans = [];

  @override
  void initState() {
    super.initState();
    _subTab = widget.initialTab;
    _loadHabits();
    _loadDietPlans();
  }

  @override
  void dispose() {
    _ageCtrl.dispose();
    _weightCtrl.dispose();
    _heightCtrl.dispose();
    _allergyCtrl.dispose();
    super.dispose();
  }

  Future<void> _loadHabits() async {
    if (widget.controller.user == null) {
      setState(() => _habitAnalysis = _localRiskCalc());
      return;
    }
    try {
      final res = await widget.controller.api.get('/api/mentor/habits');
      final p = res['profile'] as Map<String, dynamic>?;
      if (p != null && mounted) {
        setState(() {
          _sleepHours = (p['sleepHours'] as num?)?.toDouble() ?? 7;
          _exerciseMin = (p['exerciseMinutesPerWeek'] as num?)?.toDouble() ?? 120;
          _waterGlasses = (p['waterGlassesPerDay'] as num?)?.toDouble() ?? 7;
          _screenHours = (p['screenHoursPerDay'] as num?)?.toDouble() ?? 5;
          _brushing = (p['brushingPerDay'] as num?)?.toDouble() ?? 2;
          _sugar = (p['sugarIntake'] as String?) ?? 'moderate';
          _salt = (p['saltIntake'] as String?) ?? 'moderate';
          _stress = (p['stressLevel'] as String?) ?? 'moderate';
          _alcohol = (p['alcohol'] as String?) ?? 'none';
          _sun = (p['sunExposure'] as String?) ?? 'moderate';
          _smoking = (p['smoking'] as bool?) ?? false;
          _habitAnalysis = res['analysis'] as Map<String, dynamic>?;
        });
      }
    } catch (_) {
      if (mounted) setState(() => _habitAnalysis = _localRiskCalc());
    }
  }

  Map<String, dynamic> _localRiskCalc() {
    int clamp(num n) => n.round().clamp(5, 95);
    final dm = clamp(14 + (_sugar == 'high' ? 28 : _sugar == 'moderate' ? 12 : 0) + (_exerciseMin < 60 ? 22 : _exerciseMin < 150 ? 10 : 0) + (_sleepHours < 6 ? 12 : 0));
    final cvd = clamp(12 + (_salt == 'high' ? 24 : _salt == 'moderate' ? 10 : 0) + (_smoking ? 30 : 0) + (_stress == 'high' ? 12 : 0));
    final dent = clamp(10 + (_brushing < 2 ? 32 : 0) + (_sugar == 'high' ? 24 : 0) + (_smoking ? 20 : 0));
    final eye = clamp(10 + (_screenHours >= 8 ? 44 : _screenHours >= 5 ? 24 : 0) + (_sleepHours < 6 ? 12 : 0));
    String lvl(int s) => s >= 60 ? 'elevated' : s >= 35 ? 'moderate' : 'low';
    final avg = (dm + cvd + dent + eye) / 4;
    return {
      'overallWellnessScore': (100 - avg * 0.85).round().clamp(15, 98),
      'risks': [
        {'title': 'Type 2 Diabetes Risk', 'score': dm, 'level': lvl(dm), 'drivers': ['Based on sugar, exercise & sleep'], 'precautions': ['Walk 150 min/week', 'Limit sugary drinks']},
        {'title': 'Heart & BP Risk', 'score': cvd, 'level': lvl(cvd), 'drivers': ['Based on salt, stress & smoking'], 'precautions': ['Keep salt <5g/day', 'Avoid tobacco']},
        {'title': 'Dental Cavity & Gum Risk', 'score': dent, 'level': lvl(dent), 'drivers': ['Based on brushing & sugar'], 'precautions': ['Brush twice daily with fluoride']},
        {'title': 'Digital Eye Strain', 'score': eye, 'level': lvl(eye), 'drivers': ['Based on daily screen hours'], 'precautions': ['Follow 20-20-20 screen break rule']},
      ],
    };
  }

  Future<void> _saveAndAnalyzeHabits() async {
    setState(() => _habitLoading = true);
    final payload = {
      'sleepHours': _sleepHours,
      'exerciseMinutesPerWeek': _exerciseMin,
      'waterGlassesPerDay': _waterGlasses,
      'sugarIntake': _sugar,
      'saltIntake': _salt,
      'screenHoursPerDay': _screenHours,
      'stressLevel': _stress,
      'brushingPerDay': _brushing.round(),
      'smoking': _smoking,
      'alcohol': _alcohol,
      'sunExposure': _sun,
    };

    try {
      if (widget.controller.user != null) {
        final res = await widget.controller.api.putJson('/api/mentor/habits', payload);
        setState(() => _habitAnalysis = res['analysis'] as Map<String, dynamic>?);
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Habits saved & risk analysis updated!')));
        }
      } else {
        setState(() => _habitAnalysis = _localRiskCalc());
      }
    } catch (e) {
      setState(() => _habitAnalysis = _localRiskCalc());
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Calculated offline: $e')));
      }
    } finally {
      if (mounted) setState(() => _habitLoading = false);
    }
  }

  Future<void> _loadDietPlans() async {
    if (widget.controller.user == null) return;
    try {
      final res = await widget.controller.api.get('/api/mentor/diet-plans');
      if (res['plans'] is List && mounted) {
        setState(() => _dietPlans = (res['plans'] as List).whereType<Map<String, dynamic>>().toList());
      }
    } catch (_) {}
  }

  Future<void> _generateDietPlan() async {
    if (widget.controller.user == null) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Please sign in to generate & save personalized diet charts.')));
      return;
    }
    setState(() => _dietLoading = true);
    try {
      final res = await widget.controller.api.post('/api/mentor/diet-plans', {
        'goal': _goal,
        'preference': _preference,
        'age': int.tryParse(_ageCtrl.text) ?? 30,
        'sex': _sex,
        'weightKg': double.tryParse(_weightCtrl.text) ?? 68,
        'heightCm': double.tryParse(_heightCtrl.text) ?? 168,
        'activityLevel': _activity,
        'allergies': _allergyCtrl.text.trim(),
      });
      final created = res['plan'] as Map<String, dynamic>;
      setState(() => _dietPlans = [created, ..._dietPlans]);
      if (mounted) _showDietDetail(created);
    } catch (e) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
    } finally {
      if (mounted) setState(() => _dietLoading = false);
    }
  }

  Future<void> _deleteDietPlan(String id) async {
    try {
      await widget.controller.api.delete('/api/mentor/diet-plans/$id');
      setState(() => _dietPlans.removeWhere((p) => p['id'] == id));
    } catch (_) {}
  }

  Future<void> _editDietTitle(Map<String, dynamic> plan) async {
    final ctrl = TextEditingController(text: (plan['title'] ?? '').toString());
    final saved = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Rename Diet Plan'),
        content: TextField(controller: ctrl, decoration: const InputDecoration(labelText: 'Plan Title')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Cancel')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Save')),
        ],
      ),
    );
    if (saved == true && ctrl.text.trim().isNotEmpty) {
      try {
        final res = await widget.controller.api.patch('/api/mentor/diet-plans/${plan['id']}', {'title': ctrl.text.trim()});
        final updated = res['plan'] as Map<String, dynamic>;
        setState(() {
          final idx = _dietPlans.indexWhere((p) => p['id'] == plan['id']);
          if (idx != -1) _dietPlans[idx] = updated;
        });
      } catch (_) {}
    }
    ctrl.dispose();
  }

  void _showDietDetail(Map<String, dynamic> plan) {
    final macros = (plan['macros'] as Map<String, dynamic>?) ?? {};
    final meals = plan['meals'] is List ? (plan['meals'] as List).whereType<Map<String, dynamic>>().toList() : const [];
    final enjoy = plan['enjoyFoods'] is List ? (plan['enjoyFoods'] as List).map((e) => e.toString()).toList() : const <String>[];
    final limit = plan['limitFoods'] is List ? (plan['limitFoods'] as List).map((e) => e.toString()).toList() : const <String>[];

    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      builder: (ctx) => DraggableScrollableSheet(
        expand: false,
        initialChildSize: 0.9,
        maxChildSize: 0.96,
        builder: (_, scrollCtrl) => ListView(
          controller: scrollCtrl,
          padding: const EdgeInsets.all(20),
          children: [
            Text((plan['title'] ?? 'Diet Chart').toString(), style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w900)),
            const SizedBox(height: 4),
            Text('BMI: ${plan['bmi']}  •  Fiber: ${macros['fiberG']}g  •  Water: ${macros['waterLiters']}L/day', style: TextStyle(color: Theme.of(ctx).colorScheme.onSurfaceVariant)),
            const SizedBox(height: 14),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: MacroDonutChart(
                  proteinG: (macros['proteinG'] as num?)?.toInt() ?? 0,
                  carbsG: (macros['carbsG'] as num?)?.toInt() ?? 0,
                  fatsG: (macros['fatsG'] as num?)?.toInt() ?? 0,
                  calories: (plan['dailyCalories'] as num?)?.toInt() ?? 1800,
                ),
              ),
            ),
            const SizedBox(height: 14),
            const Text('Daily Customized Meal Chart', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
            const SizedBox(height: 8),
            ...meals.map(
              (m) => Card(
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  leading: CircleAvatar(
                    backgroundColor: SwasthyaTheme.primaryTeal.withValues(alpha: 0.14),
                    child: const Icon(Icons.restaurant_rounded, size: 18, color: SwasthyaTheme.primaryTeal),
                  ),
                  title: Text('${m['slot']} (${m['time']})', style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 13.5)),
                  subtitle: Text('${m['suggestion']}\n💡 ${m['benefit']}', style: const TextStyle(fontSize: 12.2, height: 1.35)),
                  isThreeLine: true,
                ),
              ),
            ),
            const SizedBox(height: 8),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('✓ Foods to Enjoy', style: TextStyle(fontWeight: FontWeight.w800, color: SwasthyaTheme.primaryTeal)),
                    const SizedBox(height: 4),
                    ...enjoy.map((e) => Text('• $e', style: const TextStyle(fontSize: 12.5))),
                    const SizedBox(height: 10),
                    const Text('⚠ Foods to Limit / Avoid', style: TextStyle(fontWeight: FontWeight.w800, color: SwasthyaTheme.emergencyRed)),
                    const SizedBox(height: 4),
                    ...limit.map((e) => Text('• $e', style: const TextStyle(fontSize: 12.5))),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 8),
            Text((plan['notes'] ?? '').toString(), style: TextStyle(fontSize: 11.5, color: Theme.of(ctx).colorScheme.onSurfaceVariant)),
          ],
        ),
      ),
    );
  }

  Widget _buildHabitsTab() {
    final score = (_habitAnalysis?['overallWellnessScore'] as num?)?.toInt() ?? 68;
    final risks = _habitAnalysis?['risks'] is List
        ? (_habitAnalysis!['risks'] as List).whereType<Map<String, dynamic>>().toList()
        : const <Map<String, dynamic>>[];

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        WellnessGaugeCard(
          score: score,
          title: 'Overall Wellness Score',
          subtitle: score >= 70
              ? 'Strong preventive habits! Keep sustaining your daily routine.'
              : score >= 45
                  ? 'Moderate risk signals detected — small daily tweaks pay big rewards.'
                  : 'Elevated risk factors — review top precautions below right away.',
        ),
        const SizedBox(height: 12),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Map Your Daily Habits', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15.5)),
                const SizedBox(height: 10),
                Text('Sleep: ${_sleepHours.toStringAsFixed(1)} hrs/night'),
                Slider(value: _sleepHours, min: 3, max: 11, divisions: 16, onChanged: (v) => setState(() => _sleepHours = v)),
                Text('Exercise: ${_exerciseMin.round()} min/week'),
                Slider(value: _exerciseMin, min: 0, max: 420, divisions: 14, onChanged: (v) => setState(() => _exerciseMin = v)),
                Text('Water: ${_waterGlasses.round()} glasses/day'),
                Slider(value: _waterGlasses, min: 1, max: 16, divisions: 15, onChanged: (v) => setState(() => _waterGlasses = v)),
                Text('Screen time: ${_screenHours.toStringAsFixed(1)} hrs/day'),
                Slider(value: _screenHours, min: 1, max: 14, divisions: 26, onChanged: (v) => setState(() => _screenHours = v)),
                Text('Tooth brushing: ${_brushing.round()}x/day'),
                Slider(value: _brushing, min: 0, max: 3, divisions: 3, onChanged: (v) => setState(() => _brushing = v)),
                const SizedBox(height: 6),
                _choiceRow('Sugar', _sugar, ['low', 'moderate', 'high'], (v) => setState(() => _sugar = v)),
                _choiceRow('Salt', _salt, ['low', 'moderate', 'high'], (v) => setState(() => _salt = v)),
                _choiceRow('Stress', _stress, ['low', 'moderate', 'high'], (v) => setState(() => _stress = v)),
                _choiceRow('Alcohol', _alcohol, ['none', 'occasional', 'frequent'], (v) => setState(() => _alcohol = v)),
                _choiceRow('Sun', _sun, ['low', 'moderate', 'high'], (v) => setState(() => _sun = v)),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Smoking / Tobacco use', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600)),
                  value: _smoking,
                  onChanged: (v) => setState(() => _smoking = v),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: _habitLoading ? null : _saveAndAnalyzeHabits,
                    style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal),
                    icon: const Icon(Icons.analytics_rounded),
                    label: Text(_habitLoading ? 'Analyzing...' : 'Save & Analyze My Risks'),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),
        const Text('Predicted Risk Profile & Precautions', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15.5)),
        const SizedBox(height: 8),
        ...risks.map(
          (r) => RiskBarTile(
            title: (r['title'] ?? '').toString(),
            score: (r['score'] as num?)?.toInt() ?? 0,
            level: (r['level'] ?? 'low').toString(),
            drivers: (r['drivers'] as List?)?.map((e) => e.toString()).toList() ?? const [],
            precautions: (r['precautions'] as List?)?.map((e) => e.toString()).toList() ?? const [],
          ),
        ),
      ],
    );
  }

  Widget _choiceRow(String label, String current, List<String> options, ValueChanged<String> onPick) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          SizedBox(width: 62, child: Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600))),
          Expanded(
            child: Wrap(
              spacing: 6,
              children: options
                  .map((o) => ChoiceChip(
                        label: Text(o.toUpperCase(), style: const TextStyle(fontSize: 10.5)),
                        selected: current == o,
                        onSelected: (_) => onPick(o),
                      ))
                  .toList(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDietitianTab() {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const Text('AI Dietitian • Custom Chart Builder', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                const SizedBox(height: 10),
                DropdownButtonFormField<String>(
                  initialValue: _goal,
                  decoration: const InputDecoration(labelText: 'Health Goal'),
                  items: const [
                    DropdownMenuItem(value: 'wellness', child: Text('General Wellness')),
                    DropdownMenuItem(value: 'weight_loss', child: Text('Weight Loss')),
                    DropdownMenuItem(value: 'blood_sugar', child: Text('Blood Sugar / Diabetes Control')),
                    DropdownMenuItem(value: 'heart_bp', child: Text('Heart & Low-Salt BP Care')),
                    DropdownMenuItem(value: 'recovery', child: Text('Post-Illness Recovery & Energy')),
                    DropdownMenuItem(value: 'weight_gain', child: Text('Healthy Weight Gain')),
                  ],
                  onChanged: (v) {
                    if (v != null) setState(() => _goal = v);
                  },
                ),
                const SizedBox(height: 10),
                DropdownButtonFormField<String>(
                  initialValue: _preference,
                  decoration: const InputDecoration(labelText: 'Diet Preference'),
                  items: const [
                    DropdownMenuItem(value: 'veg', child: Text('Vegetarian')),
                    DropdownMenuItem(value: 'jain', child: Text('Jain (No onion/garlic)')),
                    DropdownMenuItem(value: 'eggitarian', child: Text('Eggitarian')),
                    DropdownMenuItem(value: 'non_veg', child: Text('Non-Vegetarian')),
                    DropdownMenuItem(value: 'vegan', child: Text('Vegan')),
                  ],
                  onChanged: (v) {
                    if (v != null) setState(() => _preference = v);
                  },
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(child: TextField(controller: _ageCtrl, keyboardType: TextInputType.number, decoration: const InputDecoration(labelText: 'Age'))),
                    const SizedBox(width: 8),
                    Expanded(child: TextField(controller: _weightCtrl, keyboardType: TextInputType.number, decoration: const InputDecoration(labelText: 'Weight (kg)'))),
                    const SizedBox(width: 8),
                    Expanded(child: TextField(controller: _heightCtrl, keyboardType: TextInputType.number, decoration: const InputDecoration(labelText: 'Height (cm)'))),
                  ],
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: _sex,
                        decoration: const InputDecoration(labelText: 'Sex'),
                        items: const [
                          DropdownMenuItem(value: 'male', child: Text('Male')),
                          DropdownMenuItem(value: 'female', child: Text('Female')),
                          DropdownMenuItem(value: 'other', child: Text('Other')),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _sex = v);
                        },
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: _activity,
                        decoration: const InputDecoration(labelText: 'Activity'),
                        items: const [
                          DropdownMenuItem(value: 'sedentary', child: Text('Sedentary')),
                          DropdownMenuItem(value: 'light', child: Text('Light')),
                          DropdownMenuItem(value: 'moderate', child: Text('Moderate')),
                          DropdownMenuItem(value: 'active', child: Text('Active')),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _activity = v);
                        },
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                TextField(controller: _allergyCtrl, decoration: const InputDecoration(labelText: 'Food Allergies (optional)', hintText: 'e.g. peanuts, lactose, gluten')),
                const SizedBox(height: 12),
                FilledButton.icon(
                  onPressed: _dietLoading ? null : _generateDietPlan,
                  style: FilledButton.styleFrom(backgroundColor: SwasthyaTheme.primaryTeal, padding: const EdgeInsets.symmetric(vertical: 14)),
                  icon: const Icon(Icons.restaurant_menu_rounded),
                  label: Text(_dietLoading ? 'Generating...' : 'Generate Customized Diet Chart'),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),
        if (_dietPlans.isNotEmpty) ...[
          const Text('Saved Diet Charts', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15.5)),
          const SizedBox(height: 8),
          ..._dietPlans.map(
            (p) => Card(
              margin: const EdgeInsets.only(bottom: 10),
              child: ListTile(
                onTap: () => _showDietDetail(p),
                leading: const CircleAvatar(
                  backgroundColor: Color(0x1F0D9488),
                  child: Icon(Icons.pie_chart_rounded, color: SwasthyaTheme.primaryTeal),
                ),
                title: Text((p['title'] ?? '').toString(), style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                subtitle: Text('BMI ${p['bmi']} • ${p['dailyCalories']} kcal/day'),
                trailing: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    IconButton(icon: const Icon(Icons.edit_rounded, size: 18), onPressed: () => _editDietTitle(p)),
                    IconButton(icon: const Icon(Icons.delete_outline_rounded, size: 18, color: SwasthyaTheme.emergencyRed), onPressed: () => _deleteDietPlan(p['id'].toString())),
                  ],
                ),
              ),
            ),
          ),
        ],
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 10, 16, 4),
          child: SegmentedButton<int>(
            segments: const [
              ButtonSegment(value: 0, icon: Icon(Icons.auto_awesome_rounded, size: 16), label: Text('AI Guide')),
              ButtonSegment(value: 1, icon: Icon(Icons.analytics_rounded, size: 16), label: Text('Habit Risk')),
              ButtonSegment(value: 2, icon: Icon(Icons.restaurant_rounded, size: 16), label: Text('Dietitian')),
            ],
            selected: {_subTab},
            onSelectionChanged: (s) => setState(() => _subTab = s.first),
          ),
        ),
        Expanded(
          child: _subTab == 0
              ? AiCompanionView(controller: widget.controller)
              : _subTab == 1
                  ? _buildHabitsTab()
                  : _buildDietitianTab(),
        ),
      ],
    );
  }
}
