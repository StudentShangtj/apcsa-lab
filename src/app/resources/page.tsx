'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Video, Download, BookOpen, ExternalLink, FileSpreadsheet } from 'lucide-react'

export default function Resources() {
  const resourceCategories = [
    {
      title: 'Video Lessons',
      icon: Video,
      color: 'from-blue-500 to-blue-600',
      resources: [
        { name: 'Java Fundamentals Series', size: '2.5 GB', link: '#' },
        { name: 'OOP Concepts Explained', size: '1.8 GB', link: '#' },
        { name: 'Data Structures Deep Dive', size: '3.2 GB', link: '#' },
      ]
    },
    {
      title: 'Study Guides',
      icon: BookOpen,
      color: 'from-cyan-500 to-cyan-600',
      resources: [
        { name: 'AP CSA Exam Review Guide', size: '4.2 MB', link: '#' },
        { name: 'Java Quick Reference Sheet', size: '850 KB', link: '#' },
        { name: 'Common FRQ Patterns', size: '1.5 MB', link: '#' },
      ]
    },
    {
      title: 'Worksheets & Practice',
      icon: FileSpreadsheet,
      color: 'from-purple-500 to-purple-600',
      resources: [
        { name: 'Unit 1 Practice Problems', size: '240 KB', link: '#' },
        { name: 'Array Operations Drills', size: '320 KB', link: '#' },
        { name: 'FRQ Practice Set', size: '510 KB', link: '#' },
      ]
    },
    {
      title: 'External Resources',
      icon: ExternalLink,
      color: 'from-green-500 to-green-600',
      resources: [
        { name: 'Oracle Java Documentation', size: 'External', link: '#' },
        { name: 'College Board AP Classroom', size: 'External', link: '#' },
        { name: 'CodingBat Java Practice', size: 'External', link: '#' },
      ]
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Resources</h1>
        <p className="text-slate-600">Access course materials and external learning resources</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resourceCategories.map((category, i) => (
          <Card key={i} className="border border-slate-200 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold text-slate-800">{category.title}</CardTitle>
                  <CardDescription className="text-slate-500">{category.resources.length} resources</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.resources.map((resource, j) => (
                  <div key={j} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-3">
                      {category.title.includes('Video') ? (
                        <Video className="w-5 h-5 text-blue-500" />
                      ) : category.title.includes('Guide') ? (
                        <BookOpen className="w-5 h-5 text-cyan-500" />
                      ) : category.title.includes('Worksheet') ? (
                        <FileSpreadsheet className="w-5 h-5 text-purple-500" />
                      ) : (
                        <ExternalLink className="w-5 h-5 text-green-500" />
                      )}
                      <div>
                        <p className="font-medium text-slate-800">{resource.name}</p>
                        <p className="text-sm text-slate-500">{resource.size}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      {resource.size === 'External' ? 'Open' : 'Download'}
                    </Button>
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
