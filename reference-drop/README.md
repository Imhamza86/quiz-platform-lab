# Temporary Reference Drop Zone

This folder is only an intake area for the supplied reference HTML.

## Where to paste

Open **[PASTE_REFERENCE_HTML_HERE.html](PASTE_REFERENCE_HTML_HERE.html)**, choose Edit, select all placeholder content, and replace it with the complete HTML source. Commit the change.

If the source is too large for GitHub's mobile editor, use **Add file → Upload files** and upload the original `.html` file into this folder instead. Keep the original filename if you upload a separate file.

## What to include

- The complete HTML document, from doctype (if present) through the closing HTML tag.
- Any inline CSS and JavaScript already contained in the document.
- If the page depends on separate local CSS, JS, images, fonts or other assets, include those files too and preserve their relative folder paths. Tell the reviewer which external resources are required.

## Before committing

- Remove any API keys, access tokens, passwords, private URLs or personal information.
- Do not include private user data or credentials.
- Only submit material you are permitted to share.

## Lifecycle

This folder is temporary. Once the reference teardown is complete and the findings have been retained under `research/` and `planning/`, the entire `reference-drop/` directory will be deleted in a cleanup commit.
