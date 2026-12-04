# lich-test-patient

A small Node app used to test Lich. Its dependencies are picked on purpose: some are dead, some are outdated, some are fine. Run `npm test` to see the app's own tests call them.

## Try Lich with this repo

1. Scan it with no sign-in: paste `https://github.com/Pratham2994/lich-test-patient` on [lich-teal.vercel.app](https://lich-teal.vercel.app). You see each kind of dead package: some to update, one to replace, one to remove, url-regex with a revival ready, and useragent that nobody has fixed yet.
2. Press **Use this template** above to copy this repo to your account. Sign in to Lich with GitHub and give the Lich Afterlife app access to your copy only.
3. Scan your copy from **Your repos**, open url-regex and open the pull request. The Lich check replays your copy's calls into url-regex on the old package and the fixed one. When it passes, merge. No Kiro needed.
4. With Kiro: revive useragent from its revive page, on your laptop (Kiro with the Lich Power) or in your GitHub Actions (`KIRO_API_KEY` secret).

The full steps are at [How it works](https://lich-teal.vercel.app/how-it-works#try-it).
