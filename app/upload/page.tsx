"use client"

import type React from "react"

import { useState } from "react"
import { Upload, CheckCircle, AlertCircle } from "lucide-react"

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type === "text/csv" || selectedFile.name.endsWith(".csv")) {
        setFile(selectedFile)
        setUploadStatus("idle")
      } else {
        setUploadStatus("error")
        setMessage("Please select a valid CSV file")
      }
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setUploadStatus("error")
      setMessage("Please select a file first")
      return
    }

    setUploading(true)
    setUploadStatus("idle")

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        setUploadStatus("success")
        setMessage(`File "${file.name}" uploaded successfully!`)
        setFile(null)
      } else {
        setUploadStatus("error")
        setMessage("Upload failed. Please try again.")
      }
    } catch (error) {
      setUploadStatus("error")
      setMessage("Error uploading file. Please try again.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-8 sm:py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 border border-border">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Upload Sales Data</h1>
          <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">
            Upload a CSV file containing your e-commerce sales data for analysis
          </p>

          {/* File Upload Area */}
          <div
            className="border-2 border-dashed border-border rounded-lg p-6 sm:p-8 text-center mb-6 hover:border-primary transition-colors duration-200 cursor-pointer active:bg-muted"
            onClick={() => document.getElementById("file-input")?.click()}
          >
            <Upload className="w-10 sm:w-12 h-10 sm:h-12 text-primary mx-auto mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
              Drag and drop your CSV file here
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">or click to browse</p>
            <input id="file-input" type="file" accept=".csv" onChange={handleFileChange} className="hidden" />
          </div>

          {/* Selected File Display */}
          {file && (
            <div className="bg-muted p-3 sm:p-4 rounded-lg mb-6 flex items-center justify-between">
              <div className="min-w-0">
                <p className="font-semibold text-foreground truncate">{file.name}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-muted-foreground hover:text-foreground ml-2 flex-shrink-0"
              >
                ✕
              </button>
            </div>
          )}

          {/* Status Messages */}
          {uploadStatus === "success" && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-semibold text-green-900 text-sm sm:text-base">{message}</p>
                <p className="text-xs sm:text-sm text-green-800 mt-1">
                  You can now view your analysis on the Dashboard
                </p>
              </div>
            </div>
          )}

          {uploadStatus === "error" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="font-semibold text-red-900 text-sm sm:text-base">{message}</p>
            </div>
          )}

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="w-full bg-primary text-primary-foreground py-2 sm:py-3 rounded-lg font-semibold hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 active:scale-95 text-sm sm:text-base"
          >
            {uploading ? "Uploading..." : "Upload and Analyze"}
          </button>

          <div className="mt-6 sm:mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2 text-sm sm:text-base">Expected CSV Format</h4>
            <p className="text-xs sm:text-sm text-blue-800">
              Your CSV should include columns like: Date, Product, Category, Region, Sales, Profit
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
