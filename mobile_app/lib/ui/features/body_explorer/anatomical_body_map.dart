import 'dart:math' as math;
import 'package:material_ui/material_ui.dart';
import '../../core/theme.dart';

class BodyHotspot {
  const BodyHotspot({
    required this.regionId,
    required this.label,
    required this.domain,
    required this.position, // Normalized (0..1, 0..1) inside canvas
    required this.color,
    this.backView = false,
  });

  final String regionId;
  final String label;
  final String domain;
  final Offset position;
  final Color color;
  final bool backView;
}

class AnatomicalBodyMap extends StatefulWidget {
  const AnatomicalBodyMap({
    super.key,
    required this.selectedRegion,
    required this.onSelectRegion,
    required this.localeCode,
  });

  final String? selectedRegion;
  final void Function(String? regionId, String? domain) onSelectRegion;
  final String localeCode;

  @override
  State<AnatomicalBodyMap> createState() => _AnatomicalBodyMapState();
}

class _AnatomicalBodyMapState extends State<AnatomicalBodyMap> with SingleTickerProviderStateMixin {
  late final AnimationController _pulseCtrl;
  bool _isBackView = false;

  @override
  void initState() {
    super.initState();
    _pulseCtrl = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1800),
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _pulseCtrl.dispose();
    super.dispose();
  }

  String _loc(String en, String hi, String gu) {
    if (widget.localeCode == 'hi') return hi;
    if (widget.localeCode == 'gu') return gu;
    return en;
  }

  List<BodyHotspot> get _hotspots {
    if (_isBackView) {
      return [
        BodyHotspot(
          regionId: 'mind',
          label: _loc('Mind & Sleep', 'मन व नींद', 'મન અને ઊંઘ'),
          domain: 'mental_health',
          position: const Offset(0.50, 0.13),
          color: const Color(0xFF8B5CF6),
          backView: true,
        ),
        BodyHotspot(
          regionId: 'skin',
          label: _loc('Skin', 'त्वचा', 'ચામડી'),
          domain: 'dermatology',
          position: const Offset(0.50, 0.36),
          color: SwasthyaTheme.warmAmber,
          backView: true,
        ),
        BodyHotspot(
          regionId: 'full_body',
          label: _loc('Full Body', 'संपूर्ण शरीर', 'સંપૂર્ણ શરીર'),
          domain: 'first_aid',
          position: const Offset(0.50, 0.62),
          color: const Color(0xFFEA580C),
          backView: true,
        ),
      ];
    }

    return [
      BodyHotspot(
        regionId: 'head',
        label: _loc('Head', 'सिर', 'માથું'),
        domain: 'medicine',
        position: const Offset(0.50, 0.10),
        color: const Color(0xFF6366F1),
      ),
      BodyHotspot(
        regionId: 'eyes',
        label: _loc('Eyes', 'आंखें', 'આંખો'),
        domain: 'eye',
        position: const Offset(0.41, 0.155),
        color: const Color(0xFF7C3AED),
      ),
      BodyHotspot(
        regionId: 'mouth',
        label: _loc('Dental', 'दांत', 'દાંત'),
        domain: 'dental',
        position: const Offset(0.59, 0.195),
        color: const Color(0xFF0284C7),
      ),
      BodyHotspot(
        regionId: 'chest',
        label: _loc('Heart', 'हृदय', 'હૃદય'),
        domain: 'cardiology',
        position: const Offset(0.54, 0.33),
        color: SwasthyaTheme.emergencyRed,
      ),
      BodyHotspot(
        regionId: 'abdomen',
        label: _loc('Metabolism', 'पेट/शुगर', 'પેટ/શુગર'),
        domain: 'medicine',
        position: const Offset(0.50, 0.47),
        color: SwasthyaTheme.primaryTeal,
      ),
      BodyHotspot(
        regionId: 'skin',
        label: _loc('Skin', 'त्वचा', 'ચામડી'),
        domain: 'dermatology',
        position: const Offset(0.27, 0.46),
        color: SwasthyaTheme.warmAmber,
      ),
      BodyHotspot(
        regionId: 'full_body',
        label: _loc('First Aid', 'आपात/बुखार', 'તાવ/કટોકટી'),
        domain: 'first_aid',
        position: const Offset(0.50, 0.72),
        color: const Color(0xFFEA580C),
      ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    final hotspots = _hotspots;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Card(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(16, 14, 16, 16),
        child: Column(
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      _loc('Interactive Body Map', 'इंटरैक्टिव बॉडी मैप', 'ઇન્ટરેક્ટિવ બોડી મેપ'),
                      style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
                    ),
                    Text(
                      _loc('Tap any glowing zone to explore', 'जानने के लिए किसी भी बिंदु पर टैप करें', 'માહિતી માટે કોઈપણ બિંદુ પર ટેપ કરો'),
                      style: TextStyle(fontSize: 12, color: Theme.of(context).colorScheme.onSurfaceVariant),
                    ),
                  ],
                ),
                SegmentedButton<bool>(
                  segments: [
                    ButtonSegment(value: false, label: Text(_loc('Front', 'सामने', 'આગળ'), style: const TextStyle(fontSize: 11))),
                    ButtonSegment(value: true, label: Text(_loc('Back', 'पीछे', 'પાછળ'), style: const TextStyle(fontSize: 11))),
                  ],
                  selected: {_isBackView},
                  onSelectionChanged: (s) => setState(() => _isBackView = s.first),
                ),
              ],
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 290,
              child: LayoutBuilder(
                builder: (context, constraints) {
                  final w = constraints.maxWidth;
                  final h = constraints.maxHeight;
                  return Stack(
                    children: [
                      Positioned.fill(
                        child: Container(
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(20),
                            gradient: RadialGradient(
                              colors: isDark
                                  ? [const Color(0xFF0E3A3A).withValues(alpha: 0.45), const Color(0xFF0A1622)]
                                  : [const Color(0xFFCCFBF1).withValues(alpha: 0.55), const Color(0xFFF0FDFA)],
                              radius: 0.9,
                            ),
                          ),
                        ),
                      ),
                      Positioned.fill(
                        child: AnimatedBuilder(
                          animation: _pulseCtrl,
                          builder: (_, _) => CustomPaint(
                            painter: _BodySilhouettePainter(
                              isDark: isDark,
                              isBackView: _isBackView,
                              pulse: _pulseCtrl.value,
                            ),
                          ),
                        ),
                      ),
                      ...hotspots.map((spot) {
                        final isSelected = widget.selectedRegion == spot.regionId;
                        final left = spot.position.dx * w - 22;
                        final top = spot.position.dy * h - 22;
                        return Positioned(
                          left: left,
                          top: top,
                          child: GestureDetector(
                            onTap: () {
                              if (isSelected) {
                                widget.onSelectRegion(null, 'all');
                              } else {
                                widget.onSelectRegion(spot.regionId, spot.domain);
                              }
                            },
                            child: AnimatedBuilder(
                              animation: _pulseCtrl,
                              builder: (_, _) {
                                final scale = isSelected ? 1.18 : 0.95 + (_pulseCtrl.value * 0.14);
                                return Transform.scale(
                                  scale: scale,
                                  child: Tooltip(
                                    message: spot.label,
                                    child: Container(
                                      width: 44,
                                      height: 44,
                                      decoration: BoxDecoration(
                                        shape: BoxShape.circle,
                                        color: spot.color.withValues(alpha: isSelected ? 0.34 : 0.18),
                                        border: Border.all(
                                          color: isSelected ? Colors.white : spot.color,
                                          width: isSelected ? 2.5 : 1.8,
                                        ),
                                        boxShadow: [
                                          BoxShadow(
                                            color: spot.color.withValues(alpha: 0.35 + _pulseCtrl.value * 0.2),
                                            blurRadius: isSelected ? 18 : 10,
                                          ),
                                        ],
                                      ),
                                      child: Center(
                                        child: Container(
                                          width: 11,
                                          height: 11,
                                          decoration: BoxDecoration(
                                            shape: BoxShape.circle,
                                            color: spot.color,
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                );
                              },
                            ),
                          ),
                        );
                      }),
                    ],
                  );
                },
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              alignment: WrapAlignment.center,
              children: hotspots.map((spot) {
                final isSelected = widget.selectedRegion == spot.regionId;
                return ActionChip(
                  backgroundColor: isSelected ? spot.color.withValues(alpha: 0.22) : null,
                  side: BorderSide(color: spot.color.withValues(alpha: isSelected ? 0.9 : 0.3)),
                  label: Text(
                    spot.label,
                    style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w700, color: isSelected ? spot.color : null),
                  ),
                  onPressed: () {
                    if (isSelected) {
                      widget.onSelectRegion(null, 'all');
                    } else {
                      widget.onSelectRegion(spot.regionId, spot.domain);
                    }
                  },
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }
}

class _BodySilhouettePainter extends CustomPainter {
  _BodySilhouettePainter({
    required this.isDark,
    required this.isBackView,
    required this.pulse,
  });

  final bool isDark;
  final bool isBackView;
  final double pulse;

  @override
  void paint(Canvas canvas, Size size) {
    final cx = size.width / 2;
    final h = size.height;
    final baseColor = isDark ? const Color(0xFF1E3A4C) : const Color(0xFFB6E3DD);
    final outlineColor = isDark ? const Color(0xFF2DD4BF) : SwasthyaTheme.primaryTeal;

    final fillPaint = Paint()
      ..color = baseColor.withValues(alpha: isDark ? 0.72 : 0.8)
      ..style = PaintingStyle.fill;

    final strokePaint = Paint()
      ..color = outlineColor.withValues(alpha: 0.55 + pulse * 0.2)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.6;

    // Subtle concentric scan rings behind body
    final scanPaint = Paint()
      ..color = outlineColor.withValues(alpha: 0.08 + pulse * 0.08)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.2;
    canvas.drawCircle(Offset(cx, h * 0.44), math.min(size.width, h) * (0.28 + pulse * 0.04), scanPaint);
    canvas.drawCircle(Offset(cx, h * 0.44), math.min(size.width, h) * (0.40 + pulse * 0.03), scanPaint);

    // Head
    final headRect = Rect.fromCenter(center: Offset(cx, h * 0.135), width: 46, height: 56);
    canvas.drawOval(headRect, fillPaint);
    canvas.drawOval(headRect, strokePaint);

    // Neck
    final neckRect = RRect.fromRectAndRadius(
      Rect.fromCenter(center: Offset(cx, h * 0.24), width: 22, height: 22),
      const Radius.circular(6),
    );
    canvas.drawRRect(neckRect, fillPaint);

    // Torso
    final torso = Path()
      ..moveTo(cx - 46, h * 0.27)
      ..quadraticBezierTo(cx, h * 0.23, cx + 46, h * 0.27)
      ..lineTo(cx + 38, h * 0.56)
      ..quadraticBezierTo(cx, h * 0.61, cx - 38, h * 0.56)
      ..close();
    canvas.drawPath(torso, fillPaint);
    canvas.drawPath(torso, strokePaint);

    // Arms
    final leftArm = RRect.fromRectAndRadius(
      Rect.fromLTWH(cx - 72, h * 0.28, 22, h * 0.29),
      const Radius.circular(12),
    );
    final rightArm = RRect.fromRectAndRadius(
      Rect.fromLTWH(cx + 50, h * 0.28, 22, h * 0.29),
      const Radius.circular(12),
    );
    canvas.drawRRect(leftArm, fillPaint);
    canvas.drawRRect(rightArm, fillPaint);
    canvas.drawRRect(leftArm, strokePaint);
    canvas.drawRRect(rightArm, strokePaint);

    // Legs
    final leftLeg = RRect.fromRectAndRadius(
      Rect.fromLTWH(cx - 33, h * 0.56, 28, h * 0.36),
      const Radius.circular(14),
    );
    final rightLeg = RRect.fromRectAndRadius(
      Rect.fromLTWH(cx + 5, h * 0.56, 28, h * 0.36),
      const Radius.circular(14),
    );
    canvas.drawRRect(leftLeg, fillPaint);
    canvas.drawRRect(rightLeg, fillPaint);
    canvas.drawRRect(leftLeg, strokePaint);
    canvas.drawRRect(rightLeg, strokePaint);

    // Subtle anatomical center line on back view
    if (isBackView) {
      final spinePaint = Paint()
        ..color = outlineColor.withValues(alpha: 0.45)
        ..strokeWidth = 2;
      canvas.drawLine(Offset(cx, h * 0.26), Offset(cx, h * 0.55), spinePaint);
    }
  }

  @override
  bool shouldRepaint(covariant _BodySilhouettePainter oldDelegate) {
    return oldDelegate.pulse != pulse || oldDelegate.isBackView != isBackView || oldDelegate.isDark != isDark;
  }
}
