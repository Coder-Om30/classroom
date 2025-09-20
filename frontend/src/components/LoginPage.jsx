import React, { useState } from 'react';
import { ArrowLeft, Phone, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Label } from './ui/label';

export function LoginPage({ onLogin, onBack, isRegister }) {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [userType, setUserType] = useState('student');
    const [name, setName] = useState('');

    const handleSendOtp = () => {
        if (phoneNumber.length === 10) {
            setOtpSent(true);
        }
    };

    const handleVerifyOtp = () => {
        if (otp === '1234') {
            onLogin(userType);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
            {/* Header */}
            <header className="flex items-center gap-4 p-4 w-full">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onBack}
                    className="text-blue-600"
                >
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-blue-900 text-xl font-semibold">
                    {isRegister ? 'Register' : 'Login'}
                </h1>
            </header>

            {/* Main Content */}
            <main className="flex flex-col justify-center items-center flex-1 w-full px-4 py-8">
                <Card className="w-full max-w-xl p-6 bg-white shadow-md border border-blue-100 rounded-lg">
                    <div className="space-y-6">
                        {/* User Type Selection */}
                        <div>
                            <Label className="text-slate-700 mb-3 block">I am a:</Label>
                            <div className="grid grid-cols-2 gap-3">
                                <Button
                                    variant={userType === 'student' ? 'default' : 'outline'}
                                    onClick={() => setUserType('student')}
                                    className={`h-12 ${userType === 'student'
                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                        : 'border-blue-600 text-blue-600 hover:bg-blue-50'
                                        }`}
                                >
                                    Student
                                </Button>
                                <Button
                                    variant={userType === 'teacher' ? 'default' : 'outline'}
                                    onClick={() => setUserType('teacher')}
                                    className={`h-12 ${userType === 'teacher'
                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                        : 'border-blue-600 text-blue-600 hover:bg-blue-50'
                                        }`}
                                >
                                    Teacher
                                </Button>
                            </div>
                        </div>

                        {/* Name (for registration) */}
                        {isRegister && (
                            <div>
                                <Label htmlFor="name" className="text-slate-700 mb-2 block">
                                    Full Name
                                </Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your full name"
                                    className="h-12 text-base bg-blue-50 border border-blue-200 rounded-md"
                                />
                            </div>
                        )}

                        {/* Phone Number */}
                        <div>
                            <Label htmlFor="phone" className="text-slate-700 mb-2 block">
                                Phone Number
                            </Label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 w-5 h-5" />
                                <Input
                                    id="phone"
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    placeholder="Enter 10-digit number"
                                    maxLength={10}
                                    className="h-12 pl-11 text-base bg-blue-50 border border-blue-200 rounded-md"
                                />
                            </div>
                        </div>

                        {/* OTP Section */}
                        {otpSent && (
                            <div>
                                <Label htmlFor="otp" className="text-slate-700 mb-2 block">
                                    Enter OTP
                                </Label>
                                <div className="relative">
                                    <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                                    <Input
                                        id="otp"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        placeholder="Enter 4-digit OTP"
                                        maxLength={4}
                                        className="h-12 pl-11 text-base bg-green-50 border border-green-200 rounded-md"
                                    />
                                </div>
                                <p className="text-sm text-slate-500 mt-2">
                                    OTP sent to {phoneNumber}. Use 1234 for demo.
                                </p>
                            </div>
                        )}

                        {/* Action Button */}
                        <div className="pt-2">
                            {!otpSent ? (
                                <Button
                                    onClick={handleSendOtp}
                                    disabled={phoneNumber.length !== 10}
                                    className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-md"
                                    size="lg"
                                >
                                    Send OTP
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleVerifyOtp}
                                    disabled={otp.length !== 4}
                                    className="w-full h-14 bg-green-600 hover:bg-green-700 text-white text-lg rounded-md"
                                    size="lg"
                                >
                                    Verify & {isRegister ? 'Register' : 'Login'}
                                </Button>
                            )}
                        </div>
                    </div>
                </Card>

                {/* Help Text */}
                <div className="mt-6 text-center w-full max-w-xl">
                    <p className="text-slate-500 text-sm">
                        Having trouble? Contact your college IT support
                    </p>
                </div>
            </main>
        </div>
    );
}
