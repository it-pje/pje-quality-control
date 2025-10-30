import jsPDF from 'jspdf'
import 'jspdf-autotable'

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

export const generateQCPDF = (record: QCRecord) => {
  const doc = new jsPDF() as any
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  let yPosition = 10

  // Header
  doc.setFontSize(16)
  doc.setFont(undefined, 'bold')
  doc.text('PT. PRIMA JAYA ENGINEERING', pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 8

  doc.setFontSize(14)
  doc.text('LAPORAN HASIL QUALITY CONTROL', pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 12

  // Garis pemisah
  doc.setDrawColor(0, 0, 0)
  doc.line(10, yPosition, pageWidth - 10, yPosition)
  yPosition += 8

  // Informasi Umum
  doc.setFontSize(11)
  doc.setFont(undefined, 'bold')
  doc.text('INFORMASI UMUM', 10, yPosition)
  yPosition += 8

  doc.setFont(undefined, 'normal')
  doc.setFontSize(10)

  const generalInfo = [
    ['Tanggal', ':', record.tanggal || '-'],
    ['Customer', ':', record.customer || '-'],
    ['Artikel', ':', record.artikel || '-'],
    ['SPK', ':', record.spk || '-'],
    ['Job', ':', record.job || '-'],
    ['Kode FG', ':', record.kode_fg || '-'],
    ['Departemen', ':', record.departemen || '-'],
    ['Mesin', ':', record.mesin || '-'],
    ['Operator', ':', record.operator || '-'],
  ]

  generalInfo.forEach((row) => {
    doc.text(row[0], 15, yPosition)
    doc.text(row[1], 50, yPosition)
    doc.text(row[2], 60, yPosition)
    yPosition += 6
  })

  yPosition += 4

  // Tabel Temuan
  doc.setFont(undefined, 'bold')
  doc.setFontSize(11)
  doc.text('TEMUAN QUALITY CONTROL', 10, yPosition)
  yPosition += 8

  ;(doc as any).autoTable({
    startY: yPosition,
    head: [['Kategori', 'Masalah', 'Qty', 'UOM', 'Source']],
    body: [
      [
        record.kategori || '-',
        record.masalah || '-',
        record.qty?.toString() || '-',
        record.uom || '-',
        record.source || '-',
      ],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: [41, 128, 185],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
    },
    bodyStyles: {
      textColor: [0, 0, 0],
    },
    columnStyles: {
      0: { halign: 'left' },
      1: { halign: 'left' },
      2: { halign: 'center' },
      3: { halign: 'center' },
      4: { halign: 'left' },
    },
    margin: { left: 10, right: 10 },
  })

  yPosition = (doc as any).lastAutoTable?.finalY + 10 || yPosition + 30

  // Analisa dan Keputusan
  doc.setFont(undefined, 'bold')
  doc.setFontSize(11)
  doc.text('ANALISA DAN KEPUTUSAN', 10, yPosition)
  yPosition += 8

  doc.setFont(undefined, 'normal')
  doc.setFontSize(10)

  const analysisInfo = [
    ['Tindakan Pembahasan', ':', record.tindakan_pembahasan || '-'],
    ['Keputusan', ':', record.keputusan || '-'],
    ['Perubahan', ':', record.perubahan || '-'],
    ['Keterangan', ':', record.keterangan || '-'],
    ['Hasil Sortir', ':', record.hasil_sortir || '-'],
    ['BS', ':', record.bs || '-'],
  ]

  analysisInfo.forEach((row) => {
    const label = row[0]
    const separator = row[1]
    const value = row[2]

    doc.text(label, 15, yPosition)
    doc.text(separator, 80, yPosition)

    // Wrap text untuk value yang panjang
    const wrappedValue = doc.splitTextToSize(value, pageWidth - 95)
    doc.text(wrappedValue, 90, yPosition)

    yPosition += wrappedValue.length * 6 + 2
  })

  yPosition += 10

  // Signature Section
  doc.setFont(undefined, 'bold')
  doc.setFontSize(10)

  const signatureY = pageHeight - 40
  const col1X = 20
  const col2X = pageWidth / 2 + 10

  doc.text('Diperiksa oleh:', col1X, signatureY)
  doc.text('Disetujui oleh:', col2X, signatureY)

  // Signature lines
  doc.line(col1X, signatureY + 20, col1X + 40, signatureY + 20)
  doc.line(col2X, signatureY + 20, col2X + 40, signatureY + 20)

  doc.setFont(undefined, 'normal')
  doc.setFontSize(9)
  doc.text('(Nama & Tanda Tangan)', col1X, signatureY + 25)
  doc.text('(Nama & Tanda Tangan)', col2X, signatureY + 25)

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text(
    `Generated on ${new Date().toLocaleString('id-ID')}`,
    pageWidth / 2,
    pageHeight - 5,
    { align: 'center' }
  )

  return doc
}

