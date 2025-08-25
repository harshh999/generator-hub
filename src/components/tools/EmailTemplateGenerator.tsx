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
import { Copy, Download, Mail, FileText, Users, Calendar, Star, ExternalLink } from "lucide-react"

interface EmailTemplateData {
  templateType: string
  senderName: string
  senderEmail: string
  recipientName: string
  recipientEmail: string
  subject: string
  company: string
  product: string
  meetingDate: string
  meetingTime: string
  customMessage: string
  tone: string
  includeSignature: boolean
}

const templateTypes = [
  "Business Introduction",
  "Meeting Request",
  "Follow Up",
  "Thank You",
  "Apology",
  "Sales Pitch",
  "Newsletter",
  "Job Application",
  "Event Invitation",
  "Customer Support",
  "Partnership Proposal",
  "Feedback Request"
]

const tones = [
  "Professional",
  "Casual",
  "Friendly",
  "Formal",
  "Enthusiastic",
  "Direct",
  "Diplomatic"
]

export default function EmailTemplateGenerator() {
  const [emailData, setEmailData] = useState<EmailTemplateData>({
    templateType: "",
    senderName: "",
    senderEmail: "",
    recipientName: "",
    recipientEmail: "",
    subject: "",
    company: "",
    product: "",
    meetingDate: "",
    meetingTime: "",
    customMessage: "",
    tone: "Professional",
    includeSignature: true
  })

  const [generatedEmail, setGeneratedEmail] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const updateField = (field: keyof EmailTemplateData, value: any) => {
    setEmailData(prev => ({ ...prev, [field]: value }))
  }

  const generateEmailTemplate = async () => {
    if (!emailData.templateType || !emailData.senderName) return

    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const template = createEmailTemplate(emailData)
    setGeneratedEmail(template)
    setIsGenerating(false)
  }

  const createEmailTemplate = (data: EmailTemplateData): string => {
    const { 
      templateType, senderName, senderEmail, recipientName, recipientEmail, 
      subject, company, product, meetingDate, meetingTime, customMessage, 
      tone, includeSignature 
    } = data

    let email = ""
    const greeting = recipientName ? `Dear ${recipientName},` : "Hello,"
    const signature = includeSignature ? `\n\nBest regards,\n${senderName}\n${senderEmail}\n${company ? `${company}\n` : ""}` : ""

    switch (templateType) {
      case "Business Introduction":
        email = `${greeting}

I hope this email finds you well. My name is ${senderName}, and I'm reaching out to introduce myself and ${company || "my organization"}.

${customMessage || `I would love to learn more about your work and explore potential opportunities for collaboration.`}

${product ? `I'd be happy to share more information about our ${product} and how it might benefit your operations.` : ""}

Please let me know if you would be interested in scheduling a brief call to discuss further.

Looking forward to hearing from you.${signature}`
        break

      case "Meeting Request":
        email = `${greeting}

I hope this email finds you well. I am writing to request a meeting to discuss ${subject || "potential collaboration opportunities"}.

${customMessage || `I believe there could be great synergy between our organizations, and I would appreciate the opportunity to explore this further.`}

${meetingDate && meetingTime ? `Would you be available on ${meetingDate} at ${meetingTime}?` : "Please let me know what dates and times work best for you in the coming weeks."}

The meeting should take approximately 30 minutes of your time.

I look forward to your response.${signature}`
        break

      case "Follow Up":
        email = `${greeting}

I hope you're doing well. I wanted to follow up on our previous conversation regarding ${subject || "our discussion"}.

${customMessage || `I wanted to check if you've had a chance to consider the points we discussed and if you have any questions or need additional information.`}

${product ? `I'm still confident that our ${product} could provide significant value to your organization.` : ""}

Please let me know if there's anything else I can provide to help with your decision-making process.

I look forward to hearing from you.${signature}`
        break

      case "Thank You":
        email = `${greeting}

I wanted to take a moment to express my sincere gratitude for ${subject || "your time and consideration"}.

${customMessage || `I truly appreciate the opportunity to connect with you and learn more about your work.`}

${product ? `I'm particularly excited about the potential of ${product} and how it might benefit our collaboration.` : ""}

Thank you again for your time and consideration. I look forward to the possibility of working together.${signature}`
        break

      case "Sales Pitch":
        email = `${greeting}

I hope this email finds you well. I'm writing to introduce you to ${product || "our innovative solution"} that could significantly benefit ${company || "your organization"}.

${customMessage || `Our solution has helped numerous companies like yours achieve remarkable results through improved efficiency and cost savings.`}

Key benefits include:
• Increased productivity
• Cost reduction
• Enhanced user experience
• Scalable solution

I would love to schedule a brief demonstration to show you exactly how this could work for your specific needs.

Would you be available for a 15-minute call next week?

Looking forward to your response.${signature}`
        break

      case "Event Invitation":
        email = `${greeting}

You're invited! We're excited to announce ${subject || "our upcoming event"} that we believe would be of great interest to you.

${customMessage || `This event will bring together industry leaders and innovators to share insights and explore new opportunities.`}

${meetingDate ? `Event Details:\nDate: ${meetingDate}${meetingTime ? `\nTime: ${meetingTime}` : ""}` : ""}

${product ? `We'll be featuring demonstrations of our latest ${product} and how it's transforming the industry.` : ""}

Please RSVP by replying to this email so we can reserve your spot.

We look forward to welcoming you!${signature}`
        break

      default:
        email = `${greeting}

${customMessage || "I hope this email finds you well. I wanted to reach out regarding our recent conversation."}

${subject ? `Regarding: ${subject}` : ""}

${product ? `I wanted to follow up on our discussion about ${product}.` : ""}

Please let me know if you have any questions or need additional information.

Looking forward to hearing from you.${signature}`
    }

    return email.trim()
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedEmail)
  }

  const downloadAsHtml = () => {
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Email Template</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 20px; }
        .email-container { max-width: 600px; margin: 0 auto; }
    </style>
</head>
<body>
    <div class="email-container">
        ${generatedEmail.replace(/\n/g, '<br>')}
    </div>
</body>
</html>`

    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'email-template.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadAsText = () => {
    const blob = new Blob([generatedEmail], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'email-template.txt'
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
              <Mail className="w-5 h-5" />
              Email Details
            </CardTitle>
            <CardDescription>
              Fill in the details to generate a professional email template
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="templateType">Template Type *</Label>
              <Select value={emailData.templateType} onValueChange={(value) => updateField('templateType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select template type" />
                </SelectTrigger>
                <SelectContent>
                  {templateTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="senderName">Your Name *</Label>
                <Input
                  id="senderName"
                  value={emailData.senderName}
                  onChange={(e) => updateField('senderName', e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="senderEmail">Your Email</Label>
                <Input
                  id="senderEmail"
                  value={emailData.senderEmail}
                  onChange={(e) => updateField('senderEmail', e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient Name</Label>
                <Input
                  id="recipientName"
                  value={emailData.recipientName}
                  onChange={(e) => updateField('recipientName', e.target.value)}
                  placeholder="Jane Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="recipientEmail">Recipient Email</Label>
                <Input
                  id="recipientEmail"
                  value={emailData.recipientEmail}
                  onChange={(e) => updateField('recipientEmail', e.target.value)}
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={emailData.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                placeholder="Meeting request or topic"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={emailData.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Your company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product">Product/Service</Label>
                <Input
                  id="product"
                  value={emailData.product}
                  onChange={(e) => updateField('product', e.target.value)}
                  placeholder="Your product or service"
                />
              </div>
            </div>

            {(emailData.templateType === "Meeting Request" || emailData.templateType === "Event Invitation") && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="meetingDate">Date</Label>
                  <Input
                    id="meetingDate"
                    value={emailData.meetingDate}
                    onChange={(e) => updateField('meetingDate', e.target.value)}
                    placeholder="December 15, 2024"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meetingTime">Time</Label>
                  <Input
                    id="meetingTime"
                    value={emailData.meetingTime}
                    onChange={(e) => updateField('meetingTime', e.target.value)}
                    placeholder="2:00 PM"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="customMessage">Custom Message</Label>
              <Textarea
                id="customMessage"
                value={emailData.customMessage}
                onChange={(e) => updateField('customMessage', e.target.value)}
                placeholder="Add any specific details or personalization..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select value={emailData.tone} onValueChange={(value) => updateField('tone', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tones.map(tone => (
                      <SelectItem key={tone} value={tone}>{tone}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="includeSignature">Include Signature</Label>
                <Select value={emailData.includeSignature.toString()} onValueChange={(value) => updateField('includeSignature', value === "true")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={generateEmailTemplate} className="w-full" disabled={isGenerating || !emailData.templateType || !emailData.senderName}>
              {isGenerating ? (
                <>
                  <Mail className="w-4 h-4 mr-2 animate-spin" />
                  Generating Template...
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 mr-2" />
                  Generate Email Template
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Generated Email
            </CardTitle>
            <CardDescription>
              Your professional email template ready to use
            </CardDescription>
          </CardHeader>
          <CardContent>
            {generatedEmail ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={copyToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadAsText}>
                    <Download className="w-4 h-4 mr-2" />
                    Download TXT
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadAsHtml}>
                    <Download className="w-4 h-4 mr-2" />
                    Download HTML
                  </Button>
                </div>
                
                <div className="border rounded-lg p-4 bg-muted/50 max-h-96 overflow-y-auto">
                  <div className="whitespace-pre-wrap text-sm font-mono">
                    {generatedEmail}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-xs text-muted-foreground">Word Count</Label>
                    <p>{generatedEmail.split(/\s+/).length} words</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Character Count</Label>
                    <p>{generatedEmail.length} characters</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Mail className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Fill in the form and click "Generate Email Template" to create your professional email</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Email Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle>Email Best Practices</CardTitle>
          <CardDescription>
            Tips for writing effective professional emails
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Star className="w-4 h-4" />
                Subject Lines
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Keep it clear and concise</li>
                <li>• Include key information</li>
                <li>• Avoid spam trigger words</li>
                <li>• Personalize when possible</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Content Structure
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Start with clear greeting</li>
                <li>• Get to the point quickly</li>
                <li>• Use short paragraphs</li>
                <li>• Include clear call-to-action</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Professional Tips
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Proofread before sending</li>
                <li>• Use professional signature</li>
                <li>• Consider timing of sending</li>
                <li>• Follow up appropriately</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}