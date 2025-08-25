"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Download, Layers, Code, Database, Globe, Server, Smartphone } from "lucide-react"

interface TechStackData {
  projectType: string
  projectScale: string
  teamSize: string
  experience: string
  budget: string
  timeline: string
  specificRequirements: string[]
}

const projectTypes = [
  "Web Application", "Mobile App", "API/Backend", "Desktop App", 
  "E-commerce", "Social Media", "Blog/CMS", "Real-time App",
  "Machine Learning", "IoT Application", "Game Development", "Blockchain"
]

const projectScales = [
  "Small Prototype", "MVP (Minimum Viable Product)", "Medium Application", 
  "Large Enterprise", "Startup Scale", "High-traffic System"
]

const teamSizes = [
  "Solo Developer", "Small Team (2-5)", "Medium Team (6-10)", 
  "Large Team (11-20)", "Enterprise Team (20+)"
]

const experienceLevels = [
  "Beginner", "Intermediate", "Advanced", "Expert"
]

const budgets = [
  "Low Budget", "Medium Budget", "High Budget", "Unlimited"
]

const timelines = [
  "1-3 months", "3-6 months", "6-12 months", "1+ years"
]

const requirements = [
  "Real-time Features", "User Authentication", "Payment Processing", 
  "File Upload/Storage", "Email Integration", "Push Notifications",
  "Analytics", "SEO Optimization", "Multi-language Support", 
  "Mobile Responsive", "Offline Capability", "Social Media Integration"
]

const techStacks = {
  "Web Application": {
    frontend: ["React", "Vue.js", "Angular", "Svelte", "Next.js", "Nuxt.js"],
    backend: ["Node.js", "Python", "Ruby", "PHP", "Java", "Go"],
    database: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite"],
    styling: ["Tailwind CSS", "Bootstrap", "Material-UI", "Chakra UI", "Styled Components"],
    deployment: ["Vercel", "Netlify", "AWS", "Heroku", "DigitalOcean"]
  },
  "Mobile App": {
    frontend: ["React Native", "Flutter", "Ionic", "NativeScript"],
    backend: ["Node.js", "Python", "Firebase", "AWS Amplify"],
    database: ["Firebase Firestore", "SQLite", "MongoDB", "PostgreSQL"],
    tools: ["Expo", "Android Studio", "Xcode", "Fastlane"],
    deployment: ["App Store", "Google Play", "TestFlight", "Firebase App Distribution"]
  },
  "API/Backend": {
    frameworks: ["Express.js", "FastAPI", "Django", "Spring Boot", "Laravel"],
    database: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Cassandra"],
    authentication: ["JWT", "OAuth2", "Passport.js", "Auth0"],
    testing: ["Jest", "Pytest", "Mocha", "Postman", "Insomnia"],
    deployment: ["Docker", "Kubernetes", "AWS Lambda", "Heroku", "DigitalOcean"]
  }
}

