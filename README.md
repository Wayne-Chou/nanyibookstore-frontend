# Front tent setup guide

### Environment
- node js version: v18.20.3 or higher

### install project
```sh
npm install
```
### Run project
```sh
gulp
```
After run `gulp`, you'll get Local url and External url, use what you need to check the webspage.
The app folder is only for front end development, no need to track.

###  Build static content 
```sh
gulp build
```
Remember to run` sudo gulp build` before you push the code, it would create the static content for php engineer.