import Studio from '../../../features/studio/Studio';
import { metadataFor } from '../../../config/site';

export const metadata = metadataFor('contact');

export default function ContactPage() {
  return <Studio page="contact" />;
}
