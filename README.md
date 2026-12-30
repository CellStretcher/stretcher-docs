<div align="center">

# Stretcher Docs

[![CI](https://github.com/CellStretcher/stretcher-docs/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/CellStretcher/stretcher-docs/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Fumadocs](https://img.shields.io/badge/Fumadocs-16.9-6D28D9)](https://fumadocs.dev/)
[![Website](https://img.shields.io/badge/Website-stretcher.pndl.net-0078D4)](https://stretcher.pndl.net/)

Documentation website for the cell stretcher, a device that stretches and contracts a membrane.

</div>

## Contents

- **[User Guide](https://stretcher.pndl.net/docs/user-guide):** install [StretcherUI](https://github.com/CellStretcher/stretcher-ui), set up the device, control it manually, build and run protocols, and change the settings
- **[Developer Guide](https://stretcher.pndl.net/docs/developer-guide):** introductions to the StretcherAPI and StretcherUI, with further chapters to follow

## Development

You need [Node.js 24](https://nodejs.org/).

```sh
npm ci        # install the dependencies
npm run dev   # start the site on http://localhost:3000
```

Run the checks before opening a pull request. The CI runs the linter and the type check.

```sh
npm run lint          # check linting and formatting
npm run format        # format the code
npm run types:check   # check the types
npm run build         # create a production build
```

## Writing content

Pages are [MDX](https://mdxjs.com/) files in [`content/docs`](content/docs), and the folder structure defines the URLs. Images are in [`public/images`](public/images).

To add a page:

1. Create an `.mdx` file in the folder of its section, for example `content/docs/user-guide/home/my-page.mdx`:

   ```mdx
   ---
   title: My Page
   description: A short summary of the page.
   ---

   Content of the page.
   ```

2. Add the file name without its extension to `pages` in the `meta.json` of the same folder. This sets its position in the sidebar:

   ```json
   {
     "title": "Home",
     "pages": ["index", "my-page"]
   }
   ```

For a new section, create a folder with its own `index.mdx` and `meta.json`, and add the folder name to the `meta.json` of the parent folder.

## Docker

Build the image and start the site on http://localhost:3000:

```sh
docker build -t stretcher-docs .
docker run --rm -p 3000:3000 stretcher-docs
```

Pushing a tag that starts with `v`, for example `v0.1.0`, builds the image and publishes it to the GitHub Container Registry as `ghcr.io/cellstretcher/stretcher-docs`, tagged with the version and `latest`.

## License

Stretcher Docs is licensed under the [GNU General Public License v3.0](LICENSE).
