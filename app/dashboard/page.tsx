"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, PieChartIcon } from "lucide-react"

// Mock data for charts
const salesByRegion = [
  { region: "North", sales: 45000 },
  { region: "South", sales: 38000 },
  { region: "East", sales: 52000 },
  { region: "West", sales: 41000 },
]

const profitByCategory = [
  { category: "Electronics", profit: 28000 },
  { category: "Clothing", profit: 18000 },
  { category: "Home", profit: 22000 },
  { category: "Sports", profit: 15000 },
]

const topProducts = [
  { name: "Laptop Pro", sales: 15000 },
  { name: "Wireless Headphones", sales: 12000 },
  { name: "Smart Watch", sales: 10000 },
  { name: "USB-C Cable", sales: 8000 },
  { name: "Phone Case", sales: 6000 },
]

const salesTrend = [
  { month: "Jan", sales: 35000, profit: 12000 },
  { month: "Feb", sales: 42000, profit: 15000 },
  { month: "Mar", sales: 38000, profit: 13000 },
  { month: "Apr", sales: 51000, profit: 18000 },
  { month: "May", sales: 48000, profit: 17000 },
  { month: "Jun", sales: 62000, profit: 22000 },
]

const COLORS = ["#3b5bdb", "#4c6ef5", "#748ffc", "#a5b4fc"]

export default function DashboardPage() {
  const totalSales = 176000
  const totalProfit = 83000
  const avgOrderValue = 245

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">Sales Dashboard</h1>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {[
            { label: "Total Sales", icon: "💰" },
            { label: "Total Profit", icon: "📈" },
            { label: "Avg Order Value", icon: "🛒" },
          ].map((kpi, idx) => (
            <div
              key={idx}
              className="bg-white border border-border rounded-lg p-4 sm:p-6 transition-transform duration-200 hover:shadow-md"
            >
              <p className="text-muted-foreground text-xs sm:text-sm font-medium">{kpi.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-muted-foreground mt-4">—</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
          {/* Sales by Region */}
          <Card className="bg-white border-border">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Sales by Region
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">Regional sales distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                  <p className="text-muted-foreground text-sm">Upload your data to begin analysis</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profit by Category */}
          <Card className="bg-white border-border">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
                <PieChartIcon className="w-5 h-5 text-primary" />
                Profit by Category
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">Category-wise profit breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                <div className="text-center">
                  <PieChartIcon className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                  <p className="text-muted-foreground text-sm">Upload your data to begin analysis</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sales Trend */}
        <Card className="bg-white border-border mb-6">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Sales Trend
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">Monthly sales and profit trend</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground text-sm">Upload your data to begin analysis</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="bg-white border-border">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl">Top Products</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Best performing products by sales</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground text-sm">Upload your data to begin analysis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
