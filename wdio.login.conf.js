const baseConfig = require('./wdio.conf')

exports.config = {
    ...baseConfig.config,
    specs: [
        './features/login.feature'
    ]
}
