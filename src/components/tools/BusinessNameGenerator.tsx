"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Download, Building2, Sparkles, Lightbulb, TrendingUp, Globe, Star } from "lucide-react"

interface BusinessNameData {
  industry: string
  keywords: string[]
  nameStyle: string
  targetAudience: string
  location: string
  language: string
}

const industries = [
  "Technology", "Healthcare", "Finance", "Education", "E-commerce",
  "Real Estate", "Travel", "Food & Beverage", "Fashion", "Fitness",
  "Entertainment", "Automotive", "Marketing", "Consulting", "Manufacturing",
  "Beauty", "Photography", "Event Planning", "Cleaning", "Pet Care",
  "Construction", "Legal", "Accounting", "Design", "Writing"
]

const nameStyles = [
  "Modern & Techy", "Professional & Corporate", "Creative & Artistic",
  "Friendly & Approachable", "Luxury & Premium", "Eco-Friendly & Green",
  "Playful & Fun", "Minimalist & Clean", "Vintage & Classic",
  "International & Global", "Local & Community", "Innovative & Cutting-edge"
]

const targetAudiences = [
  "General Public", "Businesses (B2B)", "Consumers (B2C)", "Millennials",
  "Gen Z", "Professionals", "Families", "Students", "Luxury Market",
  "Budget-conscious", "Tech-savvy", "Health-conscious", "Eco-conscious"
]

const languages = [
  "English", "Spanish", "French", "German", "Italian", "Portuguese",
  "Dutch", "Swedish", "Norwegian", "Danish", "Finnish"
]

const keywordSuggestions = {
  "Technology": ["tech", "digital", "cyber", "nano", "quantum", "cloud", "data", "ai", "smart", "future", "innovation"],
  "Healthcare": ["health", "care", "med", "life", "well", "vital", "cure", "heal", "plus", "prime"],
  "Finance": ["capital", "wealth", "asset", "invest", "finance", "money", "gold", "prime", "trust", "secure"],
  "Education": ["learn", "edu", "knowledge", "wise", "smart", "brain", "academy", "institute", "school", "study"],
  "E-commerce": ["shop", "store", "mart", "cart", "buy", "deal", "save", "quick", "easy", "fast"],
  "Real Estate": ["home", "house", "property", "realty", "estate", "living", "space", "place", "habitat", "dwelling"],
  "Food & Beverage": ["food", "eat", "taste", "flavor", "fresh", "gourmet", "kitchen", "bistro", "cafe", "dining"],
  "Fashion": ["style", "fashion", "wear", "trend", "chic", "vogue", "mode", "couture", "apparel", "wardrobe"],
  "Fitness": ["fit", "gym", "strong", "power", "active", "motion", "vital", "energy", "health", "performance"]
}

