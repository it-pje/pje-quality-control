'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import UploadFileModal from './UploadFileModal'
import ViewFilesModal from './ViewFilesModal'
import { generateQCPDF } from '@/lib/pdfGenerator'

interface QCRecord {
  id: string
  tanggal: string | null
  customer: string | null
  artikel: string | null
  spk: string | null
  job: string | null
  kode_fg: string | null
  kategori: string | null
  masalah: string | null
  qty: number | null
  uom: string | null
  departemen: string | null
  mesin: string | null
  operator: string | null
  source: string | null
  tindakan_pembahasan: string | null
  keputusan: string | null
  perubahan: string | null
  keterangan: string | null
  hasil_sortir: string | null
  bs: string | null
}

interface NewQCRecord extends Omit<QCRecord, 'id'> {
  id?: string
}

export default function QCTable() {
  const [records, setRecords] = useState<QCRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [newRow, setNewRow] = useState<NewQCRecord | null>(null)
  const [savingRow, setSavingRow] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [viewFilesModalOpen, setViewFilesModalOpen] = useState(false)
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null)
  const router = useRouter()

  // Fetch QC records
  const fetchRecords = async () => {
    try {
      setLoading(true)
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        router.push('/login')
        return
      }

      const { data, error } = await supabase
        .from('qc_records')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setRecords(data || [])
    } catch (error) {
      console.error('Error fetching records:', error)
      showNotification('error', 'Gagal memuat data QC')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 3000)
  }

  const handleAddRow = () => {
    setNewRow({
      tanggal: null,
      customer: null,
      artikel: null,
      spk: null,
      job: null,
      kode_fg: null,
      kategori: null,
      masalah: null,
      qty: null,
      uom: null,
      departemen: null,
      mesin: null,
      operator: null,
      source: null,
      tindakan_pembahasan: null,
      keputusan: null,
      perubahan: null,
      keterangan: null,
      hasil_sortir: null,
      bs: null,
    })
  }

  const handleNewRowChange = (field: keyof NewQCRecord, value: any) => {
    if (newRow) {
      setNewRow({
        ...newRow,
        [field]: value === '' ? null : value,
      })
    }
  }

  const handleSaveNewRow = async () => {
    if (!newRow) return

    try {
      setSavingRow(true)
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        router.push('/login')
        return
      }

      const { error } = await supabase
        .from('qc_records')
        .insert([
          {
            user_id: session.user.id,
            ...newRow,
          },
        ])

      if (error) throw error

      showNotification('success', 'Data QC berhasil ditambahkan')
      setNewRow(null)
      await fetchRecords()
    } catch (error) {
      console.error('Error saving record:', error)
      showNotification('error', 'Gagal menyimpan data QC')
    } finally {
      setSavingRow(false)
    }
  }

  const handleCancelNewRow = () => {
    setNewRow(null)
  }

  const handleUploadFile = (recordId: string) => {
    setSelectedRecordId(recordId)
    setUploadModalOpen(true)
  }

  const handleViewFiles = (recordId: string) => {
    setSelectedRecordId(recordId)
    setViewFilesModalOpen(true)
  }

  const handlePreviewPDF = (record: QCRecord) => {
    try {
      const pdf = generateQCPDF(record)
      pdf.save(`QC_Report_${record.id}.pdf`)
      showNotification('success', 'PDF berhasil dibuat')
    } catch (error) {
      console.error('Error generating PDF:', error)
      showNotification('error', 'Gagal membuat PDF')
    }
  }

  const handleUploadSuccess = () => {
    setUploadModalOpen(false)
    fetchRecords()
  }

  const filteredRecords = records.filter(record =>
    Object.values(record).some(value =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  const columns = [
    'tanggal',
    'customer',
    'artikel',
    'spk',
    'job',
    'kode_fg',
    'kategori',
    'masalah',
    'qty',
    'uom',
    'departemen',
    'mesin',
    'operator',
    'source',
    'tindakan_pembahasan',
    'keputusan',
    'perubahan',
    'keterangan',
    'hasil_sortir',
    'bs',
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="px-6 md:px-8 py-6 border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Data QC Records</h2>
            <p className="text-sm text-gray-600 mt-1">Kelola dan pantau semua data quality control Anda</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={fetchRecords}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium text-sm flex items-center gap-2"
            >
              🔄 Refresh
            </button>
            <button
              onClick={handleAddRow}
              disabled={newRow !== null}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium text-sm flex items-center gap-2"
            >
              + Tambah
            </button>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`mx-6 md:mx-8 mt-4 p-4 rounded-lg border ${
            notification.type === 'success'
              ? 'bg-green-50 text-green-800 border-green-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          {notification.message}
        </motion.div>
      )}

      {/* Search Section */}
      <div className="px-6 md:px-8 py-4 border-b border-gray-100">
        <input
          type="text"
          placeholder="🔍 Cari data QC (customer, artikel, kategori, dll)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
        />
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Memuat data QC...</p>
          </div>
        </div>
      )}

      {/* Table Container */}
      {!loading && (
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Table Wrapper with Horizontal Scroll */}
          <div className="flex-1 overflow-x-auto overflow-y-auto">
            <table className="w-full border-collapse text-sm">
              <thead className="sticky top-0 z-10">
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  {columns.map((col) => (
                    <th
                      key={col}
                      className="px-4 py-3 text-left font-semibold text-gray-700 whitespace-nowrap text-xs uppercase tracking-wide"
                    >
                      {col.replace(/_/g, ' ')}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-center font-semibold text-gray-700 whitespace-nowrap text-xs uppercase tracking-wide">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* New Row Input */}
                {newRow && (
                  <>
                    <tr className="bg-blue-50 border-b-2 border-blue-200">
                      {columns.map((col) => (
                        <td key={col} className="px-4 py-3 border border-blue-200">
                          <input
                            type={col === 'qty' ? 'number' : 'text'}
                            value={newRow[col as keyof NewQCRecord] || ''}
                            onChange={(e) =>
                              handleNewRowChange(
                                col as keyof NewQCRecord,
                                col === 'qty' ? parseInt(e.target.value) || null : e.target.value
                              )
                            }
                            placeholder={col}
                            className="w-full px-2 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-xs"
                          />
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center"></td>
                    </tr>
                    <tr className="bg-blue-50 border-b-2 border-blue-300">
                      <td colSpan={columns.length + 1} className="px-4 py-3">
                        <div className="flex gap-2 flex-wrap">
                          <button
                            onClick={handleSaveNewRow}
                            disabled={savingRow}
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm font-semibold"
                          >
                            {savingRow ? '⏳ Menyimpan...' : '✓ Simpan'}
                          </button>
                          <button
                            onClick={handleCancelNewRow}
                            disabled={savingRow}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm font-semibold"
                          >
                            ✕ Batal
                          </button>
                        </div>
                      </td>
                    </tr>
                  </>
                )}

                {/* Data Rows */}
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record, idx) => (
                    <tr
                      key={record.id}
                      className={`border-b border-gray-200 transition-colors duration-200 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      } hover:bg-blue-50`}
                    >
                      {columns.map((col) => (
                        <td
                          key={`${record.id}-${col}`}
                          className="px-4 py-3 text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis text-sm"
                          title={String(record[col as keyof QCRecord] || '')}
                        >
                          {record[col as keyof QCRecord] || '-'}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="flex gap-1.5 justify-center">
                          <button
                            onClick={() => handleUploadFile(record.id)}
                            title="Upload File"
                            className="px-2.5 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                          >
                            📎
                          </button>
                          <button
                            onClick={() => handleViewFiles(record.id)}
                            title="Lihat File"
                            className="px-2.5 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                          >
                            📂
                          </button>
                          <button
                            onClick={() => handlePreviewPDF(record)}
                            title="Preview PDF"
                            className="px-2.5 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                          >
                            🧾
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length + 1} className="px-4 py-12 text-center">
                      <div className="text-gray-500">
                        <p className="text-lg font-medium">{searchTerm ? '🔍 Tidak ada data yang cocok' : '📭 Belum ada data QC'}</p>
                        <p className="text-sm mt-1">{searchTerm ? 'Coba ubah pencarian Anda' : 'Klik tombol "+ Tambah" untuk menambah data baru'}</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Summary Footer */}
          {!loading && (
            <div className="px-6 md:px-8 py-4 border-t border-gray-100 bg-gray-50">
              <p className="text-sm text-gray-600 font-medium">
                📊 Total: <span className="text-gray-900 font-bold">{filteredRecords.length}</span> record(s)
                {searchTerm && <span className="ml-2 text-gray-500">(dari {records.length} total)</span>}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      {selectedRecordId && (
        <>
          <UploadFileModal
            isOpen={uploadModalOpen}
            onClose={() => setUploadModalOpen(false)}
            qcRecordId={selectedRecordId}
            onUploadSuccess={handleUploadSuccess}
          />
          <ViewFilesModal
            isOpen={viewFilesModalOpen}
            onClose={() => setViewFilesModalOpen(false)}
            qcRecordId={selectedRecordId}
          />
        </>
      )}
    </div>
  )
}

