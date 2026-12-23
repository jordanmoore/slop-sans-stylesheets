# slop-sans-stylesheets

An unfinished prototype of a browser extension that shows every web page in [Slop Sans](https://github.com/context-dot-dev/slopsans), a font that underlines AI clichés.

**Status: paused.** [NousResearch/slop-sans-extension](https://github.com/NousResearch/slop-sans-extension) already does this for desktop Chrome, and does more. Use that one.

What is in `extension/` has never been loaded as an extension. Only its stylesheet was tried, by applying it to a test page in Chromium, where the underlines appeared. The toolbar icons are placeholders.

## Credits and licences

- [Slop Sans](https://github.com/context-dot-dev/slopsans) is by [Context.dev](https://www.context.dev), built with [DualDet-v3-9B](https://huggingface.co/ecogpt/dualdet-v3-9b) by [EcoGPT](https://ecogpt.com). This is a separate project.
- `extension/fonts/SlopSans.woff2` is copied unchanged from that repository at commit `5773ac5`. Its letter shapes come from [Inter](https://github.com/rsms/inter).
- The font keeps its own licences: the [SIL Open Font License](extension/fonts/OFL.txt) and the [EcoGPT attribution licence](extension/fonts/EcoGPT-LICENSE.txt).
