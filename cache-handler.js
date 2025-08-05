module.exports = class CacheHandler {
    constructor(options) {
        this.options = options
    }

    async get(key) {
        console.info('CACHE HANDLER', key);
        return null
    }

    async set(key, data, ctx) {
        console.info('CACHE HANDLER', key, data, ctx);
    }
}
