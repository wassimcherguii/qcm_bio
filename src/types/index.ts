export interface Section {
  id: string
  title: string
  contentHtml: string
}

export interface Course {
  id: string
  title: string
  sections: Section[]
}

export interface QuestionOption {
  id: string
  text: string
}

export interface Question {
  id: string
  sectionId: string
  text: string
  options: QuestionOption[]
  correctOptionId: string
}

export interface CourseDatabase {
  course: Course
  questions: Question[]
}

export interface QuizSession {
  studentName: string
  questionIds: string[]
  currentIndex: number
  answers: Record<string, string>
  startedAt: string
}
