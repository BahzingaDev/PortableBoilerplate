import { DateRangePicker } from './DateRangePicker';
import { DateTimePicker } from './DateTimePicker';

export function DateTimeDemo() {
  return (
    <section className="component-demo" aria-labelledby="datetime-demo-title">
      <h2 id="datetime-demo-title">Date / time pickers</h2>
      <div className="datetime-demo-grid">
        <DateTimePicker label="Appointment date" type="date" hint="Choose a calendar date." />
        <DateTimePicker label="Appointment time" type="time" step={900} hint="15-minute intervals." />
        <DateTimePicker label="Publish at" type="datetime-local" />
      </div>
      <DateRangePicker />
    </section>
  );
}
