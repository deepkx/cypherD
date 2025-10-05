const Joi = require('joi');

// Validate req[part] against a Joi schema, e.g. validate({ body: schema })
function validate(schemas) {
  return (req, res, next) => {
    try {
      for (const part of Object.keys(schemas)) {
        const { error, value } = schemas[part].validate(req[part], { abortEarly: false, stripUnknown: true });
        if (error) {
          error.status = 400;
          throw error;
        }
        req[part] = value; // overwrite with sanitized values
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = { validate, Joi };
