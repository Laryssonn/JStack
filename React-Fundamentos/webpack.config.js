const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const HtmlWebPackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin: CleanBuild } = require('clean-webpack-plugin');

module.exports = {
  entry: path.resolve(__dirname,'src', 'index.js'),
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'bundle[hash].js',
  },

  mode: 'development',

  plugins: [
    new HtmlWebPackPlugin({
      template: path.resolve(__dirname, 'public', 'index.html'),
    }),
    new CleanBuild(),
  ],

  optimization: {
    minimizer: [new TerserPlugin({
      extractComments: false,
    })],
  },
  performance : {
    hints : false
  },     

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader'
      },
      {
        test: /\.scss$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: true,
            }
          },
          'sass-loader'
        ]
      },
    ],
  },

  devServer: {
    port: 3000,
  },
};