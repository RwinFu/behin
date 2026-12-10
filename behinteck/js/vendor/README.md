# Local 3D dependency

`three.module.js`: Three.js 0.160.1, MIT, from the npm `three@0.160.1` package (`build/three.module.js`), minified with esbuild. License retained in `three-LICENSE.txt` and in the module's license comment. Loaded only by the standalone 3D calculator, with no CDN or tracking dependency.

To refresh, install a reviewed Three.js version outside the deployed directory, copy its module and license, then minify the module with esbuild (`--minify --format=esm`). Run the WebGL and fallback browser tests after any update.
