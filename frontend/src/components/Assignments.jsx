import React, { useState } from 'react';
import { ArrowLeft, Upload, Download, FileText, CheckCircle, Clock, AlertCircle, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from "./ui/input";
import { Textarea } from './ui/textarea';

const mockAssignments = [
  {
    id: 1,
    title: 'Quadratic Equations Problem Set',
    subject: 'Mathematics',
    description: 'Solve 10 quadratic equations using different methods',
    dueDate: '2024-01-20',
    status: 'pending',
    maxMarks: 25,
    submittedDate: null,
    feedback: null
  },
  {
    id: 2,
    title: 'Physics Lab Report - Pendulum',
    subject: 'Physics',
    description: 'Write a detailed report on the pendulum experiment conducted in lab',
    dueDate: '2024-01-22',
    status: 'submitted',
    maxMarks: 30,
    submittedDate: '2024-01-19',
    feedback: 'Good work! Well structured report.'
  },
  {
    id: 3,
    title: 'Essay on Indian Literature',
    subject: 'English',
    description: 'Write a 500-word essay on the influence of ancient Indian literature',
    dueDate: '2024-01-25',
    status: 'pending',
    maxMarks: 20,
    submittedDate: null,
    feedback: null
  },
  {
    id: 4,
    title: 'Chemical Reactions Worksheet',
    subject: 'Chemistry',
    description: 'Complete the worksheet on chemical reactions and balancing equations',
    dueDate: '2024-01-18',
    status: 'overdue',
    maxMarks: 15,
    submittedDate: null,
    feedback: null
  }
];

export function Assignments({ onBack, userType }) {
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [submissionText, setSubmissionText] = useState('');

  const isTeacher = userType === 'teacher';

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending': return <Clock className="w-4 h-4 text-orange-600" />;
      case 'overdue': return <AlertCircle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-slate-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-orange-100 text-orange-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleSubmit = () => {
    // Mock submission logic
    console.log('Submitting assignment:', { file: uploadedFile, text: submissionText });
    setSelectedAssignment(null);
    setUploadedFile(null);
    setSubmissionText('');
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
            <h1 className="text-blue-900 text-xl">Assignments</h1>
            <p className="text-slate-600 text-sm">Manage your assignments</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4 bg-white">
            <div className="text-center">
              <FileText className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-slate-900">{mockAssignments.length}</p>
              <p className="text-sm text-slate-600">Total</p>
            </div>
          </Card>
          <Card className="p-4 bg-orange-50 border-orange-200">
            <div className="text-center">
              <Clock className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-orange-900">
                {mockAssignments.filter(a => a.status === 'pending').length}
              </p>
              <p className="text-sm text-orange-700">Pending</p>
            </div>
          </Card>
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="text-center">
              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-green-900">
                {mockAssignments.filter(a => a.status === 'submitted').length}
              </p>
              <p className="text-sm text-green-700">Submitted</p>
            </div>
          </Card>
          <Card className="p-4 bg-red-50 border-red-200">
            <div className="text-center">
              <AlertCircle className="w-6 h-6 text-red-600 mx-auto mb-2" />
              <p className="text-2xl font-medium text-red-900">
                {mockAssignments.filter(a => a.status === 'overdue').length}
              </p>
              <p className="text-sm text-red-700">Overdue</p>
            </div>
          </Card>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {mockAssignments.map((assignment) => {
            const daysUntilDue = getDaysUntilDue(assignment.dueDate);
            const isExpanded = selectedAssignment === assignment.id;

            return (
              <Card key={assignment.id} className="p-4 bg-white">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(assignment.status)}
                      <h3 className="font-medium text-slate-900">{assignment.title}</h3>
                      <Badge className={getStatusColor(assignment.status)}>
                        {assignment.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span>{assignment.subject}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </span>
                      <span>{assignment.maxMarks} marks</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {assignment.status === 'pending' && daysUntilDue >= 0 && (
                      <p className="text-sm text-orange-600">{daysUntilDue} days left</p>
                    )}
                    {assignment.status === 'overdue' && (
                      <p className="text-sm text-red-600">{Math.abs(daysUntilDue)} days overdue</p>
                    )}
                    {assignment.status === 'submitted' && assignment.submittedDate && (
                      <p className="text-sm text-green-600">
                        Submitted {new Date(assignment.submittedDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-700 mb-3">{assignment.description}</p>

                {assignment.feedback && (
                  <div className="bg-blue-50 p-3 rounded-lg mb-3">
                    <p className="text-sm font-medium text-blue-900 mb-1">Teacher Feedback:</p>
                    <p className="text-sm text-blue-800">{assignment.feedback}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-blue-600 text-blue-600"
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>

                  {assignment.status === 'pending' && !isTeacher && (
                    <Button
                      onClick={() => setSelectedAssignment(isExpanded ? null : assignment.id)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Upload className="w-4 h-4 mr-1" />
                      Submit
                    </Button>
                  )}

                  {assignment.status === 'submitted' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-green-600 text-green-600"
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      View Submission
                    </Button>
                  )}
                </div>

                {/* Submission Form */}
                {isExpanded && (
                  <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-medium text-slate-900 mb-3">Submit Assignment</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Upload File
                        </label>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                          <input
                            type="file"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="file-upload"
                            accept=".pdf,.doc,.docx,.txt"
                          />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                            <p className="text-sm text-slate-600">
                              {uploadedFile ? uploadedFile.name : 'Click to upload or drag and drop'}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX, TXT (max 10MB)</p>
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Additional Comments (Optional)
                        </label>
                        <Textarea
                          value={submissionText}
                          onChange={(e) => setSubmissionText(e.target.value)}
                          placeholder="Add any comments about your submission..."
                          rows={3}
                          className="w-full"
                        />
                      </div>

                      <div className="flex gap-3">
                        <Button
                          onClick={handleSubmit}
                          disabled={!uploadedFile}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Submit Assignment
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setSelectedAssignment(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}