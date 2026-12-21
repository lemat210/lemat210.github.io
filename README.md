# Matthew Lee — Engineering Portfolio

A static GitHub Pages portfolio. No build tool or package installation is required. All fonts are included locally under their accompanying licenses.

## Publish on GitHub Pages

1. Extract the ZIP file. Open the **portfolio** folder.
2. Go to the `lemat210/lemat210.github.io` repository. Upload the contents of the portfolio folder (not the outer folder) to the `main` branch. Keep the folder structure intact.
3. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, and save.
4. Once the deployment completes, open https://lemat210.github.io.

If GitHub's upload screen does not accept folders, use GitHub Desktop to clone the repository, copy the files into the cloned folder, commit and push. This project is a static site; simply opening `index.html` on your computer also previews the homepage.

## Organization

- `index.html`: all homepage content and project cards.
- `assets/styles.css`: shared palette, type, spacing, and responsive styles.
- `assets/site.js`: accessible project image carousel.
- `assets/images/`: project images, with descriptive filenames.
- `assets/resume.pdf`: public-facing résumé; the phone number has been removed.
- `projects/fpga/index.html`, `projects/leafiq/index.html`, `projects/um-autonomy/index.html`: project detail pages.

## Add new project images

Put the real photo, CAD render, schematic screenshot, or PCB layout in `assets/images/`. Update the homepage preview image as needed. Add a new slide inside the existing gallery on a project detail page, before the gallery controls:

```html
<figure class="gallery-slide" data-slide>
  <div class="media">
    <img src="../../assets/images/your-photo.webp" alt="Describe what the photograph shows">
  </div>
  <figcaption>Brief, accurate description of the hardware or design.</figcaption>
</figure>
```

The carousel counts the slides automatically. The arrows only display when there are multiple slides. For LeafIQ, replace the draft prototype presentation screenshot with the original prototype photos and, if available, a higher-resolution PCB render. For UM Autonomy, add team-approved KiCad layout and schematic images alongside the existing 3D render and monitoring diagram. For the FPGA project, keep planned work distinct from validated results, and add real photos and benchmark data as development progresses.

Do not publish files or internal team/employer details that you do not have permission to share. Review every public-facing page and the résumé before enabling GitHub Pages.

## Add a future project

Copy one of the project folders, adjust its headings, overview, carousel and sections, and add a corresponding card to the homepage. Use a short directory name and make sure its homepage link matches.

## Update contact information

Update the Resume, Email, LinkedIn and GitHub URLs in the homepage and footer links. Replace the public résumé in `assets/resume.pdf` after checking that any private phone number or other unwanted details have been removed.
