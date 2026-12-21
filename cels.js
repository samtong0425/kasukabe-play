// 246-C wardrobe, 06:39. Use a separate, warmer exposure for skin to
// keep the figures legible against the sunlit room on small screens.
// The title, dialogue, reverse and navigation drawings share these paints.
const common = Object.freeze({
  ink:'#301e1b', black:'#050305', glint:'#cbded8',
  detail:'#583627', pale:'#eaf2e1', mouth:'#a23c4e', tongue:'#bd6262'
})
export const shinPaint = Object.freeze({
  ...common, skin:'#f1c6aa', red:'#e01f2e', shorts:'#d8e189', sock:'#e3ebdb',
  blush:'#bd6d59', lid:'#674336'
})
export const misaePaint = Object.freeze({
  ...common, skin:'#e7dbc0', neck:'#cabba1', hair:'#613c2a',
  blouse:'#025d2d', skirt:'#d5f1b2', crease:'#8caa7f',
  towel:'#d5e9e4', towelBack:'#b4d1ca',
  stripe:'#689496', lightStripe:'#83aaa5', shadow:'#a6b5aa'
})
export const wood = Object.freeze({middle:'#b49f64',far:'#bca76e',rim:'#d1be85'})
