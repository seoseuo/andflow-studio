import Studio from '../../../features/studio/Studio';
import { metadataFor } from '../../../config/site';

export const metadata = metadataFor('products');

export default function ProductsPage() {
  return <Studio page="products" />;
}
