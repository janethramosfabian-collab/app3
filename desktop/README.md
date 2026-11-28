# MyBlasting de escritorio (Electron)

```bash
cd ..; npm run build; cd desktop     # crea desktop/app/index.html
npm install
npm start                            # ejecutar
npm run dist:win                     # ejecutable portátil de Windows e instalador (en Windows o en CI)
```

Al compilar para Windows en Linux sin Wine, usa `"signAndEditExecutable": false` y fija después el ícono y la versión con `node patch-exe.mjs dist/win-unpacked/MyBlasting.exe`.
