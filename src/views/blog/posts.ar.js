/*
 * Arabic versions of the blog posts, keyed by the post's slug (see
 * posts.en.js). Only the text is translated; the date, image, category
 * and audio always come from the English post.
 *
 *   export const POSTS_AR = {
 *     'introduction-to-physical-wellness': {
 *       title: 'مقدّمة إلى العافية الجسدية',
 *       excerpt: '…',
 *       body: [
 *         { type: 'h2', text: 'التعريف والتركيز الموسّع' },
 *         { type: 'p', text: '…' },
 *         { type: 'list', ordered: true, items: ['…', '…'] },
 *       ],
 *     },
 *   }
 *
 * Give all three fields for a post: posts.js treats a post as
 * translated only when it has an Arabic `body`. A post that isn't here
 * shows in English on the Arabic pages (marked lang="en" dir="ltr").
 */

import a from './posts.ar.a.js'
import b from './posts.ar.b.js'
import c from './posts.ar.c.js'

// split in three files only to keep each a manageable size
export const POSTS_AR = { ...a, ...b, ...c }
