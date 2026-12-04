import Studio from "../../../features/studio/Studio";
import { metadataFor } from "../../../config/site";

export const metadata = metadataFor("inHouseServices");

export default function InHouseServicesPage() {
  return <Studio page="inHouseServices" />;
}
