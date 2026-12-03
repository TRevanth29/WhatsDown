# WhatsDown
WhatsDown is a college parody of WhatsApp. Two tabs in the same browser share a room code. No accounts, no profile pictures, and no need to decide whether that photo from 2019 still looks like you.

## Run the jury demo

Run `npm ci` once, then `npm run dev`. Use the localhost address printed by Vite so browser encryption is available.

1. Select **Open chat** on the landing page. In the new tab, select **Create room**.
2. Select **Open chat** again from the landing page in the same browser profile. Enter the room code and select **Join room**.
3. Wait for both tabs to say **Other tab connected.** Send a message in each direction.
4. Reload or close one tab. Its copy of the transcript disappears. The other tab keeps its own copy until it leaves the room or closes.
