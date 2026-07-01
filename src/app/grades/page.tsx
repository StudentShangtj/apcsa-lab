'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Award, TrendingUp, CheckCircle2, BookOpen } from 'lucide-react'

export default function Grades() {
  const grades = [
    {
      category: 'Homework',
      weight: 15,
      assignments: [
        { name: 'Week 1 HW', score: 95, total: 100 },
        { name: 'Week 2 HW', score: 90, total: 100 },
        { name: 'Week 3 HW', score: 88, total: 100 },
      ]
    },
    {
      category: 'Quizzes',
      weight: 20,
      assignments: [
        { name: 'Quiz 1: Java Basics', score: 85, total: 100 },
        { name: 'Quiz 2: OOP', score: 92, total: 100 },
      ]
    },
    {
      category: 'Projects',
      weight: 30,
      assignments: [
        { name: 'Midterm Project', score: 88, total: 100 },
      ]
    },
    {
      category: 'Exams',
      weight: 35,
      assignments: [
        { name: 'Midterm Exam', score: 90, total: 100 },
      ]
    }
  ]

  const calculateCategoryAverage = (category: typeof grades[0]) => {
    const total = category.assignments.reduce((sum, a) => sum + a.total, 0)
    const score = category.assignments.reduce((sum, a) => sum + a.score, 0)
    return Math.round((score / total) * 100)
  }

  const overallGrade = grades.reduce((sum, cat) => {
    const avg = calculateCategoryAverage(cat)
    return sum + (avg * cat.weight / 100)
  }, 0)

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Grades</h1>
        <p className="text-slate-600">Track your course performance</p>
      </div>

      <Card className="border border-slate-200 shadow-xl mb-8">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">{Math.round(overallGrade)}%</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Overall Grade</h2>
                <p className="text-xl text-green-600 font-medium flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" /> A-
                </p>
                <p className="text-slate-500 mt-1">Great work! Keep it up!</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="font-bold text-green-700">4</p>
                <p className="text-sm text-green-600">A Grades</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-bold text-blue-700">3</p>
                <p className="text-sm text-blue-600">B Grades</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {grades.map((category, i) => {
          const avg = calculateCategoryAverage(category)
          return (
            <Card key={i} className="border border-slate-200 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold text-slate-800">{category.category}</CardTitle>
                    <CardDescription className="text-slate-500">{category.weight}% of grade</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">{avg}%</p>
                    <Badge className={avg >= 90 ? 'bg-green-500' : avg >= 80 ? 'bg-blue-500' : 'bg-yellow-500'}>
                      {avg >= 90 ? 'A' : avg >= 80 ? 'B' : avg >= 70 ? 'C' : 'D'}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.assignments.map((assignment, j) => (
                    <div key={j} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <BookOpen className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="font-medium text-slate-800">{assignment.name}</p>
                          <p className="text-sm text-slate-500">{assignment.score}/{assignment.total} points</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-800">{Math.round((assignment.score/assignment.total)*100)}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
