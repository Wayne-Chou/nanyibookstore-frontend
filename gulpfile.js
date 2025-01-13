const { src, dest, watch, series } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const sassUnicode = require("gulp-sass-unicode");
const postcss = require("gulp-postcss");
const cssnano = require("cssnano");
const autoprefixer = require("autoprefixer");
const terser = require("gulp-terser");
const browsersync = require("browser-sync").create();

// for html include
const fileinclude = require("gulp-file-include");
const posthtml = require("gulp-posthtml");

const webp = require("gulp-webp");

// for build html
var htmlMin = require("gulp-htmlmin");
var beautify = require("gulp-beautify");
var htmlReplace = require("gulp-html-replace");
// var replace = require('gulp-replace');

var concat = require("gulp-concat");
var cleanCSS = require("gulp-clean-css");

// Clear
const clean = require("gulp-clean");

var changed = require("gulp-changed");

sass.compiler = require("dart-sass"); // 將編譯器調整為 Dart Sass

var config = {
  dist: "dist/",
  baseDir: "app/",
  scssSrc: "src/scss/*.scss",
  scssWatchSrc: "src/scss/**/*.scss",

  jsSrc: ["src/js/*.js", "!src/js/**/_*.*"],

  pluginsSrc: ["src/plugins/*.js", "!src/plugins/**/_*.*"],

  imgSrc: ["src/img/**/*.*", "!src/img/**/_*.*"],

  fontsSrc: ["src/fonts/*.*", "!src/fonts/**/_*.*"],

  dev_scss_dest: "app/assets/css",
  dev_js_dest: "app/assets/js",
  dev_img_dest: "app/assets/img",
  dev_fonts_dest: "app/assets/fonts",
  dev_plugins_dest: "app/assets/plugins",

  fileincludeSrc: ["src/html/pages/*.html", "!src/html/pages/_*.*"],
  htmlIncludeSrc: ["src/html/**/*.html"],

  htmlSrc: "app/*.html",
  cssSrc: "app/assets/css/*.css",
  jsDir: "app/assets/js/*.js",
  imageDir: "app/assets/img/**/*.*",

  fontsDir: "app/assets/fonts/**/*.*",
  pluginsDir: "app/assets/plugins/**/*.*",

  css_out_name: "style.min.css",
  js_out_name: "script.min.js",
  plugins_out_name: "plugins.min.js",

  cssOut: "assets/css/",
  scriptOut: "assets/js/",

  imagesOut: "assets/img/",
  fontsOut: "assets/fonts/",
};

var static_css_replace = config.cssOut + config.css_out_name;
var static_js_replace = config.scriptOut + config.js_out_name;
var static_plugins_replace = config.scriptOut + config.plugins_out_name;

var static_css_dir = config.dist + config.cssOut;
var static_js_dir = config.dist + config.scriptOut;
var static_image_dir = config.dist + config.imagesOut;
var static_fonts_dir = config.dist + config.fontsOut;
var static_plugins_dir = static_js_dir;

// Sass Task for development
function scssTask() {
  return (
    src(config.scssSrc, { sourcemaps: true })
      .pipe(
        sass({
          precision: 4,
          outputStyle: "expanded",
        }).on("error", sass.logError)
      )
      // .pipe(sassUnicode())
      .pipe(postcss([autoprefixer()]))
      // .pipe(postcss([autoprefixer(),cssnano()]))
      .pipe(dest(config.dev_scss_dest, { sourcemaps: "." }))
      .pipe(browsersync.stream())
  );
}

// Duplicate javascript for development
function jsTask() {
  return (
    src(config.jsSrc, { sourcemaps: true })
      .pipe(changed(config.dev_js_dest))
      // .pipe(terser())
      .pipe(dest(config.dev_js_dest))
  );
}

// Duplicate plugins js for development
function pluginsTask() {
  return (
    src(config.pluginsSrc, { sourcemaps: true })
      .pipe(changed(config.dev_plugins_dest))
      // .pipe(terser())
      .pipe(dest(config.dev_plugins_dest))
  );
}

//  Duplicate images for development
function imgTask() {
  return (
    src(config.imgSrc, { encoding: false })
      .pipe(changed(config.dev_img_dest))
      // .pipe(webp({ encoding: false }))
      .pipe(dest(config.dev_img_dest))
  );
}

// Duplicate fonts for development
function fontsTask() {
  return src(config.fontsSrc, { encoding: false })
    .pipe(changed(config.dev_fonts_dest))
    .pipe(dest(config.dev_fonts_dest));
}

