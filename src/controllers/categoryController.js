const prisma = require('../utils/prismaClient')

exports.getAll = async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({ include: { stories: true } })
    res.json({ success: true, data: categories })
  } catch (err) { next(err) }
}

exports.create = async (req, res, next) => {
  try {
    const { name, description } = req.body
    const cat = await prisma.category.create({ data: { name, description } })
    res.status(201).json({ success: true, data: cat })
  } catch (err) { next(err) }
}

exports.update = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const { name, description } = req.body
    const cat = await prisma.category.update({ where: { id }, data: { name, description } })
    res.json({ success: true, data: cat })
  } catch (err) { next(err) }
}

exports.remove = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    await prisma.story.deleteMany({ where: { categoryId: id } })
    await prisma.category.delete({ where: { id } })
    res.json({ success: true, message: 'Category deleted' })
  } catch (err) { next(err) }
}
