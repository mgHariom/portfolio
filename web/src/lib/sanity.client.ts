import {createClient} from '@sanity/client'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'q9upelo4'
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'

/**
 * Public read-only Sanity CDN client.
 * Zero API tokens are ever bundled into the browser build.
 */
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: '2025-05-01',
  useCdn: true,
})
