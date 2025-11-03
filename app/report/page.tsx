"use client"

import { Download, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReportPage() {
  const handleDownloadReport = async () => {
    try {
      const response = await fetch("/api/download-report", {
        method: "GET",
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "sales-report.pdf"
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error("Error downloading report:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Sales Report</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Comprehensive analysis and insights from your sales data
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 border border-border text-center mb-6">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">No Data Available</h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-6">
            Upload your sales data to generate a comprehensive report with insights and recommendations.
          </p>
          <button
            onClick={handleDownloadReport}
            disabled
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 text-sm sm:text-base"
          >
            <Download className="w-4 sm:w-5 h-4 sm:h-5" />
            Download Report (PDF)
          </button>
        </div>

        {/* Key Insights Section */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">Key Insights</h2>
          <Card className="bg-white border-border">
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <p className="text-muted-foreground text-sm sm:text-base">
                  Key insights will appear here once you upload your sales data
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations Section */}
        <Card className="bg-white border-border mb-6">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl">Recommendations</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Based on the analysis, here are actionable recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm sm:text-base">
                Recommendations will appear here once you upload your sales data
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <Card className="bg-white border-border mb-6">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl">Report Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: "Total Sales", value: "—" },
                { label: "Total Profit", value: "—" },
                { label: "Profit Margin", value: "—" },
                { label: "Avg Order Value", value: "—" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-muted-foreground text-xs sm:text-sm">{stat.label}</p>
                  <p className="text-lg sm:text-xl font-bold text-muted-foreground mt-1">{stat.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Note */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="font-semibold text-blue-900 text-sm sm:text-base">Note</p>
            <p className="text-xs sm:text-sm text-blue-800 mt-1">
              Upload your sales data to generate a comprehensive report with insights and recommendations.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
