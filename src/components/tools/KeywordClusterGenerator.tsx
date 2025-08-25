"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Download, Search, TrendingUp, Target, Lightbulb, BarChart, Hash } from "lucide-react"

interface KeywordData {
  mainKeyword: string
  industry: string
  targetAudience: string
  location: string
  language: string
  clusterType: string
}

const industries = [
  "Technology", "Healthcare", "Finance", "Education", "E-commerce",
  "Real Estate", "Travel", "Food & Beverage", "Fashion", "Fitness",
  "Entertainment", "Automotive", "Marketing", "Consulting", "Manufacturing"
]

const languages = [
  "English", "Spanish", "French", "German", "Chinese",
  "Japanese", "Korean", "Portuguese", "Russian", "Arabic"
]

const clusterTypes = [
  "SEO Focus", "Content Marketing", "PPC Advertising", "Social Media", "E-commerce"
]

const generateKeywordClusters = (data: KeywordData) => {
  const { mainKeyword, industry, targetAudience, location, language, clusterType } = data
  
  if (!mainKeyword) return []

  const clusters = [
    {
      name: "Primary Keywords",
      description: "Core keywords with high search volume",
      keywords: [
        mainKeyword.toLowerCase(),
        `${mainKeyword} ${industry ? industry.toLowerCase() : ''}`.trim(),
        `best ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} ${location ? location.toLowerCase() : ''}`.trim(),
        `${mainKeyword.toLowerCase()} for ${targetAudience ? targetAudience.toLowerCase() : 'business'}`.trim()
      ].filter(k => k.trim())
    },
    {
      name: "Long-tail Keywords",
      description: "Specific, lower competition keywords",
      keywords: [
        `how to choose ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} buying guide`,
        `affordable ${mainKeyword.toLowerCase()} ${location ? location.toLowerCase() : ''}`.trim(),
        `${mainKeyword.toLowerCase()} vs alternatives`,
        `top 10 ${mainKeyword.toLowerCase()} ${new Date().getFullYear()}`
      ].filter(k => k.trim())
    },
    {
      name: "Question-based Keywords",
      description: "Keywords that answer user questions",
      keywords: [
        `what is ${mainKeyword.toLowerCase()}`,
        `why use ${mainKeyword.toLowerCase()}`,
        `when to use ${mainKeyword.toLowerCase()}`,
        `where to find ${mainKeyword.toLowerCase()}`,
        `who needs ${mainKeyword.toLowerCase()}`
      ].filter(k => k.trim())
    },
    {
      name: "Commercial Intent",
      description: "Keywords with buying intent",
      keywords: [
        `buy ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} price`,
        `${mainKeyword.toLowerCase()} cost`,
        `cheap ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} reviews`,
        `${mainKeyword.toLowerCase()} discount`
      ].filter(k => k.trim())
    },
    {
      name: "Informational Intent",
      description: "Keywords for educational content",
      keywords: [
        `${mainKeyword.toLowerCase()} tutorial`,
        `learn about ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} guide`,
        `${mainKeyword.toLowerCase()} tips`,
        `${mainKeyword.toLowerCase()} examples`
      ].filter(k => k.trim())
    },
    {
      name: "Location-based Keywords",
      description: "Geographically targeted keywords",
      keywords: location ? [
        `${mainKeyword.toLowerCase()} in ${location.toLowerCase()}`,
        `${location.toLowerCase()} ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} near ${location.toLowerCase()}`,
        `best ${mainKeyword.toLowerCase()} ${location.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} services ${location.toLowerCase()}`
      ] : [
        `${mainKeyword.toLowerCase()} near me`,
        `local ${mainKeyword.toLowerCase()}`,
        `${mainKeyword.toLowerCase()} services nearby`,
        `${mainKeyword.toLowerCase()} in my area`
      ].filter(k => k.trim())
    }
  ]

  return clusters
}

