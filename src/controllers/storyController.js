const prisma = require('../utils/prismaClient')
const fs = require('fs')
const path = require('path')

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query
    const skip = (Number(page)-1)*Number(limit)
    const stories = await prisma.story.findMany({
      include: { category: true },
      skip,
      take: Number(limit),
      orderBy: { createdAt: 'desc' }
    })
    res.json({ success: true, data: stories })
  } catch (err) { next(err) }
}

exports.getById = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const story = await prisma.story.findUnique({ where: { id }, include: { category: true } })
    if (!story) return res.status(404).json({ success: false, message: 'Not found' })
    res.json({ success: true, data: story })
  } catch (err) { next(err) }
}

exports.create = async (req, res, next) => {
  try {
    const { title, content, categoryId } = req.body
    const image = req.file ? req.file.path : null
    const story = await prisma.story.create({
      data: { title, content, image, categoryId: Number(categoryId) }
    })
    res.status(201).json({ success: true, data: story })
  } catch (err) { next(err) }
}

exports.update = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const { title, content, categoryId } = req.body
    const existing = await prisma.story.findUnique({ where: { id } })
    if (!existing) return res.status(404).json({ success: false, message: 'Not found' })
    // handle image replacement
    let image = existing.image
    if (req.file) {
      // delete old image
      if (image && fs.existsSync(image)) {
        fs.unlinkSync(image)
      }
      image = req.file.path
    }
    const updated = await prisma.story.update({
      where: { id },
      data: { title, content, image, categoryId: categoryId ? Number(categoryId) : existing.categoryId }
    })
    res.json({ success: true, data: updated })
  } catch (err) { next(err) }
}

exports.remove = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const existing = await prisma.story.findUnique({ where: { id } })
    if (!existing) return res.status(404).json({ success: false, message: 'Not found' })
    if (existing.image && fs.existsSync(existing.image)) {
      fs.unlinkSync(existing.image)
    }
    await prisma.story.delete({ where: { id } })
    res.json({ success: true, message: 'Deleted' })
  } catch (err) { next(err) }
}
