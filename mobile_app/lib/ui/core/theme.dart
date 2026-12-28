import 'package:material_ui/material_ui.dart';

class SwasthyaTheme {
  static const Color primaryTeal = Color(0xFF0D9488);
  static const Color deepEmerald = Color(0xFF065F46);
  static const Color accentCyan = Color(0xFF06B6D4);
  static const Color emergencyRed = Color(0xFFDC2626);
  static const Color warmAmber = Color(0xFFD97706);

  static ThemeData light() {
    final scheme = ColorScheme.fromSeed(
      seedColor: primaryTeal,
      brightness: Brightness.light,
    ).copyWith(
      primary: primaryTeal,
      secondary: accentCyan,
      surface: const Color(0xFFF6FAF9),
    );
    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: const Color(0xFFF2F7F6),
      cardTheme: CardThemeData(
        elevation: 0,
        color: Colors.white,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: BorderSide(color: Colors.teal.withValues(alpha: 0.12)),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: Colors.teal.withValues(alpha: 0.2)),
        ),
      ),
    );
  }

  static ThemeData dark() {
    final scheme = ColorScheme.fromSeed(
      seedColor: primaryTeal,
      brightness: Brightness.dark,
    ).copyWith(
      primary: const Color(0xFF2DD4BF),
      secondary: const Color(0xFF38BDF8),
      surface: const Color(0xFF0F172A),
    );
    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: const Color(0xFF07111C),
      cardTheme: CardThemeData(
        elevation: 0,
        color: const Color(0xFF102030),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: BorderSide(color: Colors.tealAccent.withValues(alpha: 0.12)),
        ),
      ),
    );
  }
}
