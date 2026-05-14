import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, ArrowRight, AlertTriangle, CheckCircle, RefreshCcw, Home } from 'lucide-react';
import { finalExamQuestions } from '../data/finalExam';
import { useApp } from '../context/AppContext';

export const FinalExamPage: React.FC<{ onHome: () => void }> = ({ onHome }) => {
  const { language } = useApp();
  const [currentStep, setCurrentStep] = useState<'intro' | 'exam' | 'result'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const L = language === 'tr' ? {
    title: 'Final Sınavı',
    desc: 'Bütün bölümleri bitirdin! Şimdi bilgilerini ölçme vakti.',
    start: 'Sınava Başla',
    next: 'Sonraki Soru',
    finish: 'Sınavı Bitir',
    result: 'Sınav Sonucu',
    total: 'Toplam Soru',
    correct: 'Doğru Sayısı',
    missing: 'Eksik Olduğun Konular',
    restart: 'Tekrar Dene',
    backHome: 'Ana Sayfaya Dön'
  } : {
    title: 'Final Exam',
    desc: 'You finished all lessons! Now time to test your knowledge.',
    start: 'Start Exam',
    next: 'Next Question',
    finish: 'Finish Exam',
    result: 'Exam Result',
    total: 'Total Questions',
    correct: 'Correct Answers',
    missing: 'Topics to Review',
    restart: 'Try Again',
    backHome: 'Back to Home'
  };

  const handleAnswer = (optionIdx: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = optionIdx;
    setUserAnswers(newAnswers);
  };

  const calculateResults = () => {
    let s = 0;
    const mistakes: string[] = [];
    finalExamQuestions.forEach((q, i) => {
      if (userAnswers[i] === q.tr.correctAnswer) {
        s++;
      } else {
        if (!mistakes.includes(q.topic)) mistakes.push(q.topic);
      }
    });
    setScore(s);
    setCurrentStep('result');
  };

  const getMissingTopics = () => {
    const mistakes: string[] = [];
    finalExamQuestions.forEach((q, i) => {
      if (userAnswers[i] !== q.tr.correctAnswer) {
        if (!mistakes.includes(q.topic)) mistakes.push(q.topic);
      }
    });
    return mistakes;
  };

  return (
    <div className="exam-container container">
      {currentStep === 'intro' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="exam-intro card text-center">
          <Trophy size={64} className="icon-trophy" />
          <h1>{L.title}</h1>
          <p>{L.desc}</p>
          <button className="btn-primary" onClick={() => setCurrentStep('exam')}>
            {L.start} <ArrowRight size={20} />
          </button>
        </motion.div>
      )}

      {currentStep === 'exam' && (
        <div className="exam-main">
          <div className="exam-progress">
            <span>{L.total}: {currentQuestionIndex + 1} / {finalExamQuestions.length}</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${((currentQuestionIndex + 1) / finalExamQuestions.length) * 100}%` }} />
            </div>
          </div>
          <motion.div key={currentQuestionIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="question-card card">
            <h3>{finalExamQuestions[currentQuestionIndex][language].question}</h3>
            <div className="options-grid">
              {finalExamQuestions[currentQuestionIndex][language].options.map((opt, i) => (
                <button
                  key={i}
                  className={`option-btn ${userAnswers[currentQuestionIndex] === i ? 'selected' : ''}`}
                  onClick={() => handleAnswer(i)}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="exam-footer">
              {currentQuestionIndex < finalExamQuestions.length - 1 ? (
                <button
                  className="btn-primary"
                  disabled={userAnswers[currentQuestionIndex] === undefined}
                  onClick={() => setCurrentQuestionIndex(i => i + 1)}
                >
                  {L.next}
                </button>
              ) : (
                <button
                  className="btn-primary btn-finish"
                  disabled={userAnswers[currentQuestionIndex] === undefined}
                  onClick={calculateResults}
                >
                  {L.finish}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {currentStep === 'result' && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="result-card card text-center">
          <h1>{L.result}</h1>
          <div className="score-circle">
            <span className="score-num">{score}</span>
            <span className="score-total">/ {finalExamQuestions.length}</span>
          </div>
          
          {getMissingTopics().length > 0 && (
            <div className="missing-topics">
              <h3><AlertTriangle size={20} /> {L.missing}</h3>
              <div className="topic-tags">
                {getMissingTopics().map(t => <span key={t} className="topic-tag">{t}</span>)}
              </div>
            </div>
          )}

          <div className="result-actions">
            <button className="btn-secondary" onClick={() => {
              setCurrentStep('intro');
              setCurrentQuestionIndex(0);
              setUserAnswers([]);
            }}>
              <RefreshCcw size={18} /> {L.restart}
            </button>
            <button className="btn-primary" onClick={onHome}>
              <Home size={18} /> {L.backHome}
            </button>
          </div>
        </motion.div>
      )}

      <style>{`
        .exam-container { padding: 4rem 1rem; max-width: 800px; margin: 0 auto; }
        .text-center { text-align: center; }
        .icon-trophy { color: #f59e0b; margin-bottom: 1.5rem; }
        .exam-progress { margin-bottom: 2rem; }
        .progress-bar { height: 8px; background: var(--bg-tertiary); border-radius: 4px; margin-top: 0.5rem; overflow: hidden; }
        .progress-fill { height: 100%; background: var(--accent-primary); transition: width 0.3s ease; }
        .options-grid { display: flex; flex-direction: column; gap: 1rem; margin: 2rem 0; }
        .option-btn { padding: 1.25rem; border: 1px solid var(--border-color); border-radius: 0.75rem; text-align: left; background: var(--bg-secondary); font-size: 1rem; transition: all 0.2s; }
        .option-btn.selected { border-color: var(--accent-primary); background: rgba(79, 70, 229, 0.05); color: var(--accent-primary); font-weight: 600; }
        .exam-footer { display: flex; justify-content: flex-end; }
        .score-circle { width: 150px; height: 150px; border: 8px solid var(--accent-primary); border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 2rem auto; }
        .score-num { font-size: 3rem; font-weight: 800; color: var(--accent-primary); line-height: 1; }
        .score-total { font-size: 1.2rem; color: var(--text-secondary); }
        .missing-topics { margin: 2rem 0; background: rgba(245, 158, 11, 0.05); padding: 1.5rem; border-radius: 1rem; border: 1px dashed #f59e0b; }
        .missing-topics h3 { display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: #d97706; margin-bottom: 1rem; }
        .topic-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; }
        .topic-tag { background: #fef3c7; color: #92400e; padding: 0.35rem 0.85rem; border-radius: 2rem; font-size: 0.85rem; font-weight: 600; }
        .result-actions { display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; }
      `}</style>
    </div>
  );
};
