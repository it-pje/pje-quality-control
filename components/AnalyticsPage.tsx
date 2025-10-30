'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'

interface QCRecord {
  id: string
  kategori?: string
  hasil_sortir?: string
  tanggal?: string
  [key: string]: any
}

export default function AnalyticsPage() {
  const [records, setRecords] = useState<QCRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [categoryData, setCategoryData] = useState<any[]>([])
  const [passFailData, setPassFailData] = useState<any[]>([])
  const [trendData, setTrendData] = useState<any[]>([])

  useEffect(() => {
    fetchRecords()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchRecords = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return

      const { data, error } = await supabase
        .from('qc_records')
        .select('*')
        .eq('user_id', session.user.id)

      if (error) throw error

      setRecords(data || [])
      processData(data || [])
    } catch (error) {
      console.error('Error fetching records:', error)
    } finally {
      setLoading(false)
    }
  }

  const processData = (data: QCRecord[]) => {
    // Category data for bar chart
    const categoryCount: { [key: string]: number } = {}
    data.forEach((record) => {
      const cat = record.kategori || 'Unknown'
      categoryCount[cat] = (categoryCount[cat] || 0) + 1
    })

    const categoryChartData = Object.entries(categoryCount).map(([name, value]) => ({
      name,
      count: value,
    }))
    setCategoryData(categoryChartData)

    // Pass/Fail data for pie chart
    const passCount = data.filter(
      (r) => r.hasil_sortir?.toLowerCase() === 'pass' || r.hasil_sortir?.toLowerCase() === 'ok'
    ).length
    const failCount = data.length - passCount

    setPassFailData([
      { name: 'Pass', value: passCount, fill: '#16A34A' },
      { name: 'Fail', value: failCount, fill: '#DC2626' },
    ])

    // Trend data for line chart (by date)
    const trendMap: { [key: string]: number } = {}
    data.forEach((record) => {
      const date = record.tanggal || 'Unknown'
      trendMap[date] = (trendMap[date] || 0) + 1
    })

    const trendChartData = Object.entries(trendMap)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .slice(-7) // Last 7 days
      .map(([date, count]) => ({
        date: new Date(date).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' }),
        records: count,
      }))
    setTrendData(trendChartData)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Records', value: records.length, icon: '📊', color: 'blue' },
          { label: 'Pass Rate', value: `${records.length > 0 ? Math.round((passFailData[0]?.value || 0) / records.length * 100) : 0}%`, icon: '✓', color: 'green' },
          { label: 'Categories', value: categoryData.length, icon: '📁', color: 'purple' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className={`text-3xl font-bold mt-2 text-${stat.color}-600`}>{stat.value}</p>
              </div>
              <div className="text-4xl opacity-20">{stat.icon}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-4">Records by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#2563EB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">No data available</p>
          )}
        </motion.div>

        {/* Pass/Fail Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-4">Pass/Fail Distribution</h3>
          {passFailData.length > 0 && (passFailData[0].value + passFailData[1].value) > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={passFailData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {passFailData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">No data available</p>
          )}
        </motion.div>
      </div>

      {/* Trend Line Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
      >
        <h3 className="text-lg font-bold text-gray-900 mb-4">QC Records Trend (Last 7 Days)</h3>
        {trendData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="records"
                stroke="#2563EB"
                strokeWidth={2}
                dot={{ fill: '#2563EB', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-8">No data available</p>
        )}
      </motion.div>

      {/* Summary Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
      >
        <h3 className="text-lg font-bold text-gray-900 mb-4">Category Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-900">Total Records</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-900">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map((cat, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{cat.name}</td>
                  <td className="text-center py-3 px-4 text-gray-600">{cat.count}</td>
                  <td className="text-center py-3 px-4 text-gray-600">
                    {records.length > 0 ? Math.round((cat.count / records.length) * 100) : 0}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

