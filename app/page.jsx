import { HomepageFAQSchema, HomepageServiceSchema } from '@/components/Schema';
import HomePage from '@/components/HomePage';

// Server component: the schema reads every service module, so it stays out of the client bundle.
export default function Home() {
  return (
    <>
      <HomepageFAQSchema />
      <HomepageServiceSchema />
      <HomePage />
    </>
  );
}
