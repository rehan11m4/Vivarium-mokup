import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AdminReports() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Reports and Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Generate comprehensive reports on facility health, task completion, and resource usage.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4" /> Weekly Health Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-500 mb-4">Overview of cage status, alerts, and overall animal health indicators.</p>
            <Button variant="outline" size="sm" className="w-full gap-2"><Download className="w-4 h-4"/> Generate PDF</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4" /> Resource Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-500 mb-4">Detailed breakdown of food, water, and bedding usage over the last 30 days.</p>
            <Button variant="outline" size="sm" className="w-full gap-2"><Download className="w-4 h-4"/> Generate CSV</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4" /> Task Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-500 mb-4">Staff performance and task completion rate against schedules.</p>
            <Button variant="outline" size="sm" className="w-full gap-2"><Download className="w-4 h-4"/> Generate Report</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
