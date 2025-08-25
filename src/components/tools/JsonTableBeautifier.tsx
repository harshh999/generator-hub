"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Copy, Download, Upload, FileText, Table as TableIcon, AlertCircle } from "lucide-react"

export default function JsonTableBeautifier() {
  const [jsonInput, setJsonInput] = useState("")
  const [tableData, setTableData] = useState<any[]>([])
  const [columns, setColumns] = useState<string[]>([])
  const [error, setError] = useState("")
  const [isFormatted, setIsFormatted] = useState(false)

  const formatJson = () => {
    try {
      const parsed = JSON.parse(jsonInput)
      const formatted = JSON.stringify(parsed, null, 2)
      setJsonInput(formatted)
      setIsFormatted(true)
      setError("")
    } catch (err) {
      setError("Invalid JSON format")
    }
  }

  const convertToTable = () => {
    try {
      const parsed = JSON.parse(jsonInput)
      
      let data: any[] = []
      let cols: string[] = []

      if (Array.isArray(parsed)) {
        data = parsed
        if (data.length > 0) {
          cols = Object.keys(data[0])
        }
      } else if (typeof parsed === 'object') {
        data = [parsed]
        cols = Object.keys(parsed)
      } else {
        data = [{ value: parsed }]
        cols = ['value']
      }

      setTableData(data)
      setColumns(cols)
      setError("")
    } catch (err) {
      setError("Invalid JSON format")
    }
  }

  const copyTableAsMarkdown = () => {
    if (columns.length === 0 || tableData.length === 0) return

    let markdown = `| ${columns.join(' | ')} |\n`
    markdown += `| ${columns.map(() => '---').join(' | ')} |\n`
    
    tableData.forEach(row => {
      const values = columns.map(col => {
        const value = row[col]
        return value !== null && value !== undefined ? String(value) : ''
      })
      markdown += `| ${values.join(' | ')} |\n`
    })

    navigator.clipboard.writeText(markdown)
  }

  const copyTableAsCsv = () => {
    if (columns.length === 0 || tableData.length === 0) return

    let csv = columns.join(',') + '\n'
    
    tableData.forEach(row => {
      const values = columns.map(col => {
        const value = row[col]
        if (value === null || value === undefined) return ''
        const str = String(value)
        return str.includes(',') || str.includes('"') || str.includes('\n') 
          ? `"${str.replace(/"/g, '""')}"` 
          : str
      })
      csv += values.join(',') + '\n'
    })

    navigator.clipboard.writeText(csv)
  }

  const downloadTableAsCsv = () => {
    if (columns.length === 0 || tableData.length === 0) return

    let csv = columns.join(',') + '\n'
    
    tableData.forEach(row => {
      const values = columns.map(col => {
        const value = row[col]
        if (value === null || value === undefined) return ''
        const str = String(value)
        return str.includes(',') || str.includes('"') || str.includes('\n') 
          ? `"${str.replace(/"/g, '""')}"` 
          : str
      })
      csv += values.join(',') + '\n'
    })

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'table-data.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const loadSampleData = () => {
    const sampleData = [
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        age: 30,
        department: "Engineering",
        salary: 75000
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        age: 28,
        department: "Marketing",
        salary: 65000
      },
      {
        id: 3,
        name: "Bob Johnson",
        email: "bob@example.com",
        age: 35,
        department: "Sales",
        salary: 80000
      }
    ]
    setJsonInput(JSON.stringify(sampleData, null, 2))
    setIsFormatted(true)
    setError("")
  }

  const clearAll = () => {
    setJsonInput("")
    setTableData([])
    setColumns([])
    setError("")
    setIsFormatted(false)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* JSON Input */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              JSON Input
            </CardTitle>
            <CardDescription>
              Enter your JSON data to format and convert to a table
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={loadSampleData}>
                  <Upload className="w-4 h-4 mr-2" />
                  Load Sample
                </Button>
                <Button variant="outline" size="sm" onClick={formatJson}>
                  Format JSON
                </Button>
                <Button variant="outline" size="sm" onClick={clearAll}>
                  Clear
                </Button>
              </div>
              <Textarea
                value={jsonInput}
                onChange={(e) => {
                  setJsonInput(e.target.value)
                  setIsFormatted(false)
                }}
                placeholder="Enter your JSON data here..."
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
            
            <div className="flex gap-2">
              <Button onClick={convertToTable} className="flex-1">
                <TableIcon className="w-4 h-4 mr-2" />
                Convert to Table
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Table Output */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TableIcon className="w-5 h-5" />
              Table Output
            </CardTitle>
            <CardDescription>
              Your JSON data converted to a responsive table
            </CardDescription>
          </CardHeader>
          <CardContent>
            {tableData.length > 0 ? (
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  <Button variant="outline" size="sm" onClick={copyTableAsMarkdown}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy as Markdown
                  </Button>
                  <Button variant="outline" size="sm" onClick={copyTableAsCsv}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy as CSV
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadTableAsCsv}>
                    <Download className="w-4 h-4 mr-2" />
                    Download CSV
                  </Button>
                </div>
                
                <div className="border rounded-lg overflow-hidden max-h-96 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {columns.map((column, index) => (
                          <TableHead key={index} className="font-semibold">
                            {column}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tableData.map((row, rowIndex) => (
                        <TableRow key={rowIndex}>
                          {columns.map((column, colIndex) => (
                            <TableCell key={colIndex}>
                              {row[column] !== null && row[column] !== undefined 
                                ? String(row[column]) 
                                : <span className="text-muted-foreground">null</span>
                              }
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Badge variant="outline">
                    {tableData.length} rows
                  </Badge>
                  <Badge variant="outline">
                    {columns.length} columns
                  </Badge>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <TableIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Enter JSON data and click "Convert to Table" to see the results</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <Card>
        <CardHeader>
          <CardTitle>Features</CardTitle>
          <CardDescription>
            What you can do with the JSON to Table Beautifier
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">1</Badge>
              <div>
                <h4 className="font-semibold mb-1">JSON Formatting</h4>
                <p className="text-sm text-muted-foreground">
                  Automatically format and validate JSON with proper indentation
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">2</Badge>
              <div>
                <h4 className="font-semibold mb-1">Table Generation</h4>
                <p className="text-sm text-muted-foreground">
                  Convert JSON arrays and objects to responsive HTML tables
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">3</Badge>
              <div>
                <h4 className="font-semibold mb-1">Export Options</h4>
                <p className="text-sm text-muted-foreground">
                  Copy as Markdown, CSV, or download as CSV file
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">4</Badge>
              <div>
                <h4 className="font-semibold mb-1">Data Validation</h4>
                <p className="text-sm text-muted-foreground">
                  Real-time JSON validation with error highlighting
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">5</Badge>
              <div>
                <h4 className="font-semibold mb-1">Sample Data</h4>
                <p className="text-sm text-muted-foreground">
                  Load sample data to test the functionality quickly
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5">6</Badge>
              <div>
                <h4 className="font-semibold mb-1">Responsive Design</h4>
                <p className="text-sm text-muted-foreground">
                  Works perfectly on all device sizes with scrollable tables
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}