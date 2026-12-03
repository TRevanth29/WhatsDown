# WhatsDown design notes

WhatsDown uses a paper ticket to make the room code easy to spot. The landing page shows an example ticket next to the main heading. The chat page uses a maroon panel for the real code and room status.

## Palette

| Colour | Hex | Where it appears |
| --- | --- | --- |
| Rose | `#EED3CF` | Page background, example ticket, text on maroon panels |
| Maroon | `#74313A` | Main buttons, privacy section, room summary |
| Dark red | `#7E2430` | Accents, focus outlines, form errors |
| Ink | `#111827` | Main text |
| Slate | `#4B5563` | Hints and empty chat text |
| Charcoal | `#24242A` | Borders, dividers, ticket shadow |

Palette reference — *Frovia Berry Landing* by Aksonvady Phomhome on Neuform.

## Type and spacing

- Plus Jakarta Sans for headings, body text, and buttons. JetBrains Mono for room codes and ticket labels. Both fonts are loaded locally.
- Shared spacing starts at 8 px. The common gap is 16 px, panel padding is 24 px, and the largest vertical section spacing is 80 px. Controls use an 8 px corner radius and room panels use 16 px.

## Layout

- The landing page puts the heading and chat link beside the example ticket. Illustrations sit alongside the walkthrough and privacy notes.
- The chat page puts the join form beside the ticket. After joining, the conversation gets the wider column.
- At widths of 48 rem and below, the main columns stack in reading order.

The shared CSS custom properties are in `react/css/base.css`.
