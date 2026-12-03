import { siteConfig } from '@/lib/site-config'
import { courseConfig } from '@/lib/course-config'

/** Who runs the site. Shown on legal pages (EU e-commerce and consumer law require it). */
export function BusinessDetails() {
  const { legal } = siteConfig
  return (
    <ul>
      <li><strong>Business:</strong> {legal.operator}, {legal.businessType} in {legal.country}, trading as {legal.tradingName}</li>
      {legal.address && <li><strong>Address:</strong> {legal.address}</li>}
      {legal.taxId && <li><strong>NIF / VAT number:</strong> {legal.taxId}</li>}
      {legal.phone && <li><strong>Phone:</strong> {legal.phone}</li>}
      <li><strong>Email:</strong> <a href={`mailto:${courseConfig.contactEmail}`}>{courseConfig.contactEmail}</a></li>
    </ul>
  )
}
