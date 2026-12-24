import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/shared/Button";

export default function NotFound() {
  return (
    <>
      <PageHeader title="This page isn’t" accent="in the system." lede="The page you were looking for doesn’t exist, or has moved." />
      <div className="wrap flex flex-wrap gap-3 pb-32">
        <Button href="/">Back to home</Button>
        <Button href="/services" variant="dark">What we build</Button>
      </div>
    </>
  );
}
