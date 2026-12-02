import { invitationFor, invitationLabel } from './invitation-plan.js';

export { invitationLabel };

export function guestsForInvitation(guests) {
  const invitation = document.getElementById('guest-invitation').value;
  return invitation === 'all' ? guests : guests.filter(guest => invitationFor(guest) === invitation);
}

export function visibleGuests(guests, isAwaitingRooms) {
  const search = document.getElementById('guest-search').value.toLowerCase().trim();
  const attendance = document.getElementById('guest-filter').value;
  return guestsForInvitation(guests).filter(guest => {
    const nameAndPhone = [guest.name, guest.phone, guest.plusOneName].join(' ').toLowerCase();
    if (!nameAndPhone.includes(search)) return false;
    if (attendance === 'unassigned') return isAwaitingRooms(guest);
    return attendance === 'all' || attendance === guest.attending;
  });
}
