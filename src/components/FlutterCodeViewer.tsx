import React, { useState } from 'react';
import { Code2, Copy, Check, X, FileCode, Download, ExternalLink, Sparkles } from 'lucide-react';

interface FlutterFile {
  name: string;
  path: string;
  language: string;
  code: string;
}

const FLUTTER_FILES: FlutterFile[] = [
  {
    name: 'inshorts_stack_feed.dart',
    path: 'lib/screens/inshorts_stack_feed.dart',
    language: 'dart',
    code: `import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_card_swiper/flutter_card_swiper.dart';

void main() {
  runApp(const InshortsApp());
}

class InshortsApp extends StatelessWidget {
  const InshortsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Inshorts News App',
      debugShowCheckedModeBanner: false,
      // Emulator / Mouse Drag support
      scrollBehavior: const MaterialScrollBehavior().copyWith(
        dragDevices: {
          PointerDeviceKind.touch,
          PointerDeviceKind.mouse,
          PointerDeviceKind.trackpad,
        },
      ),
      theme: ThemeData.dark().copyWith(
        scaffoldBackgroundColor: const Color(0xFF0D0D11),
      ),
      home: const InshortsFeedScreen(),
    );
  }
}

// ------------------- Data Model -------------------
class NewsItem {
  final String id;
  final String category;
  final Color categoryColor;
  final String title;
  final String summary;
  final String imageUrl;
  final List<String> gallery;
  final String source;
  final String time;
  final String? pollQuestion;
  final List<String>? pollOptions;

  NewsItem({
    required this.id,
    required this.category,
    required this.categoryColor,
    required this.title,
    required this.summary,
    required this.imageUrl,
    required this.gallery,
    required this.source,
    required this.time,
    this.pollQuestion,
    this.pollOptions,
  });
}

// ------------------- Feed Screen -------------------
class InshortsFeedScreen extends StatefulWidget {
  const InshortsFeedScreen({super.key});

  @override
  State<InshortsFeedScreen> createState() => _InshortsFeedScreenState();
}

class _InshortsFeedScreenState extends State<InshortsFeedScreen> {
  final CardSwiperController controller = CardSwiperController();

  final List<NewsItem> newsList = [
    NewsItem(
      id: "1",
      category: "SPORTS",
      categoryColor: Colors.deepOrange,
      title: "ഐപിഎൽ പുതിയ സീസൺ: വൻ മാറ്റങ്ങളോടെ ബിസിസിഐ പ്രഖ്യാപനം",
      summary:
          "വരുന്ന ഐപിഎൽ സീസണിൽ കളിക്കാരുടെ ഇംപാക്ട് റൂളിലും ഡിആർഎസ് സിസ്റ്റത്തിലും നിർണായക മാറ്റങ്ങൾ വരുത്താൻ ബിസിസിഐ തീരുമാനിച്ചു. ആരാധകർക്ക് കൂടുതൽ ആവേശം നൽകുന്ന രീതിയിലാണ് പുതിയ പരിഷ്കാരങ്ങൾ.",
      imageUrl: "https://picsum.photos/id/1058/800/600",
      gallery: [
        "https://picsum.photos/id/1058/800/600",
        "https://picsum.photos/id/1059/800/600"
      ],
      source: "Sports News",
      time: "10m ago",
      pollQuestion: "പുതിയ ഐപിഎൽ നിയമങ്ങൾ കൊണ്ട് മത്സരം കൂടുതൽ ആവേശകരമാകുമോ?",
      pollOptions: ["തീർച്ചയായും", "ഇല്ല"],
    ),
    NewsItem(
      id: "2",
      category: "ENTERTAINMENT",
      categoryColor: Colors.purpleAccent,
      title: "വൻ ബജറ്റിൽ പുതിയ പാാൻ ഇന്ത്യൻ ചിത്രം പ്രഖ്യാപിച്ചു",
      summary:
          "ഇന്ത്യൻ സിനിമയിലെ പ്രമുഖ താരങ്ങൾ ഒന്നിക്കുന്ന ബിഗ് ബജറ്റ് ആക്ഷൻ ത്രില്ലർ ചിത്രത്തിന്റെ ഫസ്റ്റ് ലുക്ക് ടീസർ പുറത്തുവന്നു. അടുത്ത വർഷം പകുതിയോടെ ചിത്രം തിയേറ്ററുകളിലെത്തും.",
      imageUrl: "https://picsum.photos/id/1025/800/600",
      gallery: ["https://picsum.photos/id/1025/800/600"],
      source: "Cinema Times",
      time: "30m ago",
      pollQuestion: "ഫസ്റ്റ് ലുക്ക് ടീസർ ഇഷ്ടപ്പെട്ടോ?",
      pollOptions: ["സൂപ്പർ!", "ശരാശരി", "പോരാ"],
    ),
    NewsItem(
      id: "3",
      category: "TECHNOLOGY",
      categoryColor: Colors.teal,
      title: "ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസിൽ പുതിയ റെക്കോർഡുമായി പുതിയ AI മോഡൽ",
      summary:
          "സ്മാർട്ട്ഫോണുകളിലും ലാപ്ടോപ്പുകളിലും ഇൻസ്റ്റന്റായി പ്രവർത്തിക്കുന്ന പുതിയ AI പ്രൊസസറുകൾ വിപണിയിലെത്തി. സാങ്കേതിക രംഗത്ത് വലിയ വിപ്ലവത്തിന് ഇത് വഴിവെക്കും.",
      imageUrl: "https://picsum.photos/id/0/800/600",
      gallery: ["https://picsum.photos/id/0/800/600"],
      source: "Tech Insider",
      time: "1h ago",
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            // Top Bar
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text(
                    "Inshorts News",
                    style: TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      letterSpacing: 0.5,
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.refresh_rounded),
                    onPressed: () => controller.undo(),
                  )
                ],
              ),
            ),

            // Inshorts Stack Card Swiper Area (Bounded strictly between header & bottom bar)
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 12.0, vertical: 8.0),
                child: CardSwiper(
                  controller: controller,
                  cardsCount: newsList.length,
                  direction: CardSwiperDirection.top, // Vertical Swipe
                  duration: const Duration(milliseconds: 200), // Fast, snappy 200ms transition
                  threshold: 25, // Responsive touch threshold
                  allowedSwipeDirection: const AllowedSwipeDirection.only(
                    up: true,
                    down: true,
                  ),
                  numberOfCardsDisplayed: 1, // Single Card View
                  backCardOffset: const Offset(0, 0), // Clean layout without bottom stacked edge
                  scale: 1.0, // Card scale ratio
                  padding: EdgeInsets.zero,
                  cardBuilder: (context, index, percentX, percentY) {
                    return ConstrainedBox(
                      constraints: const BoxConstraints.expand(),
                      child: InshortsCard(news: newsList[index]),
                    );
                  },
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ------------------- Inshorts Curved Card -------------------
class InshortsCard extends StatefulWidget {
  final NewsItem news;
  const InshortsCard({super.key, required this.news});

  @override
  State<InshortsCard> createState() => _InshortsCardState();
}

class _InshortsCardState extends State<InshortsCard> {
  int? selectedPoll;

  void _showGallery(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.black,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (_) => Container(
        height: MediaQuery.of(context).size.height * 0.8,
        padding: const EdgeInsets.all(16),
        child: PageView.builder(
          itemCount: widget.news.gallery.length,
          itemBuilder: (context, index) {
            return ClipRRect(
              borderRadius: BorderRadius.circular(16),
              child: Image.network(
                widget.news.gallery[index],
                fit: BoxFit.contain,
              ),
            );
          },
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFF1E1E26),
        borderRadius: BorderRadius.circular(24), // Curved Rounded Corners
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.4),
            blurRadius: 12,
            spreadRadius: 2,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Feature Image + Category Badge (Flush top, no bottom curve)
            Stack(
              children: [
                GestureDetector(
                  onTap: () => _showGallery(context),
                  child: ClipRRect(
                    borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
                    child: Image.network(
                      widget.news.imageUrl,
                      height: 240,
                      width: double.infinity,
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
                Positioned(
                  top: 14,
                  left: 14,
                  child: Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                    decoration: BoxDecoration(
                      color: widget.news.categoryColor,
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      widget.news.category,
                      style: const TextStyle(
                        color: Colors.black,
                        fontWeight: FontWeight.bold,
                        fontSize: 11,
                      ),
                    ),
                  ),
                ),
                if (widget.news.gallery.length > 1)
                  Positioned(
                    bottom: 12,
                    right: 12,
                    child: GestureDetector(
                      onTap: () => _showGallery(context),
                      child: Container(
                        padding: const EdgeInsets.all(6),
                        decoration: BoxDecoration(
                          color: Colors.black.withOpacity(0.7),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: const Row(
                          children: [
                            Icon(Icons.collections,
                                size: 14, color: Colors.amber),
                            SizedBox(width: 4),
                            Text("Gallery", style: TextStyle(fontSize: 11)),
                          ],
                        ),
                      ),
                    ),
                  )
              ],
            ),

            // Content Area
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(18.0),
                child: Column(
                  crossAxisAlignment: CrossAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          widget.news.source,
                          style: const TextStyle(
                            color: Colors.amber,
                            fontWeight: FontWeight.bold,
                            fontSize: 12,
                          ),
                        ),
                        Text(
                          widget.news.time,
                          style: const TextStyle(
                              color: Colors.grey, fontSize: 11),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),

                    // Title
                    Text(
                      widget.news.title,
                      style: const TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        height: 1.3,
                      ),
                    ),
                    const SizedBox(height: 10),

                    // Limited Body Text
                    Expanded(
                      child: SingleChildScrollView(
                        child: Text(
                          widget.news.summary,
                          style: const TextStyle(
                            fontSize: 14,
                            color: Colors.white70,
                            height: 1.4,
                          ),
                        ),
                      ),
                    ),

                    // Quick Poll
                    if (widget.news.pollQuestion != null) ...[
                      const SizedBox(height: 10),
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: Colors.white.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAlignment.start,
                          children: [
                            Text(
                              "Poll: \${widget.news.pollQuestion}",
                              style: const TextStyle(
                                  fontSize: 12, fontWeight: FontWeight.bold),
                            ),
                            const SizedBox(height: 6),
                            Row(
                              children: List.generate(
                                widget.news.pollOptions!.length,
                                (idx) => Expanded(
                                  child: Padding(
                                    padding: const EdgeInsets.symmetric(
                                        horizontal: 4),
                                    child: ElevatedButton(
                                      style: ElevatedButton.styleFrom(
                                        backgroundColor: selectedPoll == idx
                                            ? Colors.amber
                                            : Colors.grey.shade800,
                                        foregroundColor: selectedPoll == idx
                                            ? Colors.black
                                            : Colors.white,
                                        padding: const EdgeInsets.symmetric(
                                            vertical: 8),
                                      ),
                                      onPressed: () =>
                                          setState(() => selectedPoll = idx),
                                      child: Text(
                                        widget.news.pollOptions![idx],
                                        style: const TextStyle(fontSize: 11),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            )
                          ],
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`,
  },
  {
    name: 'pubspec.yaml',
    path: 'pubspec.yaml',
    language: 'yaml',
    code: `name: uproll_news_app
description: "A fast, Inshorts-style news & entertainment shorts Flutter application."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_card_swiper: ^7.0.0
  cloud_firestore: ^5.0.0
  google_fonts: ^6.1.0
  lucide_icons: ^0.257.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/
`,
  },
  {
    name: 'main.dart',
    path: 'lib/main.dart',
    language: 'dart',
    code: `import 'package:flutter/material';
import 'package:google_fonts/google_fonts.dart';
import 'screens/welcome_screen.dart';

void main() {
  runApp(const UprollApp());
}

class UprollApp extends StatelessWidget {
  const UprollApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Uproll',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0A0B0E),
        textTheme: GoogleFonts.plusJakartaSansTextTheme(
          ThemeData.dark().textTheme,
        ),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFFA2D5B1),
          surface: Color(0xFF0A0B0E),
        ),
      ),
      home: const WelcomeScreen(),
    );
  }
}`,
  },
  {
    name: 'uproll_logo.dart',
    path: 'lib/widgets/uproll_logo.dart',
    language: 'dart',
    code: `import 'package:flutter/material';
import 'package:google_fonts/google_fonts.dart';

class UprollLogo extends StatelessWidget {
  final double fontSize;
  final bool blurred;

  const UprollLogo({
    super.key,
    this.fontSize = 52.0,
    this.blurred = false,
  });

  @override
  Widget build(BuildContext context) {
    return Opacity(
      opacity: blurred ? 0.3 : 1.0,
      child: ImageFiltered(
        imageFilter: ImageFilter.blur(
          sigmaX: blurred ? 8.0 : 0.0,
          sigmaY: blurred ? 8.0 : 0.0,
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Text(
              'uproll',
              style: GoogleFonts.plusJakartaSans(
                fontSize: fontSize,
                fontWeight: FontWeight.w800,
                color: Colors.white,
                letterSpacing: -2.0,
              ),
            ),
            const SizedBox(width: 2),
            Text(
              '//',
              style: GoogleFonts.plusJakartaSans(
                fontSize: fontSize,
                fontWeight: FontWeight.w700,
                color: const Color(0xFFA2D5B1),
                letterSpacing: 0,
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
  },
  {
    name: 'welcome_screen.dart',
    path: 'lib/screens/welcome_screen.dart',
    language: 'dart',
    code: `import 'package:flutter/material';
import '../widgets/uproll_logo.dart';
import '../widgets/story_progress_bar.dart';
import 'otp_modal.dart';

class WelcomeScreen extends StatefulWidget {
  const WelcomeScreen({super.key});

  @override
  State<WelcomeScreen> createState() => _WelcomeScreenState();
}

class _WelcomeScreenState extends State<WelcomeScreen> {
  int _activeStoryStep = 1;

  void _openOtpModal() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => const OtpModalSheet(phoneNumber: '+91 8782468386'),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0A0B0E),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 12.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              // Story Progress Header
              StoryProgressBar(
                totalSteps: 3,
                activeStep: _activeStoryStep,
                onStepTap: (step) {
                  setState(() => _activeStoryStep = step);
                },
              ),

              // Center Brand Logo
              const Expanded(
                child: Center(
                  child: UprollLogo(fontSize: 56.0),
                ),
              ),

              // Bottom Buttons Row
              Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  SizedBox(
                    width: double.infinity,
                    height: 56,
                    child: ElevatedButton(
                      onPressed: _openOtpModal,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFFA2D5B1),
                        foregroundColor: const Color(0xFF0A0B0E),
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(30),
                        ),
                      ),
                      child: const Text(
                        'Get Started',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.extrabold,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 14),
                  SizedBox(
                    width: double.infinity,
                    height: 56,
                    child: ElevatedButton(
                      onPressed: _openOtpModal,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFFF4F4F5),
                        foregroundColor: const Color(0xFF0A0B0E),
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(30),
                        ),
                      ),
                      child: const Text(
                        'Log In',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.extrabold,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}`,
  },
  {
    name: 'otp_modal.dart',
    path: 'lib/screens/otp_modal.dart',
    language: 'dart',
    code: `import 'dart:async';
