'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface QCFile {
  id: string
  file_name: string
  file_path: string
  file_type: string
  mime_type: string
  created_at: string
}

interface ViewFilesModalProps {
  isOpen: boolean
  onClose: () => void
  qcRecordId: string
}

export default function ViewFilesModal({
  isOpen,
  onClose,
  qcRecordId,
}: ViewFilesModalProps) {
  const [files, setFiles] = useState<QCFile[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<QCFile | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      fetchFiles()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  const fetchFiles = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('qc_files')
        .select('*')
        .eq('qc_record_id', qcRecordId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setFiles(data || [])
    } catch (error) {
      console.error('Error fetching files:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileSelect = async (file: QCFile) => {
    setSelectedFile(file)
    try {
      const { data } = supabase.storage.from('qc_files').getPublicUrl(file.file_path)
      setPreviewUrl(data.publicUrl)
    } catch (error) {
      console.error('Error getting file URL:', error)
    }
  }

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'image': return '🖼️'
      case 'video': return '🎥'
      case 'audio': return '🔊'
      case 'application': return '📄'
      default: return '📎'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Lihat File</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading files...</div>
          ) : files.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Belum ada file</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* File List */}
              <div className="lg:col-span-1">
                <h3 className="font-semibold text-gray-700 mb-3">
                  Daftar File ({files.length})
                </h3>
                <div className="space-y-2 max-h-96 overflow-y-auto border border-gray-200 rounded p-3">
                  {files.map((file) => (
                    <button
                      key={file.id}
                      onClick={() => handleFileSelect(file)}
                      className={`w-full text-left p-3 rounded border-2 transition ${
                        selectedFile?.id === file.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-xl">{getFileIcon(file.file_type)}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {file.file_name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(file.created_at).toLocaleDateString('id-ID')}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Section */}
              <div className="lg:col-span-2">
                {selectedFile && previewUrl ? (
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-3">Preview</h3>
                    <div className="border border-gray-200 rounded bg-gray-50 p-4 text-center">
                      {/* Gambar */}
                      {selectedFile.file_type === 'image' ? (
                        <img
                          src={previewUrl}
                          alt={selectedFile.file_name}
                          className="max-h-[500px] w-auto mx-auto rounded shadow"
                        />
                      ) : selectedFile.file_type === 'video' ? (
                        <video
                          src={previewUrl}
                          controls
                          className="w-full max-h-[500px] bg-black rounded shadow"
                        />
                      ) : selectedFile.mime_type.includes('pdf') ? (
                        <iframe
                          src={previewUrl}
                          className="w-full h-[600px] rounded-md shadow"
                        ></iframe>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                          <div className="text-6xl mb-4">{getFileIcon(selectedFile.file_type)}</div>
                          <p className="text-center font-medium">{selectedFile.file_name}</p>
                          <p className="text-sm mt-2">Tipe: {selectedFile.mime_type}</p>
                          <a
                            href={previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            Buka File
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Tombol Download */}
                    <div className="mt-3 flex justify-center">
                      <a
                        href={previewUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        ⬇️ Download
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-96 border border-gray-200 rounded bg-gray-50 text-gray-500">
                    Pilih file untuk preview
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 font-semibold"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
