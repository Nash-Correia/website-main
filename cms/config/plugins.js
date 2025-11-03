module.exports = ({ env }) => {
  const s3Config = {
    provider: 'aws-s3',
    providerOptions: {
      accessKeyId: env('AWS_ACCESS_KEY_ID'),
      secretAccessKey: env('AWS_ACCESS_SECRET'),
      region: env('AWS_REGION'),
      params: {
        Bucket: env('AWS_BUCKET'),
      },
    },
  }
  return {
    upload: env('NODE_ENV') === 'production' ? s3Config : 'local',
    graphql: {
      endpoint: '/graphql',
      apolloServer: {
        tracing: false,
      },
      shadowCRUD: true,
      playgroundAlways: true,
      depthLimit: 7,
      amountLimit: 100,
    },
  }
}
