# User Flows

## Create todo

1. Open app
2. See todo list (or empty state)
3. Add todo (title required)
4. Optionally set description, deadline, reminder, priority
5. Save
6. Todo appears in the list

## Complete todo

1. See todo in list
2. Mark complete
3. Todo shows completed state

## Edit todo

1. Open an existing todo
2. Change fields
3. Save
4. List updates

## Delete todo

1. Choose delete on a todo
2. Confirm
3. Todo is removed

## Reminder notification

1. Todo has a reminder datetime
2. User has granted notification permission
3. While the app is open and the reminder time is reached, a browser notification is shown
4. If permission is denied, show an in-app indicator only (no crash)

## Out of scope for Phase 1

- Reminders while the tab is closed
