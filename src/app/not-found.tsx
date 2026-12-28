import { Button } from "@/components/shared/Button";
import { PageHeader } from "@/components/shared/PageHeader";

export default function NotFound() {
  return (
    <div className="pb-32">
      <PageHeader title="Not here." lede="This page doesn’t exist, or it has moved.">
        <div className="mt-8 flex flex-wrap gap-2">
          <Button href="/">Back to home</Button>
          <Button href="/work" variant="line">See our work</Button>
        </div>
      </PageHeader>
    </div>
  );
}
