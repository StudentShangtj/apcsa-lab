'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Video, Calendar, Clock, CheckCircle2, PlayCircle, MessageSquare } from 'lucide-react'

export default function LiveClass() {
  const liveClasses = [
    {
      id: 1,
      title: 'Unit 3 Review: Inheritance & Polymorphism',
      status: 'upcoming',
      date: 'Oct 30, 2026',
      time: '10:00 AM - 11:30 AM',
      recordingAvailable: false,
      joinLink: '#'
    },
    {
      id: 2,
      title: 'Midterm Exam Review Session',
      status: 'completed',
      date: 'Oct 25, 2026',
      time: '2:00 PM - 3:30 PM',
      recordingAvailable: true,
      joinLink: null
    },
    {
      id: 3,
      title: 'Introduction to Arrays',
      status: 'completed',
      date: 'Oct 23, 2026',
      time: '10:00 AM - 11:30 AM',
      recordingAvailable: true,
      joinLink: null
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Live Classes</h1>
        <p className="text-slate-600">Join live sessions and access recordings</p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Next Live Class</h2>
        <Card className="border-2 border-blue-500 shadow-xl bg-gradient-to-br from-blue-50 to-cyan-50">
          <CardContent className="p-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
            <Video className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Class Integration</h3>
          <p className="text-slate-600 mb-6">Starts in 2 days • 10:00 AM</p>
          <div className="flex justify-center gap-4">
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-lg px-8 py-6">
              <PlayCircle className="w-5 h-5 mr-2" />
              Join Class
            </Button>
          </div>
          <div className="mt-4 text-sm text-slate-500">
            <Calendar className="w-4 h-4 inline mr-1" /> Oct 30, 2026
            <span className="mx-2">•</span>
            <Clock className="w-4 h-4 inline mr-1" /> 10:00 AM - 11:30 AM
          </div>
        </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-bold text-slate-800 mb-4">All Classes</h2>
      <div className="space-y-4">
        {liveClasses.map((cls) => (
          <Card key={cls.id} className="border border-slate-200 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <CardTitle className="text-lg font-bold text-slate-800">{cls.title}</CardTitle>
                    <Badge className={
                      cls.status === 'upcoming' ? 'bg-blue-500' : 'bg-slate-500'
                    }>
                      {cls.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                    </Badge>
                    {cls.recordingAvailable && (
                      <Badge className="bg-green-500">Recording Available</Badge>
                    )}
                  </div>
                  <CardDescription className="flex items-center gap-2 text-slate-500">
                    <Calendar className="w-4 h-4" /> {cls.date}
                    <span className="mx-1">•</span>
                    <Clock className="w-4 h-4" /> {cls.time}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                {cls.status === 'upcoming' && (
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Join
                  </Button>
                )}
                {cls.recordingAvailable && (
                  <Button variant="secondary">
                    <Video className="w-4 h-4 mr-2" />
                    Watch Recording
                  </Button>
                )}
                <Button variant="ghost">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  View Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
