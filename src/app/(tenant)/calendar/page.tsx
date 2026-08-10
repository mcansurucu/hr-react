import {
  getCalendarJobs,
  getCalendarParticipants,
  getCalendarSlots,
  CalendarScreen,
} from "@/features/calendar";

export default async function TakvimPage() {
  const [participants, jobs, slots] = await Promise.all([
    getCalendarParticipants(),
    getCalendarJobs(),
    getCalendarSlots(),
  ]);

  return (
    <CalendarScreen
      participants={participants}
      jobs={jobs}
      initialSlots={slots}
    />
  );
}
