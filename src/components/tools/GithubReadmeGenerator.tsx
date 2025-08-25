"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, Download, FileText, Star, GitBranch, Code, Users } from "lucide-react"

interface ReadmeData {
  projectName: string
  projectDescription: string
  projectType: string
  features: string[]
  installation: string
  usage: string
  contributing: string
  license: string
  author: string
  githubUrl: string
  demoUrl: string
  technologies: string[]
}

const projectTypes = [
  "Web Application",
  "Mobile App",
  "API/Backend",
  "Library/Package",
  "CLI Tool",
  "Desktop App",
  "Game",
  "Machine Learning",
  "Blockchain",
  "Other"
]

const licenses = [
  "MIT",
  "Apache 2.0",
  "GPL v3",
  "BSD 3-Clause",
  "ISC",
  "Unlicense",
  "MPL 2.0",
  "EPL 2.0"
]

const commonTechnologies = [
  "React", "Vue.js", "Angular", "Next.js", "Nuxt.js", "Svelte", "Node.js", "Express",
  "Python", "Django", "Flask", "FastAPI", "JavaScript", "TypeScript", "Java", "Spring",
  "C#", ".NET", "PHP", "Laravel", "Ruby", "Rails", "Go", "Rust", "C++", "PostgreSQL",
  "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS", "Azure", "Google Cloud",
  "Firebase", "Supabase", "Tailwind CSS", "Bootstrap", "Material-UI", "Chakra UI"
]

export default function GithubReadmeGenerator() {
  const [readmeData, setReadmeData] = useState<ReadmeData>({
    projectName: "",
    projectDescription: "",
    projectType: "",
    features: [""],
    installation: "",
    usage: "",
    contributing: "",
    license: "MIT",
    author: "",
    githubUrl: "",
    demoUrl: "",
    technologies: []
  })

  const [generatedReadme, setGeneratedReadme] = useState("")

  const updateField = (field: keyof ReadmeData, value: any) => {
    setReadmeData(prev => ({ ...prev, [field]: value }))
  }

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...readmeData.features]
    newFeatures[index] = value
    setReadmeData(prev => ({ ...prev, features: newFeatures }))
  }

  const addFeature = () => {
    setReadmeData(prev => ({ ...prev, features: [...prev.features, ""] }))
  }

  const removeFeature = (index: number) => {
    const newFeatures = readmeData.features.filter((_, i) => i !== index)
    setReadmeData(prev => ({ ...prev, features: newFeatures }))
  }

  const toggleTechnology = (tech: string) => {
    setReadmeData(prev => ({
      ...prev,
      technologies: prev.technologies.includes(tech)
        ? prev.technologies.filter(t => t !== tech)
        : [...prev.technologies, tech]
    }))
  }

  const generateReadme = () => {
    const readme = `# ${readmeData.projectName}

${readmeData.projectDescription}

## 🚀 Features

${readmeData.features.filter(f => f.trim()).map(feature => `- ${feature}`).join('\n')}

## 📦 Installation

\`\`\`bash
${readmeData.installation || '# Add installation instructions here'}
\`\`\`

## 💻 Usage

\`\`\`bash
${readmeData.usage || '# Add usage examples here'}
\`\`\`

## 🛠️ Technologies Used

${readmeData.technologies.map(tech => `- ${tech}`).join('\n')}

## 🤝 Contributing

${readmeData.contributing || 'Contributions are welcome! Please feel free to submit a Pull Request.'}

## 📄 License

This project is licensed under the ${readmeData.license} License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

${readmeData.author ? `**${readmeData.author}**` : ''}

${readmeData.githubUrl ? `- **GitHub:** [${readmeData.githubUrl}](${readmeData.githubUrl})` : ''}
${readmeData.demoUrl ? `- **Live Demo:** [View Demo](${readmeData.demoUrl})` : ''}

## ⭐ Show Your Support

If you find this project useful, please consider giving it a ⭐ star on GitHub!
`

    setGeneratedReadme(readme)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedReadme)
  }

  const downloadReadme = () => {
    const blob = new Blob([generatedReadme], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'README.md'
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
              <FileText className="w-5 h-5" />
              Project Information
            </CardTitle>
            <CardDescription>
              Fill in the details about your project to generate a professional README
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name *</Label>
              <Input
                id="projectName"
                value={readmeData.projectName}
                onChange={(e) => updateField('projectName', e.target.value)}
                placeholder="My Awesome Project"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectDescription">Project Description *</Label>
              <Textarea
                id="projectDescription"
                value={readmeData.projectDescription}
                onChange={(e) => updateField('projectDescription', e.target.value)}
                placeholder="A brief description of your project"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type</Label>
              <Select value={readmeData.projectType} onValueChange={(value) => updateField('projectType', value)}>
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

            <div className="space-y-2">
              <Label>Features</Label>
              {readmeData.features.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={feature}
                    onChange={(e) => updateFeature(index, e.target.value)}
                    placeholder={`Feature ${index + 1}`}
                  />
                  {readmeData.features.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFeature(index)}
                    >
                      ×
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addFeature}>
                + Add Feature
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="installation">Installation Instructions</Label>
              <Textarea
                id="installation"
                value={readmeData.installation}
                onChange={(e) => updateField('installation', e.target.value)}
                placeholder="npm install my-project"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="usage">Usage Examples</Label>
              <Textarea
                id="usage"
                value={readmeData.usage}
                onChange={(e) => updateField('usage', e.target.value)}
                placeholder="const myProject = require('my-project');"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="license">License</Label>
                <Select value={readmeData.license} onValueChange={(value) => updateField('license', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {licenses.map(license => (
                      <SelectItem key={license} value={license}>{license}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input
                  id="author"
                  value={readmeData.author}
                  onChange={(e) => updateField('author', e.target.value)}
                  placeholder="Your Name"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="githubUrl">GitHub URL</Label>
                <Input
                  id="githubUrl"
                  value={readmeData.githubUrl}
                  onChange={(e) => updateField('githubUrl', e.target.value)}
                  placeholder="https://github.com/username/repo"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="demoUrl">Demo URL</Label>
                <Input
                  id="demoUrl"
                  value={readmeData.demoUrl}
                  onChange={(e) => updateField('demoUrl', e.target.value)}
                  placeholder="https://your-demo.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Technologies Used</Label>
              <div className="flex flex-wrap gap-2">
                {commonTechnologies.map(tech => (
                  <Badge
                    key={tech}
                    variant={readmeData.technologies.includes(tech) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleTechnology(tech)}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <Button onClick={generateReadme} className="w-full">
              Generate README
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              Generated README
            </CardTitle>
            <CardDescription>
              Preview and copy your generated README.md file
            </CardDescription>
          </CardHeader>
          <CardContent>
            {generatedReadme ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={copyToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadReadme}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
                <div className="border rounded-lg p-4 bg-muted/50 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm">{generatedReadme}</pre>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Fill in the form and click "Generate README" to create your README.md file</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}