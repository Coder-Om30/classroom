import React from 'react';
import { Play, Download, BookOpen, FileText, Settings, LogOut, Video, Users, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const mockCourses = [
  { id: 1, name: 'Mathematics', code: 'MATH101', status: 'live', students: 45 },
  { id: 2, name: 'Physics', code: 'PHY101', status: 'upcoming', students: 38 },
  { id: 3, name: 'Chemistry', code: 'CHEM101', status: 'recorded', students: 42 },
  { id: 4, name: 'English', code: 'ENG101', status: 'recorded', students: 50 },
];

const mockAssignments = [
  { id: 1, title: 'Math Problem Set 1', subject: 'Mathematics', due: '2 days', status: 'pending' },
  { id: 2, title: 'Physics Lab Report', subject: 'Physics', due: '5 days', status: 'submitted' },
  { id: 3, title: 'Essay on Literature', subject: 'English', due: '1 week', status: 'pending' },
];

export function Dashboard({ userType, onNavigate, onLogout }) {
  const isTeacher = userType === 'teacher';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-blue-900 text-xl">Dashboard</h1>
            <p className="text-slate-600 text-sm capitalize">{userType} Portal</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('settings')}
              className="text-slate-600"
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-red-600"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="text-center">
              <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-blue-900">{mockCourses.length}</p>
              <p className="text-sm text-blue-700">Courses</p>
            </div>
          </Card>
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="text-center">
              <Video className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-green-900">1</p>
              <p className="text-sm text-green-700">Live Now</p>
            </div>
          </Card>
          <Card className="p-4 bg-orange-50 border-orange-200">
            <div className="text-center">
              <FileText className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-orange-900">{mockAssignments.filter(a => a.status === 'pending').length}</p>
              <p className="text-sm text-orange-700">Pending</p>
            </div>
          </Card>
          <Card className="p-4 bg-purple-50 border-purple-200">
            <div className="text-center">
              <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-purple-900">175</p>
              <p className="text-sm text-purple-700">{isTeacher ? 'Students' : 'Classmates'}</p>
            </div>
          </Card>
        </div>

        {/* Courses Section */}
        <section>
          <h2 className="text-lg text-slate-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            My Courses
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {mockCourses.map((course) => (
              <Card key={course.id} className="p-4 bg-white border-slate-200">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-slate-900">{course.name}</h3>
                    <p className="text-sm text-slate-600">{course.code}</p>
                  </div>
                  <Badge 
                    variant={course.status === 'live' ? 'default' : course.status === 'upcoming' ? 'secondary' : 'outline'}
                    className={
                      course.status === 'live' ? 'bg-green-100 text-green-800' :
                      course.status === 'upcoming' ? 'bg-orange-100 text-orange-800' :
                      'bg-slate-100 text-slate-800'
                    }
                  >
                    {course.status}
                  </Badge>
                </div>
                
                {isTeacher && (
                  <p className="text-sm text-slate-600 mb-3">{course.students} students enrolled</p>
                )}

                <div className="flex gap-2">
                  {course.status === 'live' && (
                    <Button
                      onClick={() => onNavigate('live-class')}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white flex-1"
                    >
                      <Play className="w-4 h-4 mr-1" />
                      Join Live
                    </Button>
                  )}
                  {course.status === 'recorded' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-blue-600 text-blue-600 flex-1"
                    >
                      <Play className="w-4 h-4 mr-1" />
                      Watch
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-300"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Assignments */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-slate-800 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Recent Assignments
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('assignments')}
              className="border-blue-600 text-blue-600"
            >
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {mockAssignments.slice(0, 3).map((assignment) => (
              <Card key={assignment.id} className="p-4 bg-white border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-900">{assignment.title}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <p className="text-sm text-slate-600">{assignment.subject}</p>
                      <p className="text-sm text-slate-500">Due in {assignment.due}</p>
                    </div>
                  </div>
                  <Badge 
                    variant={assignment.status === 'submitted' ? 'default' : 'secondary'}
                    className={assignment.status === 'submitted' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}
                  >
                    {assignment.status}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-blue-100 p-4">
        <div className="max-w-md mx-auto flex justify-around">
          <Button variant="ghost" className="flex-col gap-1 h-auto py-2 text-blue-600">
            <BookOpen className="w-5 h-5" />
            <span className="text-xs">Courses</span>
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('assignments')}
            className="flex-col gap-1 h-auto py-2 text-slate-600"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs">Assignments</span>
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('live-class')}
            className="flex-col gap-1 h-auto py-2 text-slate-600"
          >
            <Video className="w-5 h-5" />
            <span className="text-xs">Live</span>
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('settings')}
            className="flex-col gap-1 h-auto py-2 text-slate-600"
          >
            <Settings className="w-5 h-5" />
            <span className="text-xs">Settings</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}