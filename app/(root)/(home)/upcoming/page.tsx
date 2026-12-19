import { CallList } from "@/components/call-list";
import { PageHeader } from "@/components/page-header";

const UpcomingPage = () => {
  return (
    <section className="flex size-full flex-col gap-8">
      <PageHeader
        title="Upcoming meetings"
        description="Scheduled meetings you're part of."
      />

      <CallList type="upcoming" />
    </section>
  );
};

export default UpcomingPage;
