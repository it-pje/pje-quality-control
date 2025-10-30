'use client'

import { useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'

interface UploadFileModalProps {
  isOpen: boolean
  onClose: () => void
  qcRecordId: string
  onUploadSuccess: () => void
}

export default function UploadFileModal({
  isOpen,
  onClose,
  qcRecordId,
  onUploadSuccess,
}: UploadFileModalProps) {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 3000)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles([...files, ...newFiles])
    }
  }

  const handleRemoveFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) {
      showNotification('error', 'Pilih minimal 1 file')
      return
    }

    try {
      setUploading(true)
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        showNotification('error', 'Session expired')
        return
      }

      for (const file of files) {
        // Upload file ke Supabase Storage
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
        const filePath = `${session.user.id}/${qcRecordId}/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('qc_files')
          .upload(filePath, file)

        if (uploadError) throw uploadError

        // Simpan metadata ke database
        const { error: dbError } = await supabase
          .from('qc_files')
          .insert([
            {
              qc_record_id: qcRecordId,
              user_id: session.user.id,
              file_name: file.name,
              file_path: filePath,
              file_type: file.type.split('/')[0],
              file_size: file.size,
              mime_type: file.type,
            },
          ])

        if (dbError) throw dbError
      }

      showNotification('success', `${files.length} file berhasil diupload`)
      setFiles([])
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      onUploadSuccess()
    } catch (error) {
      console.error('Error uploading files:', error)
      showNotification('error', 'Gagal upload file')
    } finally {
      setUploading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Upload File</h2>

        {notification && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm ${
              notification.type === 'success'
                ? 'bg-green-100 text-green-800 border border-green-300'
                : 'bg-red-100 text-red-800 border border-red-300'
            }`}
          >
            {notification.message}
          </div>
        )}

        {/* File Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pilih File (Gambar, Dokumen, Video)
          </label>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            disabled={uploading}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100
              disabled:opacity-50"
          />
          <p className="text-xs text-gray-500 mt-2">
            Tipe file: JPG, PNG, PDF, DOC, DOCX, MP4, AVI, dll
          </p>
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">File yang dipilih:</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 truncate">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveFile(index)}
                    disabled={uploading}
                    className="ml-2 text-red-600 hover:text-red-800 disabled:opacity-50"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onClose}
            disabled={uploading}
            className="flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 disabled:opacity-50 font-semibold"
          >
            Batal
          </button>
          <button
            onClick={handleUpload}
            disabled={uploading || files.length === 0}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 font-semibold"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </div>
    </div>
  )
}