// fileinclude Task, combine html for development
function fileincludeTask() {
  return src(config.fileincludeSrc)
    .pipe(
      fileinclude({
        prefix: "@@",
        basepath: "@root",
      })
    )
    .pipe(posthtml([require("posthtml-lorem")()]))

    .pipe(
      htmlMin({
        sortAttributes: true,
        sortClassName: true,
        collapseWhitespace: true,
      })
    )
    .pipe(
      beautify.html({
        wrap_line_length: 0,
        indent_size: 2,
      })
    )
    .pipe(dest("app/"));
}

// clear app Task, delete app folder before development
function clearApp() {
  return src(config.baseDir, {
    allowEmpty: true,
  }).pipe(clean());
  // .pipe(dest(config.dist));
}

// clear dist Task, delete dist folder before publish
function clearTask() {
  return src(config.dist, {
    allowEmpty: true,
  }).pipe(clean());
  // .pipe(dest(config.dist));
}

// build html Task, beautify html format
function buildHtmlTask() {
  return (
    src(config.htmlSrc)
      .pipe(
        htmlReplace({
          css: static_css_replace,
          js: static_js_replace,
          plugins: static_plugins_replace,
        })
      )

      // .pipe(replace('.src', ''))

      .pipe(
        htmlMin({
          sortAttributes: true,
          sortClassName: true,
          collapseWhitespace: true,
        })
      )
      .pipe(
        beautify.html({
          wrap_line_length: 0,
          indent_size: 2,
        })
      )
      .pipe(dest(config.dist))
  );
}

// clean CSS Task, minify css files, remove comments, remove source map.
function cleanCSSTask() {
  return src(config.cssSrc)
    .pipe(concat(config.css_out_name))
    .pipe(
      cleanCSS({
        level: { 1: { specialComments: 0 } },
      })
    )
    .pipe(dest(static_css_dir));
}

// clean javascript Task, concat js files to one
function cleanJsTask() {
  return (
    src(config.jsDir)
      // .pipe(concat(config.js_out_name))
      // .pipe(terser())
      .pipe(dest(static_js_dir))
  );
}

// clean plugins js Task, concat plugins js files to one
function cleanPluginsTask() {
  return (
    src(config.pluginsDir)
      .pipe(concat(config.plugins_out_name))
      // .pipe(terser( {mangle: false}))
      .pipe(dest(static_plugins_dir))
  );
}

// Duplicate images for publish
function cleanImgTask() {
  return (
    src(config.imageDir, { encoding: false })
      // .pipe(webp({ encoding: false }))
      .pipe(dest(static_image_dir))
  );
}

// Duplicate fonts for publish
function cleanFontsTask() {
  return (
    src(config.fontsDir, { encoding: false })
      // .pipe(webp({ encoding: false }))
      .pipe(dest(static_fonts_dir))
  );
}

// Browsersync for development
function browsersyncServe(cb) {
  browsersync.init({
    server: {
      baseDir: config.baseDir,
    },
    open: false,
  });
  cb();
}

// Browser reload
function browsersyncReload(cb) {
  browsersync.reload();
  cb();
}

// Browsersync for publish
function browsersyncDist(cb) {
  browsersync.init({
    server: {
      baseDir: config.dist,
    },
    open: false,
  });
  cb();
}

// Watch Task
function watchTask() {
  watch("app/*.html", browsersyncReload);
  watch(config.htmlIncludeSrc, fileincludeTask);
  watch(config.scssWatchSrc, series(scssTask));
  watch(config.jsSrc, series(jsTask, browsersyncReload));
  watch(config.imgSrc, series(imgTask, browsersyncReload));
  watch(config.fontsSrc, series(fontsTask, browsersyncReload));
  // watch(config.pluginsSrc, series(pluginsTask, browsersyncReload));
}

function showError(error) {
  console.log(error.toString());
  this.emit("end");
}

// Default Gulp task
exports.default = series(
  clearApp,
  imgTask,
  scssTask,
  jsTask,
  fontsTask,
  // pluginsTask,
  fileincludeTask,
  browsersyncServe,
  watchTask
);

// Default Gulp task
exports.build = series(
  clearApp,
  imgTask,
  scssTask,
  jsTask,
  fontsTask,
  // pluginsTask,
  fileincludeTask,

  clearTask,
  cleanCSSTask,
  cleanJsTask,
  cleanImgTask,
  // cleanFontsTask,
  // cleanPluginsTask,
  buildHtmlTask,
  browsersyncDist
);
