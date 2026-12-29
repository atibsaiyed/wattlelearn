import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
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
import { colors } from './src/theme/tokens';
import { TabBar } from './src/components/TabBar';
import { BrandSplash } from './src/components/BrandSplash';
import { FadeSlideIn } from './src/components/FadeSlideIn';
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

const WattleLearnShell: React.FC<{ fontsReady: boolean }> = ({ fontsReady }) => {
  const { state, loaded, completeSession, completeOnboarding } = useProgress();
  const [activeTab, setActiveTab] = useState<TabRoute>('home');
  const [activeQuiz, setActiveQuiz] = useState<QuizSessionConfig | null>(null);
  const [quizResult, setQuizResult] = useState<ResultState | null>(null);
  const [splashDone, setSplashDone] = useState(false);

  const isReady = fontsReady && loaded;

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

  const renderContent = () => {
    if (!isReady) {
      return <View style={styles.screenFill} />;
    }

    if (!state.onboardingComplete) {
      return (
        <SafeAreaView style={styles.safeArea}>
          <OnboardingScreen
            onComplete={(year, name, dailyGoal) => {
              setActiveTab('home');
              completeOnboarding(year, name, dailyGoal);
            }}
          />
        </SafeAreaView>
      );
    }

    if (activeQuiz) {
      return (
        <SafeAreaView style={styles.safeArea}>
          <FadeSlideIn duration={280} distance={18} style={styles.screenFill}>
            <QuizScreen
              config={activeQuiz}
              onExit={() => setActiveQuiz(null)}
              onFinish={handleFinishQuiz}
            />
          </FadeSlideIn>
        </SafeAreaView>
      );
    }

    if (quizResult) {
      return (
        <SafeAreaView style={styles.safeArea}>
          <FadeSlideIn duration={320} distance={20} style={styles.screenFill}>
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
          </FadeSlideIn>
        </SafeAreaView>
      );
    }

    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.body}>
          <FadeSlideIn key={activeTab} duration={260} distance={10} style={styles.screenFill}>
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
          </FadeSlideIn>
        </View>
        <View style={styles.tabWrap}>
          <TabBar
            active={activeTab}
            onSelect={setActiveTab}
            mistakeCount={state.mistakeIds.length}
          />
        </View>
      </SafeAreaView>
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar style={!splashDone || activeTab === 'home' && !activeQuiz && !quizResult && state.onboardingComplete ? 'light' : 'dark'} />
      {renderContent()}
      {!splashDone && (
        <BrandSplash ready={isReady} onFinished={() => setSplashDone(true)} />
      )}
    </View>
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

  return (
    <SafeAreaProvider>
      <ProgressProvider>
        <WattleLearnShell fontsReady={fontsLoaded} />
      </ProgressProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  screenFill: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  tabWrap: {
    backgroundColor: colors.bg,
    paddingBottom: 4,
  },
});
