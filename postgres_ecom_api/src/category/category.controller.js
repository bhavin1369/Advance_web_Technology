const categoryService = require('./category.service')

const getAll = async (req, res) => {
    const items =  await categoryService.fetchAll()
    res.json(items)
}

const addCat = async (req, res) => {
    const items  = await categoryService.addCat(req.body.name, req.body.desc)
    res.status(201).json(items);
}

module.exports = {  
    getAll,
    addCat
}