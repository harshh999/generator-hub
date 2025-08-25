"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QrCode, Download, Copy, Palette, Smartphone, Link, Text, Mail, Phone, Wifi } from "lucide-react"

interface QrCodeData {
  content: string
  size: number
  fgColor: string
  bgColor: string
  errorCorrection: string
  logo: string | null
}

const errorCorrectionLevels = [
  { value: "L", label: "Low (7%)" },
  { value: "M", label: "Medium (15%)" },
  { value: "Q", label: "Quartile (25%)" },
  { value: "H", label: "High (30%)" }
]

const presetColors = [
  { name: "Black", value: "#000000" },
  { name: "Blue", value: "#2563eb" },
  { name: "Green", value: "#16a34a" },
  { name: "Red", value: "#dc2626" },
  { name: "Purple", value: "#9333ea" },
  { name: "Orange", value: "#ea580c" }
]

const backgroundColors = [
  { name: "White", value: "#ffffff" },
  { name: "Light Gray", value: "#f3f4f6" },
  { name: "Light Blue", value: "#dbeafe" },
  { name: "Light Green", value: "#dcfce7" },
  { name: "Light Pink", value: "#fce7f3" },
  { name: "Light Yellow", value: "#fef9c3" }
]

const sizes = [
  { value: 128, label: "Small (128x128)" },
  { value: 256, label: "Medium (256x256)" },
  { value: 512, label: "Large (512x512)" },
  { value: 1024, label: "Extra Large (1024x1024)" }
]

const contentTemplates = [
  { 
    type: "url", 
    icon: Link, 
    label: "Website URL", 
    placeholder: "https://example.com",
    example: "https://mywebsite.com"
  },
  { 
    type: "text", 
    icon: Text, 
    label: "Plain Text", 
    placeholder: "Enter your text here...",
    example: "Hello, World!"
  },
  { 
    type: "email", 
    icon: Mail, 
    label: "Email Address", 
    placeholder: "email@example.com",
    example: "contact@company.com"
  },
  { 
    type: "phone", 
    icon: Phone, 
    label: "Phone Number", 
    placeholder: "+1234567890",
    example: "+15551234567"
  },
  { 
    type: "wifi", 
    icon: Wifi, 
    label: "WiFi Network", 
    placeholder: "WIFI:T:WPA;S:NetworkName;P:Password;;",
    example: "WIFI:T:WPA;S:MyNetwork;P:MyPassword;;"
  }
]

