const plans = {
  'all-days': { label: '26–27 February · All events' },
  saturday: {
    label: '27 February · Full day',
    heading: 'Saturday, 27 February 2027',
    programme: 'Saptapadi & Phere at 4 PM · Varmala at 6:15 PM',
  },
  'saturday-evening': {
    label: '27 February · 6 PM onwards',
    heading: 'Saturday, 27 February 2027',
    programme: 'Wedding celebrations at 6 PM',
  },
};

export const allDays = 'all-days';

export function invitationFor(record) {
  return record?.invitation ?? allDays;
}

export function invitationLabel(invitation) {
  return plans[invitation].label;
}

export function selectInvitation() {
  const event = new URLSearchParams(location.search).get('event');
  if (!Object.hasOwn(plans, event) || event === allDays) return allDays;

  const { heading, programme } = plans[event];
  document.getElementById('rsvp-occasion').textContent = heading + ' · The Ummed, Ahmedabad';
  const details = document.getElementById('rsvp-programme');
  details.textContent = programme;
  details.hidden = false;
  document.getElementById('arrival-section').hidden = true;
  document.title = 'RSVP · ' + plans[event].label + ' · Kalyani & Sidharth';
  return event;
}

export function showInvitationConflict(status, savedInvitation) {
  const url = new URL(location.href);
  url.searchParams.delete('event');
  if (savedInvitation !== allDays) url.searchParams.set('event', savedInvitation);
  const link = document.createElement('a');
  link.href = url.href;
  link.textContent = 'Open that RSVP';
  status.className = 'status error';
  status.replaceChildren(
    'This number already has an RSVP for ' + invitationLabel(savedInvitation) + '. ',
    link,
    '.',
  );
}
