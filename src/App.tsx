import { useMemo } from 'react'
import courseData from './data/biology-course.json'
import type { CourseDatabase } from './types'
import { useStudentSession } from './hooks/useStudentSession'
import { getEncouragingMessage, getScore } from './utils/quiz'
import { CuteBackground } from './components/CuteBackground'
import { WelcomeScreen } from './components/WelcomeScreen'
import { QuizScreen } from './components/QuizScreen'
import { SessionComplete } from './components/SessionComplete'

const db = courseData as CourseDatabase

export default function App() {
  const { course, questions: allQuestions } = db

  const {
    session,
    startSession,
    regenerateSession,
    answerQuestion,
    goNext,
    resetAll,
    isComplete,
  } = useStudentSession(allQuestions)

  const sessionQuestions = useMemo(() => {
    if (!session) return []
    return session.questionIds
      .map((id) => allQuestions.find((q) => q.id === id))
      .filter((q): q is NonNullable<typeof q> => q !== undefined)
  }, [session, allQuestions])

  if (!session) {
    return (
      <>
        <CuteBackground />
        <WelcomeScreen courseTitle={course.title} onStart={startSession} />
      </>
    )
  }

  if (isComplete) {
    const score = getScore(session.answers, sessionQuestions)
    const message = getEncouragingMessage(score, sessionQuestions.length)

    return (
      <>
        <CuteBackground />
        <SessionComplete
          studentName={session.studentName}
          score={score}
          total={sessionQuestions.length}
          message={message}
          onRegenerate={regenerateSession}
          onChangeName={resetAll}
        />
      </>
    )
  }

  return (
    <>
      <CuteBackground />
      <QuizScreen
        studentName={session.studentName}
        course={course}
        questions={sessionQuestions}
        currentIndex={session.currentIndex}
        answers={session.answers}
        onAnswer={answerQuestion}
        onNext={goNext}
        onRegenerate={regenerateSession}
      />
    </>
  )
}
