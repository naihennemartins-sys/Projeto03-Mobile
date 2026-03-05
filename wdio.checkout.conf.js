const baseConfig = require('./wdio.conf')

exports.config = {
    ...baseConfig.config,
    specs: [
        './features/checkout.feature'
    ]
}
