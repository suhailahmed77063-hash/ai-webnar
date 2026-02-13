'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ClerkProvider, useAuth, useUser, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { toast } from '@/hooks/use-toast';
import { 
  Sparkles, Zap, Code2, Globe, Rocket, CreditCard, Settings,
  ChevronRight, Menu, X, Play, Trash2, Download, Eye,
  FileCode, Folder, Terminal, Check, AlertCircle, Loader2,
  Layout, Shield, ArrowRight, Bot,
  Monitor, Smartphone, Tablet, ExternalLink,
  Plus, Crown
} from 'lucide-react';

// Types
interface User {
  id: string;
  email: string;
  name: string | null;
  credits: number;
  plan: string;
  image: string | null;
}

interface GeneratedFile {
  id: string;
  path: string;
  content: string;
  language: string;
}

interface Project {
  id: string;
  name: string;
  description: string | null;
  prompt: string;
  status: string;
  framework: string;
  files: GeneratedFile[];
  createdAt: string;
}

// Clerk Setup Notice
function ClerkSetupNotice() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Clerk Authentication Setup Required</CardTitle>
          <CardDescription>
            To enable authentication, you need to configure Clerk
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Configuration Required</AlertTitle>
            <AlertDescription>
              Add your Clerk and OpenAI keys to the <code className="bg-muted px-1 rounded">.env</code> file
            </AlertDescription>
          </Alert>
          
          <div className="bg-muted rounded-lg p-4 space-y-3">
            <h4 className="font-medium">Setup Steps:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Create a free account at <a href="https://clerk.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">clerk.com</a></li>
              <li>Create a new application in your Clerk dashboard</li>
              <li>Copy your Publishable Key and Secret Key from the API Keys page</li>
              <li>Create an account at <a href="https://platform.openai.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">platform.openai.com</a></li>
              <li>Generate an API key from the API Keys section</li>
              <li>Add all keys to your <code className="bg-background px-1 rounded">.env</code> file:</li>
            </ol>
            <pre className="bg-background rounded-md p-3 text-xs overflow-x-auto">
{`# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key
CLERK_SECRET_KEY=sk_test_your_key

# OpenAI API
OPENAI_API_KEY=sk-your_openai_key`}
            </pre>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Clerk Auth</p>
                <p className="text-sm text-muted-foreground">Free: 5,000 MAU</p>
              </div>
              <Button asChild size="sm">
                <a href="https://clerk.com/sign-up" target="_blank" rel="noopener noreferrer">
                  Get Started
                </a>
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">OpenAI API</p>
                <p className="text-sm text-muted-foreground">Pay per usage</p>
              </div>
              <Button asChild size="sm">
                <a href="https://platform.openai.com/signup" target="_blank" rel="noopener noreferrer">
                  Get API Key
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            After adding keys, restart the development server
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

// API hooks
function useApi() {
  const { isSignedIn } = useAuth();
  
  const fetchApi = useCallback(async (url: string, options?: RequestInit) => {
    if (!isSignedIn) {
      throw new Error('Not authenticated');
    }
    
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
    
    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }
    
    return res.json();
  }, [isSignedIn]);
  
  return { fetchApi };
}

