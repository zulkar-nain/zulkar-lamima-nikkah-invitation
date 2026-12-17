# Zulkar & Lamima's Nikah Invitation

A static invitation ready to publish on GitHub Pages. No build step is required.

## Publish

1. Push these files to the `main` branch of a GitHub repository.
2. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
3. Open the published GitHub Pages URL once deployment completes. The relative asset paths also work under a repository subpath or a custom domain.

## Sharing image

Add an image such as `images/og-image.jpg` to the repository, then replace the placeholder `og:image` in `index.html` with its **absolute public URL** (for example, `https://username.github.io/repo-name/images/og-image.jpg`). Social platforms require a publicly accessible image and may cache previews.

## Calendar

The Google Calendar event starts at 12:30 PM on December 25, 2026 in Dhaka (UTC+06:00). It is set to end at 1:30 PM as a placeholder; update the calendar link if a different end time is needed.

## Downloadable card

The **Download card** button saves the pre-rendered `invitation-card.png` image. If the invitation details change, update the image to match.

Google Fonts load from an external service; the invitation text and functionality do not require a build tool.