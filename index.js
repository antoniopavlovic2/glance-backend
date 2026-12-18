import express from 'express';

const app = express();
const PORT = 3000;

app.get("/" ,(req,res) => {
    return res.status(200).send(
        `Dobrodšli u našu GlancGO Web Aplikaciju.`
    )
});

app.listen(PORT, () => {
    console.log(`GlancGO server je pokrenut na http://localhost:${PORT}`);
});