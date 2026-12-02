import { siteMarkup } from '../components/siteMarkup';
import SiteScript from '../components/SiteScript';

export default function Home() {
  return (
    <>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: siteMarkup }} />
      <SiteScript />
    </>
  );
}