export default function BusinessNameGenerator() {
  const [businessData, setBusinessData] = useState<BusinessNameData>({
    industry: "",
    keywords: [],
    nameStyle: "",
    targetAudience: "",
    location: "",
    language: "English"
  })

  const [generatedNames, setGeneratedNames] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const updateField = (field: keyof BusinessNameData, value: string) => {
    setBusinessData(prev => ({ ...prev, [field]: value }))
  }

  const addKeyword = (keyword: string) => {
    if (keyword && !businessData.keywords.includes(keyword)) {
      setBusinessData(prev => ({
        ...prev,
        keywords: [...prev.keywords, keyword]
      }))
    }
  }

  const removeKeyword = (keyword: string) => {
    setBusinessData(prev => ({
      ...prev,
      keywords: prev.keywords.filter(k => k !== keyword)
    }))
  }

  const generateBusinessNames = async () => {
    if (!businessData.industry) return

    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    const names = createBusinessNames(businessData)
    setGeneratedNames(names)
    setIsGenerating(false)
  }

  const createBusinessNames = (data: BusinessNameData): string[] => {
    const { industry, keywords, nameStyle, targetAudience, location, language } = data
    
    const names: string[] = []
    const industryKeywords = keywordSuggestions[industry as keyof typeof keywordSuggestions] || []
    const allKeywords = [...keywords, ...industryKeywords.slice(0, 3)]
    
    if (allKeywords.length === 0) {
      allKeywords.push(industry.toLowerCase().replace(/\s+/g, ''))
    }

    // Generate names based on style
    switch (nameStyle) {
      case "Modern & Techy":
        names.push(
          `${allKeywords[0]}ify`,
          `${allKeywords[0]}flow`,
          `nano${allKeywords[0]}`,
          `${allKeywords[0]}tech`,
          `smart${allKeywords[0]}`,
          `${allKeywords[0]}labs`,
          `${allKeywords[0]}hub`,
          `${allKeywords[0]}verse`,
          `${allKeywords[0]}grid`,
          `${allKeywords[0]}sync`
        )
        break

      case "Professional & Corporate":
        names.push(
          `${allKeywords[0]} ${allKeywords[1] || 'Group'}`,
          `${allKeywords[0]} & Associates`,
          `${allKeywords[0]} Capital`,
          `${allKeywords[0]} Partners`,
          `${allKeywords[0]} Solutions`,
          `${allKeywords[0]} Consulting`,
          `${allKeywords[0]} Management`,
          `${allKeywords[0]} Services`,
          `${allKeywords[0]} Holdings`,
          `${allKeywords[0]} Ventures`
        )
        break

      case "Creative & Artistic":
        names.push(
          `${allKeywords[0]} studio`,
          `${allKeywords[0]} creative`,
          `${allKeywords[0]} design`,
          `${allKeywords[0]} works`,
          `${allKeywords[0]} craft`,
          `${allKeywords[0]} art`,
          `${allKeywords[0]} muse`,
          `${allKeywords[0]} spark`,
          `${allKeywords[0]} bloom`,
          `${allKeywords[0]} vision`
        )
        break

      case "Friendly & Approachable":
        names.push(
          `friendly ${allKeywords[0]}`,
          `${allKeywords[0]} buddy`,
          `${allKeywords[0]} mate`,
          `${allKeywords[0]} pal`,
          `happy ${allKeywords[0]}`,
          `${allKeywords[0]} corner`,
          `${allKeywords[0]} spot`,
          `${allKeywords[0]} zone`,
          `${allKeywords[0]} hub`,
          `${allKeywords[0]} central`
        )
        break

      case "Luxury & Premium":
        names.push(
          `premium ${allKeywords[0]}`,
          `${allKeywords[0]} elite`,
          `${allKeywords[0]} luxury`,
          `${allKeywords[0]} gold`,
          `${allKeywords[0]} platinum`,
          `${allKeywords[0]} prestige`,
          `${allKeywords[0]} supreme`,
          `${allKeywords[0]} exclusive`,
          `${allKeywords[0]} imperial`,
          `${allKeywords[0]} majestic`
        )
        break

      case "Eco-Friendly & Green":
        names.push(
          `green ${allKeywords[0]}`,
          `${allKeywords[0]} eco`,
          `${allKeywords[0]} green`,
          `${allKeywords[0]} earth`,
          `${allKeywords[0]} nature`,
          `${allKeywords[0]} organic`,
          `${allKeywords[0]} pure`,
          `${allKeywords[0]} clean`,
          `${allKeywords[0]} fresh`,
          `${allKeywords[0]} sustainable`
        )
        break

      default:
        // Generic name generation
        names.push(
          `${allKeywords[0]} pro`,
          `${allKeywords[0]} max`,
          `${allKeywords[0]} plus`,
          `${allKeywords[0]} one`,
          `${allKeywords[0]} prime`,
          `${allKeywords[0]} first`,
          `${allKeywords[0]} best`,
          `${allKeywords[0]} top`,
          `${allKeywords[0]} elite`,
          `${allKeywords[0]} select`
        )
    }

    // Add location-based names if location is provided
    if (location) {
      names.push(
        `${location} ${allKeywords[0]}`,
        `${allKeywords[0]} of ${location}`,
        `${location} ${allKeywords[0]} company`
      )
    }

    // Capitalize names properly
    return names.map(name => 
      name.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ')
    ).slice(0, 15) // Return only first 15 names
  }

  const copyName = (name: string) => {
    navigator.clipboard.writeText(name)
  }

  const copyAllNames = () => {
    navigator.clipboard.writeText(generatedNames.join('\n'))
  }

  const downloadNames = () => {
    const content = `Generated Business Names for ${businessData.industry}\n\n${generatedNames.join('\n')}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'business-names.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const checkDomainAvailability = (name: string) => {
    // This is a mock function - in a real app, you'd check actual domain availability
    const tlds = ['.com', '.io', '.co', '.app', '.dev']
    return tlds.map(tld => ({
      domain: name.toLowerCase().replace(/\s+/g, '') + tld,
      available: Math.random() > 0.7 // Mock availability
    }))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Business Details
            </CardTitle>
            <CardDescription>
              Tell us about your business to generate creative name ideas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="industry">Industry *</Label>
              <Select value={businessData.industry} onValueChange={(value) => updateField('industry', value)}>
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
              <Label>Keywords</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add keyword..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addKeyword((e.target as HTMLInputElement).value)
                      ;(e.target as HTMLInputElement).value = ''
                    }
                  }}
                />
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    const input = document.querySelector('input[placeholder="Add keyword..."]') as HTMLInputElement
                    if (input?.value) {
                      addKeyword(input.value)
                      input.value = ''
                    }
                  }}
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {businessData.keywords.map(keyword => (
                  <Badge
                    key={keyword}
                    variant="default"
                    className="cursor-pointer"
                    onClick={() => removeKeyword(keyword)}
                  >
                    {keyword} ×
                  </Badge>
                ))}
              </div>
              {businessData.industry && keywordSuggestions[businessData.industry as keyof typeof keywordSuggestions] && (
                <div className="text-sm text-muted-foreground">
                  Suggestions: {keywordSuggestions[businessData.industry as keyof typeof keywordSuggestions]?.slice(0, 5).join(', ')}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="nameStyle">Name Style</Label>
              <Select value={businessData.nameStyle} onValueChange={(value) => updateField('nameStyle', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select name style" />
                </SelectTrigger>
                <SelectContent>
                  {nameStyles.map(style => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Select value={businessData.targetAudience} onValueChange={(value) => updateField('targetAudience', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select audience" />
                  </SelectTrigger>
                  <SelectContent>
                    {targetAudiences.map(audience => (
                      <SelectItem key={audience} value={audience}>{audience}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={businessData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="City, State, or Country"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Select value={businessData.language} onValueChange={(value) => updateField('language', value)}>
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

            <Button onClick={generateBusinessNames} className="w-full" disabled={isGenerating || !businessData.industry}>
              {isGenerating ? (
                <>
                  <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                  Generating Names...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Business Names
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Generated Names
            </CardTitle>
            <CardDescription>
              Creative business name ideas for your venture
            </CardDescription>
          </CardHeader>
          <CardContent>
            {generatedNames.length > 0 ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={copyAllNames}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy All
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadNames}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
                
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {generatedNames.map((name, index) => (
                    <Card key={index} className="border-l-4 border-l-primary">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-2">{name}</h4>
                            <div className="space-y-2">
                              <div className="flex flex-wrap gap-1">
                                {checkDomainAvailability(name).map((domain, domainIndex) => (
                                  <Badge 
                                    key={domainIndex} 
                                    variant={domain.available ? "default" : "secondary"}
                                    className="text-xs"
                                  >
                                    {domain.domain} {domain.available ? "✓" : "✗"}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => copyName(name)}>
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Building2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Select an industry and click "Generate Business Names" to get creative name ideas</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Naming Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Business Naming Tips</CardTitle>
          <CardDescription>
            Best practices for choosing the perfect business name
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Star className="w-4 h-4" />
                Brand Identity
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Reflect your brand personality</li>
                <li>• Consider your target audience</li>
                <li>• Keep it memorable and unique</li>
                <li>• Make it easy to pronounce</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Practical Considerations
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Check domain availability</li>
                <li>• Verify social media handles</li>
                <li>• Search for trademarks</li>
                <li>• Consider future growth</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Legal & Marketing
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Ensure legal compliance</li>
                <li>• Test with potential customers</li>
                <li>• Consider cultural implications</li>
                <li>• Plan for international markets</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}