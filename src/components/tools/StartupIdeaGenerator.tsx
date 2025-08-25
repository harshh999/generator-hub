"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Download, Lightbulb, TrendingUp, Users, DollarSign, Target, BarChart, Rocket } from "lucide-react"

interface StartupIdeaData {
  industry: string
  targetMarket: string
  businessModel: string
  technology: string
  investmentLevel: string
  timeline: string
  problemArea: string
}

interface StartupIdea {
  title: string
  tagline: string
  description: string
  targetMarket: string
  businessModel: string
  keyFeatures: string[]
  competitiveAdvantage: string
  revenueStreams: string[]
  initialInvestment: string
  timelineToMVP: string
  risks: string[]
  opportunities: string[]
}

const industries = [
  "Technology", "Healthcare", "Finance", "Education", "E-commerce",
  "Real Estate", "Travel", "Food & Beverage", "Fashion", "Fitness",
  "Entertainment", "Automotive", "Marketing", "Consulting", "Manufacturing",
  "Sustainability", "Agriculture", "Logistics", "Security", "Gaming"
]

const targetMarkets = [
  "Consumers (B2C)", "Businesses (B2B)", "Enterprise", "SMBs", "Startups",
  "Millennials", "Gen Z", "Professionals", "Students", "Families",
  "Seniors", "Women", "Men", "Children", "Local Community"
]

const businessModels = [
  "SaaS", "Marketplace", "Subscription", "Freemium", "Advertising",
  "E-commerce", "Service-based", "Licensing", "Franchise", "Hybrid"
]

const technologies = [
  "AI/Machine Learning", "Blockchain", "IoT", "AR/VR", "Mobile Apps",
  "Web Apps", "Cloud Computing", "Big Data", "Cybersecurity", "5G"
]

const investmentLevels = [
  "Bootstrapped (<$10K)", "Seed Stage ($10K-$100K)", "Early Stage ($100K-$1M)",
  "Growth Stage ($1M-$10M)", "Late Stage ($10M+)"
]

const timelines = [
  "3-6 months", "6-12 months", "1-2 years", "2-3 years", "3+ years"
]

const problemAreas = [
  "Efficiency", "Cost Reduction", "Accessibility", "Convenience", "Sustainability",
  "Health & Wellness", "Education", "Communication", "Entertainment", "Security",
  "Automation", "Personalization", "Community Building", "Data Management", "Customer Experience"
]

