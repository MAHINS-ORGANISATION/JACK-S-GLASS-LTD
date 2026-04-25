# Jack's Glass - Permissions Used

## Runtime Permissions

Jack's Glass is configured to use **no runtime permissions**.

## Android Configuration

In `app.json`, Android permissions are explicitly set to:

`"permissions": []`

## Operational Meaning

- No camera permission.
- No microphone permission.
- No location permission.
- No contacts permission.
- No storage/media permission prompts for normal app use.

## Notes

If the user shares a generated PDF, that action uses the platform share flow and is user-initiated.
