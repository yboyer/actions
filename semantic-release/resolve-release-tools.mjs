import { registerHooks } from 'node:module'

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      // Keep local packages first. Resolve missing bare imports from the release tools.
      if (
        error.code !== 'ERR_MODULE_NOT_FOUND' ||
        /^(?:[./#]|[a-z][a-z+.-]*:)/i.test(specifier)
      ) {
        throw error
      }

      return nextResolve(specifier, { ...context, parentURL: import.meta.url })
    }
  },
})
