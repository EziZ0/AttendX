import type { DemoOption } from './ui/DemoBar';

const o = <T extends string>(id: T, caption: string): DemoOption<T> => ({ id, caption });

// Page-level states used by dashboards and list screens.
export const VIEW_STATES = [o('default', 'Default'), o('loading', 'Loading'), o('empty', 'Empty'), o('error', 'Error')];

export const SIGN_IN_STATES = [
    o('empty', 'Empty'), o('filled', 'Filled'), o('errors', 'Field errors'), o('wrong', 'Wrong credentials'),
    o('locked', 'Account locked'), o('submitting', 'Submitting'), o('server', 'Server error'),
];
export const FORGOT_STATES = [o('empty', 'Empty'), o('filled', 'Filled'), o('error', 'Invalid email'), o('sending', 'Sending'), o('sent', 'Link sent'), o('server', 'Server error')];
export const RESET_STATES = [o('empty', 'Empty'), o('weak', 'Weak password'), o('mismatch', 'Mismatch'), o('saving', 'Saving'), o('success', 'Success'), o('expired', 'Link expired')];
export const SSO_STATES = [o('redirecting', 'Redirecting'), o('failed', 'Failed'), o('denied', 'No access')];

export const HOST_STATES = VIEW_STATES;
export const EMPLOYEE_STATES = VIEW_STATES;

export const MEETING_LIST_STATES = [o('default', 'Default'), o('loading', 'Loading'), o('empty', 'No meetings'), o('noresults', 'No results'), o('error', 'Error')];
export const MEETING_FORM_STATES = [
    o('empty', 'Empty'), o('filled', 'Filled'), o('errors', 'Validation errors'), o('conflict', 'Room conflict'),
    o('saving', 'Saving'), o('saved', 'Saved'), o('error', 'Server error'),
];
export const MEETING_DETAIL_STATES = [o('default', 'Default'), o('loading', 'Loading'), o('notfound', 'Not found'), o('cancel', 'Cancel dialog'), o('cancelled', 'Cancelled')];

export const ROOM_LIST_STATES = [o('default', 'Default'), o('loading', 'Loading'), o('empty', 'No rooms'), o('noresults', 'No results'), o('error', 'Error')];
export const ROOM_FORM_STATES = [
    o('empty', 'Empty'), o('filled', 'Filled'), o('errors', 'Validation errors'), o('duplicate', 'Duplicate name'),
    o('saving', 'Saving'), o('saved', 'Saved'), o('error', 'Server error'), o('delete', 'Delete dialog'), o('blocked', 'Delete blocked'),
];

export const PARTICIPANT_STATES = [
    o('default', 'Default'), o('loading', 'Loading'), o('empty', 'Empty'), o('noresults', 'No results'), o('error', 'Error'), o('selected', 'Rows selected'),
    o('invite', 'Invite dialog'), o('invite-errors', 'Invite: invalid emails'), o('invite-sending', 'Invite: sending'),
    o('invite-partial', 'Invite: partial failure'), o('invite-done', 'Invite: sent'),
];

export interface ScreenEntry {
    area: string;
    title: string;
    description: string;
    path: string;
    states: DemoOption<string>[];
}

export const screens: ScreenEntry[] = [
    { area: 'Authentication', title: 'Sign in', description: 'Email and password, SSO option, lockout and server errors', path: '/auth/sign-in', states: SIGN_IN_STATES },
    { area: 'Authentication', title: 'Forgot password', description: 'Request a reset link', path: '/auth/forgot', states: FORGOT_STATES },
    { area: 'Authentication', title: 'Reset password', description: 'Choose a new password, expired link', path: '/auth/reset', states: RESET_STATES },
    { area: 'Authentication', title: 'SSO redirect', description: 'Hand-off to EPAM SSO', path: '/auth/sso', states: SSO_STATES },
    { area: 'Host', title: 'Host dashboard', description: 'Today at a glance: meetings, rooms, requests', path: '/host', states: HOST_STATES },
    { area: 'Employee', title: 'Employee dashboard', description: 'My day, invitations, quick room finder', path: '/employee', states: EMPLOYEE_STATES },
    { area: 'Meetings', title: 'Meeting list', description: 'Search, filter, sort and select meetings', path: '/meetings', states: MEETING_LIST_STATES },
    { area: 'Meetings', title: 'New meeting', description: 'Full create form with validation and conflicts', path: '/meetings/new', states: MEETING_FORM_STATES },
    { area: 'Meetings', title: 'Edit meeting', description: 'Same form, edit mode', path: '/meetings/102/edit', states: MEETING_FORM_STATES },
    { area: 'Meetings', title: 'Meeting details', description: 'Summary, participants, cancel flow', path: '/meetings/102', states: MEETING_DETAIL_STATES },
    { area: 'Meeting rooms', title: 'Room list', description: 'Room cards and availability timeline', path: '/rooms', states: ROOM_LIST_STATES },
    { area: 'Meeting rooms', title: 'Room availability', description: 'Today\'s bookings per room on a timeline', path: '/rooms?tab=availability', states: ROOM_LIST_STATES },
    { area: 'Meeting rooms', title: 'New room', description: 'Create room with capacity and equipment', path: '/rooms/new', states: ROOM_FORM_STATES },
    { area: 'Meeting rooms', title: 'Edit room', description: 'Same form, edit and delete', path: '/rooms/3/edit', states: ROOM_FORM_STATES },
    { area: 'Participants', title: 'Participant list', description: 'Table, bulk actions, invite dialog', path: '/participants', states: PARTICIPANT_STATES },
];
