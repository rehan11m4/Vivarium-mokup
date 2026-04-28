import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/Card';
import { Lock, ArrowLeft } from 'lucide-react';

export default function ResetPassword() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans text-slate-900">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center mb-4 text-white font-bold text-2xl">
            CB
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">CAGEBASE</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Reset Password</CardTitle>
            <CardDescription>Enter your new password below.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">New Password</label>
              <Input type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Confirm Password</label>
              <Input type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-3">
            <Button className="w-full" onClick={() => navigate('/login')}>Reset Password</Button>
            <Button variant="ghost" className="w-full text-slate-600" onClick={() => navigate('/login')}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Login
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
