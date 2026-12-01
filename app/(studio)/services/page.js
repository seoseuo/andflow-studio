import Studio from '../../../features/studio/Studio';
import { metadataFor } from '../../../config/site';

export const metadata = metadataFor('services');

export default function ServicesPage() {
  return <Studio page="services" />;
}