export default function TechStackGenerator() {
  const [techStackData, setTechStackData] = useState<TechStackData>({
    projectType: "",
    projectScale: "",
    teamSize: "",
    experience: "",
    budget: "",
    timeline: "",
    specificRequirements: []
  })

  const [generatedStack, setGeneratedStack] = useState<any>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const updateField = (field: keyof TechStackData, value: string) => {
    setTechStackData(prev => ({ ...prev, [field]: value }))
  }

  const toggleRequirement = (requirement: string) => {
    setTechStackData(prev => ({
      ...prev,
      specificRequirements: prev.specificRequirements.includes(requirement)
        ? prev.specificRequirements.filter(r => r !== requirement)
        : [...prev.specificRequirements, requirement]
    }))
  }

  const generateTechStack = async () => {
    if (!techStackData.projectType) return

    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const stack = generateRecommendedStack(techStackData)
    setGeneratedStack(stack)
    setIsGenerating(false)
  }

  const generateRecommendedStack = (data: TechStackData) => {
    const { projectType, projectScale, teamSize, experience, budget, timeline, specificRequirements } = data
    
    let stack: any = {
      projectType,
      recommendations: {},
      alternatives: {},
      reasoning: []
    }

    // Generate recommendations based on project type
    if (projectType === "Web Application") {
      stack.recommendations = {
        frontend: experience === "Beginner" ? ["React", "Next.js"] : ["React", "Next.js", "TypeScript"],
        backend: budget === "Low Budget" ? ["Node.js", "Express"] : ["Node.js", "Python", "FastAPI"],
        database: projectScale === "Small Prototype" ? ["SQLite", "MongoDB"] : ["PostgreSQL", "Redis"],
        styling: ["Tailwind CSS", "Styled Components"],
        deployment: budget === "Low Budget" ? ["Vercel", "Netlify"] : ["AWS", "Vercel"]
      }
      
      stack.reasoning = [
        "React and Next.js provide excellent developer experience and performance",
        "Node.js offers full-stack JavaScript consistency",
        "PostgreSQL provides robust data integrity for growing applications",
        "Tailwind CSS enables rapid UI development with consistent design",
        "Vercel offers seamless deployment with automatic scaling"
      ]
    } else if (projectType === "Mobile App") {
      stack.recommendations = {
        frontend: teamSize === "Solo Developer" ? ["React Native", "Expo"] : ["React Native", "Flutter"],
        backend: budget === "Low Budget" ? ["Firebase"] : ["Node.js", "Firebase"],
        database: ["Firebase Firestore", "SQLite"],
        tools: ["Expo", "Fastlane"],
        deployment: ["App Store", "Google Play"]
      }
      
      stack.reasoning = [
        "React Native allows cross-platform development with a single codebase",
        "Firebase provides backend-as-a-service with real-time capabilities",
        "Expo simplifies development and deployment workflows",
        "Cross-platform approach reduces development time and cost"
      ]
    } else if (projectType === "API/Backend") {
      stack.recommendations = {
        frameworks: experience === "Beginner" ? ["Express.js"] : ["FastAPI", "Express.js"],
        database: ["PostgreSQL", "Redis"],
        authentication: ["JWT", "OAuth2"],
        testing: ["Jest", "Postman"],
        deployment: ["Docker", "AWS Lambda"]
      }
      
      stack.reasoning = [
        "FastAPI offers automatic documentation and high performance",
        "PostgreSQL provides ACID compliance and scalability",
        "JWT is a stateless authentication standard",
        "Docker enables consistent deployment environments",
        "AWS Lambda offers serverless scaling for API endpoints"
      ]
    }

    // Add specific requirement recommendations
    if (specificRequirements.includes("Real-time Features")) {
      stack.recommendations.realtime = ["Socket.io", "WebSockets", "Server-Sent Events"]
      stack.reasoning.push("Real-time features require WebSocket technology or similar solutions")
    }

    if (specificRequirements.includes("Payment Processing")) {
      stack.recommendations.payment = ["Stripe", "PayPal", "Square"]
      stack.reasoning.push("Stripe offers comprehensive payment processing with excellent documentation")
    }

    // Generate alternatives
    stack.alternatives = {
      frontend: ["Vue.js", "Angular", "Svelte"],
      backend: ["Python", "Ruby", "Java", "Go"],
      database: ["MySQL", "MongoDB", "Cassandra"],
      deployment: ["Heroku", "DigitalOcean", "Google Cloud"]
    }

    return stack
  }

  const copyStack = () => {
    if (!generatedStack) return

    const text = `Tech Stack Recommendations for ${generatedStack.projectType}

Recommended Technologies:
${Object.entries(generatedStack.recommendations)
  .map(([category, techs]: [string, any]) => `${category}: ${Array.isArray(techs) ? techs.join(', ') : techs}`)
  .join('\n')}

Reasoning:
${generatedStack.reasoning.map((reason: string, index: number) => `${index + 1}. ${reason}`).join('\n')}

Alternatives:
${Object.entries(generatedStack.alternatives)
  .map(([category, techs]: [string, any]) => `${category}: ${Array.isArray(techs) ? techs.join(', ') : techs}`)
  .join('\n')}`

    navigator.clipboard.writeText(text)
  }

  const downloadStack = () => {
    if (!generatedStack) return

    const content = `Tech Stack Recommendations for ${generatedStack.projectType}

Recommended Technologies:
${Object.entries(generatedStack.recommendations)
  .map(([category, techs]: [string, any]) => `${category}: ${Array.isArray(techs) ? techs.join(', ') : techs}`)
  .join('\n')}

Reasoning:
${generatedStack.reasoning.map((reason: string, index: number) => `${index + 1}. ${reason}`).join('\n')}

Alternatives:
${Object.entries(generatedStack.alternatives)
  .map(([category, techs]: [string, any]) => `${category}: ${Array.isArray(techs) ? techs.join(', ') : techs}`)
  .join('\n')}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tech-stack-recommendations.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const getCategoryIcon = (category: string) => {
    if (category.includes("frontend") || category.includes("ui")) return <Code className="w-4 h-4" />
    if (category.includes("backend") || category.includes("server")) return <Server className="w-4 h-4" />
    if (category.includes("database") || category.includes("data")) return <Database className="w-4 h-4" />
    if (category.includes("deployment") || category.includes("hosting")) return <Globe className="w-4 h-4" />
    if (category.includes("mobile")) return <Smartphone className="w-4 h-4" />
    return <Layers className="w-4 h-4" />
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5" />
              Project Details
            </CardTitle>
            <CardDescription>
              Tell us about your project to get personalized tech stack recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type *</Label>
              <Select value={techStackData.projectType} onValueChange={(value) => updateField('projectType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="projectScale">Project Scale</Label>
                <Select value={techStackData.projectScale} onValueChange={(value) => updateField('projectScale', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select scale" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectScales.map(scale => (
                      <SelectItem key={scale} value={scale}>{scale}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="teamSize">Team Size</Label>
                <Select value={techStackData.teamSize} onValueChange={(value) => updateField('teamSize', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team size" />
                  </SelectTrigger>
                  <SelectContent>
                    {teamSizes.map(size => (
                      <SelectItem key={size} value={size}>{size}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="experience">Experience Level</Label>
                <Select value={techStackData.experience} onValueChange={(value) => updateField('experience', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceLevels.map(level => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Budget</Label>
                <Select value={techStackData.budget} onValueChange={(value) => updateField('budget', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgets.map(budget => (
                      <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeline">Timeline</Label>
              <Select value={techStackData.timeline} onValueChange={(value) => updateField('timeline', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  {timelines.map(timeline => (
                    <SelectItem key={timeline} value={timeline}>{timeline}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Specific Requirements</Label>
              <div className="flex flex-wrap gap-2">
                {requirements.map(requirement => (
                  <Badge
                    key={requirement}
                    variant={techStackData.specificRequirements.includes(requirement) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleRequirement(requirement)}
                  >
                    {requirement}
                  </Badge>
                ))}
              </div>
            </div>

            <Button onClick={generateTechStack} className="w-full" disabled={isGenerating || !techStackData.projectType}>
              {isGenerating ? (
                <>
                  <Layers className="w-4 h-4 mr-2 animate-spin" />
                  Generating Tech Stack...
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4 mr-2" />
                  Generate Tech Stack
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              Recommended Tech Stack
            </CardTitle>
            <CardDescription>
              Personalized technology recommendations based on your project requirements
            </CardDescription>
          </CardHeader>
          <CardContent>
            {generatedStack ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={copyStack}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadStack}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
                
                <Tabs defaultValue="recommendations" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="recommendations">Recommended</TabsTrigger>
                    <TabsTrigger value="reasoning">Reasoning</TabsTrigger>
                    <TabsTrigger value="alternatives">Alternatives</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="recommendations" className="space-y-4">
                    {Object.entries(generatedStack.recommendations).map(([category, techs]: [string, any]) => (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(category)}
                          <h4 className="font-semibold capitalize">{category}</h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {Array.isArray(techs) ? techs.map((tech, index) => (
                            <Badge key={index} variant="default">{tech}</Badge>
                          )) : (
                            <Badge variant="default">{techs}</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                  
                  <TabsContent value="reasoning" className="space-y-3">
                    {generatedStack.reasoning.map((reason: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <Badge variant="outline" className="mt-0.5">{index + 1}</Badge>
                        <p className="text-sm">{reason}</p>
                      </div>
                    ))}
                  </TabsContent>
                  
                  <TabsContent value="alternatives" className="space-y-4">
                    {Object.entries(generatedStack.alternatives).map(([category, techs]: [string, any]) => (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(category)}
                          <h4 className="font-semibold capitalize">{category}</h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {Array.isArray(techs) ? techs.map((tech, index) => (
                            <Badge key={index} variant="secondary">{tech}</Badge>
                          )) : (
                            <Badge variant="secondary">{techs}</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Layers className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Fill in your project details and click "Generate Tech Stack" to get personalized recommendations</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Technology Trends Section */}
      <Card>
        <CardHeader>
          <CardTitle>Technology Trends 2024</CardTitle>
          <CardDescription>
            Current trends and popular technologies in modern development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold">Frontend Trends</h4>
              <div className="space-y-2">
                <Badge variant="outline">React 18 + Concurrent Features</Badge>
                <Badge variant="outline">Next.js 14 App Router</Badge>
                <Badge variant="outline">TypeScript Adoption</Badge>
                <Badge variant="outline">Server Components</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Backend Trends</h4>
              <div className="space-y-2">
                <Badge variant="outline">Serverless Architecture</Badge>
                <Badge variant="outline">Microservices</Badge>
                <Badge variant="outline">GraphQL APIs</Badge>
                <Badge variant="outline">Edge Computing</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">DevOps Trends</h4>
              <div className="space-y-2">
                <Badge variant="outline">Docker & Kubernetes</Badge>
                <Badge variant="outline">CI/CD Pipelines</Badge>
                <Badge variant="outline">Infrastructure as Code</Badge>
                <Badge variant="outline">GitOps</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}