import 'package:flutter/material';

class OtpModalSheet extends StatefulWidget {
  final String phoneNumber;

  const OtpModalSheet({
    super.key,
    required this.phoneNumber,
  });

  @override
  State<OtpModalSheet> createState() => _OtpModalSheetState();
}

class _OtpModalSheetState extends State<OtpModalSheet> {
  final List<TextEditingController> _controllers =
      List.generate(6, (_) => TextEditingController());
  final List<FocusNode> _focusNodes = List.generate(6, (_) => FocusNode());

  int _timerSeconds = 23;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _startTimer();
    _focusNodes[0].requestFocus();
  }

  void _startTimer() {
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_timerSeconds > 0) {
        setState(() => _timerSeconds--);
      } else {
        _timer?.cancel();
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    for (var c in _controllers) {
      c.dispose();
    }
    for (var f in _focusNodes) {
      f.dispose();
    }
    super.dispose();
  }

  void _autoFillOtp() {
    const code = "123456";
    for (int i = 0; i < 6; i++) {
      _controllers[i].text = code[i];
    }
    _focusNodes[5].requestFocus();
    setState(() {});
  }

  bool get _isComplete =>
      _controllers.every((c) => c.text.trim().isNotEmpty);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(
        bottom: MediaQuery.of(context).viewInsets.bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Top Timer Badge
          Container(
            margin: const EdgeInsets.only(bottom: 12),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
            decoration: BoxDecoration(
              color: const Color(0xFF121318).withOpacity(0.9),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: Colors.white12),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  width: 8,
                  height: 8,
                  decoration: const BoxDecoration(
                    color: Color(0xFFA2D5B1),
                    shape: BoxShape.circle,
                  ),
                ),
                const SizedBox(width: 6),
                Text(
                  '\$_timerSeconds',
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.bold,
                    fontSize: 13,
                  ),
                ),
              ],
            ),
          ),

          // Bottom Sheet Content Container
          Container(
            decoration: const BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.vertical(top: Radius.circular(36)),
            ),
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                // Modal Navigation Header
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    IconButton(
                      onPressed: () => Navigator.pop(context),
                      icon: const Icon(Icons.arrow_back, color: Colors.black),
                      style: IconButton.styleFrom(
                        backgroundColor: const Color(0xFFF2F2F5),
                      ),
                    ),
                    const Text(
                      'Confirmation Code',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        color: Colors.black,
                      ),
                    ),
                    IconButton(
                      onPressed: () => Navigator.pop(context),
                      icon: const Icon(Icons.close, color: Colors.black),
                      style: IconButton.styleFrom(
                        backgroundColor: const Color(0xFFF2F2F5),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 20),

                // 6 OTP Box Fields
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: List.generate(6, (index) {
                    return SizedBox(
                      width: 46,
                      height: 56,
                      child: TextField(
                        controller: _controllers[index],
                        focusNode: _focusNodes[index],
                        keyboardType: TextInputType.number,
                        textAlign: TextAlign.center,
                        maxLength: 1,
                        style: const TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.bold,
                          color: Colors.black,
                        ),
                        decoration: InputDecoration(
                          counterText: '',
                          contentPadding: EdgeInsets.zero,
                          enabledBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(16),
                            borderSide: const BorderSide(
                              color: Color(0xFFE2E8F0),
                              width: 1.5,
                            ),
                          ),
                          focusedBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(16),
                            borderSide: const BorderSide(
                              color: Color(0xFFA2D5B1),
                              width: 2.0,
                            ),
                          ),
                        ),
                        onChanged: (val) {
                          if (val.isNotEmpty && index < 5) {
                            _focusNodes[index + 1].requestFocus();
                          }
                          setState(() {});
                        },
                      ),
                    );
                  }),
                ),
                const SizedBox(height: 16),

                // Subtext Phone Info
                Text.rich(
                  TextSpan(
                    text: 'To confirm your account, enter the 6-digit code sent to ',
                    style: TextStyle(color: Colors.grey.shade600, fontSize: 13),
                    children: [
                      TextSpan(
                        text: widget.phoneNumber,
                        style: const TextStyle(
                          color: Colors.black,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ],
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 16),

                // Auto-fill OTP Chip Button
                ActionChip(
                  onPressed: _autoFillOtp,
                  backgroundColor: const Color(0xFFEBF5EE),
                  side: const BorderSide(color: Color(0xFFBEE2C8)),
                  avatar: const Icon(
                    Icons.auto_awesome,
                    size: 16,
                    color: Color(0xFF21613A),
                  ),
                  label: const Text(
                    'Auto-fill Verification OTP: 123456',
                    style: TextStyle(
                      color: Color(0xFF21613A),
                      fontWeight: FontWeight.bold,
                      fontSize: 12,
                    ),
                  ),
                ),
                const SizedBox(height: 20),

                // Next Button
                SizedBox(
                  width: double.infinity,
                  height: 52,
                  child: ElevatedButton(
                    onPressed: _isComplete
                        ? () {
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(
                                content: Text('OTP Verified Successfully!'),
                                backgroundColor: Color(0xFFA2D5B1),
                              ),
                            );
                            Navigator.pop(context);
                          }
                        : null,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFFA2D5B1),
                      disabledBackgroundColor: const Color(0xFFF2F2F5),
                      foregroundColor: const Color(0xFF0A0B0E),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(30),
                      ),
                    ),
                    child: const Text(
                      'Next',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 16),

                // Resend Row
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      "Didn't receive code?",
                      style: TextStyle(color: Colors.grey.shade500, fontSize: 13),
                    ),
                    Text(
                      _timerSeconds > 0
                          ? 'Resend in \${_timerSeconds}s'
                          : 'Resend Code',
                      style: const TextStyle(
                        color: Colors.black,
                        fontWeight: FontWeight.bold,
                        fontSize: 13,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,
  },
  {
    name: 'pubspec.yaml',
    path: 'pubspec.yaml',
    language: 'yaml',
    code: `name: uproll
description: "Uproll Mobile App in Flutter Dart"
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  google_fonts: ^6.1.0
  cupertino_icons: ^1.0.8

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true`,
  },
];

