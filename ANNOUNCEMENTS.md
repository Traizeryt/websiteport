# Posting Announcements

The announcement card sits under the Whiplash card on the site. It shows **only the newest announcement**, who posted it (with their GitHub profile picture) and how long ago it was posted ("5m ago", "2h ago", "3d ago").

All announcements live in `announcements.js`, newest first. Older ones stay there as history but aren't shown.

## Who can post

| Type this as `<who>` | Shows as   | Picture from              |
| -------------------- | ---------- | ------------------------- |
| `tlafinas`           | tlafinas   | github.com/tlafinas       |
| `traizeryt`          | Traizeryt  | github.com/Traizeryt      |

To add someone or change a name or role, edit `AUTHORS` at the top of `tools/announce.js`.

## Option A: with the script (Node or Bun)

1. **Get the latest files from GitHub first** (`git pull`, or download the repo again). Otherwise you'll upload old copies and undo other people's changes.
2. In the project folder, run:

   ```
   node tools/announce.js traizeryt "New builds tested tonight, check The Race!"
   ```

   With Bun: `bun tools/announce.js traizeryt "..."`.
   For a longer message with line breaks, put it in a text file and run
   `node tools/announce.js traizeryt --file message.txt`.
   Add `--dry-run` to preview without saving.
3. Publish **only `announcements.js`**: commit and push it, or upload just that one file on GitHub ("Add file" → "Upload files"). Vercel updates the site within a minute or two.

## Option B: on github.com, no install

1. Open `announcements.js` in the repo on GitHub and click the pencil (Edit).
2. Copy this block and paste it right after the line `"posts": [`:

   ```
       {
         "author": "Traizeryt",
         "avatar": "https://github.com/Traizeryt.png?size=88",
         "role": "Owner",
         "time": "2026-12-01T18:00:00Z",
         "text": "Your announcement here."
       },
   ```

3. Change `time` to now in UTC (format `YYYY-MM-DDTHH:MM:00Z`; UTC is Romanian time minus 2 hours in winter) and `text` to your message. Keep the quotes; use `\n` for a new line and `\"` for a quote inside the text.
4. Click "Commit changes".

## Notes

- Text is shown as plain text (HTML is not run). Links starting with `http://` or `https://` become clickable.
- Keep it under 1000 characters.
- To take an announcement down, delete its block from `announcements.js`; the next one in the list shows instead. If the list is empty, the card is hidden.
