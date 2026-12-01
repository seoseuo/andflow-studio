import Studio from '../../../features/studio/Studio';
import { metadataFor } from '../../../config/site';

export const metadata = metadataFor('home');

export default function AboutPage() {
  return <Studio page="home" />;
}