interface FlutterCodeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlutterCodeViewer: React.FC<FlutterCodeViewerProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const activeFile = FLUTTER_FILES[selectedFileIndex];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyAllCode = () => {
    const fullProjectText = FLUTTER_FILES.map(
      (f) => `// ==================== ${f.path} ====================\n\n${f.code}`
    ).join('\n\n\n');
    navigator.clipboard.writeText(fullProjectText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="w-full max-w-4xl bg-[#0E1015] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[85vh]">
        {/* Modal Top Bar */}
        <div className="px-5 py-4 bg-[#14171F] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white tracking-tight">
                  Flutter Dart Source Code
                </h2>
                <span className="bg-[#A2D5B1]/20 text-[#A2D5B1] text-[11px] font-bold px-2 py-0.5 rounded-full border border-[#A2D5B1]/30">
                  Dart 3.x
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Production-ready Flutter widgets for iOS & Android
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyAllCode}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy All Files</span>
            </button>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* File Tabs & Main Viewer Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* File Sidebar */}
          <div className="w-full md:w-64 bg-[#11131A] border-b md:border-b-0 md:border-r border-zinc-800 p-3 space-y-1 overflow-x-auto md:overflow-y-auto no-scrollbar flex md:flex-col gap-1 md:gap-0 shrink-0">
            <div className="hidden md:block text-[11px] font-bold text-zinc-500 uppercase tracking-wider px-2 py-1 mb-1">
              Flutter Files
            </div>
            {FLUTTER_FILES.map((file, idx) => {
              const isSelected = idx === selectedFileIndex;
              return (
                <button
                  key={file.name}
                  onClick={() => setSelectedFileIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between gap-2 shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#A2D5B1]/15 text-[#A2D5B1] font-bold border border-[#A2D5B1]/30'
                      : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCode className="w-4 h-4 shrink-0" />
                    <span className="truncate">{file.name}</span>
                  </div>
                  <span className="text-[10px] opacity-60 uppercase">{file.language}</span>
                </button>
              );
            })}
          </div>

          {/* Code Viewer Area */}
          <div className="flex-1 flex flex-col bg-[#090A0D] overflow-hidden relative">
            {/* File Path Header */}
            <div className="px-4 py-2.5 bg-[#0C0E12] border-b border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
              <span className="font-mono text-zinc-300 truncate">
                {activeFile.path}
              </span>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#A2D5B1] text-slate-900 font-bold text-xs hover:bg-[#91C8A1] transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Block */}
            <div className="flex-1 p-4 overflow-auto font-mono text-xs text-zinc-200 leading-relaxed no-scrollbar select-text">
              <pre>
                <code>{activeFile.code}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Modal Footer Instructions */}
        <div className="px-5 py-3 bg-[#11131A] border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A2D5B1]" />
            <span>
              To run in Flutter: <code className="text-zinc-200 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">flutter pub get</code> then <code className="text-zinc-200 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">flutter run</code>
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-300 font-bold hover:underline cursor-pointer"
          >
            Back to Interactive App
          </button>
        </div>
      </div>
    </div>
  );
};
