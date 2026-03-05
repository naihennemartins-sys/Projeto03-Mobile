const baseConfig = require('./wdio.conf')

exports.config = {
    ...baseConfig.config,
    specs: [
        './features/fluxo_completo.feature'
    ]
}
