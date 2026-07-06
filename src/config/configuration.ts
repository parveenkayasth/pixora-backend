export default () => ({
    app: {
      name: process.env.APP_NAME,
      version: process.env.APP_VERSION,
      environment: process.env.NODE_ENV,
      port: Number(process.env.PORT),
    },
  
    database: {
      uri: process.env.MONGODB_URI,
    },
  
    jwt: {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  
    aws: {
      region: process.env.AWS_REGION,
      bucket: process.env.AWS_BUCKET,
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });