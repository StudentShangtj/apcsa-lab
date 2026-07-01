'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, CheckCircle2, Zap } from 'lucide-react'

export default function Practice() {
  const practiceSets = [
    {
      id: 1,
      title: 'Unit 1 MCQ Practice',
      type: 'mcq',
      questions: 25,
      progress: 100,
      score: 88,
      time: '35 min'
    },
    {
      id: 2,
      title: 'Unit 2 FRQ: Classes',
      type: 'frq',
      questions: 4,
      progress: 60,
      score: null,
      time: '90 min'
    },
    {
      id: 3,
      title: 'Full Practice Exam 1',
      type: 'exam',
      questions: 40,
      progress: 0,
      score: null,
      time: '3 hours'
    },
    {
      id: 4,
      title: 'Array Operations Drill',
      type: 'mcq',
      questions: 15,
      progress: 0,
      score: null,
      time: '20 min'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">AP Practice Portal</h1>
        <p className="text-slate-600">Master AP Computer Science A with targeted practice sets</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
            <p className="text-slate-600 text-sm">Practice Sets</p>
          </CardContent>
        </Card>
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-cyan-600 mb-2">5</div>
            <p className="text-slate-600 text-sm">Completed</p>
          </CardContent>
        </Card>
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
            <p className="text-slate-600 text-sm">Avg Score</p>
          </CardContent>
        </Card>
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">4.2h</div>
            <p className="text-slate-600 text-sm">Practice Time</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {practiceSets.map((set) => (
          <Card key={set.id} className="border border-slate-200 shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <Badge className={`mb-2 ${
                    set.type === 'mcq' ? 'bg-blue-500' : 
                    set.type === 'frq' ? 'bg-cyan-500' : 'bg-purple-500'
                  }`}>
                    {set.type === 'mcq' ? 'MCQ' : set.type === 'frq' ? 'FRQ' : 'Full Exam'}
                  </Badge>
                  <CardTitle className="text-lg font-bold text-slate-800">{set.title}</CardTitle>
                  <CardDescription className="text-slate-500">
                    {set.questions} questions • {set.time}
                  </CardDescription>
                </div>
                {set.progress === 100 && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                {set.progress > 0 && set.progress < 100 && <Zap className="w-6 h-6 text-yellow-500" />}
              </div>
            </CardHeader>
            <CardContent>
              {set.progress > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Progress</span>
                    <span className="text-blue-600 font-medium">{set.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all"
                      style={{ width: `${set.progress}%` }}
                    />
                  </div>
                </div>
              )}
              {set.score !== null && (
                <p className="text-sm text-slate-600 mb-4">Score: <span className="font-bold text-green-600">{set.score}%</span></p>
              )}
              <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                {set.progress === 100 ? 'Review' : set.progress > 0 ? 'Continue' : 'Start Practice'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
