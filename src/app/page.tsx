"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Github, 
  Table, 
  Users, 
  Search, 
  Layers, 
  FileSpreadsheet, 
  QrCode, 
  Mail, 
  Building2, 
  Lightbulb,
  ArrowLeft,
  LogOut,
  Shield,
  Zap,
  Smartphone
} from "lucide-react"
import GithubReadmeGenerator from "@/components/tools/GithubReadmeGenerator"
import JsonTableBeautifier from "@/components/tools/JsonTableBeautifier"
import SocialMediaBioGenerator from "@/components/tools/SocialMediaBioGenerator"
import KeywordClusterGenerator from "@/components/tools/KeywordClusterGenerator"
import TechStackGenerator from "@/components/tools/TechStackGenerator"
import CsvConverter from "@/components/tools/CsvConverter"
import QrCodeGenerator from "@/components/tools/QrCodeGenerator"
import EmailTemplateGenerator from "@/components/tools/EmailTemplateGenerator"
import BusinessNameGenerator from "@/components/tools/BusinessNameGenerator"
import StartupIdeaGenerator from "@/components/tools/StartupIdeaGenerator"

const tools = [
  {
    id: "github-readme",
    title: "GitHub README Generator",
    description: "Create professional project documentation",
    icon: Github,
    color: "bg-gray-100 dark:bg-gray-800"
  },
  {
    id: "json-table",
    title: "JSON to Table Beautifier",
    description: "Format JSON into responsive tables",
    icon: Table,
    color: "bg-blue-100 dark:bg-blue-800"
  },
  {
    id: "social-bio",
    title: "Social Media Bio Generator",
    description: "Generate multi-platform personal bios",
    icon: Users,
    color: "bg-green-100 dark:bg-green-800"
  },
  {
    id: "keyword-cluster",
    title: "Keyword Cluster Generator",
    description: "Create SEO-optimized keyword groups",
    icon: Search,
    color: "bg-purple-100 dark:bg-purple-800"
  },
  {
    id: "tech-stack",
    title: "Tech Stack Generator",
    description: "Generate domain-specific technology combinations",
    icon: Layers,
    color: "bg-orange-100 dark:bg-orange-800"
  },
  {
    id: "csv-converter",
    title: "CSV Converter",
    description: "Support file upload and format conversion",
    icon: FileSpreadsheet,
    color: "bg-yellow-100 dark:bg-yellow-800"
  },
  {
    id: "qr-code",
    title: "QR Code Generator",
    description: "Customizable color/size QR codes",
    icon: QrCode,
    color: "bg-red-100 dark:bg-red-800"
  },
  {
    id: "email-template",
    title: "Email Template Generator",
    description: "Create professional HTML emails",
    icon: Mail,
    color: "bg-indigo-100 dark:bg-indigo-800"
  },
  {
    id: "business-name",
    title: "Business Name Generator",
    description: "Generate creative names by industry",
    icon: Building2,
    color: "bg-pink-100 dark:bg-pink-800"
  },
  {
    id: "startup-idea",
    title: "Startup Idea Generator",
    description: "Detailed business concept analysis",
    icon: Lightbulb,
    color: "bg-teal-100 dark:bg-teal-800"
  }
]

export default function Home() {
  const [currentView, setCurrentView] = useState<"dashboard" | "tool">(null)
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [debugLogs, setDebugLogs] = useState<string[]>([])

  const addDebugLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString()
    setDebugLogs(prev => [...prev, `[${timestamp}] ${message}`])
  }

  const handleToolClick = (toolId: string) => {
    addDebugLog(`Tool clicked: ${toolId}`)
    setSelectedTool(toolId)
    setCurrentView("tool")
  }

  const handleBackToDashboard = () => {
    addDebugLog("Returning to dashboard")
    setSelectedTool(null)
    setCurrentView("dashboard")
  }

  const handleNavigationClick = (toolId: string) => {
    addDebugLog(`Navigation clicked: ${toolId}`)
    setSelectedTool(toolId)
    setCurrentView("tool")
  }

  const renderToolContent = () => {
    if (!selectedTool) return null

    const tool = tools.find(t => t.id === selectedTool)
    if (!tool) return null

    const renderTool = () => {
      switch (selectedTool) {
        case "github-readme":
          return <GithubReadmeGenerator />
        case "json-table":
          return <JsonTableBeautifier />
        case "social-bio":
          return <SocialMediaBioGenerator />
        case "keyword-cluster":
          return <KeywordClusterGenerator />
        case "tech-stack":
          return <TechStackGenerator />
        case "csv-converter":
          return <CsvConverter />
        case "qr-code":
          return <QrCodeGenerator />
        case "email-template":
          return <EmailTemplateGenerator />
        case "business-name":
          return <BusinessNameGenerator />
        case "startup-idea":
          return <StartupIdeaGenerator />
        default:
          return (
            <div className="text-center py-12 text-muted-foreground">
              <tool.icon className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Tool implementation coming soon...</p>
            </div>
          )
      }
    }

    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={handleBackToDashboard}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-lg ${tool.color}`}>
              <tool.icon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{tool.title}</h1>
              <p className="text-muted-foreground">{tool.description}</p>
            </div>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            {renderTool()}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Debug Panel */}
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-xs max-w-xs max-h-32 overflow-y-auto">
          <div className="font-bold mb-2">Debug Logs:</div>
          {debugLogs.slice(-5).map((log, index) => (
            <div key={index} className="truncate">{log}</div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Generator Hub</h1>
              <Badge variant="secondary">10 essential tools for developers and creators</Badge>
            </div>
            <nav className="hidden md:flex items-center gap-4">
              {tools.slice(0, 5).map((tool) => (
                <Button
                  key={tool.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigationClick(tool.id)}
                  className="text-sm"
                >
                  {tool.title}
                </Button>
              ))}
              <Button variant="outline" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Exit
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === "tool" ? (
          renderToolContent()
        ) : (
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Generator Hub</h1>
              <p className="text-xl text-muted-foreground mb-8">
                10 essential tools for developers and creators
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                <Badge variant="outline">No Registration</Badge>
                <Badge variant="outline">Free to Use</Badge>
                <Badge variant="outline">Privacy First</Badge>
                <Badge variant="outline">Open Source</Badge>
              </div>
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool) => (
                <Card 
                  key={tool.id}
                  className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
                  onClick={() => handleToolClick(tool.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg ${tool.color}`}>
                        <tool.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{tool.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {tool.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Features Section */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Privacy First</h3>
                <p className="text-sm text-muted-foreground">
                  All processing happens locally in your browser. No data is sent to servers.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Lightning Fast</h3>
                <p className="text-sm text-muted-foreground">
                  Instant results with no server delays. Everything runs in real-time.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Responsive Design</h3>
                <p className="text-sm text-muted-foreground">
                  Works perfectly on desktop, tablet, and mobile devices.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>Generator Hub - Built with Next.js, TypeScript, and Tailwind CSS</p>
            <p className="mt-2">© 2024 Generator Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}