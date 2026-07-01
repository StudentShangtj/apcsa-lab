'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { PlayCircle, FileText, CheckCircle2, Calendar, Video, MessageSquare, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Circular Progress Component
function CircularProgress({ progress, size = 120, strokeWidth = 8 }: { progress: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-slate-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-blue-500 transition-all duration-1000"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-slate-800">{progress}%</span>
        <span className="text-xs text-slate-500">Complete</span>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Student Dashboard</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* My Learning Pathway */}
          <Card className="border border-slate-200 shadow-xl shadow-blue-900/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-800">My Learning Pathway</CardTitle>
                  <CardDescription className="text-slate-500">Track your progress through the course</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-8">
                <CircularProgress progress={72} />
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Overall Course Progress</span>
                      <span className="text-sm text-blue-600 font-semibold">72%</span>
                    </div>
                    <Progress value={72} className="h-2 bg-slate-200" />
                  </div>
                  
                  {/* Task Cards */}
                  <div className="space-y-3">
                    {[
                      { title: 'Unit 3: Classes & Objects', type: 'Video', deadline: null, completed: true },
                      { title: 'Week 5 Programming Lab', type: 'Assignment', deadline: 'Oct 28', completed: false },
                    ].map((task, i) => (
                      <Card key={i} className="border border-slate-200 bg-gradient-to-br from-white to-slate-50">
                        <CardContent className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {task.type === 'Video' ? (
                              <Video className="w-5 h-5 text-blue-500" />
                            ) : (
                              <FileText className="w-5 h-5 text-cyan-500" />
                            )}
                            <div>
                              <p className="font-medium text-slate-800">{task.title}</p>
                              {task.deadline && (
                                <p className="text-sm text-slate-500 flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  Due: {task.deadline}
                                </p>
                              )}
                            </div>
                          </div>
                          <Badge variant={task.completed ? 'default' : 'secondary'} className={task.completed ? 'bg-green-500 hover:bg-green-600' : ''}>
                            {task.completed ? 'Completed' : task.type}
                          </Badge>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Java Code & Algorithmic Illustration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-slate-200 shadow-xl shadow-blue-900/5">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-800">Java Code</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto font-mono">
                  <code>{`public class Poster {
  public static void main(String[] args) {
    System.out.println("************");
    System.out.println("*  Java    *");
    System.out.println("*  Rules!  *");
    System.out.println("************");
  }
}`}</code>
                </pre>
              </CardContent>
            </Card>

            <Card className="border border-slate-200 shadow-xl shadow-blue-900/5">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-800">Algorithmic Illustration</CardTitle>
                <CardDescription className="text-slate-500">Java code snippet</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                      <CodeSnippetIcon />
                    </div>
                    <p className="text-slate-600 font-medium">Visual Representation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Next Live Class */}
          <Card className="border border-slate-200 shadow-xl shadow-blue-900/5">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-800">Next Live Class</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                <p className="text-slate-700 font-medium mb-3">Class Integration</p>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                  Join
                </Button>
              </div>
              
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Feedback</p>
                <Input placeholder="Type a wish here..." className="border-slate-200" />
              </div>
            </CardContent>
          </Card>

          {/* AP Practice Portal */}
          <Card className="border border-slate-200 shadow-xl shadow-blue-900/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-800">AP PRACTICE PORTAL</CardTitle>
                  <CardDescription className="text-slate-500">AP Classroom with practice modules</CardDescription>
                </div>
                <Badge variant="secondary">Practice Test</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* MCQ Module */}
              <Card className="border border-slate-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-slate-800">MCQ module</h4>
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-slate-600 mb-3">What is the exam-style question?</p>
                  <div className="space-y-2 mb-4">
                    {['Answer', 'Answer', 'Answer', 'Answer'].map((ans, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-4 h-4 border border-slate-300 rounded-sm" />
                        <span className="text-sm text-slate-600">{ans}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                    Launch Practice
                  </Button>
                </CardContent>
              </Card>

              {/* FRQ Module */}
              <Card className="border border-slate-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-slate-800 mb-3">FRQ module</h4>
                  <p className="text-sm text-slate-600 mb-2">Which of the FRQ question-style question?</p>
                  <ul className="text-sm text-slate-500 mb-4 list-disc list-inside">
                    <li>How to write the exam?</li>
                    <li>Answers and answers</li>
                    <li>How to exam: a central is</li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                    Launch Practice
                  </Button>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Material Resources */}
          <Card className="border border-slate-200 shadow-xl shadow-blue-900/5">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-800">MATERIAL RESOURCES</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Downloadable Files', type: 'file' },
                  { title: 'Downloadable Video', type: 'video' },
                  { title: 'Inheritance Explained', type: 'video', thumbnail: true },
                  { title: 'Array Operations Guide', type: 'video', thumbnail: true },
                  { title: 'Downloadable Files', type: 'file' },
                  { title: 'Array Operations Guide', type: 'guide' },
                ].map((resource, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className={`aspect-video rounded-lg flex items-center justify-center mb-2 ${
                      resource.thumbnail 
                        ? 'bg-gradient-to-br from-slate-800 to-slate-900 relative' 
                        : 'bg-gradient-to-br from-blue-50 to-cyan-50'
                    }`}>
                      {resource.type === 'file' && <FileText className="w-10 h-10 text-blue-500" />}
                      {resource.type === 'video' && !resource.thumbnail && <Video className="w-10 h-10 text-cyan-500" />}
                      {resource.type === 'video' && resource.thumbnail && (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                          <PlayCircle className="w-12 h-12 text-white z-10" />
                        </>
                      )}
                      {resource.type === 'guide' && <FileText className="w-10 h-10 text-indigo-500" />}
                    </div>
                    <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                      {resource.title}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function CodeSnippetIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 18L22 12L16 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 6L2 12L8 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
