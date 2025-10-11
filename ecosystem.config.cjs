module.exports = {
  apps: [
    {
      name: 'ResumeCV',
      port: '3010',
      exec_mode: 'fork',
      instances: 1,
      script: '.output/server/index.mjs',
    },
  ],
}