export default function StartupIdeaGenerator() {
  const [startupData, setStartupData] = useState<StartupIdeaData>({
    industry: "",
    targetMarket: "",
    businessModel: "",
    technology: "",
    investmentLevel: "",
    timeline: "",
    problemArea: ""
  })

  const [generatedIdeas, setGeneratedIdeas] = useState<StartupIdea[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const updateField = (field: keyof StartupIdeaData, value: string) => {
    setStartupData(prev => ({ ...prev, [field]: value }))
  }

  const generateStartupIdeas = async () => {
    if (!startupData.industry) return

    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2500))

    const ideas = createStartupIdeas(startupData)
    setGeneratedIdeas(ideas)
    setIsGenerating(false)
  }

  const createStartupIdeas = (data: StartupIdeaData): StartupIdea[] => {
    const { industry, targetMarket, businessModel, technology, investmentLevel, timeline, problemArea } = data
    
    const ideas: StartupIdea[] = []

    // Generate 3 different startup ideas
    for (let i = 0; i < 3; i++) {
      const idea = generateSingleIdea(data, i)
      ideas.push(idea)
    }

    return ideas
  }

  const generateSingleIdea = (data: StartupIdeaData, index: number): StartupIdea => {
    const { industry, targetMarket, businessModel, technology, investmentLevel, timeline, problemArea } = data
    
    const ideaTemplates = [
      {
        title: `${industry} ${technology ? 'Powered by ' + technology : 'Platform'}`,
        tagline: `Revolutionizing ${industry.toLowerCase()} through ${problemArea ? problemArea.toLowerCase() : 'innovation'}`,
        description: `A cutting-edge ${businessModel ? businessModel.toLowerCase() : 'platform'} that addresses critical challenges in the ${industry.toLowerCase()} sector by leveraging ${technology ? technology.toLowerCase() : 'advanced technology'} to solve ${problemArea ? problemArea.toLowerCase() : 'key industry problems'}.`,
        keyFeatures: [
          `AI-powered ${problemArea ? problemArea.toLowerCase() : 'analytics'} dashboard`,
          `Real-time monitoring and alerts`,
          `Seamless integration with existing systems`,
          `Mobile-first user experience`,
          `Advanced reporting and insights`
        ],
        competitiveAdvantage: `First-mover advantage in combining ${technology ? technology.toLowerCase() : 'innovative technology'} with deep ${industry.toLowerCase()} expertise, creating a unique value proposition that competitors cannot easily replicate.`,
        revenueStreams: [
          `${businessModel === 'SaaS' ? 'Subscription-based' : businessModel === 'Marketplace' ? 'Transaction fees' : 'Premium features'}`,
          `Enterprise licensing`,
          `Consulting and implementation services`,
          `Data analytics and insights`
        ],
        risks: [
          `Market adoption challenges`,
          `Regulatory compliance requirements`,
          `Technology scalability concerns`,
          `Competitive landscape evolution`
        ],
        opportunities: [
          `Expanding to adjacent markets`,
          `International growth potential`,
          `Strategic partnerships`,
          `Additional revenue streams through data monetization`
        ]
      },
      {
        title: `${problemArea} Solutions for ${industry}`,
        tagline: `Making ${industry.toLowerCase()} smarter, faster, and more efficient`,
        description: `An innovative platform that transforms how businesses in the ${industry.toLowerCase()} sector handle ${problemArea ? problemArea.toLowerCase() : 'operations'} through intelligent automation and data-driven insights.`,
        keyFeatures: [
          `Automated workflow optimization`,
          `Predictive analytics engine`,
          `Collaborative tools for teams`,
          `Customizable reporting`,
          `Integration with popular ${industry.toLowerCase()} tools`
        ],
        competitiveAdvantage: `Proprietary algorithms and machine learning models specifically designed for ${industry.toLowerCase()} challenges, providing superior accuracy and efficiency compared to generic solutions.`,
        revenueStreams: [
          `Tiered subscription plans`,
          `Professional services`,
          `Training and certification`,
          `API access for developers`
        ],
        risks: [
          `Technology obsolescence`,
          `Customer acquisition costs`,
          `Market education requirements`,
          `Intellectual property protection`
        ],
        opportunities: [
          `Vertical expansion`,
          `Geographic expansion`,
          `Platform ecosystem development`,
          `Acquisition potential by larger players`
        ]
      },
      {
        title: `${industry} Innovation Hub`,
        tagline: `Connecting ${targetMarket ? targetMarket.toLowerCase() : 'users'} with next-generation ${industry.toLowerCase()} solutions`,
        description: `A comprehensive ecosystem that brings together ${targetMarket ? targetMarket.toLowerCase() : 'stakeholders'} in the ${industry.toLowerCase()} space, providing tools, resources, and connections to drive innovation and growth.`,
        keyFeatures: [
          `Community platform and networking`,
          `Resource library and knowledge base`,
          `Mentorship and expert access`,
          `Funding and investment connections`,
          `Collaboration tools and project management`
        ],
        competitiveAdvantage: `Network effects and community-driven growth create a defensible moat, while the comprehensive approach addresses multiple pain points in the ${industry.toLowerCase()} ecosystem.`,
        revenueStreams: [
          `Membership fees`,
          `Commission on deals and partnerships`,
          `Premium features and services`,
          `Events and conference revenue`,
          `Sponsored content and advertising`
        ],
        risks: [
          `Community management challenges`,
          `Platform moderation requirements`,
          `Economic cycle sensitivity`,
          `Competition from established players`
        ],
        opportunities: [
          `Data monetization opportunities`,
          `Expansion into related industries`,
          `International franchise model`,
          `Acquisition of complementary businesses`
        ]
      }
    ]

    const baseIdea = ideaTemplates[index % ideaTemplates.length]
    
    return {
      ...baseIdea,
      targetMarket: targetMarket || `${industry} professionals and businesses`,
      businessModel: businessModel || baseIdea.businessModel,
      initialInvestment: investmentLevel || "Seed Stage ($10K-$100K)",
      timelineToMVP: timeline || "6-12 months"
    }
  }

  const copyIdea = (idea: StartupIdea) => {
    const text = `${idea.title}

${idea.tagline}

Description:
${idea.description}

Target Market: ${idea.targetMarket}
Business Model: ${idea.businessModel}
Initial Investment: ${idea.initialInvestment}
Timeline to MVP: ${idea.timelineToMVP}

Key Features:
${idea.keyFeatures.map((feature, index) => `${index + 1}. ${feature}`).join('\n')}

Competitive Advantage:
${idea.competitiveAdvantage}

Revenue Streams:
${idea.revenueStreams.map((stream, index) => `${index + 1}. ${stream}`).join('\n')}

Key Risks:
${idea.risks.map((risk, index) => `${index + 1}. ${risk}`).join('\n')}

Opportunities:
${idea.opportunities.map((opportunity, index) => `${index + 1}. ${opportunity}`).join('\n')}`

    navigator.clipboard.writeText(text)
  }

  const downloadIdeas = () => {
    const content = generatedIdeas.map((idea, index) => 
      `Startup Idea ${index + 1}: ${idea.title}

${idea.tagline}

Description:
${idea.description}

Target Market: ${idea.targetMarket}
Business Model: ${idea.businessModel}
Initial Investment: ${idea.initialInvestment}
Timeline to MVP: ${idea.timelineToMVP}

Key Features:
${idea.keyFeatures.map((feature, featureIndex) => `${featureIndex + 1}. ${feature}`).join('\n')}

Competitive Advantage:
${idea.competitiveAdvantage}

Revenue Streams:
${idea.revenueStreams.map((stream, streamIndex) => `${streamIndex + 1}. ${stream}`).join('\n')}

Key Risks:
${idea.risks.map((risk, riskIndex) => `${riskIndex + 1}. ${risk}`).join('\n')}

Opportunities:
${idea.opportunities.map((opportunity, opportunityIndex) => `${opportunityIndex + 1}. ${opportunity}`).join('\n')}

========================================
`
    ).join('\n')

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'startup-ideas.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Startup Parameters
            </CardTitle>
            <CardDescription>
              Configure your preferences to generate tailored startup ideas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="industry">Industry *</Label>
              <Select value={startupData.industry} onValueChange={(value) => updateField('industry', value)}>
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="targetMarket">Target Market</Label>
                <Select value={startupData.targetMarket} onValueChange={(value) => updateField('targetMarket', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select market" />
                  </SelectTrigger>
                  <SelectContent>
                    {targetMarkets.map(market => (
                      <SelectItem key={market} value={market}>{market}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessModel">Business Model</Label>
                <Select value={startupData.businessModel} onValueChange={(value) => updateField('businessModel', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessModels.map(model => (
                      <SelectItem key={model} value={model}>{model}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="technology">Technology Focus</Label>
                <Select value={startupData.technology} onValueChange={(value) => updateField('technology', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select technology" />
                  </SelectTrigger>
                  <SelectContent>
                    {technologies.map(tech => (
                      <SelectItem key={tech} value={tech}>{tech}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="problemArea">Problem Area</Label>
                <Select value={startupData.problemArea} onValueChange={(value) => updateField('problemArea', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select problem area" />
                  </SelectTrigger>
                  <SelectContent>
                    {problemAreas.map(area => (
                      <SelectItem key={area} value={area}>{area}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="investmentLevel">Investment Level</Label>
                <Select value={startupData.investmentLevel} onValueChange={(value) => updateField('investmentLevel', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    {investmentLevels.map(level => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeline">Timeline to MVP</Label>
                <Select value={startupData.timeline} onValueChange={(value) => updateField('timeline', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {timelines.map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={generateStartupIdeas} className="w-full" disabled={isGenerating || !startupData.industry}>
              {isGenerating ? (
                <>
                  <Rocket className="w-4 h-4 mr-2 animate-spin" />
                  Generating Ideas...
                </>
              ) : (
                <>
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Generate Startup Ideas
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
              Startup Ideas
            </CardTitle>
            <CardDescription>
              Detailed business concepts tailored to your specifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            {generatedIdeas.length > 0 ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={downloadIdeas}>
                    <Download className="w-4 h-4 mr-2" />
                    Download All
                  </Button>
                </div>
                
                <Tabs defaultValue="0" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    {generatedIdeas.map((_, index) => (
                      <TabsTrigger key={index} value={index.toString()}>
                        Idea {index + 1}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  
                  {generatedIdeas.map((idea, index) => (
                    <TabsContent key={index} value={index.toString()} className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold">{idea.title}</h3>
                          <p className="text-muted-foreground italic">{idea.tagline}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => copyIdea(idea)}>
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="overview">Overview</TabsTrigger>
                          <TabsTrigger value="features">Features</TabsTrigger>
                          <TabsTrigger value="business">Business</TabsTrigger>
                          <TabsTrigger value="analysis">Analysis</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="overview" className="space-y-3">
                          <div>
                            <h4 className="font-semibold mb-2">Description</h4>
                            <p className="text-sm text-muted-foreground">{idea.description}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold mb-2">Target Market</h4>
                              <p className="text-sm text-muted-foreground">{idea.targetMarket}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2">Business Model</h4>
                              <p className="text-sm text-muted-foreground">{idea.businessModel}</p>
                            </div>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="features" className="space-y-3">
                          <div>
                            <h4 className="font-semibold mb-2">Key Features</h4>
                            <ul className="text-sm space-y-1">
                              {idea.keyFeatures.map((feature, featureIndex) => (
                                <li key={featureIndex} className="flex items-start gap-2">
                                  <Badge variant="outline" className="mt-0.5 text-xs">{featureIndex + 1}</Badge>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Competitive Advantage</h4>
                            <p className="text-sm text-muted-foreground">{idea.competitiveAdvantage}</p>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="business" className="space-y-3">
                          <div>
                            <h4 className="font-semibold mb-2">Revenue Streams</h4>
                            <ul className="text-sm space-y-1">
                              {idea.revenueStreams.map((stream, streamIndex) => (
                                <li key={streamIndex} className="flex items-start gap-2">
                                  <DollarSign className="w-3 h-3 mt-0.5 text-green-600" />
                                  <span>{stream}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold mb-2">Initial Investment</h4>
                              <p className="text-sm text-muted-foreground">{idea.initialInvestment}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2">Timeline to MVP</h4>
                              <p className="text-sm text-muted-foreground">{idea.timelineToMVP}</p>
                            </div>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="analysis" className="space-y-3">
                          <div>
                            <h4 className="font-semibold mb-2 text-red-600">Key Risks</h4>
                            <ul className="text-sm space-y-1">
                              {idea.risks.map((risk, riskIndex) => (
                                <li key={riskIndex} className="flex items-start gap-2">
                                  <Target className="w-3 h-3 mt-0.5 text-red-600" />
                                  <span>{risk}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2 text-green-600">Opportunities</h4>
                            <ul className="text-sm space-y-1">
                              {idea.opportunities.map((opportunity, opportunityIndex) => (
                                <li key={opportunityIndex} className="flex items-start gap-2">
                                  <BarChart className="w-3 h-3 mt-0.5 text-green-600" />
                                  <span>{opportunity}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Lightbulb className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Select an industry and click "Generate Startup Ideas" to create detailed business concepts</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Startup Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Startup Success Factors</CardTitle>
          <CardDescription>
            Key elements for building a successful startup
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Market Validation
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Solve real pain points</li>
                <li>• Large addressable market</li>
                <li>• Product-market fit</li>
                <li>• Customer feedback loops</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Business Model
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Clear revenue streams</li>
                <li>• Scalable operations</li>
                <li>• Sustainable margins</li>
                <li>• Customer acquisition strategy</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Execution
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Strong founding team</li>
                <li>• Agile development</li>
                <li>• Resource management</li>
                <li>• Adaptability and pivot ability</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}