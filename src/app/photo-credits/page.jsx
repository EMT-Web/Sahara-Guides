import Link from 'next/link'
import ProsePage from '@/components/ProsePage'
import { buildMetadata } from '@/lib/seo'
import { images } from '@/data/images'

export const metadata = buildMetadata({
  title: 'Photo credits',
  description: 'Where the photographs on Sahara Guides come from: our own photo library and openly licensed images from Wikimedia Commons, with authors and licences.',
  path: '/photo-credits',
})

export default function PhotoCreditsPage() {
  const licensed = Object.entries(images).filter(([, i]) => i.license)
  return (
    <ProsePage
      eyebrow="Our standards"
      title="Photo credits"
      intro="Most photographs on Sahara Guides come from our own library, taken on trips in southern Morocco. Where we use someone else's photograph, it is openly licensed and credited here and in its caption."
      path="/photo-credits"
      updated="2026-12-02"
    >
      <h2>Our own photographs</h2>
      <p>
        Photographs without a credit line were taken for Sahara Guides in Morocco. Please <Link href="/contact">contact us</Link> before reusing them.
      </p>
      <h2>Openly licensed photographs</h2>
      <p>These images are used under the licences shown. We resize and compress photos for the web and do not otherwise alter them.</p>
      <ul>
        {licensed.map(([key, i]) => (
          <li key={key}>
            <strong>{i.caption}</strong> Photo by {i.license.author}, via{' '}
            <a href={i.license.source} rel="noopener">Wikimedia Commons</a>, licensed under{' '}
            <a href={i.license.url} rel="license noopener">{i.license.name}</a>.{i.license.changes ? ` ${i.license.changes}` : ''}
          </li>
        ))}
      </ul>
      <h2>Spotted a problem?</h2>
      <p>
        If you believe an image is credited incorrectly or used without permission, please <Link href="/contact?topic=Correction">tell us</Link> and we will fix it quickly.
      </p>
    </ProsePage>
  )
}