export default function QrCodeGenerator() {
  const [qrData, setQrData] = useState<QrCodeData>({
    content: "",
    size: 256,
    fgColor: "#000000",
    bgColor: "#ffffff",
    errorCorrection: "M",
    logo: null
  })

  const [qrCodeUrl, setQrCodeUrl] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("url")
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateQrCode = () => {
    if (!qrData.content.trim()) return

    // Create QR code URL using a simple QR code generation API
    const params = new URLSearchParams({
      data: qrData.content,
      size: qrData.size.toString(),
      color: qrData.fgColor.replace("#", ""),
      bgcolor: qrData.bgColor.replace("#", ""),
      qzone: "1",
      format: "png"
    })

    const url = `https://api.qrserver.com/v1/create-qr-code/?${params.toString()}`
    setQrCodeUrl(url)
  }

  const applyTemplate = (template: typeof contentTemplates[0]) => {
    setSelectedTemplate(template.type)
    if (template.example) {
      setQrData(prev => ({ ...prev, content: template.example }))
    }
  }

  const downloadQrCode = () => {
    if (!qrCodeUrl) return

    const link = document.createElement('a')
    link.href = qrCodeUrl
    link.download = `qrcode-${Date.now()}.png`
    link.click()
  }

  const copyQrCode = () => {
    if (!qrCodeUrl) return

    fetch(qrCodeUrl)
      .then(response => response.blob())
      .then(blob => {
        const item = new ClipboardItem({ 'image/png': blob })
        navigator.clipboard.write([item])
      })
  }

  const updateField = (field: keyof QrCodeData, value: any) => {
    setQrData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              QR Code Configuration
            </CardTitle>
            <CardDescription>
              Customize your QR code with colors, size, and content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Content Type</Label>
              <div className="grid grid-cols-2 gap-2">
                {contentTemplates.map(template => (
                  <Button
                    key={template.type}
                    variant={selectedTemplate === template.type ? "default" : "outline"}
                    size="sm"
                    onClick={() => applyTemplate(template)}
                    className="flex items-center gap-2"
                  >
                    <template.icon className="w-4 h-4" />
                    {template.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content *</Label>
              <Input
                id="content"
                value={qrData.content}
                onChange={(e) => updateField('content', e.target.value)}
                placeholder={contentTemplates.find(t => t.type === selectedTemplate)?.placeholder || "Enter content..."}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="size">Size</Label>
                <Select value={qrData.size.toString()} onValueChange={(value) => updateField('size', parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sizes.map(size => (
                      <SelectItem key={size.value} value={size.value.toString()}>
                        {size.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="errorCorrection">Error Correction</Label>
                <Select value={qrData.errorCorrection} onValueChange={(value) => updateField('errorCorrection', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {errorCorrectionLevels.map(level => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Foreground Color</Label>
              <div className="flex flex-wrap gap-2">
                {presetColors.map(color => (
                  <button
                    key={color.value}
                    className={`w-8 h-8 rounded-full border-2 ${qrData.fgColor === color.value ? 'border-primary' : 'border-gray-300'}`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => updateField('fgColor', color.value)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Background Color</Label>
              <div className="flex flex-wrap gap-2">
                {backgroundColors.map(color => (
                  <button
                    key={color.value}
                    className={`w-8 h-8 rounded-full border-2 ${qrData.bgColor === color.value ? 'border-primary' : 'border-gray-300'}`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => updateField('bgColor', color.value)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <Button onClick={generateQrCode} className="w-full" disabled={!qrData.content.trim()}>
              <QrCode className="w-4 h-4 mr-2" />
              Generate QR Code
            </Button>
          </CardContent>
        </Card>

        {/* Output Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              Generated QR Code
            </CardTitle>
            <CardDescription>
              Your custom QR code ready to download and use
            </CardDescription>
          </CardHeader>
          <CardContent>
            {qrCodeUrl ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={downloadQrCode}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" onClick={copyQrCode}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Image
                  </Button>
                </div>
                
                <div className="flex justify-center">
                  <div className="p-4 bg-white rounded-lg shadow-lg">
                    <img 
                      src={qrCodeUrl} 
                      alt="Generated QR Code" 
                      className="max-w-full h-auto"
                      style={{ maxWidth: `${qrData.size}px` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-xs text-muted-foreground">Size</Label>
                    <p>{qrData.size}x{qrData.size}px</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Error Correction</Label>
                    <p>{errorCorrectionLevels.find(l => l.value === qrData.errorCorrection)?.label}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Foreground</Label>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: qrData.fgColor }}
                      />
                      <span>{qrData.fgColor}</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Background</Label>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: qrData.bgColor }}
                      />
                      <span>{qrData.bgColor}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <QrCode className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Enter content and click "Generate QR Code" to create your custom QR code</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Use Cases Section */}
      <Card>
        <CardHeader>
          <CardTitle>QR Code Use Cases</CardTitle>
          <CardDescription>
            Common ways to use QR codes in business and personal projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Link className="w-4 h-4" />
                Marketing & Advertising
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Product packaging</li>
                <li>• Business cards</li>
                <li>• Posters and flyers</li>
                <li>• Social media profiles</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Wifi className="w-4 h-4" />
                Business Operations
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• WiFi network access</li>
                <li>• Inventory management</li>
                <li>• Employee check-in</li>
                <li>• Document sharing</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                Personal Use
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Contact information</li>
                <li>• Event invitations</li>
                <li>• Personal websites</li>
                <li>• Gift cards</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle>QR Code Best Practices</CardTitle>
          <CardDescription>
            Tips for creating effective and scannable QR codes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold">Design Tips</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Use high contrast colors for better scanning</li>
                <li>• Add quiet space around the QR code</li>
                <li>• Test scan with multiple devices</li>
                <li>• Consider the placement surface</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Content Tips</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Keep URLs short and memorable</li>
                <li>• Use tracking parameters for analytics</li>
                <li>• Ensure content is mobile-friendly</li>
                <li>• Provide clear call-to-action</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}