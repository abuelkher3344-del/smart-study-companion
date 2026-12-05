import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import StageOnboarding from './components/StageOnboarding';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SmartSummarizer from './components/SmartSummarizer';
import SmartFlashcards from './components/SmartFlashcards';
import QuizGenerator from './components/QuizGenerator';
import StepByStepSolver from './components/StepByStepSolver';
import PomodoroPlanner from './components/PomodoroPlanner';
import LanguageHub from './components/LanguageHub';
import SettingsPage from './components/SettingsPage';

function AppShell() {
  const { stage, activeTab } = useApp();

  if (!stage) {
    return <StageOnboarding />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'summarizer':
        return <SmartSummarizer />;
      case 'flashcards':
        return <SmartFlashcards />;
      case 'quiz':
        return <QuizGenerator />;
      case 'solver':
        return <StepByStepSolver />;
      case 'pomodoro':
        return <PomodoroPlanner />;
      case 'language':
        return <LanguageHub />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
