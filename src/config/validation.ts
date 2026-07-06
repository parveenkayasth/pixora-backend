import * as Joi from 'joi';

export default Joi.object({
  APP_NAME:Joi.string().required(),
  APP_VERSION: Joi.string().required(),
  NODE_ENV: Joi.string()
  .valid('development', 'production', 'test')
  .required(),

  PORT: Joi.number().required(),

  MONGODB_URI: Joi.string().required(),

  JWT_SECRET: Joi.string().required(),

  JWT_EXPIRES_IN: Joi.string().required(),

  AWS_REGION: Joi.string().required(),

  AWS_BUCKET: Joi.string().allow(''),

  AWS_ACCESS_KEY_ID: Joi.string().allow(''),

  AWS_SECRET_ACCESS_KEY: Joi.string().allow(''),
});