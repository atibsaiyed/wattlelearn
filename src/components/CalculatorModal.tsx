import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { X, Delete } from 'lucide-react-native';
import { colors, fonts, radius, shadows } from '../theme/tokens';

interface CalculatorModalProps {
  visible: boolean;
  onClose: () => void;
}

const KEYS = [
  ['C', '√', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', 'DEL', '='],
];

export const CalculatorModal: React.FC<CalculatorModalProps> = ({ visible, onClose }) => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [resetNext, setResetNext] = useState(false);

  const compute = (a: number, b: number, operator: string): number => {
    switch (operator) {
      case '+':
        return a + b;
      case '−':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  };

  const formatNum = (val: number): string => {
    if (!Number.isFinite(val)) return 'Error';
    return String(Number(val.toFixed(8)));
  };

  const handleKey = (k: string) => {
    if (k === 'C') {
      setDisplay('0');
      setPrevValue(null);
      setOp(null);
      setResetNext(false);
      return;
    }
    if (k === 'DEL') {
      if (resetNext || display === 'Error') {
        setDisplay('0');
        setResetNext(false);
        return;
      }
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
      return;
    }
    if (k === '√') {
      const n = Number(display);
      setDisplay(n >= 0 ? formatNum(Math.sqrt(n)) : 'Error');
      setResetNext(true);
      return;
    }
    if (k === '%') {
      const n = Number(display);
      setDisplay(formatNum(n / 100));
      setResetNext(true);
      return;
    }
    if (['+', '−', '×', '÷'].includes(k)) {
      const current = Number(display);
      if (prevValue !== null && op && !resetNext) {
        const res = compute(prevValue, current, op);
        setPrevValue(res);
        setDisplay(formatNum(res));
      } else {
        setPrevValue(current);
      }
      setOp(k);
      setResetNext(true);
      return;
    }
    if (k === '=') {
      if (prevValue !== null && op) {
        const res = compute(prevValue, Number(display), op);
        setDisplay(formatNum(res));
        setPrevValue(null);
        setOp(null);
        setResetNext(true);
      }
      return;
    }
    if (k === '.') {
      if (resetNext) {
        setDisplay('0.');
        setResetNext(false);
      } else if (!display.includes('.')) {
        setDisplay(display + '.');
      }
      return;
    }
    // Digit
    if (resetNext || display === '0' || display === 'Error') {
      setDisplay(k);
      setResetNext(false);
    } else if (display.length < 12) {
      setDisplay(display + k);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>NAPLAN Calculator</Text>
            <Pressable onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close calculator">
              <X size={20} color={colors.inkSoft} />
            </Pressable>
          </View>
          <View style={styles.screen}>
            <Text style={styles.opHint}>{op && prevValue !== null ? `${formatNum(prevValue)} ${op}` : ' '}</Text>
            <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
              {display}
            </Text>
          </View>
          <View style={styles.grid}>
            {KEYS.map((row, rIdx) => (
              <View key={rIdx} style={styles.row}>
                {row.map((k) => {
                  const isOp = ['÷', '×', '−', '+'].includes(k);
                  const isEq = k === '=';
                  const isFn = ['C', '√', '%'].includes(k);
                  return (
                    <Pressable
                      key={k}
                      onPress={() => handleKey(k)}
                      style={({ pressed }) => [
                        styles.key,
                        isOp && styles.keyOp,
                        isEq && styles.keyEq,
                        isFn && styles.keyFn,
                        pressed && { opacity: 0.78, transform: [{ scale: 0.96 }] },
                      ]}
                      accessibilityLabel={`Calculator key ${k}`}
                    >
                      {k === 'DEL' ? (
                        <Delete size={19} color={colors.ink} />
                      ) : (
                        <Text
                          style={[
                            styles.keyText,
                            (isOp || isEq) && { color: '#FFFFFF' },
                          ]}
                        >
                          {k}
                        </Text>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(28,36,38,0.68)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 1000,
  },
  sheet: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    zIndex: 1001,
    elevation: 20,
    ...shadows.floating,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontFamily: fonts.displaySemi,
    fontSize: 17,
    color: colors.ink,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.bgElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screen: {
    backgroundColor: '#1C2426',
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  opHint: {
    fontFamily: fonts.bodySemi,
    fontSize: 12,
    color: '#8DA3A8',
    marginBottom: 2,
  },
  displayText: {
    fontFamily: fonts.mono,
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  grid: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  key: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.bgElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: colors.borderStrong,
  },
  keyFn: {
    backgroundColor: colors.goldLight,
    borderBottomColor: '#E5C675',
  },
  keyOp: {
    backgroundColor: colors.reading,
    borderBottomColor: colors.readingDark,
  },
  keyEq: {
    backgroundColor: colors.teal,
    borderBottomColor: colors.tealDark,
  },
  keyText: {
    fontFamily: fonts.displaySemi,
    fontSize: 18,
    color: colors.ink,
  },
});
