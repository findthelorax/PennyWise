npm create vite@latest client -- --template react-ts
cd client
npm install
npm install vite-plugin-pwa --save-dev

mkdir server
cd server
npm init -y

npm install express
npm install typescript ts-node-dev @types/node @types/express --save-dev

npm install prisma @prisma/client
npx prisma init
npm install pg

Update vite.config.ts for current app information.
Built folder structure.

Move css into styles folder and make a colors.css file for color variables.

Make a sidebar and dashboard component.

Install react icons, react router and start making light and dark mode.

