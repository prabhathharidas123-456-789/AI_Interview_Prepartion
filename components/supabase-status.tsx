'use client'

import { useEffect, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Database, CheckCircle, AlertTriangle, ExternalLink, Copy } from 'lucide-react'
import { testSupabaseConnection, getSupabaseConfig } from '@/lib/supabase-config'
import { useToast } from '@/hooks/use-toast'

export function SupabaseStatus() {
  const [status, setStatus] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    checkStatus()
  }, [])

  const checkStatus = async () => {
    setLoading(true)
    const config = getSupabaseConfig()
    const connectionTest = await testSupabaseConnection()
    
    setStatus({
      ...config,
      ...connectionTest
    })
    setLoading(false)
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
    })
  }

  if (loading) {
    return (
      <Alert>
        <Database className="h-4 w-4 animate-spin" />
        <AlertDescription>
          Checking Supabase connection...
        </AlertDescription>
      </Alert>
    )
  }

  if (!status?.isConfigured) {
    return (
      <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-800 dark:text-red-200">
            <AlertTriangle className="h-5 w-5" />
            Supabase Not Configured
          </CardTitle>
          <CardDescription>
            Environment variables are missing. Follow the setup guide below.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-red-100 dark:bg-red-900 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Required Environment Variables:</h4>
            <div className="space-y-2 font-mono text-sm">
              <div className="flex items-center justify-between">
                <span>NEXT_PUBLIC_SUPABASE_URL</span>
                <Badge variant="destructive">Missing</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
                <Badge variant="destructive">Missing</Badge>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <a 
                href="https://supabase.com/dashboard" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1"
              >
                Open Supabase Dashboard
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={`${
      status.connected && status.tablesExist 
        ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950'
        : 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950'
    }`}>
      <CardHeader>
        <CardTitle className={`flex items-center gap-2 ${
          status.connected && status.tablesExist
            ? 'text-green-800 dark:text-green-200'
            : 'text-yellow-800 dark:text-yellow-200'
        }`}>
          {status.connected && status.tablesExist ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <AlertTriangle className="h-5 w-5" />
          )}
          Supabase Status
        </CardTitle>
        <CardDescription>
          {status.message}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2">Connection</h4>
            <Badge variant={status.connected ? "default" : "destructive"}>
              {status.connected ? "Connected" : "Disconnected"}
            </Badge>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">Database Tables</h4>
            <Badge variant={status.tablesExist ? "default" : "secondary"}>
              {status.tablesExist ? "Ready" : "Not Created"}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold">Configuration</h4>
          <div className="bg-muted p-3 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Project ID:</span>
              <div className="flex items-center gap-2">
                <code className="text-xs bg-background px-2 py-1 rounded">
                  {status.projectId}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(status.projectId, 'Project ID')}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">URL:</span>
              <div className="flex items-center gap-2">
                <code className="text-xs bg-background px-2 py-1 rounded max-w-48 truncate">
                  {status.url}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(status.url, 'Supabase URL')}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {!status.tablesExist && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Database tables not found. Run the SQL scripts in your Supabase dashboard to set up the database.
            </AlertDescription>
          </Alert>
        )}

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={checkStatus}>
            Recheck Status
          </Button>
          <Button variant="outline" size="sm" asChild>
            <a 
              href={`https://supabase.com/dashboard/project/${status.projectId}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              Open Project Dashboard
              <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
