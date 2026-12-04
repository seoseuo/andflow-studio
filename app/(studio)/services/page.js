import Studio from "../../../features/studio/Studio";
import { metadataFor } from "../../../config/site";

export const metadata = metadataFor("customWorks");

export default function CustomWorksPage() {
  return <Studio page="customWorks" />;
}
