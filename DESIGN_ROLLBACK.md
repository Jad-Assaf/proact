# Design refresh rollback

The original design is saved on the local Git branch `backup/design-before-refresh-20261006` at commit `934622d`.

The refresh is isolated in `app/modern.css`. The original `app/globals.css` and page content are unchanged.

## Restore the original look

Remove this line from `app/layout.js`:

```js
import "./modern.css";
```

Restart the preview server or rebuild the app. Keep the stylesheet if you want to re-enable the refresh later by restoring the import. This preserves all SEO and verification changes.

The backup branch is a local reference, not a deployment. Avoid resetting the whole repository when only the design needs to be rolled back.
