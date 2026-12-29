import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Fredoka_500Medium,
  Fredoka_600SemiBold,
  Fredoka_700Bold,
} from '@expo-google-fonts/fredoka';
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';

import { ProgressProvider, useProgress } from './src/store/storage';
import {
  AnsweredItem,
  ProficiencyLevel,
  QuizSessionConfig,
  TabRoute,
} from './src/types';
import { colors, fonts } from './src/theme/tokens';
import { TabBar } from './src/components/TabBar';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { PracticeScreen } from './src/screens/PracticeScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { WritingScreen } from './src/screens/WritingScreen';
import { ProgressScreen } from './src/screens/ProgressScreen';
import { ParentsScreen } from './src/screens/ParentsScreen';

interface ResultState {
  config: QuizSessionConfig;
  items: AnsweredItem[];
  xpEarned: number;
  proficiency: ProficiencyLevel;
  newlyUnlocked: string[];
}

const RooPrepShell: React.FC = () => {
  const { state, loaded, completeSession, completeOnboarding } = useProgress();
  const [activeTab, setActiveTab] = useState<TabRoute>('home');
  const [activeQuiz, setActiveQuiz] = useState<QuizSessionConfig | null>(null);
  const [quizResult, setQuizResult] = useState<ResultState | null>(null);

  if (!loaded) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={colors.teal} />
        <Text style={styles.splashText}>Loading WattleLearn…</Text>
      </View>
    );
  }

  if (!state.onboardingComplete) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <OnboardingScreen
          onComplete={(year, name) => {
            setActiveTab('home');
            completeOnboarding(year, name);
          }}
        />
      </SafeAreaView>
    );
  }

  const handleStartQuiz = (config: QuizSessionConfig) => {
    setQuizResult(null);
    setActiveQuiz(config);
  };

  const handleFinishQuiz = (items: AnsweredItem[]) => {
    if (!activeQuiz) return;
    if (items.length === 0) {
      setActiveQuiz(null);
      return;
    }
    const { xpEarned, newlyUnlocked, proficiency } = completeSession(activeQuiz, items);
    setQuizResult({
      config: activeQuiz,
      items,
      xpEarned,
      proficiency,
      newlyUnlocked,
    });
    setActiveQuiz(null);
  };

  if (activeQuiz) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <QuizScreen
          config={activeQuiz}
          onExit={() => setActiveQuiz(null)}
          onFinish={handleFinishQuiz}
        />
      </SafeAreaView>
    );
  }

  if (quizResult) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ResultsScreen
          config={quizResult.config}
          items={quizResult.items}
          xpEarned={quizResult.xpEarned}
          proficiency={quizResult.proficiency}
          newlyUnlocked={quizResult.newlyUnlocked}
          onDone={() => {
            setQuizResult(null);
            setActiveTab('home');
          }}
          onRetryMissed={(missedIds) => {
            const cfg: QuizSessionConfig = {
              mode: 'mistakes',
              domain: 'mixed',
              year: quizResult.config.year,
              title: 'Review Missed Questions',
              questionIds: missedIds,
            };
            setQuizResult(null);
            setActiveQuiz(cfg);
          }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.body}>
        {activeTab === 'home' && (
          <HomeScreen onStartQuiz={handleStartQuiz} onNavigate={setActiveTab} />
        )}
        {activeTab === 'practice' && (
          <PracticeScreen onStartQuiz={handleStartQuiz} />
        )}
        {activeTab === 'write' && <WritingScreen />}
        {activeTab === 'progress' && (
          <ProgressScreen onStartQuiz={handleStartQuiz} />
        )}
        {activeTab === 'parents' && <ParentsScreen />}
      </View>
      <TabBar
        active={activeTab}
        onSelect={setActiveTab}
        mistakeCount={state.mistakeIds.length}
      />
    </SafeAreaView>
  );
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Fredoka_500Medium,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={colors.teal} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ProgressProvider>
        <RooPrepShell />
      </ProgressProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  body: {
    flex: 1,
  },
  splash: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  splashText: {
    fontSize: 16,
    color: colors.tealDark,
    fontWeight: '600',
  },
});
