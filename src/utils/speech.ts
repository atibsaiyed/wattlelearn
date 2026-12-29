import * as Speech from 'expo-speech';

/**
 * Cross-platform Read-Aloud helper powered by expo-speech.
 * Uses Australian English ('en-AU') for natural Aussie pronunciation
 * and gracefully falls back to platform defaults when unavailable.
 */
export function speakText(
  text: string,
  options?: {
    rate?: number;
    onDone?: () => void;
    onStopped?: () => void;
  }
) {
  try {
    void Speech.stop();
    Speech.speak(text, {
      language: 'en-AU',
      rate: options?.rate ?? 0.94,
      pitch: 1.0,
      onDone: options?.onDone,
      onStopped: options?.onStopped,
      onError: options?.onStopped,
    });
  } catch {
    options?.onStopped?.();
  }
}

export function stopSpeaking() {
  try {
    void Speech.stop();
  } catch {
    // ignore on unsupported hosts
  }
}
