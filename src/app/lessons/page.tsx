'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Video, FileText, BookOpen, CheckCircle2, PlayCircle } from 'lucide-react'

export default function Lessons() {
  const units = [
    {
      number: 1,
      title: 'Java Fundamentals',
      lessons: [
        { title: 'Introduction to Java', type: 'video', duration: '12:30', completed: true },
        { title: 'Variables & Data Types', type: 'video', duration: '18:45', completed: true },
        { title: 'Control Flow', type: 'video', duration: '22:10', completed: true },
      ]
    },
    {
      number: 2,
      title: 'Object-Oriented Programming',
      lessons: [
        { title: 'Classes & Objects', type: 'video', duration: '25:00', completed: true },
        { title: 'Inheritance', type: 'video', duration: '20:30', completed: false },
        { title: 'Polymorphism', type: 'video', duration: '18:00', completed: false },
      ]
    },
    {
      number: 3,
      title: 'Data Structures',
      lessons: [
        { title: 'Arrays & ArrayLists', type: 'guide', duration: '—', completed: false },
        { title: '2D Arrays', type: 'video', duration: '28:15', completed: false },
      ]
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Lessons</h1>
        <p className="text-slate-600">Navigate through course units and access learning materials</p>
      </div>

      <div className="space-y-6">
        {units.map((unit) => (
          <Card key={unit.number} className="border border-slate-200 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold text-slate-800">Unit {unit.number}: {unit.title}</CardTitle>
                  <CardDescription className="text-slate-500">{unit.lessons.length} lessons</CardDescription>
                </div>
                <Badge className="bg-blue-500">
                  {unit.lessons.filter(l => l.completed).length}/{unit.lessons.length} Complete
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {unit.lessons.map((lesson, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      lesson.type === 'video' 
                        ? 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600' 
                        : 'bg-gradient-to-br from-cyan-100 to-cyan-200 text-cyan-600'
                    }`}>
                      {lesson.type === 'video' ? (
                        lesson.completed ? <CheckCircle2 className="w-6 h-6" /> : <PlayCircle className="w-6 h-6" />
                      ) : (
                        <BookOpen className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${lesson.completed ? 'text-slate-700' : 'text-slate-900'}`}>
                        {lesson.title}
                      </p>
                      <p className="text-sm text-slate-500">{lesson.type === 'video' ? `Video • ${lesson.duration}` : 'Guide'}</p>
                    </div>
                    {lesson.completed && (
                      <Badge className="bg-green-500">Completed</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
