import { CallList } from "@/components/call-list";
import { PageHeader } from "@/components/page-header";

const PreviousPage = () => {
  return (
    <section className="flex size-full flex-col gap-8">
      <PageHeader
        title="Previous meetings"
        description="Meetings you've hosted or joined."
      />

      <CallList type="ended" />
    </section>
  );
};

export default PreviousPage;
