const path = require("path");
const webpack = require("webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const HtmlWebpackPartialsPlugin = require("html-webpack-partials-plugin");

module.exports = {
  mode: process.env.NODE_ENV, // development production
  entry: {
    //頁面檔名:"對應檔名路徑"
    main: "./src/sass/style.scss",
    index: "./src/js/index.js",
    ClassificationMouth: "./src/js/ClassificationMouth.js",
    ClassificationFeet: "./src/js/ClassificationFeet.js",
    ClassificationFlatMouth: "./src/js/ClassificationFlatMouth",
    ClassificationFlatMouth2: "./src/js/ClassificationFlatMouth2",
    ClassificationFlatMouth3: "./src/js/ClassificationFlatMouth3",
    home: "./src/js/home.js",
    ClassificationShortFeet: "./src/js/ClassificationShortFeet.js",
    ClassificationCrest: "./src/js/ClassificationCrest.js",
  },
  output: {
    path: path.resolve(__dirname, "pro"),
    filename: "assets/js/[name][hash].js",
    assetModuleFilename: "assets/img/[name][ext][query]", //圖檔輸出在pro的哪裡
    publicPath: "auto",
  },
  module: {
    rules: [
      {
        test: /\.(scss|sass)$/,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [require("autoprefixer")],
              },
            },
          },
          "sass-loader",
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/,
        dependency: { not: ["url"] },
        use: [
          {
            loader: "file-loader",
            options: {
              name: "assets/img/[name].[ext]",
            },
          },
        ],
      },
      {
        test: /\.js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env"], // 如使用babelconfig 此option可刪
          },
        },
        include: path.resolve(__dirname, "src"),
      },
    ],
  },
  plugins: [
    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",
    }),
    new MiniCssExtractPlugin({
      filename: "assets/css/[name][hash].css",
    }),
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      //要多一頁html 就new一個HtmlWebpackPlugin 格式照下面填空就好
      template: path.resolve(__dirname, "./src/index.html"),
      minify: false, //HTML壓縮用，true是壓縮、false是不壓縮
      filename: "index.html",
      chunks: ["main", "home"], //要多吃別支JS在後面新增就好 ex:['index','about']，先後順序有影響喔
    }),
    // 分類黑色、非黑色
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-black.html"),
      minify: false,
      filename: "Classification-black.html",
      chunks: ["main", "index"],
    }),
    // 分類嘴巴紅色
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-Mouth.html"),
      minify: false,
      filename: "Classification-Mouth.html",
      chunks: ["main", "ClassificationMouth"],
    }),
    // 分類腳紅色
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-feet.html"),
      minify: false,
      filename: "Classification-feet.html",
      chunks: ["main", "ClassificationFeet"],
    }),
    // 分類嘴扁形、非扁形
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-flat-mouth.html"),
      minify: false,
      filename: "Classification-flat-mouth.html",
      chunks: ["main", "ClassificationFlatMouth"],
    }),
    // 檢索表1
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/jiansuo-1.html"),
      minify: false,
      filename: "jiansuo-1.html",
      chunks: ["main", "index"],
    }),
    // 分類腳短、腳長
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-short-feet.html"),
      minify: false,
      filename: "Classification-short-feet.html",
      chunks: ["main", "ClassificationShortFeet"],
    }),
    // 分類嘴巴紅色(第2倫)
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-Mouth2.html"),
      minify: false,
      filename: "Classification-Mouth2.html",
      chunks: ["main", "ClassificationFlatMouth2"],
    }),
    // 分類嘴巴紅色(第2倫(細分))
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-Mouth3.html"),
      minify: false,
      filename: "Classification-Mouth3.html",
      chunks: ["main", "ClassificationFlatMouth3"],
    }),
    // 分類冠羽豎起、冠羽服貼
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Classification-Crest.html"),
      minify: false,
      filename: "Classification-Crest.html",
      chunks: ["main", "ClassificationCrest"],
    }),
    // 檢索表2
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/jiansuo-2.html"),
      minify: false,
      filename: "jiansuo-2.html",
      chunks: ["main", "index"],
    }),
    new HtmlWebpackPartialsPlugin({
      path: path.join(__dirname, "./src/layout/header.html"),
      location: "header", //要放入的html tag位置
      template_filename: [
        "index.html",
        "Classification-black.html",
        "Classification-feet.html",
        "Classification-flat-mouth.html",
        "Classification-Mouth.html",
        "Classification-flat-mouth.html",
        "jiansuo-1.html",
        "Classification-short-feet.html",
        "Classification-Mouth2.html",
        "Classification-Crest.html",
        "Classification-Mouth3.html",
        "jiansuo-2.html",
      ], //需引用的頁面記得新增在這裡
    }),
    new HtmlWebpackPartialsPlugin({
      path: path.join(__dirname, "./src/layout/footer.html"),
      location: "footer",
      template_filename: ["index.html"],
    }),
  ],
  // devtool: 'source-map',// 開發完請刪掉pro裡的map檔或是先註解這個工具再建立發布包裝
  devServer: {
    host: "0.0.0.0",
    port: 8080,
    open: true,
  },
};
