import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export function triggerSuccess(enabled: boolean) {
  if (!enabled || Platform.OS === 'web') return;
  try {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // ignore on unsupported devices
  }
}

export function triggerError(enabled: boolean) {
  if (!enabled || Platform.OS === 'web') return;
  try {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch {
    // ignore
  }
}

export function triggerTap(enabled: boolean) {
  if (!enabled || Platform.OS === 'web') return;
  try {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // ignore
  }
}
