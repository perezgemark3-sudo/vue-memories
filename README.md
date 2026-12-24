# 12 ICT VUE Christmas Memories

A responsive, static Christmas scrapbook for 12 ICT VUE. It includes a school-year timeline, Digital Poster Making Contest highlights, the separate TaskMate startup video pitch (not selected for the Top 7; team members Alexa Acosta, Gemark Perez, and pitcher William Zendricl Tubera from Grade 11 STEM), and a third-place hackathon finish (Gemark Perez, Xyza Nerveza, and Joemarie Parohinog), along with class photos, a Live Photo gallery, and Christmas messages.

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

The existing page branding uses `logo.png` from the project root, and the adviser portrait is `728226330_1720156732662951_6120413907544491593_n.jpg`. Keep these paths relative if you replace either file.

## Music

The floating vinyl player generates a gentle, original winter instrumental with the Web Audio API; it does not download, redistribute, or stream a copyrighted recording. It attempts autoplay once when the page loads. Browsers may block sound until a user gesture; in that case, the “Open Our Memories” button starts it, with a Play control also available. The same audio context and playback position persist while visitors scroll between sections. Play/Pause, Mute/Unmute, and volume controls are included, and the vinyl rotates only while the generated soundtrack is playing. The browser may still require a user gesture, and reduced-motion settings disable the rotation.

The unrelated local upload `Bleachers - Isimo (Lyrics).mp3` is intentionally excluded from Git and is not used by the site.

## GitHub Pages

The project is published from the `main` branch of [perezgemark3-sudo/vue-memories](https://github.com/perezgemark3-sudo/vue-memories). The public website is [https://perezgemark3-sudo.github.io/vue-memories/](https://perezgemark3-sudo.github.io/vue-memories/). GitHub Pages handles deployment; check the repository’s **Actions** tab after pushing a change.

1. If Pages has not been configured, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
2. Commit and push changes to `main`:

   ```sh
   git add .
   git commit -m "Update Christmas memories site"
   git push origin main
   ```

3. Open **Actions** and wait for the Pages deployment to finish.

The current page references media by relative paths from the project root, so those files also load under the `/vue-memories/` Pages path. New media can be organized under `images/` and `videos/` and added to `script.js` using those relative paths.

## Before making the site public

This scrapbook contains photos of classmates. Check that everyone pictured is comfortable with those photos being publicly accessible before publishing the repository or Pages site.
