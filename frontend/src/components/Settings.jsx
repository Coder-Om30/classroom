import React, { useState } from 'react';
import { ArrowLeft, User, Phone, Download, Trash2, Wifi, Bell, Moon, LogOut, HardDrive } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function Settings({ onBack, onLogout }) {
  const [name, setName] = useState('Raj Kumar');
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [notifications, setNotifications] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [lowBandwidthMode, setLowBandwidthMode] = useState(true);

  // Mock data for cache management
  const cacheData = {
    videos: { size: '850 MB', count: 12 },
    documents: { size: '45 MB', count: 28 },
    images: { size: '120 MB', count: 67 },
    total: '1.01 GB'
  };

  const storageUsed = 75; // percentage

  const handleClearCache = (type) => {
    console.log(`Clearing ${type} cache`);
    // Mock cache clearing
  };

  const handleClearAllCache = () => {
    console.log('Clearing all cache');
    // Mock cache clearing
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 p-4">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onBack}
            className="text-blue-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-blue-900 text-xl">Settings</h1>
            <p className="text-slate-600 text-sm">Manage your preferences</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Profile Section */}
        <Card className="p-6 bg-white">
          <h2 className="text-lg font-medium text-slate-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile Information
          </h2>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-slate-700 mb-2 block">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 text-base"
              />
            </div>
            
            <div>
              <Label htmlFor="phone" className="text-slate-700 mb-2 block">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="phone"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="h-12 pl-11 text-base"
                  disabled
                />
              </div>
              <p className="text-sm text-slate-500 mt-1">Contact admin to change phone number</p>
            </div>

            <Button className="bg-blue-600 hover:bg-blue-700">
              Update Profile
            </Button>
          </div>
        </Card>

        {/* App Preferences */}
        <Card className="p-6 bg-white">
          <h2 className="text-lg font-medium text-slate-900 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            App Preferences
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-900">Notifications</h3>
                <p className="text-sm text-slate-600">Receive alerts for new classes and assignments</p>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-900">Auto Download</h3>
                <p className="text-sm text-slate-600">Automatically download new content when on WiFi</p>
              </div>
              <Switch
                checked={autoDownload}
                onCheckedChange={setAutoDownload}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-900 flex items-center gap-2">
                  <Wifi className="w-4 h-4" />
                  Low Bandwidth Mode
                </h3>
                <p className="text-sm text-slate-600">Optimize for slower internet connections</p>
              </div>
              <Switch
                checked={lowBandwidthMode}
                onCheckedChange={setLowBandwidthMode}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-900 flex items-center gap-2">
                  <Moon className="w-4 h-4" />
                  Dark Mode
                </h3>
                <p className="text-sm text-slate-600">Use dark theme for better visibility</p>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
          </div>
        </Card>

        {/* Storage Management */}
        <Card className="p-6 bg-white">
          <h2 className="text-lg font-medium text-slate-900 mb-4 flex items-center gap-2">
            <HardDrive className="w-5 h-5" />
            Storage Management
          </h2>
          
          <div className="space-y-4">
            {/* Storage Overview */}
            <div className="bg-slate-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Storage Used</span>
                <span className="text-sm text-slate-600">{cacheData.total} / 2 GB</span>
              </div>
              <Progress value={storageUsed} className="h-2" />
              <p className="text-xs text-slate-500 mt-1">{storageUsed}% of available space used</p>
            </div>

            {/* Cache Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-slate-900">Videos</h4>
                  <p className="text-sm text-slate-600">{cacheData.videos.count} files • {cacheData.videos.size}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleClearCache('videos')}
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-slate-900">Documents</h4>
                  <p className="text-sm text-slate-600">{cacheData.documents.count} files • {cacheData.documents.size}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleClearCache('documents')}
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-slate-900">Images</h4>
                  <p className="text-sm text-slate-600">{cacheData.images.count} files • {cacheData.images.size}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleClearCache('images')}
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </div>
            </div>

            <Button
              onClick={handleClearAllCache}
              variant="outline"
              className="w-full text-red-600 border-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All Cache
            </Button>
          </div>
        </Card>

        {/* Offline Content */}
        <Card className="p-6 bg-white">
          <h2 className="text-lg font-medium text-slate-900 mb-4 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Offline Content
          </h2>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
              <div>
                <h4 className="font-medium text-slate-900">Mathematics Videos</h4>
                <p className="text-sm text-slate-600">3 videos downloaded</p>
              </div>
              <Badge className="bg-green-100 text-green-800">Available</Badge>
            </div>

            <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
              <div>
                <h4 className="font-medium text-slate-900">Physics Notes</h4>
                <p className="text-sm text-slate-600">5 documents downloaded</p>
              </div>
              <Badge className="bg-green-100 text-green-800">Available</Badge>
            </div>

            <Button variant="outline" className="w-full border-blue-600 text-blue-600">
              <Download className="w-4 h-4 mr-2" />
              Download More Content
            </Button>
          </div>
        </Card>

        {/* Account Actions */}
        <Card className="p-6 bg-white">
          <h2 className="text-lg font-medium text-slate-900 mb-4">Account</h2>
          
          <div className="space-y-3">
            <Button
              onClick={onLogout}
              variant="outline"
              className="w-full text-red-600 border-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}