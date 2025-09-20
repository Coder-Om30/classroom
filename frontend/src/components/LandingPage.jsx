import React from 'react';
import { GraduationCap, Wifi } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="text-center pt-12 pb-8 px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-blue-900 text-2xl font-medium">Remote Classroom</h1>
        </div>
        <p className="text-slate-600 text-lg max-w-md mx-auto leading-relaxed">
          Bringing Quality Education to Rural Colleges
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 space-y-6">
        {/* Features Card */}
        <Card className="p-6 bg-white shadow-sm border border-blue-100">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-green-600" />
              <span className="text-slate-700">Low bandwidth optimized</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <span className="text-slate-700">Live and recorded classes</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-slate-700">Offline mode support</span>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button 
            onClick={() => onNavigate('login')}
            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white text-lg"
            size="lg"
          >
            Login
          </Button>
          
          <Button 
            onClick={() => onNavigate('register')}
            variant="outline"
            className="w-full h-14 border-blue-600 text-blue-600 hover:bg-blue-50 text-lg"
            size="lg"
          >
            Register
          </Button>
        </div>

        {/* Help Text */}
        <div className="text-center pt-6">
          <p className="text-slate-500 text-sm">
            Need help? Contact your college administrator
          </p>
        </div>
      </main>
    </div>
  );
}