'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Clock, CheckCircle2, AlertCircle, Upload } from 'lucide-react'

export default function Assignments() {
  const assignments = [
    {
      id: 1,
      title: 'Week 5 Programming Lab: Poster Class',
      type: 'Programming',
      status: 'submitted',
      dueDate: 'Oct 28, 2026',
      submittedDate: 'Oct 27, 2026',
      score: 92,
      feedback: 'Great job! Your code is well-organized and follows Java conventions perfectly.'
    },
    {
      id: 2,
      title: 'Unit 2 FRQ Response',
      type: 'FRQ',
      status: 'late',
      dueDate: 'Oct 25, 2026',
      submittedDate: null,
      score: null,
      feedback: null
    },
    {
      id: 3,
      title: 'Array Operations Worksheet',
      type: 'Worksheet',
      status: 'not_started',
      dueDate: 'Nov 1, 2026',
      submittedDate: null,
      score: null,
      feedback: null
    },
    {
      id: 4,
      title: 'Midterm Project: Student Grading System',
      type: 'Project',
      status: 'graded',
      dueDate: 'Oct 20, 2026',
      submittedDate: 'Oct 18, 2026',
      score: 88,
      feedback: 'Excellent implementation! Consider adding more comments to your classes.'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Assignments</h1>
        <p className="text-slate-600">View and manage your course assignments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
            <p className="text-slate-600 text-sm">Total</p>
          </CardContent>
        </Card>
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">2</div>
            <p className="text-slate-600 text-sm">Submitted</p>
          </CardContent>
        </Card>
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">1</div>
            <p className="text-slate-600 text-sm">Pending</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {assignments.map((assignment) => (
          <Card key={assignment.id} className="border border-slate-200 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <CardTitle className="text-lg font-bold text-slate-800">{assignment.title}</CardTitle>
                    <Badge variant="secondary">{assignment.type}</Badge>
                    <Badge className={
                      assignment.status === 'graded' ? 'bg-green-500' :
                      assignment.status === 'submitted' ? 'bg-blue-500' :
                      assignment.status === 'late' ? 'bg-red-500' : 'bg-yellow-500'
                    }>
                      {assignment.status === 'not_started' ? 'Not Started' :
                       assignment.status === 'submitted' ? 'Submitted' :
                       assignment.status === 'graded' ? 'Graded' : 'Late'}
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-4 h-4" />
                    Due: {assignment.dueDate}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {assignment.feedback && (
                <div className="mb-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-sm font-medium text-slate-700 mb-1">Instructor Feedback:</p>
                  <p className="text-sm text-slate-600">{assignment.feedback}</p>
                  {assignment.score !== null && (
                    <p className="text-sm font-bold text-green-600 mt-2">Score: {assignment.score}/100</p>
                  )}
                </div>
              )}
              
              <div className="flex gap-3">
                {assignment.status === 'not_started' || assignment.status === 'late' ? (
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                    <Upload className="w-4 h-4 mr-2" />
                    Submit Assignment
                  </Button>
                ) : (
                  <Button variant="secondary">
                    View Submission
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
