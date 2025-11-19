import { Endpoint } from 'payload'

export const previewEndpoint: Endpoint = {
  path: '/preview',
  method: 'get',
  handler: async (req) => {
    const url = new URL(req.url || '')
    const slug = url.searchParams.get('slug')
    const locale = (url.searchParams.get('locale') as 'all' | 'en' | 'hi' | undefined) ?? 'en'
    const draft = url.searchParams.get('draft') === 'true'

    if (!slug) {
      return new Response(JSON.stringify({ error: 'Missing slug' }), {
        status: 400,
      })
    }

    // access payload through req.payload (v3)
    const payload = req.payload

    const page = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: slug,
        },
      },
      draft,
      locale,
    })

    if (!page?.docs?.[0]) {
      return new Response(JSON.stringify({ error: 'Page not found' }), {
        status: 404,
      })
    }

    return new Response(JSON.stringify({ page: page.docs[0] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  },
}
