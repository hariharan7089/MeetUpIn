import { CallList } from "@/components/call-list";
import { PageHeader } from "@/components/page-header";

const RecordingsPage = () => {
  return (
    <section className="flex size-full flex-col gap-8">
      <PageHeader
        title="Recordings"
        description="Watch or share your recorded meetings."
      />

      <CallList type="recordings" />
    </section>
  );
};

export default RecordingsPage;
