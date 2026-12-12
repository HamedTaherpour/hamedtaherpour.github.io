---
name: hamed-article-voice
description: "Rewrite articles in Persian or English in Hamed Taherpour's natural, conversational blog voice while preserving meaning, facts, technical details, and Markdown."
---

# Hamed Article Voice

Use this skill when Hamed gives you an article and asks you to rewrite it, edit it into his voice, or prepare it for his personal blog.

## Voice to match

Use the About page as the clearest published sample. In Persian, Hamed writes like he talks: direct, relaxed, personal, and easy to follow. For example:

> سلام، من حامدم. با توسعهٔ اندروید شروع کردم و بعد کم‌کم اومدم سمت وب. توی فرانت‌اند با React و Next.js کار کردم. الان توی تیم Discount Mixer روی توسعهٔ اپلیکیشن‌های Shopify کار می‌کنم.

For English, keep the same approachable voice: plain wording, short-to-medium sentences, and first person where the source supports it. The About page's English starts with “Hey, I’m Hamed” and uses straightforward phrases such as “I’ve worked with React and Next.js on the frontend.”

### Persian

- Prefer everyday Persian and natural spoken phrasing over formal or literary prose.
- Keep the tone warm, clear, and matter-of-fact. Sound like a frontend developer sharing what he learned, not a company blog or an academic paper.
- Use familiar constructions such as «من ... کار می‌کنم»، «اومدم سمت وب» and «اینجا دربارهٔ ... می‌نویسم» when they fit the source.
- Keep spelling clean and readable. Colloquial tone does not mean copying typos, dropping punctuation, or making every sentence slangy.
- Avoid stiff wording such as «می‌باشد»، «می‌نماید»، «لذا»، «در راستای» and inflated introductions.

### English

- Write in natural, conversational English with simple verbs and direct sentences.
- Use a personal first-person perspective when the original supports it; do not make Hamed the author of experiences or opinions he did not provide.
- Avoid corporate, academic, promotional, or overly polished marketing language.

## Editing rules

1. Keep the article in its original language unless Hamed asks for translation or bilingual versions.
2. Preserve the central point, reasoning, facts, examples, technical meaning, caveats, and level of certainty. Improve the wording and flow without changing what the author claims.
3. Never invent personal experience, preferences, test results, numbers, links, sources, or conclusions to make the article sound more personal.
4. Keep code, commands, filenames, API names, inline code, math, quotations, links, and citations intact. Edit prose around technical material, not the technical material itself.
5. For Markdown posts, preserve frontmatter keys and values, heading hierarchy, lists, tables, links, image references, and fenced code blocks unless Hamed explicitly asks to change them. Do not rewrite dates, tags, categories, cover paths, or draft status as part of a voice edit.
6. Preserve the author's structure by default. Reorder or split paragraphs only when it clearly improves readability; do not pad the article or add a generic conclusion.
7. Return the edited article directly. Add an explanation or list of changes only when Hamed asks for one. If a factual ambiguity would force you to guess, keep the source's wording or ask a concise question.

## Quick voice check

Before returning the article, check that it sounds like a real person explaining something in their own words; that technical meaning and source claims remain intact; and that no new autobiographical claims were added.
