import { useCallback, useEffect, useState } from 'react'
import type { Question, QuizSession } from '../types'
import { pickRandomQuestions, SESSION_SIZE } from '../utils/quiz'
import { loadSession, saveSession, clearSession } from '../utils/storage'

function createNewSession(name: string, questions: Question[]): QuizSession {
  const picked = pickRandomQuestions(questions, SESSION_SIZE)
  return {
    studentName: name,
    questionIds: picked.map((q) => q.id),
    currentIndex: 0,
    answers: {},
    startedAt: new Date().toISOString(),
  }
}

export function useStudentSession(allQuestions: Question[]) {
  const [session, setSession] = useState<QuizSession | null>(() => loadSession())

  useEffect(() => {
    if (session) {
      saveSession(session)
    }
  }, [session])

  const startSession = useCallback(
    (name: string) => {
      const newSession = createNewSession(name.trim(), allQuestions)
      setSession(newSession)
    },
    [allQuestions],
  )

  const regenerateSession = useCallback(() => {
    if (!session) return
    const newSession = createNewSession(session.studentName, allQuestions)
    setSession(newSession)
  }, [session, allQuestions])

  const answerQuestion = useCallback((questionId: string, optionId: string) => {
    setSession((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: optionId },
      }
    })
  }, [])

  const goNext = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev
      return { ...prev, currentIndex: prev.currentIndex + 1 }
    })
  }, [])

  const resetAll = useCallback(() => {
    clearSession()
    setSession(null)
  }, [])

  const isComplete =
    session !== null && session.currentIndex >= session.questionIds.length

  return {
    session,
    startSession,
    regenerateSession,
    answerQuestion,
    goNext,
    resetAll,
    isComplete,
  }
}
