import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/db'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const users = await prisma.user.findMany()
      return res.status(200).json(users)
    }

    if (req.method === 'POST') {
      const { name, email, password } = req.body
      if (!email) return res.status(400).json({ message: 'Email required' })

      const newUser = await prisma.user.create({
        data: { name, email, password },
      })
      return res.status(201).json(newUser)
    }

    res.status(405).json({ message: 'Method Not Allowed' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}