// Landing Page
function LandingPage() {
  const { isSignedIn } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    { icon: <Sparkles className="w-6 h-6" />, title: "AI-Powered Generation", description: "Generate complete full-stack applications using GPT-4, Claude 3, or Gemini Pro." },
    { icon: <Code2 className="w-6 h-6" />, title: "Production-Ready Code", description: "Clean, well-structured code with TypeScript and modern best practices." },
    { icon: <Play className="w-6 h-6" />, title: "Live Preview", description: "See your generated application in real-time with instant preview." },
    { icon: <Rocket className="w-6 h-6" />, title: "One-Click Deploy", description: "Deploy your applications instantly with optimized builds." },
    { icon: <Shield className="w-6 h-6" />, title: "Secure by Default", description: "Built-in authentication and security best practices." },
    { icon: <CreditCard className="w-6 h-6" />, title: "Flexible Pricing", description: "Pay only for what you use with our credit-based system." }
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">AI Builder</span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              {isSignedIn ? (
                <UserButton afterSignOutUrl="/" />
              ) : (
                <>
                  <SignInButton mode="modal">
                    <Button variant="ghost">Sign In</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button>Get Started Free</Button>
                  </SignUpButton>
                </>
              )}
            </div>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6" variant="secondary">
            <Sparkles className="w-3 h-3 mr-1" /> Powered by OpenAI GPT-4
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Build Full-Stack Apps
            <br />
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              with a Single Prompt
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Transform your ideas into production-ready applications. AI Builder generates complete 
            full-stack code with authentication, database, and deployment in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="modal">
              <Button size="lg" className="text-lg px-8">
                Start Building Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </SignUpButton>
            <Button size="lg" variant="outline" className="text-lg px-8">
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AI Builder. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// Dashboard
function Dashboard() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user: clerkUser } = useUser();
  const { fetchApi } = useApi();
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentView, setCurrentView] = useState<'dashboard' | 'editor' | 'settings' | 'billing'>('dashboard');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNewProject, setShowNewProject] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [projectName, setProjectName] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-4o');
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [generationProgress, setGenerationProgress] = useState(0);

  useEffect(() => {
    if (isSignedIn) {
      fetchApi('/api/user').then(data => setUser(data.user)).catch(console.error);
      fetchApi('/api/projects').then(data => setProjects(data.projects || [])).catch(console.error);
    }
  }, [isSignedIn, fetchApi]);

  const handleGenerate = async () => {
    if (!prompt.trim() || !projectName.trim()) {
      toast({ title: 'Error', description: 'Please fill in all fields', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setGenerationLogs(['Starting generation...']);
    setGenerationProgress(10);

    try {
      setGenerationLogs(prev => [...prev, 'Analyzing requirements...']);
      setGenerationProgress(20);

      const data = await fetchApi('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ prompt: prompt.trim(), name: projectName.trim(), model: selectedModel })
      });

      setGenerationLogs(prev => [...prev, 'Generating code...']);
      setGenerationProgress(75);

      if (data.project) {
        setProjects(prev => [data.project, ...prev]);
        setCurrentProject(data.project);
        setCurrentView('editor');
        setUser(prev => prev ? { ...prev, credits: prev.credits - data.creditsUsed } : null);
        toast({ title: 'Success', description: 'Project generated successfully!' });
      }
      setGenerationProgress(100);
    } catch (error) {
      toast({ title: 'Generation Failed', description: error instanceof Error ? error.message : 'Failed', variant: 'destructive' });
      setGenerationLogs(prev => [...prev, `Error: ${error instanceof Error ? error.message : 'Unknown'}`]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await fetchApi(`/api/projects/${id}`, { method: 'DELETE' });
      setProjects(prev => prev.filter(p => p.id !== id));
      toast({ title: 'Success', description: 'Project deleted' });
    } catch {
      toast({ title: 'Error', description: 'Failed to delete', variant: 'destructive' });
    }
  };

  if (!isLoaded) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>;
  if (!isSignedIn) return <LandingPage />;

  if (currentView === 'editor' && currentProject) {
    return <Editor project={currentProject} onBack={() => setCurrentView('dashboard')} user={user} onUserUpdate={setUser} />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} border-r bg-card transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && <span className="font-bold">AI Builder</span>}
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {[
            { view: 'dashboard', icon: <Layout className="w-4 h-4" />, label: 'Dashboard' },
            { view: 'settings', icon: <Settings className="w-4 h-4" />, label: 'Settings' },
            { view: 'billing', icon: <CreditCard className="w-4 h-4" />, label: 'Billing' }
          ].map(({ view, icon, label }) => (
            <Button key={view} variant={currentView === view ? 'secondary' : 'ghost'} className={`w-full ${!sidebarOpen && 'justify-center px-2'}`} onClick={() => setCurrentView(view as typeof currentView)}>
              {icon}
              {sidebarOpen && <span className="ml-2">{label}</span>}
            </Button>
          ))}
        </nav>
        <div className="p-4 border-t">
          {sidebarOpen ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <UserButton afterSignOutUrl="/" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{clerkUser?.firstName || 'User'}</p>
                  <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Credits:</span>
                <Badge variant="secondary">{user?.credits || 0}</Badge>
              </div>
            </div>
          ) : (
            <div className="flex justify-center"><UserButton afterSignOutUrl="/" /></div>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 border-b bg-card flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold capitalize">{currentView}</h1>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="gap-1"><Zap className="w-3 h-3" />{user?.credits || 0} credits</Badge>
            <Dialog open={showNewProject} onOpenChange={setShowNewProject}>
              <DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-2" />New Project</Button></DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                  <DialogDescription>Describe your application</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Project Name</Label>
                    <Input placeholder="My Awesome App" value={projectName} onChange={(e) => setProjectName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>AI Model</Label>
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gpt-4o">GPT-4o (5 credits) - Best Quality</SelectItem>
                        <SelectItem value="gpt-4-turbo">GPT-4 Turbo (5 credits)</SelectItem>
                        <SelectItem value="gpt-4">GPT-4 (5 credits)</SelectItem>
                        <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo (2 credits) - Fast</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Create a modern SaaS dashboard..." className="min-h-[150px]" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                  </div>
                  {generationLogs.length > 0 && (
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Loader2 className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                        <span className="text-sm font-medium">Progress</span>
                      </div>
                      <Progress value={generationProgress} className="mb-2" />
                      <ScrollArea className="h-24">
                        {generationLogs.map((log, i) => <p key={i} className="text-xs text-muted-foreground">{log}</p>)}
                      </ScrollArea>
                    </div>
                  )}
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowNewProject(false)}>Cancel</Button>
                  <Button onClick={handleGenerate} disabled={!prompt.trim() || !projectName.trim() || isLoading}>
                    {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Generating...</> : <><Sparkles className="w-4 h-4 mr-2" />Generate</>}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {currentView === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Projects', value: projects.length },
                  { label: 'Credits Used', value: 100 - (user?.credits || 100) },
                  { label: 'Credits Remaining', value: user?.credits || 0 },
                  { label: 'Current Plan', value: user?.plan || 'free', isPlan: true }
                ].map((stat, i) => (
                  <Card key={i}>
                    <CardHeader className="pb-2"><CardDescription>{stat.label}</CardDescription></CardHeader>
                    <CardContent>
                      {stat.isPlan ? <Badge className="capitalize">{stat.value}</Badge> : <div className="text-2xl font-bold">{stat.value}</div>}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {projects.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4"><Folder className="w-6 h-6 text-muted-foreground" /></div>
                    <h3 className="font-medium mb-1">No projects yet</h3>
                    <Button onClick={() => setShowNewProject(true)}><Plus className="w-4 h-4 mr-2" />New Project</Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.map((project) => (
                    <Card key={project.id} className="group hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{project.name}</CardTitle>
                            <CardDescription className="text-xs mt-1">{new Date(project.createdAt).toLocaleDateString()}</CardDescription>
                          </div>
                          <Badge variant={project.status === 'completed' ? 'default' : 'secondary'} className="text-xs">{project.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-3"><p className="text-sm text-muted-foreground line-clamp-2">{project.description || project.prompt}</p></CardContent>
                      <CardFooter className="pt-0 gap-2">
                        <Button size="sm" className="flex-1" onClick={() => { setCurrentProject(project); setCurrentView('editor'); }}><Eye className="w-3 h-3 mr-1" />Open</Button>
                        <Button size="sm" variant="outline" onClick={() => handleDeleteProject(project.id)}><Trash2 className="w-3 h-3" /></Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {currentView === 'settings' && (
            <div className="max-w-2xl space-y-6">
              <Card>
                <CardHeader><CardTitle>Profile Settings</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-20 h-20"><AvatarImage src={clerkUser?.imageUrl} /><AvatarFallback>{clerkUser?.firstName?.[0] || 'U'}</AvatarFallback></Avatar>
                    <div><p className="font-medium">{clerkUser?.firstName} {clerkUser?.lastName}</p><p className="text-sm text-muted-foreground">{user?.email}</p></div>
                  </div>
                  <Separator />
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between"><div><Label>Current Plan</Label></div><Badge className="capitalize">{user?.plan || 'free'}</Badge></div>
                    <div className="flex items-center justify-between"><div><Label>Credits Balance</Label></div><Badge variant="secondary">{user?.credits || 0} credits</Badge></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {currentView === 'billing' && (
            <div className="max-w-4xl space-y-6">
              <Card>
                <CardHeader><CardTitle>Current Plan</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div><div className="text-2xl font-bold capitalize">{user?.plan || 'Free'}</div><p className="text-muted-foreground">{user?.credits || 100} credits remaining</p></div>
                    <Crown className="w-12 h-12 text-yellow-500 opacity-50" />
                  </div>
                  <Progress value={(user?.credits || 100) / 100 * 100} className="h-2" />
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// Editor
function Editor({ project, onBack, user, onUserUpdate }: { project: Project; onBack: () => void; user: User | null; onUserUpdate: (u: User | null) => void }) {
  const { fetchApi } = useApi();
  const [selectedFile, setSelectedFile] = useState<GeneratedFile | null>(project.files[0] || null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployUrl, setDeployUrl] = useState<string | null>(null);

  const handleDeploy = async () => {
    setIsDeploying(true);
    try {
      const data = await fetchApi('/api/deploy', { method: 'POST', body: JSON.stringify({ projectId: project.id }) });
      setDeployUrl(data.url);
      toast({ title: 'Success', description: 'Deployed!' });
      onUserUpdate(user ? { ...user, credits: user.credits - 10 } : null);
    } catch (error) {
      toast({ title: 'Error', description: error instanceof Error ? error.message : 'Failed', variant: 'destructive' });
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="h-12 border-b bg-card flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}><ChevronRight className="w-4 h-4 rotate-180 mr-1" />Back</Button>
          <Separator orientation="vertical" className="h-6" />
          <span className="font-medium">{project.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center border rounded-lg p-1">
            {[['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]].map(([mode, Icon]) => (
              <Button key={mode} variant={previewMode === mode ? 'secondary' : 'ghost'} size="sm" onClick={() => setPreviewMode(mode as typeof previewMode)}>
                <Icon className="w-4 h-4" />
              </Button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={() => {
            const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}.json`;
            a.click();
            toast({ title: 'Downloaded!' });
          }}><Download className="w-4 h-4 mr-1" />Download</Button>
          <Button size="sm" onClick={handleDeploy} disabled={isDeploying || (user?.credits || 0) < 10}>
            {isDeploying ? <><Loader2 className="w-4 h-4 mr-1 animate-spin" />Deploying...</> : <><Rocket className="w-4 h-4 mr-1" />Deploy (10 cr)</>}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-64 border-r bg-card flex flex-col">
          <div className="p-2 border-b"><span className="text-sm font-medium px-2">Files ({project.files.length})</span></div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              {project.files.map((file) => (
                <Button key={file.id} variant={selectedFile?.id === file.id ? 'secondary' : 'ghost'} className="w-full justify-start text-sm" onClick={() => setSelectedFile(file)}>
                  <FileCode className="w-4 h-4 mr-2 text-muted-foreground" /><span className="truncate">{file.path}</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </aside>

        <div className="flex-1 grid grid-cols-2 gap-4 p-4">
          <div className="flex flex-col border rounded-lg overflow-hidden">
            <div className="h-10 bg-muted/50 border-b flex items-center px-4"><FileCode className="w-4 h-4 mr-2 text-muted-foreground" /><span className="text-sm">{selectedFile?.path || 'Select file'}</span></div>
            <ScrollArea className="flex-1"><pre className="p-4 text-sm font-mono whitespace-pre-wrap"><code>{selectedFile?.content || '// Select a file'}</code></pre></ScrollArea>
          </div>
          <div className={`flex flex-col border rounded-lg overflow-hidden transition-all duration-300 ${previewMode === 'desktop' ? '' : previewMode === 'tablet' ? 'max-w-[768px] mx-auto' : 'max-w-[375px] mx-auto'}`}>
            <div className="h-10 bg-muted/50 border-b flex items-center px-4"><Globe className="w-4 h-4 mr-2 text-muted-foreground" /><span className="text-sm">Preview</span></div>
            <div className="flex-1 flex items-center justify-center bg-muted/30 p-8">
              <div className="text-center text-muted-foreground">
                <Globe className="w-12 h-12 mx-auto mb-4 opacity-50" />
                {deployUrl ? <a href={deployUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">View deployed app →</a> : <p className="text-sm">Deploy to see your app live</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App
function AppContent() {
  return <Dashboard />;
}

export default function App() {
  // Check for Clerk configuration at runtime
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasValidClerk = publishableKey && publishableKey !== 'pk_test_placeholder' && publishableKey.startsWith('pk_');

  if (!hasValidClerk) {
    return <ClerkSetupNotice />;
  }

  return (
    <ClerkProvider>
      <AppContent />
    </ClerkProvider>
  );
}
