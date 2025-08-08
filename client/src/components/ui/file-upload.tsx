import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from './button'
import { Card, CardContent } from './card'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  onFilesChange: (files: File[]) => void
  maxFiles?: number
  accept?: Record<string, string[]>
  multiple?: boolean
  className?: string
  value?: File[]
}

export function FileUpload({
  onFilesChange,
  maxFiles = 1,
  accept = {
    'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
  },
  multiple = false,
  className,
  value = []
}: FileUploadProps) {
  const [files, setFiles] = useState<File[]>(value)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = multiple 
      ? [...files, ...acceptedFiles].slice(0, maxFiles)
      : acceptedFiles.slice(0, maxFiles)
    
    setFiles(newFiles)
    onFilesChange(newFiles)
  }, [files, multiple, maxFiles, onFilesChange])

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index)
    setFiles(newFiles)
    onFilesChange(newFiles)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxFiles
  })

  return (
    <div className={cn("space-y-4", className)}>
      <Card
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed cursor-pointer transition-colors hover:border-primary/50",
          isDragActive && "border-primary bg-primary/5"
        )}
      >
        <CardContent className="p-6 text-center">
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-2">
            <Upload className="w-8 h-8 text-muted-foreground" />
            <div className="text-sm">
              {isDragActive ? (
                <p>Drop the files here...</p>
              ) : (
                <div>
                  <p className="font-medium">Click to upload or drag and drop</p>
                  <p className="text-muted-foreground">
                    {multiple ? `Up to ${maxFiles} images` : 'Single image'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {files.map((file, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeFile(index)}
              >
                <X className="w-3 h-3" />
              </Button>
              <p className="text-xs text-center mt-1 truncate">{file.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}