export default function KeywordClusterGenerator() {
  const [keywordData, setKeywordData] = useState<KeywordData>({
    mainKeyword: "",
    industry: "",
    targetAudience: "",
    location: "",
    language: "English",
    clusterType: "SEO Focus"
  })

  const [clusters, setClusters] = useState<any[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const updateField = (field: keyof KeywordData, value: string) => {
    setKeywordData(prev => ({ ...prev, [field]: value }))
  }

  const generateClusters = async () => {
    if (!keywordData.mainKeyword) return

    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const generatedClusters = generateKeywordClusters(keywordData)
    setClusters(generatedClusters)
    setIsGenerating(false)
  }

  const copyCluster = (cluster: any) => {
    const text = `${cluster.name}\n${cluster.description}\n\n${cluster.keywords.join('\n')}`
    navigator.clipboard.writeText(text)
  }

  const copyAllClusters = () => {
    const allText = clusters.map(cluster => 
      `${cluster.name}\n${cluster.description}\n\n${cluster.keywords.join('\n')}\n\n`
    ).join('')
    navigator.clipboard.writeText(allText)
  }

  const downloadClusters = () => {
    const content = clusters.map(cluster => 
      `${cluster.name}\n${cluster.description}\n\n${cluster.keywords.join('\n')}\n\n`
    ).join('')

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'keyword-clusters.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadAsCsv = () => {
    let csv = 'Cluster Name,Keyword,Intent\n'
    
    clusters.forEach(cluster => {
      cluster.keywords.forEach((keyword: string) => {
        csv += `"${cluster.name}","${keyword}","${cluster.name.toLowerCase().replace(' ', '-')}"\n`
      })
    })

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'keyword-clusters.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const getClusterIcon = (clusterName: string) => {
    if (clusterName.includes("Primary")) return <Target className="w-4 h-4" />
    if (clusterName.includes("Long-tail")) return <TrendingUp className="w-4 h-4" />
    if (clusterName.includes("Question")) return <Search className="w-4 h-4" />
    if (clusterName.includes("Commercial")) return <BarChart className="w-4 h-4" />
    if (clusterName.includes("Informational")) return <Lightbulb className="w-4 h-4" />
    if (clusterName.includes("Location")) return <Hash className="w-4 h-4" />
    return <Search className="w-4 h-4" />
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Keyword Information
            </CardTitle>
            <CardDescription>
              Enter your main keyword and targeting details to generate SEO-optimized keyword clusters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mainKeyword">Main Keyword *</Label>
              <Input
                id="mainKeyword"
                value={keywordData.mainKeyword}
                onChange={(e) => updateField('mainKeyword', e.target.value)}
                placeholder="e.g., web design, digital marketing, fitness training"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Select value={keywordData.industry} onValueChange={(value) => updateField('industry', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map(industry => (
                      <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Input
                  id="targetAudience"
                  value={keywordData.targetAudience}
                  onChange={(e) => updateField('targetAudience', e.target.value)}
                  placeholder="e.g., small businesses, startups, individuals"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={keywordData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="e.g., New York, USA, or leave empty for global"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select value={keywordData.language} onValueChange={(value) => updateField('language', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map(language => (
                      <SelectItem key={language} value={language}>{language}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="clusterType">Cluster Type</Label>
              <Select value={keywordData.clusterType} onValueChange={(value) => updateField('clusterType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {clusterTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={generateClusters} className="w-full" disabled={isGenerating || !keywordData.mainKeyword}>
              {isGenerating ? (
                <>
                  <Search className="w-4 h-4 mr-2 animate-spin" />
                  Generating Clusters...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Generate Keyword Clusters
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Generated Clusters
            </CardTitle>
            <CardDescription>
              Your SEO-optimized keyword clusters organized by intent and purpose
            </CardDescription>
          </CardHeader>
          <CardContent>
            {clusters.length > 0 ? (
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  <Button variant="outline" size="sm" onClick={copyAllClusters}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy All
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadClusters}>
                    <Download className="w-4 h-4 mr-2" />
                    Download TXT
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadAsCsv}>
                    <Download className="w-4 h-4 mr-2" />
                    Download CSV
                  </Button>
                </div>
                
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {clusters.map((cluster, index) => (
                    <Card key={index} className="border-l-4 border-l-primary">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {getClusterIcon(cluster.name)}
                            <CardTitle className="text-lg">{cluster.name}</CardTitle>
                            <Badge variant="outline">{cluster.keywords.length} keywords</Badge>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => copyCluster(cluster)}>
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <CardDescription>{cluster.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {cluster.keywords.map((keyword: string, keywordIndex: number) => (
                            <Badge key={keywordIndex} variant="secondary" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Enter a main keyword and click "Generate Keyword Clusters" to create SEO-optimized keyword groups</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* SEO Tips Section */}
      <Card>
        <CardHeader>
          <CardTitle>SEO Best Practices</CardTitle>
          <CardDescription>
            Tips for using keyword clusters effectively in your SEO strategy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Target className="w-4 h-4" />
                Primary Keywords
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Use in page titles and headers</li>
                <li>• Include in meta descriptions</li>
                <li>• Place in first 100 words</li>
                <li>• Use in URL structure</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Long-tail Keywords
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Lower competition, higher conversion</li>
                <li>• Great for blog posts and guides</li>
                <li>• Use in subheadings and content</li>
                <li>• Target specific user intents</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <BarChart className="w-4 h-4" />
                Content Strategy
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Create separate content for each cluster</li>
                <li>• Use question keywords for FAQ pages</li>
                <li>• Commercial keywords for product pages</li>
                <li>• Track performance by cluster</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}