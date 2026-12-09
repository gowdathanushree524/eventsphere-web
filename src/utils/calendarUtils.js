export function downloadIcsFile(event) {
  const content = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${event.title}
DTSTART:${(event.date || '').replaceAll('-', '')}T${(event.startTime || '00:00').replace(':', '')}00
LOCATION:${event.venue || ''}
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([content], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'event.ics';
  link.click();
  URL.revokeObjectURL(url);
}