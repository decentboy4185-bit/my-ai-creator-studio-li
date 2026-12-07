AI CREATOR STUDIO — PERSONAL STARTER BUILD (v0.1)
=================================================

Aap ke liye kya working hai:
1) Voice Studio: Android/browser ke installed speech voices se text bolta hai.
2) Image Studio: local text-based concept poster banata aur PNG download karta hai.
3) Subtitle Studio: line-by-line text ko SRT file mein convert karta hai (placeholder timing).
4) Video Studio: aapki apni photos ka simple motion slideshow WebM record karta hai, agar browser MediaRecorder support kare.
5) Auto Director: ek prompt se storyboard aur narration draft banata hai.
6) My Projects: scripts/notes isi browser ke local storage mein save karta hai.

Kya abhi AI generation nahi hai:
- Real AI text-to-image
- Real AI text-to-video / image-to-video
- Automatic Urdu speech recognition and word-level subtitle timing
- Full timeline editor / MP4 export

In features ke liye provider API integration aur quota chahiye. Kisi provider ka free tier unlimited nahi samjhein. API keys ko public frontend mein rakhna unsafe hai; secure backend/proxy zaroori hoga.

ANDROID PAR RUN / INSTALL:
A) Is ZIP ko extract karein.
B) Folder ko HTTPS static hosting par upload karein (misal: apna private GitHub Pages repo ya koi static host). Public repo par personal content/API keys na rakhein.
C) Samsung Internet/Chrome mein deployed HTTPS URL open karein.
D) Chrome menu ⋮ > Add to Home screen / Install app.
E) App icon se open karein.

LOCAL TEST:
A simple local web server se folder serve karein. Direct file:// open karne par service worker/PWA installation kaam nahi karegi.
Desktop par Python: python -m http.server 8000
Phir browser: http://localhost:8000

IMPORTANT:
- TTS ki Urdu voice availability phone/browser par depend karti hai. Android Settings > General management > Text-to-speech output mein available voices check karein.
- Video export WebM hai, MP4 nahi. Device browser ke hisaab se recording support badal sakti hai.
- App online AI APIs ko abhi call nahi karti. Is starter ko jaan-boojh kar paid API ya hidden billing se connect nahi kiya gaya.
- Project notes browser local storage mein hain; browser data clear karne se delete ho sakte hain. Backup abhi manually copy karein.
