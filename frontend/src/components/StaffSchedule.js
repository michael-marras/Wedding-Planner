import { DayPilot, DayPilotScheduler } from "@daypilot/daypilot-lite-react";

export default function StaffSchedule({staff, shifts, onTimeRangeSelected }) {
    return (
        <DayPilotScheduler
        startDate="2026-12-12"
        days={1}
        scale="Hour"
        timeHeaders={[{ groupBy: "Day" }, { groupBy: "Hour" }]}
        resources={staff}
        events={shifts}
        onTimeRangeSelected={onTimeRangeSelected}
      />
    )
}