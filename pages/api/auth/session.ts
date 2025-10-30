import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/db' // ⬅️ ganti: jangan import @prisma/client langsung

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Simulasi session sederhana: baca cookie "userId"
  const userId = req.cookies.userId

  if (!userId) return res.status(401).json({ user: null })

  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(userId) },
      select: { id: true, name: true, email: true },
    })
    if (!user) return res.status(401).json({ user: null })
    return res.status(200).json({ user })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
