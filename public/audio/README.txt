Letakkan file rekaman suara (voiceover) Anda di folder ini, misalnya:
- scene2.mp3 (atau .wav)
- scene3.mp3
- scene4.mp3
- scene5.mp3

Lalu aktifkan (uncomment) komponen <Audio src={staticFile("audio/sceneX.mp3")} /> di masing-masing file scene pada folder src/scenes/ dan sesuaikan durasi detik pada src/timings.ts.
