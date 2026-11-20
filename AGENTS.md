<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Images live in src/assets/imagenes/ and are looked up by fixed filename (without extension) via src/lib/imagenes.ts; missing files render a labelled placeholder. Why: the owner uploads photos over time by filename.
- Editable content lives in data files (src/lib/fotos.ts, src/lib/faq.ts, src/lib/blog.ts + src/content/blog/*). Why: adding content must not touch layout.
- FAQ inline links are declared alongside answer text in the FAQ data and rendered with TanStack Link. Why: editable copy stays separate from layout and internal navigation stays router-aware.
- Contact form submissions are validated with zod on the client (accesoSchema in src/lib/contacto.ts) and kept in the browser via guardarAcceso before navigating to /presupuesto; the budget result is sent to MailerLite by a server function. Why: no email sender is configured yet.
- Budget calculations are pure browser-safe functions in src/lib/presupuesto.ts with integer-scaled multipliers and a discriminated result; the existing summary consumes them. Why: keep calculation rules independently testable without creating a separate results flow.
- Header navigation derives its active link from the router pathname through a shared pure matcher. Why: direct entry, anchors, reloads and browser history must agree across desktop and mobile.
