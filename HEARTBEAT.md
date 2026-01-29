# HEARTBEAT.md

## Model Reporting Rule
- Always prepend responses with the current model being used in the format: `[model] <your message>`.

## Claude Monitor Notifications
- Check `/home/ubuntu/clawd/data/claude-notify-queue.txt` for pending notifications
- If file exists and has content, send each line as a message to Derek, then clear the file
- This handles Claude availability alerts (token limits and refreshes)
