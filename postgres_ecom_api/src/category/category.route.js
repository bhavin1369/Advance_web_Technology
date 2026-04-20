const cat_controller = require('./category.controller')
const router  = require('express').Router();

router.get('/', cat_controller.getAll)
router.post('/', cat_controller.addCat)

module.exports = router;