const category_service = require("../services/product.service");

exports.create = (req, res, next) => {
  category_service
    .create(req.body)
    .then((response) =>
      res.status(200).send({ // res. is http call response
        message: typeof response === "string" ? "Error" : "Success",
        data: response,
      })
    )
    .catch(next);   // that is the calling another middleware function that is the available 
};
exports.fetchAll = (req, res, next) => {
  category_service
    .fetchAll()
    .then((response) =>
      res.status(200).send({
        message: typeof response === "string" ? "Error" : "Success",
        data: response,
      })
    )
    .catch(next);
};
exports.findOne = (req, res, next) => {
  category_service.findOne(req.params.id, (error, response) => {
    if (error) {
      return next(error);
    } else {
      return res.status(200).send({
        message: typeof response === "string" ? "Error" : "Success",
        data: response,
      });
    }
  });
};
exports.update = (req, res, next) => {
  category_service
    .update(req.params.id, req.body)
    .then((response) =>
      res.status(200).send({
        message: typeof response === "string" ? "Error" : "Success",
        data: response,
      })
    )
    .catch(next);
};
exports.delete = (req, res, next) => {
  category_service
    .deleteproduct(req.params.id)
    .then((response) =>
      res.status(200).send({ message: "Success", data: response })
    )
    .catch(next);
};
