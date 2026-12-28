import 'dart:math' as math;
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'theme.dart';

class WellnessGaugeCard extends StatelessWidget {
  const WellnessGaugeCard({
    super.key,
    required this.score,
    required this.title,
    required this.subtitle,
  });

  final int score;
  final String title;
  final String subtitle;

  Color get _scoreColor {
    if (score >= 70) return SwasthyaTheme.primaryTeal;
    if (score >= 45) return SwasthyaTheme.warmAmber;
    return SwasthyaTheme.emergencyRed;
  }

  @override
  Widget build(BuildContext context) {
    final color = _scoreColor;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Row(
          children: [
            TweenAnimationBuilder<double>(
              tween: Tween<double>(begin: 0, end: (score / 100).clamp(0.0, 1.0)),
              duration: const Duration(milliseconds: 900),
              curve: Curves.easeOutCubic,
              builder: (_, val, _) => SizedBox(
                width: 104,
                height: 86,
                child: CustomPaint(
                  painter: _GaugePainter(progress: val, color: color),
                  child: Center(
                    child: Padding(
                      padding: const EdgeInsets.only(top: 12),
                      child: Text(
                        '${(val * 100).round()}',
                        style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900, color: color),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                  const SizedBox(height: 4),
                  Text(
                    subtitle,
                    style: TextStyle(fontSize: 12.5, color: Theme.of(context).colorScheme.onSurfaceVariant, height: 1.35),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _GaugePainter extends CustomPainter {
  _GaugePainter({required this.progress, required this.color});
  final double progress;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height * 0.68);
    final radius = math.min(size.width, size.height) * 0.56;
    const startAngle = math.pi * 0.85;
    const sweepAngle = math.pi * 1.3;

    final track = Paint()
      ..color = color.withValues(alpha: 0.16)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 10
      ..strokeCap = StrokeCap.round;

    final active = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 10
      ..strokeCap = StrokeCap.round;

    final rect = Rect.fromCircle(center: center, radius: radius);
    canvas.drawArc(rect, startAngle, sweepAngle, false, track);
    canvas.drawArc(rect, startAngle, sweepAngle * progress, false, active);
  }

  @override
  bool shouldRepaint(covariant _GaugePainter old) => old.progress != progress || old.color != color;
}

class MacroDonutChart extends StatelessWidget {
  const MacroDonutChart({
    super.key,
    required this.proteinG,
    required this.carbsG,
    required this.fatsG,
    required this.calories,
  });

  final int proteinG;
  final int carbsG;
  final int fatsG;
  final int calories;

  @override
  Widget build(BuildContext context) {
    final total = math.max(1, proteinG + carbsG + fatsG);
    return Row(
      children: [
        SizedBox(
          width: 112,
          height: 112,
          child: CustomPaint(
            painter: _DonutPainter(
              pRatio: proteinG / total,
              cRatio: carbsG / total,
              fRatio: fatsG / total,
            ),
            child: Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text('$calories', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900)),
                  Text('kcal', style: TextStyle(fontSize: 10.5, color: Theme.of(context).colorScheme.onSurfaceVariant)),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _legend('Protein', '${proteinG}g', SwasthyaTheme.primaryTeal),
              const SizedBox(height: 6),
              _legend('Carbs', '${carbsG}g', const Color(0xFF0284C7)),
              const SizedBox(height: 6),
              _legend('Healthy Fats', '${fatsG}g', SwasthyaTheme.warmAmber),
            ],
          ),
        ),
      ],
    );
  }

  Widget _legend(String label, String val, Color color) {
    return Row(
      children: [
        Container(width: 10, height: 10, decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(3))),
        const SizedBox(width: 8),
        Expanded(child: Text(label, style: const TextStyle(fontSize: 13))),
        Text(val, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 13)),
      ],
    );
  }
}

class _DonutPainter extends CustomPainter {
  _DonutPainter({required this.pRatio, required this.cRatio, required this.fRatio});
  final double pRatio;
  final double cRatio;
  final double fRatio;

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final radius = math.min(size.width, size.height) / 2 - 10;
    final rect = Rect.fromCircle(center: center, radius: radius);

    Paint arc(Color c) => Paint()
      ..color = c
      ..style = PaintingStyle.stroke
      ..strokeWidth = 14
      ..strokeCap = StrokeCap.butt;

    var start = -math.pi / 2;
    const gap = 0.05;
    final segs = [
      (pRatio, SwasthyaTheme.primaryTeal),
      (cRatio, const Color(0xFF0284C7)),
      (fRatio, SwasthyaTheme.warmAmber),
    ];
    for (final (r, color) in segs) {
      final sweep = math.max(0.05, 2 * math.pi * r - gap);
      canvas.drawArc(rect, start, sweep, false, arc(color));
      start += 2 * math.pi * r;
    }
  }

  @override
  bool shouldRepaint(covariant _DonutPainter old) =>
      old.pRatio != pRatio || old.cRatio != cRatio || old.fRatio != fRatio;
}

class JourneyTimelineCard extends StatelessWidget {
  const JourneyTimelineCard({
    super.key,
    required this.preText,
    required this.presentText,
    required this.postText,
    this.title = 'Pre → Present → Post Mentor Plan',
  });

  final String title;
  final String preText;
  final String presentText;
  final String postText;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(15),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14.5)),
            const SizedBox(height: 12),
            _step('PRE', 'Prevention & Prep', preText, const Color(0xFF0284C7), Icons.shield_rounded, false),
            _step('NOW', 'Active Care', presentText, SwasthyaTheme.primaryTeal, Icons.healing_rounded, false),
            _step('POST', 'Recovery & Follow-up', postText, const Color(0xFF8B5CF6), Icons.trending_up_rounded, true),
          ],
        ),
      ),
    );
  }

  Widget _step(String tag, String heading, String body, Color color, IconData icon, bool isLast) {
    return IntrinsicHeight(
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Column(
            children: [
              Container(
                width: 32,
                height: 32,
                decoration: BoxDecoration(color: color.withValues(alpha: 0.16), shape: BoxShape.circle),
                child: Icon(icon, size: 16, color: color),
              ),
              if (!isLast) Expanded(child: Container(width: 2, color: color.withValues(alpha: 0.3))),
            ],
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Padding(
              padding: EdgeInsets.only(bottom: isLast ? 0 : 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                        decoration: BoxDecoration(color: color.withValues(alpha: 0.16), borderRadius: BorderRadius.circular(6)),
                        child: Text(tag, style: TextStyle(fontSize: 9.5, fontWeight: FontWeight.w900, color: color)),
                      ),
                      const SizedBox(width: 6),
                      Text(heading, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
                    ],
                  ),
                  const SizedBox(height: 3),
                  Text(body, style: const TextStyle(fontSize: 12.5, height: 1.35)),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class RiskBarTile extends StatelessWidget {
  const RiskBarTile({
    super.key,
    required this.title,
    required this.score,
    required this.level,
    required this.drivers,
    required this.precautions,
  });

  final String title;
  final int score;
  final String level;
  final List<String> drivers;
  final List<String> precautions;

  Color get _color => level == 'elevated'
      ? SwasthyaTheme.emergencyRed
      : level == 'moderate'
          ? SwasthyaTheme.warmAmber
          : SwasthyaTheme.primaryTeal;

  @override
  Widget build(BuildContext context) {
    final c = _color;
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: ExpansionTile(
        shape: const RoundedRectangleBorder(),
        title: Row(
          children: [
            Expanded(child: Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14))),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
              decoration: BoxDecoration(color: c.withValues(alpha: 0.14), borderRadius: BorderRadius.circular(12)),
              child: Text('$score% • ${level.toUpperCase()}', style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w800, color: c)),
            ),
          ],
        ),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 8),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: LinearProgressIndicator(
              value: (score / 100).clamp(0.0, 1.0),
              minHeight: 8,
              backgroundColor: c.withValues(alpha: 0.14),
              valueColor: AlwaysStoppedAnimation<Color>(c),
            ),
          ),
        ),
        childrenPadding: const EdgeInsets.fromLTRB(16, 0, 16, 14),
        children: [
          Align(
            alignment: Alignment.centerLeft,
            child: Text('Why: ${drivers.join(' • ')}', style: TextStyle(fontSize: 12, color: Theme.of(context).colorScheme.onSurfaceVariant)),
          ),
          const SizedBox(height: 8),
          const Align(
            alignment: Alignment.centerLeft,
            child: Text('Recommended Precautions:', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 12.5)),
          ),
          const SizedBox(height: 4),
          ...precautions.map(
            (p) => Padding(
              padding: const EdgeInsets.symmetric(vertical: 2),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('✓ ', style: TextStyle(color: c, fontWeight: FontWeight.w900)),
                  Expanded(child: Text(p, style: const TextStyle(fontSize: 12.5))),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

void showEmergencySosSheet(BuildContext context) {
  const helplines = [
    ('108', 'Ambulance / Medical Emergency (India)', Icons.local_hospital_rounded),
    ('112', 'National Emergency Number', Icons.emergency_rounded),
    ('14416', 'Tele-MANAS Mental Health (24×7 Free)', Icons.psychology_rounded),
    ('1098', 'Childline Emergency Support', Icons.child_care_rounded),
    ('181', 'Women Helpline (India)', Icons.support_agent_rounded),
  ];

  const quickAid = [
    ('Heart Attack / Chest Pain', 'Call 108/112 immediately. Have person sit calmly, loosen tight clothes. Do not let them drive.'),
    ('Choking (Conscious Adult)', 'Give 5 firm back blows between shoulder blades, then 5 abdominal thrusts (Heimlich).'),
    ('Minor Burn', 'Cool under running room-temperature water for 15–20 min. NEVER apply toothpaste, ice, or ghee.'),
    ('Heat Stroke', 'Move to shade/AC, apply wet cloths + fan airflow. Give water/ORS ONLY if fully awake.'),
    ('Eye Chemical Splash', 'Flush immediately with clean running water for 15+ minutes and get emergency eye care.'),
  ];

  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
    builder: (ctx) => DraggableScrollableSheet(
      expand: false,
      initialChildSize: 0.78,
      maxChildSize: 0.94,
      builder: (_, scrollCtrl) => ListView(
        controller: scrollCtrl,
        padding: const EdgeInsets.all(20),
        children: [
          const Row(
            children: [
              Icon(Icons.emergency_rounded, color: SwasthyaTheme.emergencyRed, size: 28),
              SizedBox(width: 10),
              Text('Emergency SOS & First Aid', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w900)),
            ],
          ),
          const SizedBox(height: 12),
          ...helplines.map(
            (h) => Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: CircleAvatar(
                  backgroundColor: SwasthyaTheme.emergencyRed.withValues(alpha: 0.14),
                  child: Icon(h.$3, color: SwasthyaTheme.emergencyRed),
                ),
                title: Text(h.$1, style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 18, color: SwasthyaTheme.emergencyRed)),
                subtitle: Text(h.$2),
                trailing: IconButton(
                  icon: const Icon(Icons.copy_rounded),
                  onPressed: () {
                    Clipboard.setData(ClipboardData(text: h.$1));
                    ScaffoldMessenger.of(ctx).showSnackBar(SnackBar(content: Text('Copied ${h.$1}')));
                  },
                ),
              ),
            ),
          ),
          const SizedBox(height: 12),
          const Text('Rapid First-Aid Reference', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
          const SizedBox(height: 8),
          ...quickAid.map(
            (a) => Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(a.$1, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                    const SizedBox(height: 4),
                    Text(a.$2, style: const TextStyle(fontSize: 12.5, height: 1.4)),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    ),
  );
}
