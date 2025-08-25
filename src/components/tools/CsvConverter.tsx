"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Copy, Download, Upload, FileSpreadsheet, Table as TableIcon, Json, FileText, AlertCircle } from "lucide-react"

interface CsvData {
  headers: string[]
  rows: string[][]
}

export default function CsvConverter() {
  const [csvInput, setCsvInput] = useState("")
  const [csvData, setCsvData] = useState<CsvData>({ headers: [], rows: [] })
  const [delimiter, setDelimiter] = useState(",")
  const [error, setError] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const parseCsv = (csvText: string, delim: string = ",") => {
    try {
      const lines = csvText.trim().split('\n')
      if (lines.length === 0) {
        setError("No data found")
        return
      }

      const headers = lines[0].split(delim).map(h => h.trim().replace(/^"|"$/g, ''))
      const rows = lines.slice(1).map(line => {
        return line.split(delim).map(cell => cell.trim().replace(/^"|"$/g, ''))
      })

      setCsvData({ headers, rows })
      setError("")
    } catch (err) {
      setError("Failed to parse CSV data")
    }
  }

  const convertToJson = () => {
    if (csvData.rows.length === 0) return "[]"

    const jsonArray = csvData.rows.map(row => {
      const obj: any = {}
      csvData.headers.forEach((header, index) => {
        obj[header] = row[index] || ""
      })
      return obj
    })

    return JSON.stringify(jsonArray, null, 2)
  }

  const convertToMarkdown = () => {
    if (csvData.headers.length === 0 || csvData.rows.length === 0) return ""

    let markdown = `| ${csvData.headers.join(' | ')} |\n`
    markdown += `| ${csvData.headers.map(() => '---').join(' | ')} |\n`
    
    csvData.rows.forEach(row => {
      markdown += `| ${row.join(' | ')} |\n`
    })

    return markdown
  }

  const convertToXml = () => {
    if (csvData.rows.length === 0) return "<root />"

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<root>\n'
    
    csvData.rows.forEach((row, index) => {
      xml += `  <row id="${index + 1}">\n`
      csvData.headers.forEach((header, cellIndex) => {
        xml += `    <${header}>${row[cellIndex] || ""}</${header}>\n`
      })
      xml += `  </row>\n`
    })
    
    xml += '</root>'
    return xml
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsProcessing(true)
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const content = e.target?.result as string
      setCsvInput(content)
      parseCsv(content, delimiter)
      setIsProcessing(false)
    }
    
    reader.onerror = () => {
      setError("Failed to read file")
      setIsProcessing(false)
    }
    
    reader.readAsText(file)
  }

  const triggerFileUpload = () => {
    fileInputRef.current?.click()
  }

  const loadSampleData = () => {
    const sampleCsv = `Name,Email,Age,Department,Salary
John Doe,john@example.com,30,Engineering,75000
Jane Smith,jane@example.com,28,Marketing,65000
Bob Johnson,bob@example.com,35,Sales,80000
Alice Brown,alice@example.com,32,HR,70000
Charlie Wilson,charlie@example.com,29,Engineering,72000`

    setCsvInput(sampleCsv)
    parseCsv(sampleCsv, delimiter)
  }

  const clearAll = () => {
    setCsvInput("")
    setCsvData({ headers: [], rows: [] })
    setError("")
  }

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  const downloadAsFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const getConversionOutput = (format: string) => {
    switch (format) {
      case "json":
        return convertToJson()
      case "markdown":
        return convertToMarkdown()
      case "xml":
        return convertToXml()
      case "csv":
        return csvInput
      default:
        return ""
    }
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "json": return <Json className="w-4 h-4" />
      case "markdown": return <FileText className="w-4 h-4" />
      case "xml": return <FileText className="w-4 h-4" />
      case "csv": return <FileSpreadsheet className="w-4 h-4" />
      default: return <TableIcon className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CSV Input */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5" />
              CSV Input
            </CardTitle>
            <CardDescription>
              Upload a CSV file or paste CSV data to convert and analyze
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                ref={fileInputRef}
                className="hidden"
              />
              <Button variant="outline" size="sm" onClick={triggerFileUpload} disabled={isProcessing}>
                <Upload className="w-4 h-4 mr-2" />
                Upload CSV
              </Button>
              <Button variant="outline" size="sm" onClick={loadSampleData}>
                <TableIcon className="w-4 h-4 mr-2" />
                Load Sample
              </Button>
              <Button variant="outline" size="sm" onClick={clearAll}>
                Clear
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="delimiter">Delimiter:</Label>
                <Select value={delimiter} onValueChange={(value) => setDelimiter(value)}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value=",">Comma</SelectItem>
                    <SelectItem value=";">Semicolon</SelectItem>
                    <SelectItem value="\t">Tab</SelectItem>
                    <SelectItem value="|">Pipe</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => parseCsv(csvInput, delimiter)}
                  disabled={!csvInput.trim()}
                >
                  Parse
                </Button>
              </div>
              <Textarea
                value={csvInput}
                onChange={(e) => setCsvInput(e.target.value)}
                placeholder="Paste your CSV data here..."
                rows={12}
                className="font-mono text-sm"
              />
              {error && (
                <div className="flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* CSV Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TableIcon className="w-5 h-5" />
              Data Preview
            </CardTitle>
            <CardDescription>
              Preview your CSV data in table format
            </CardDescription>
          </CardHeader>
          <CardContent>
            {csvData.rows.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Badge variant="outline">
                    {csvData.rows.length} rows
                  </Badge>
                  <Badge variant="outline">
                    {csvData.headers.length} columns
                  </Badge>
                </div>
                
                <div className="border rounded-lg overflow-hidden max-h-96 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {csvData.headers.map((header, index) => (
                          <TableHead key={index} className="font-semibold">
                            {header}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {csvData.rows.map((row, rowIndex) => (
                        <TableRow key={rowIndex}>
                          {row.map((cell, cellIndex) => (
                            <TableCell key={cellIndex}>
                              {cell || <span className="text-muted-foreground">empty</span>}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileSpreadsheet className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Upload a CSV file or paste data to see the preview</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Conversion Tools */}
      {csvData.rows.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Convert & Export
            </CardTitle>
            <CardDescription>
              Convert your CSV data to different formats and export
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="json" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="json" className="flex items-center gap-2">
                  <Json className="w-4 h-4" />
                  JSON
                </TabsTrigger>
                <TabsTrigger value="markdown" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Markdown
                </TabsTrigger>
                <TabsTrigger value="xml" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  XML
                </TabsTrigger>
                <TabsTrigger value="csv" className="flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4" />
                  CSV
                </TabsTrigger>
              </TabsList>
              
              {["json", "markdown", "xml", "csv"].map(format => (
                <TabsContent key={format} value={format} className="space-y-4">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => copyToClipboard(getConversionOutput(format))}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => downloadAsFile(
                      getConversionOutput(format),
                      `data.${format}`,
                      format === "json" ? "application/json" : 
                      format === "xml" ? "application/xml" : 
                      format === "csv" ? "text/csv" : "text/markdown"
                    )}>
                      <Download className="w-4 h-4 mr-2" />
                      Download {format.toUpperCase()}
                    </Button>
                  </div>
                  
                  <div className="border rounded-lg p-4 bg-muted/50 max-h-96 overflow-y-auto">
                    <pre className="whitespace-pre-wrap text-sm font-mono">
                      {getConversionOutput(format)}
                    </pre>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* Features Section */}
      <Card>
        <CardHeader>
          <CardTitle>Features</CardTitle>
          <CardDescription>
            What you can do with the CSV Converter tool
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">1</Badge>
              <div>
                <h4 className="font-semibold mb-1">File Upload</h4>
                <p className="text-sm text-muted-foreground">
                  Upload CSV files directly from your computer
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">2</Badge>
              <div>
                <h4 className="font-semibold mb-1">Multiple Delimiters</h4>
                <p className="text-sm text-muted-foreground">
                  Support for comma, semicolon, tab, and pipe delimiters
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">3</Badge>
              <div>
                <h4 className="font-semibold mb-1">Format Conversion</h4>
                <p className="text-sm text-muted-foreground">
                  Convert to JSON, Markdown, XML, and CSV formats
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">4</Badge>
              <div>
                <h4 className="font-semibold mb-1">Data Preview</h4>
                <p className="text-sm text-muted-foreground">
                  Interactive table preview with scrollable interface
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">5</Badge>
              <div>
                <h4 className="font-semibold mb-1">Export Options</h4>
                <p className="text-sm text-muted-foreground">
                  Copy to clipboard or download as files
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">6</Badge>
              <div>
                <h4 className="font-semibold mb-1">Sample Data</h4>
                <p className="text-sm text-muted-foreground">
                  Load sample data to test functionality quickly
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}