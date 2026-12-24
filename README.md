# 12 ICT VUE Christmas Memories

A responsive, static Christmas scrapbook for 12 ICT VUE. It includes a school-year timeline, separate Digital Poster Making Contest and TaskMate startup-and-hackathon highlights, award and student-work photos, a Live Photo gallery, a motivational message, a note of appreciation for Ma’am Irene De Guzman, and a closing message for the class.

## Run locally

Open `index.html` in a modern browser, or run `py -m http.server 8000` from the project folder and visit `http://localhost:8000`. The site uses only HTML, CSS, JavaScript, and local media files; there is no application backend or build step.

## Add photos and motion memories

1. Put optimized photos in `images/` and MP4 or WebM videos in `videos/`.
2. Add an item to the `memories` list near the top of `script.js`.

Photo example:

```js
{ image: "images/class-photo.jpg", caption: "A day together" }
```

MP4 example:

```js
{
  type: "video",
  src: "videos/live-memory.mp4",
  mimeType: "video/mp4",
  poster: "images/live-memory-still.jpg",
  caption: "A little moment in motion",
}
```

For WebM, use a `.webm` file and set `mimeType` to `"video/webm"`. Gallery videos are muted, loop, play inline, and start while visible; their poster image appears before playback. The lightbox can display both photos and motion memories.

The adviser section uses the supplied portrait at `images/adviser-irene.jpg`. The supplied Vue.js logo at `images/vue-logo.png` is used for the favicon and page branding.

## Music

The floating vinyl player generates a gentle, original winter instrumental with the Web Audio API; it does not download, redistribute, or stream a copyrighted recording. It attempts autoplay once when the page loads. Browsers may block sound until a user gesture; in that case, the “Open Our Memories” button starts it, with a Play control also available. The same audio context and playback position persist while visitors scroll between sections. Play/Pause, Mute/Unmute, and volume controls are included, and the vinyl rotates only while the generated soundtrack is playing. The browser may still require a user gesture, and reduced-motion settings disable the rotation.

The unrelated local upload `Bleachers - Isimo (Lyrics).mp3` is intentionally excluded from Git and is not used by the site.

## GitHub Pages

The included `.github/workflows/pages.yml` deploys the repository root to GitHub Pages whenever a commit is pushed to `main`. The existing repository is [perezgemark3-sudo/12-ict-vue-christmas-memories](https://github.com/perezgemark3-sudo/12-ict-vue-christmas-memories).

1. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source if it is not already selected.
2. From this project folder, commit and push changes to `main`:

   ```sh
   git add .
   git commit -m "Update Christmas memories site"
   git push origin main
   ```

3. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish. The site URL is `https://perezgemark3-sudo.github.io/12-ict-vue-christmas-memories/`.

All site styles, scripts, images, and videos use relative paths, so they work from a GitHub Pages project URL as well as when opened locally. Original camera uploads in the project root are excluded from Git; the browser-ready JPEG and MP4 files in `images/` and `videos/` are the assets the site uses.

## Before making the site public

This scrapbook contains photos of classmates. Check that everyone pictured is comfortable with those photos being publicly accessible before publishing the repository or Pages site.
