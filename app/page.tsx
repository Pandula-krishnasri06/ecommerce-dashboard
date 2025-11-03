"use client"

import Link from "next/link"
import { ArrowRight, BarChart3, Upload, FileText } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance leading-tight">
            E-Commerce Sales Analytics
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 text-balance max-w-2xl mx-auto">
            Upload your sales data and get instant insights into your business performance
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-accent transition-colors duration-200 active:scale-95"
          >
            Analyze Now
            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              icon: <Upload className="w-8 h-8" />,
              title: "Upload Data",
              description: "Easily upload your CSV sales data for analysis",
            },
            {
              icon: <BarChart3 className="w-8 h-8" />,
              title: "Visualize Trends",
              description: "See sales trends, regional performance, and category insights",
            },
            {
              icon: <FileText className="w-8 h-8" />,
              title: "Generate Reports",
              description: "Download comprehensive reports with actionable insights",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-4 sm:p-6 border border-border shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="text-primary mb-3 sm:mb-4">{feature.icon}</div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-balance">Ready to analyze your sales?</h2>
          <p className="text-base sm:text-lg opacity-90 mb-6 sm:mb-8 text-balance">
            Start uploading your data today and make data-driven decisions
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-200 active:scale-95"
          >
            Get Started
            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
