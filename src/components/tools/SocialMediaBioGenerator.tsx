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
import { Copy, Download, Users, Twitter, Instagram, Linkedin, Github, Globe, Sparkles } from "lucide-react"

interface BioData {
  name: string
  profession: string
  expertise: string[]
  passion: string
  location: string
  website: string
  personality: string
  targetAudience: string
  callToAction: string
}

const personalities = [
  "Professional",
  "Casual",
  "Creative",
  "Humorous",
  "Inspirational",
  "Technical",
  "Friendly",
  "Authoritative"
]

const expertiseOptions = [
  "Software Development", "Web Development", "Mobile Development", "Data Science",
  "Machine Learning", "Artificial Intelligence", "DevOps", "Cloud Computing",
  "Cybersecurity", "UI/UX Design", "Product Management", "Digital Marketing",
  "Content Creation", "Photography", "Video Production", "Graphic Design",
  "Writing", "Journalism", "Education", "Consulting", "Entrepreneurship",
  "Finance", "Healthcare", "Real Estate", "E-commerce", "Social Media"
]

export default function SocialMediaBioGenerator() {
  const [bioData, setBioData] = useState<BioData>({
    name: "",
    profession: "",
    expertise: [],
    passion: "",
    location: "",
    website: "",
    personality: "Professional",
    targetAudience: "",
    callToAction: ""
  })

  const [generatedBios, setGeneratedBios] = useState<Record<string, string>>({})
  const [isGenerating, setIsGenerating] = useState(false)

  const updateField = (field: keyof BioData, value: any) => {
    setBioData(prev => ({ ...prev, [field]: value }))
  }

  const toggleExpertise = (expertise: string) => {
    setBioData(prev => ({
      ...prev,
      expertise: prev.expertise.includes(expertise)
        ? prev.expertise.filter(e => e !== expertise)
        : [...prev.expertise, expertise]
    }))
  }

  const generateBio = (platform: string) => {
    const { name, profession, expertise, passion, location, website, personality, targetAudience, callToAction } = bioData
    
    if (!name || !profession) {
      return "Please fill in your name and profession first."
    }

    const expertiseStr = expertise.length > 0 ? expertise.join(" • ") : ""
    const passionStr = passion ? `Passionate about ${passion}` : ""
    const locationStr = location ? `📍 ${location}` : ""
    const websiteStr = website ? `🔗 ${website}` : ""
    const ctaStr = callToAction ? `${callToAction}` : ""

    let bio = ""

    switch (platform) {
      case "twitter":
        bio = `${name} | ${profession}${expertiseStr ? ` | ${expertiseStr}` : ""}${passionStr ? ` | ${passionStr}` : ""}${locationStr ? ` | ${locationStr}` : ""}${websiteStr ? ` | ${websiteStr}` : ""}${ctaStr ? ` | ${ctaStr}` : ""}`
        break

      case "instagram":
        bio = `${name}\n${profession}\n\n${expertiseStr ? `${expertiseStr}\n\n` : ""}${passionStr ? `${passionStr}\n\n` : ""}${locationStr ? `${locationStr}\n\n` : ""}${websiteStr ? `${websiteStr}\n\n` : ""}${ctaStr ? `${ctaStr}` : ""}`
        break

      case "linkedin":
        bio = `${name}\n${profession}\n\n${expertiseStr ? `Areas of Expertise: ${expertiseStr}\n\n` : ""}${passionStr ? `${passionStr}\n\n` : ""}${locationStr ? `${locationStr}\n\n` : ""}${websiteStr ? `${websiteStr}\n\n` : ""}${ctaStr ? `${ctaStr}` : ""}`
        break

      case "github":
        bio = `${name} - ${profession}${expertiseStr ? `\n\nInterested in: ${expertiseStr}` : ""}${passionStr ? `\n\n${passionStr}` : ""}${locationStr ? `\n\n${locationStr}` : ""}${websiteStr ? `\n\n${websiteStr}` : ""}${ctaStr ? `\n\n${ctaStr}` : ""}`
        break

      case "general":
        bio = `${name} is a ${profession}${expertiseStr ? ` specializing in ${expertiseStr}` : ""}${passionStr ? `. ${passionStr.charAt(0).toUpperCase() + passionStr.slice(1)}` : ""}${locationStr ? ` based in ${location}` : ""}${websiteStr ? `. Visit ${website}` : ""}${ctaStr ? `. ${ctaStr.charAt(0).toUpperCase() + ctaStr.slice(1)}` : ""}`
        break

      default:
        bio = `${name} - ${profession}${expertiseStr ? ` | ${expertiseStr}` : ""}${passionStr ? ` | ${passionStr}` : ""}${locationStr ? ` | ${location}` : ""}${websiteStr ? ` | ${website}` : ""}${ctaStr ? ` | ${ctaStr}` : ""}`
    }

    return bio.trim()
  }

  const generateAllBios = async () => {
    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const platforms = ["twitter", "instagram", "linkedin", "github", "general"]
    const bios: Record<string, string> = {}

    platforms.forEach(platform => {
      bios[platform] = generateBio(platform)
    })

    setGeneratedBios(bios)
    setIsGenerating(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const downloadAllBios = () => {
    const content = Object.entries(generatedBios)
      .map(([platform, bio]) => `=== ${platform.toUpperCase()} ===\n${bio}\n`)
      .join('\n')

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'social-media-bios.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "twitter": return <Twitter className="w-4 h-4" />
      case "instagram": return <Instagram className="w-4 h-4" />
      case "linkedin": return <Linkedin className="w-4 h-4" />
      case "github": return <Github className="w-4 h-4" />
      case "general": return <Globe className="w-4 h-4" />
      default: return <Users className="w-4 h-4" />
    }
  }

  const getPlatformName = (platform: string) => {
    switch (platform) {
      case "twitter": return "Twitter/X"
      case "instagram": return "Instagram"
      case "linkedin": return "LinkedIn"
      case "github": return "GitHub"
      case "general": return "General/Blog"
      default: return platform
    }
  }

  const getCharacterLimit = (platform: string) => {
    switch (platform) {
      case "twitter": return 280
      case "instagram": return 150
      case "linkedin": return 2000
      case "github": return 160
      case "general": return 500
      default: return 500
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Personal Information
            </CardTitle>
            <CardDescription>
              Tell us about yourself to generate personalized social media bios
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={bioData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profession">Profession *</Label>
                <Input
                  id="profession"
                  value={bioData.profession}
                  onChange={(e) => updateField('profession', e.target.value)}
                  placeholder="Software Developer"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Areas of Expertise</Label>
              <div className="flex flex-wrap gap-2">
                {expertiseOptions.map(expertise => (
                  <Badge
                    key={expertise}
                    variant={bioData.expertise.includes(expertise) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleExpertise(expertise)}
                  >
                    {expertise}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="passion">Passion/Interest</Label>
              <Input
                id="passion"
                value={bioData.passion}
                onChange={(e) => updateField('passion', e.target.value)}
                placeholder="building innovative solutions"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={bioData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="San Francisco, CA"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={bioData.website}
                  onChange={(e) => updateField('website', e.target.value)}
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="personality">Tone/Personality</Label>
              <Select value={bioData.personality} onValueChange={(value) => updateField('personality', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {personalities.map(personality => (
                    <SelectItem key={personality} value={personality}>{personality}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetAudience">Target Audience</Label>
              <Input
                id="targetAudience"
                value={bioData.targetAudience}
                onChange={(e) => updateField('targetAudience', e.target.value)}
                placeholder="developers, entrepreneurs, creatives"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="callToAction">Call to Action</Label>
              <Input
                id="callToAction"
                value={bioData.callToAction}
                onChange={(e) => updateField('callToAction', e.target.value)}
                placeholder="Let's connect and collaborate!"
              />
            </div>

            <Button onClick={generateAllBios} className="w-full" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                  Generating Bios...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate All Bios
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Generated Bios
            </CardTitle>
            <CardDescription>
              Your personalized bios for different social media platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            {Object.keys(generatedBios).length > 0 ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={downloadAllBios}>
                    <Download className="w-4 h-4 mr-2" />
                    Download All
                  </Button>
                </div>
                
                <Tabs defaultValue="twitter" className="w-full">
                  <TabsList className="grid w-full grid-cols-5">
                    {Object.keys(generatedBios).map(platform => (
                      <TabsTrigger key={platform} value={platform} className="text-xs">
                        {getPlatformIcon(platform)}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  
                  {Object.entries(generatedBios).map(([platform, bio]) => (
                    <TabsContent key={platform} value={platform} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {getPlatformIcon(platform)}
                          <span className="font-semibold">{getPlatformName(platform)}</span>
                          <Badge variant="outline" className="text-xs">
                            {bio.length}/{getCharacterLimit(platform)} chars
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => copyToClipboard(bio)}>
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      <Textarea
                        value={bio}
                        readOnly
                        rows={4}
                        className="resize-none"
                      />
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Fill in your information and click "Generate All Bios" to create personalized bios</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips Section */}
      <Card>
        <CardHeader>
          <CardTitle>Tips for Great Social Media Bios</CardTitle>
          <CardDescription>
            Best practices for creating effective social media profiles
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Platform-Specific Tips</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Twitter className="w-4 h-4 mt-0.5 text-blue-500" />
                  <span><strong>Twitter:</strong> Keep it concise, use emojis, include relevant keywords</span>
                </li>
                <li className="flex items-start gap-2">
                  <Instagram className="w-4 h-4 mt-0.5 text-pink-500" />
                  <span><strong>Instagram:</strong> Use line breaks, emojis, and clear branding</span>
                </li>
                <li className="flex items-start gap-2">
                  <Linkedin className="w-4 h-4 mt-0.5 text-blue-700" />
                  <span><strong>LinkedIn:</strong> Professional tone, highlight achievements and skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <Github className="w-4 h-4 mt-0.5 text-gray-700" />
                  <span><strong>GitHub:</strong> Focus on technical skills and projects</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">General Best Practices</h4>
              <ul className="space-y-2 text-sm">
                <li>• Include your name and primary profession</li>
                <li>• Add relevant keywords for search optimization</li>
                <li>• Show personality while maintaining professionalism</li>
                <li>• Include a call-to-action when appropriate</li>
                <li>• Keep contact information accessible</li>
                <li>• Update regularly to reflect current focus</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}