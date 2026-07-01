'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { 
  Search, Bell, MessageSquare, Settings, 
  LogOut, User, Briefcase, BookOpen, GraduationCap
} from 'lucide-react'
import { useAuth } from '@/providers/SupabaseProvider'

type UserRole = 'student' | 'teacher'

const navItems = [
  { label: 'DASHBOARD', href: '/' },
  { label: 'LESSONS', href: '/lessons' },
  { label: 'AP PRACTICE', href: '/practice' },
  { label: 'ASSIGNMENTS', href: '/assignments' },
  { label: 'LIVE CLASS', href: '/live' },
  { label: 'GRADES', href: '/grades' },
  { label: 'RESOURCES', href: '/resources' },
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, signOut } = useAuth()
  const [role, setRole] = useState<UserRole>('student')

  const handleSignOut = async () => {
    await signOut()
    router.push('/login')
  }

  const toggleRole = () => {
    setRole(prev => prev === 'student' ? 'teacher' : 'student')
    if (role === 'student') {
      router.push('/teacher')
    } else {
      router.push('/')
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={role === 'student' ? '/' : '/teacher'} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                APCSA
              </h1>
              <p className="text-xs text-slate-500 font-medium">LEARNING LAB</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Search lessons, assignments, resources..." 
                className="pl-10 bg-slate-100/50 border-slate-200 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === item.href 
                    ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                    : 'text-slate-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={toggleRole}
              className="hidden md:flex items-center gap-2"
            >
              {role === 'student' ? (
                <Briefcase className="w-4 h-4" />
              ) : (
                <GraduationCap className="w-4 h-4" />
              )}
              {role === 'student' ? 'Teacher View' : 'Student View'}
            </Button>
            
            <Button variant="ghost" size="icon" className="text-slate-600 hover:text-blue-600">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-600 hover:text-blue-600">
              <MessageSquare className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-600 hover:text-blue-600">
              <Settings className="w-5 h-5" />
            </Button>

            {user ? (
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600" onClick={() => router.push('/login')}>
                <User className="w-4 h-4 mr-2" />
                Log In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
