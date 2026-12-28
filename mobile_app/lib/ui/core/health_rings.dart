import 'dart:math' as math;
import 'package:material_ui/material_ui.dart';
import 'theme.dart';

class AnimatedHealthRing extends StatelessWidget {
  const AnimatedHealthRing({
    super.key,
    required this.label,
    required this.valueText,
    required this.progress,
    required this.color,
    required this.icon,
  });

  final String label;
  final String valueText;
  final double progress;
  final Color color;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    final clamped = progress.clamp(0.0, 1.0);
    return Card(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 10),
        child: Column(
          children: [
            TweenAnimationBuilder<double>(
              tween: Tween<double>(begin: 0, end: clamped),
              duration: const Duration(milliseconds: 900),
              curve: Curves.easeOutCubic,
              builder: (_, val, _) => SizedBox(
                width: 68,
                height: 68,
                child: CustomPaint(
                  painter: _RingPainter(progress: val, color: color),
                  child: Center(
                    child: Icon(icon, size: 22, color: color),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Text(valueText, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 13.5)),
            Text(
              label,
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(fontSize: 11, color: Theme.of(context).colorScheme.onSurfaceVariant),
            ),
          ],
        ),
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  _RingPainter({required this.progress, required this.color});
  final double progress;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final radius = (math.min(size.width, size.height) - 8) / 2;

    final trackPaint = Paint()
      ..color = color.withValues(alpha: 0.16)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 7
      ..strokeCap = StrokeCap.round;

    final arcPaint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 7
      ..strokeCap = StrokeCap.round;

    canvas.drawCircle(center, radius, trackPaint);
    canvas.drawArc(
      Rect.fromCircle(center: center, radius: radius),
      -math.pi / 2,
      2 * math.pi * progress,
      false,
      arcPaint,
    );
  }

  @override
  bool shouldRepaint(covariant _RingPainter oldDelegate) =>
      oldDelegate.progress != progress || oldDelegate.color != color;
}

class TrendSparklineCard extends StatelessWidget {
  const TrendSparklineCard({
    super.key,
    required this.title,
    required this.values,
    required this.unit,
  });

  final String title;
  final List<double> values;
  final String unit;

  @override
  Widget build(BuildContext context) {
    if (values.isEmpty) return const SizedBox.shrink();
    final latest = values.last;

    return Card(
      margin: const EdgeInsets.only(bottom: 14),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14.5)),
                Text(
                  '${latest.toStringAsFixed(latest == latest.roundToDouble() ? 0 : 1)} $unit',
                  style: const TextStyle(fontWeight: FontWeight.w800, color: SwasthyaTheme.primaryTeal),
                ),
              ],
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 76,
              width: double.infinity,
              child: CustomPaint(
                painter: _SparklinePainter(values: values),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SparklinePainter extends CustomPainter {
  _SparklinePainter({required this.values});
  final List<double> values;

  @override
  void paint(Canvas canvas, Size size) {
    if (values.isEmpty) return;
    final minV = values.reduce(math.min);
    final maxV = values.reduce(math.max);
    final range = (maxV - minV).abs() < 0.001 ? 1.0 : (maxV - minV);

    final pts = <Offset>[];
    for (var i = 0; i < values.length; i++) {
      final x = values.length == 1 ? size.width / 2 : (i / (values.length - 1)) * size.width;
      final norm = (values[i] - minV) / range;
      final y = size.height - 10 - norm * (size.height - 20);
      pts.add(Offset(x, y));
    }

    final linePath = Path()..moveTo(pts.first.dx, pts.first.dy);
    for (var i = 1; i < pts.length; i++) {
      linePath.lineTo(pts[i].dx, pts[i].dy);
    }

    if (pts.length >= 2) {
      final fillPath = Path.from(linePath)
        ..lineTo(pts.last.dx, size.height)
        ..lineTo(pts.first.dx, size.height)
        ..close();

      final fillPaint = Paint()
        ..shader = LinearGradient(
          colors: [
            SwasthyaTheme.primaryTeal.withValues(alpha: 0.28),
            SwasthyaTheme.primaryTeal.withValues(alpha: 0.02),
          ],
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
        ).createShader(Offset.zero & size);
      canvas.drawPath(fillPath, fillPaint);

      final linePaint = Paint()
        ..color = SwasthyaTheme.primaryTeal
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.6
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round;
      canvas.drawPath(linePath, linePaint);
    }

    final dotPaint = Paint()..color = SwasthyaTheme.accentCyan;
    for (final p in pts) {
      canvas.drawCircle(p, 4, dotPaint);
    }
  }

  @override
  bool shouldRepaint(covariant _SparklinePainter oldDelegate) => oldDelegate.values != values;
}
