'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { supabase, useAuth } from '@/providers/SupabaseProvider'
import { Users, FileText, Plus, BookOpen, Upload, Copy, Trash2, Check } from 'lucide-react'

// 添加缺失的组件
function TextareaDemo({ children, ...props }: any) {
  return (
    <textarea
      className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    >
      {children}
    </textarea>
  )
}

export default function TeacherDashboard() {
  const { user, loading: authLoading } = useAuth()
  const [classes, setClasses] = useState<any[]>([])
  const [materials, setMaterials] = useState<any[]>([])
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  // 班级创建表单
  const [newClass, setNewClass] = useState({
    name: '',
    description: '',
    classCode: ''
  })

  // 资源创建表单
  const [newMaterial, setNewMaterial] = useState({
    name: '',
    type: 'file',
    fileUrl: '',
    unitId: 'Unit 1'
  })

  // 复制班级码到剪贴板
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setMessage('✅ 班级码已复制！')
    setTimeout(() => setMessage(''), 3000)
  }

  // 获取教师的班级
  const fetchClasses = async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .eq('teacher_id', user.id)
        .order('created_at', { ascending: false })
      
      if (!error && data) {
        setClasses(data)
        if (data.length > 0 && !selectedClass) {
          setSelectedClass(data[0].id)
        }
      }
    } catch (error) {
      console.error('获取班级失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 获取班级资源
  const fetchMaterials = async () => {
    if (!selectedClass) return
    
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .eq('class_id', selectedClass)
        .order('created_at', { ascending: false })
      
      if (!error && data) {
        setMaterials(data)
      }
    } catch (error) {
      console.error('获取资源失败:', error)
    }
  }

  // 创建新班级
  const createClass = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    
    setLoading(true)
    setMessage('')
    
    try {
      // 生成班级码
      const classCode = newClass.classCode || `APCSA-${Date.now().toString().slice(-6)}`
      
      const { data, error } = await supabase
        .from('classes')
        .insert({
          name: newClass.name,
          description: newClass.description,
          teacher_id: user.id,
          class_code: classCode
        })
        .select()
      
      if (error) throw error
      
      setMessage('✅ 班级创建成功！')
      setNewClass({ name: '', description: '', classCode: '' })
      fetchClasses()
    } catch (error: any) {
      setMessage('❌ 错误: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  // 上传资源
  const uploadMaterial = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !selectedClass) return
    
    setLoading(true)
    setMessage('')
    
    try {
      const { data, error } = await supabase
        .from('materials')
        .insert({
          name: newMaterial.name,
          type: newMaterial.type,
          file_url: newMaterial.fileUrl,
          unit_id: newMaterial.unitId,
          class_id: selectedClass,
          created_by: user.id
        })
        .select()
      
      if (error) throw error
      
      setMessage('✅ 资源添加成功！')
      setNewMaterial({ name: '', type: 'file', fileUrl: '', unitId: 'Unit 1' })
      fetchMaterials()
    } catch (error: any) {
      setMessage('❌ 错误: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  // 删除资源
  const deleteMaterial = async (id: string) => {
    try {
      await supabase.from('materials').delete().eq('id', id)
      setMessage('✅ 资源已删除')
      fetchMaterials()
    } catch (error: any) {
      setMessage('❌ 删除失败: ' + error.message)
    }
  }

  useEffect(() => {
    if (!authLoading) {
      fetchClasses()
    }
  }, [authLoading, user])

  useEffect(() => {
    if (selectedClass) {
      fetchMaterials()
    }
  }, [selectedClass])

  if (authLoading || loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <p className="text-lg">加载中...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <p className="text-lg">请先登录</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">教师管理中心</h1>
          <p className="text-slate-600">管理你的班级和教学资源</p>
        </div>
        {message && (
          <Badge className="bg-green-500">{message}</Badge>
        )}
      </div>

      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="classes">班级管理</TabsTrigger>
          <TabsTrigger value="materials">资源管理</TabsTrigger>
        </TabsList>

        <TabsContent value="classes">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 创建新班级 */}
            <Card className="border border-slate-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">创建新班级</CardTitle>
                <CardDescription>创建一个新的班级，生成班级码供学生加入</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={createClass} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="className">班级名称</Label>
                    <Input
                      id="className"
                      placeholder="例如：AP Computer Science A - 2024"
                      value={newClass.name}
                      onChange={(e) => setNewClass({...newClass, name: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="classDescription">班级描述（可选）</Label>
                    <TextareaDemo
                      id="classDescription"
                      placeholder="简单介绍一下这个班级"
                      value={newClass.description}
                      onChange={(e: any) => setNewClass({...newClass, description: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="classCode">班级码（可选，留空将自动生成）</Label>
                    <Input
                      id="classCode"
                      placeholder="例如：APCSA-2024-001"
                      value={newClass.classCode}
                      onChange={(e) => setNewClass({...newClass, classCode: e.target.value})}
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
                    disabled={loading}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    创建班级
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* 班级列表 */}
            <Card className="border border-slate-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">我的班级</CardTitle>
                <CardDescription>管理现有班级</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classes.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                      <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>还没有班级</p>
                      <p className="text-sm">在左侧创建你的第一个班级吧！</p>
                    </div>
                  ) : (
                    classes.map((cls) => (
                      <Card key={cls.id} className="border border-slate-200">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-bold text-slate-800">{cls.name}</h4>
                              {cls.description && (
                                <p className="text-sm text-slate-500 mt-1">{cls.description}</p>
                              )}
                              <div className="mt-3">
                                <Badge variant="secondary">班级码: {cls.class_code}</Badge>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(cls.class_code)}
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="materials">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 添加资源 */}
            <Card className="border border-slate-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">添加学习资源</CardTitle>
                <CardDescription>为你的班级添加学习材料</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={uploadMaterial} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="selectClass">选择班级</Label>
                    <Select
                      value={selectedClass || ''}
                      onValueChange={setSelectedClass}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="选择班级" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="materialName">资源名称</Label>
                    <Input
                      id="materialName"
                      placeholder="例如：Java入门指南"
                      value={newMaterial.name}
                      onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="materialType">资源类型</Label>
                    <Select
                      value={newMaterial.type}
                      onValueChange={(v) => setNewMaterial({...newMaterial, type: v})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="file">文档/文件</SelectItem>
                        <SelectItem value="video">视频</SelectItem>
                        <SelectItem value="guide">学习指南</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="unitId">单元</Label>
                    <Select
                      value={newMaterial.unitId}
                      onValueChange={(v) => setNewMaterial({...newMaterial, unitId: v})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1,2,3,4,5,6,7,8,9,10].map((u) => (
                          <SelectItem key={u} value={`Unit ${u}`}>
                            Unit {u}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="fileUrl">链接地址（URL）</Label>
                    <Input
                      id="fileUrl"
                      placeholder="粘贴资源链接或文件URL"
                      value={newMaterial.fileUrl}
                      onChange={(e) => setNewMaterial({...newMaterial, fileUrl: e.target.value})}
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
                    disabled={loading || !selectedClass}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    添加资源
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* 资源列表 */}
            <Card className="border border-slate-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">资源列表</CardTitle>
                <CardDescription>管理班级资源</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {materials.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                      <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>还没有资源</p>
                      <p className="text-sm">在左侧添加你的第一个资源吧！</p>
                    </div>
                  ) : (
                    materials.map((material) => (
                      <Card key={material.id} className="border border-slate-200">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-bold text-slate-800">{material.name}</h4>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary">{material.unit_id}</Badge>
                                <Badge>
                                  {material.type === 'file' ? '文件' : 
                                   material.type === 'video' ? '视频' : '指南'}
                                </Badge>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                              onClick={() => deleteMaterial(material.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
