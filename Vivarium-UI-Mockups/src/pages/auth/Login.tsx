import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/Card';
import { Mail, Lock, Building2 } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleDemoLogin = (role: 'admin' | 'staff') => {
    login(role);
    if (role === 'admin') navigate('/admin');
    else navigate('/staff');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans text-slate-900">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center mb-4 text-white font-bold text-2xl">
            CB
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">CAGEBASE</h1>
          <p className="text-slate-500 font-medium mt-1">System Access Portal</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access the system.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Email / Username</label>
              <Input type="email" placeholder="admin@cagebase.local" icon={<Mail className="w-4 h-4" />} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">Password</label>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('/forgot-password'); }} className="text-sm text-blue-600 hover:underline font-medium">Forgot password?</a>
              </div>
              <Input type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-3">
            <Button className="w-full" onClick={() => handleDemoLogin('admin')}>Demo: Admin Access</Button>
            <Button variant="outline" className="w-full" onClick={() => handleDemoLogin('staff')}>Demo: Staff Access</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
