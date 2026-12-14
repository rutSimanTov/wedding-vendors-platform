# אתר ארגון חתונה (V1א-1: אתר סטטי)
הרצה מקומית: `npm install` ואז `npm run dev`
בנייה + בדיקת צניעות: `npm run build`
נתוני הדוגמה בתיקיית `src/data/vendors` מזויפים. מחליפים אותם בספקים אמיתיים.
פריסה: ב-Cloudflare בוחרים Workers (לא Pages), מחברים את הריפו. פקודת בנייה: `npm run build`. פקודת פריסה: `npx wrangler deploy`. הקובץ wrangler.jsonc כבר מוגדר.
