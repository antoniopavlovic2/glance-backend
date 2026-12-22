import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());
const oglasi = [
    {
        id: 1,
        naslov: "Čišćenje apartmana u centru Pule",
        opis: "Potrebno čišćenje apartmana od 65 m² nakon odlaska gostiju.",
        grad: "Pula",
        cijena: 60,
        datumCiscenja: "2027-06-15",
        rokPrijave: "2027-06-12"
    },
    {
        id: 2,
        naslov: "Čišćenje vile s bazenom",
        opis: "Čišćenje vile od 180 m² s četiri spavaće sobe i tri kupaonice.",
        grad: "Rovinj",
        cijena: 150,
        datumCiscenja: "2027-06-18",
        rokPrijave: "2027-06-15"
    },
    {
        id: 3,
        naslov: "Čišćenje studio apartmana",
        opis: "Manji apartman od 30 m², potrebno je promijeniti i posteljinu.",
        grad: "Medulin",
        cijena: 35,
        datumCiscenja: "2027-06-20",
        rokPrijave: "2027-06-18"
    },
    {
        id: 4,
        naslov: "Generalno čišćenje apartmana",
        opis: "Detaljno čišćenje apartmana od 90 m² prije početka sezone.",
        grad: "Pula",
        cijena: 110,
        datumCiscenja: "2027-06-10",
        rokPrijave: "2027-06-07"
    },
    {
        id: 5,
        naslov: "Čišćenje kuće za odmor",
        opis: "Potrebno čišćenje kuće na dvije etaže, uključujući terasu.",
        grad: "Poreč",
        cijena: 120,
        datumCiscenja: "2027-06-25",
        rokPrijave: "2027-06-22"
    },
    {
        id: 6,
        naslov: "Čišćenje apartmana na Verudeli",
        opis: "Čišćenje apartmana od 50 m² između dvije rezervacije.",
        grad: "Pula",
        cijena: 45,
        datumCiscenja: "2027-06-22",
        rokPrijave: "2027-06-20"
    }
];

app.get("/" ,(req,res) => {
    return res.status(200).send(
        `Dobrodošli u našu GlancGO Web Aplikaciju.`
    )
});

app.get("/oglasi", (req,res) => {
    return res.status(200).json(oglasi);
});

app.get("/oglasi/:id", (req,res) => {
    const id = Number(req.params.id);

    if(Number.isNaN(id)){
        return res.status(400).send(
            `ID mora biti broj.`
        )
    }

    const postojiLi = oglasi.find(o => o.id === id);
    if(!postojiLi){
        return res.status(404).send(
            `Ne možemo pronaći oglas s id-em ${id}.`
        )
    }

    return res.status(200).json(postojiLi);
});

app.post("/oglasi", (req,res) => {
    const podaci = req.body;
    const traženiPodaci = ["naslov", "opis", "grad", "cijena", "datumCiscenja", "rokPrijave"];
    let noviId= 0;

    if(Object.keys(podaci).length !== traženiPodaci.length){
        return res.status(400).send(
            `Morate ispuniti sva polja kako bi objavili novi oglas.`
        )
    }

    if(podaci.cijena<=0){
        return res.status(400).send(
            `Cijena ne smije biti nula ili manja od nule.`
        )
    }

    if(oglasi.length === 0){
        noviId = 1;
    }
    else{
        const duljina = oglasi.length - 1;
        noviId = oglasi[duljina].id + 1;
    }

    oglasi.push({
        id: noviId,
        naslov: podaci.naslov,
        opis: podaci.opis,
        grad: podaci.grad,
        cijena: podaci.cijena,
        datumCiscenja: podaci.datumCiscenja,
        rokPrijave: podaci.rokPrijave
    })

    return res.status(201).json(oglasi);
});

app.put("/oglasi/:id", (req,res) => {
    const id = Number(req.params.id);
    const podaci = req.body;

    if(Number.isNaN(id)){
        return res.status(400).send(
            `ID mora biti broj.`
        )
    }

    const postojiLi = oglasi.findIndex( o => o.id === id)
    if(postojiLi === -1){
        return res.status(404).send(
            `Ne postoji oglas sa navedenim ID-om.`
        )
    }
    if(Object.keys(podaci).length !== 6){
        return res.status(400).send(
            `Za ažuriranje oglasa morate ispuniti sva polja.`
        )
    }

    if(podaci.cijena<=0){
        return res.status(400).send(
            `Cijena mora biti veća od 0.`
        )
    }
    
    oglasi[postojiLi] = {
        id: oglasi[postojiLi].id,
        naslov: podaci.naslov,
        opis: podaci.opis,
        grad: podaci.grad,
        cijena: podaci.cijena,
        datumCiscenja: podaci.datumCiscenja,
        rokPrijave: podaci.rokPrijave
    }

    return res.status(200).send(
        `Oglas je uspješno ažuriran.`
    )
});

app.patch("/oglasi/:id", (req,res) => {
    const id = Number(req.params.id);
    const postojiLi = oglasi.findIndex(o => o.id === id);
    const podaci = req.body;

    if(Number.isNaN(id)){
        return res.status(400).send(
            `ID mora biti broj.`
        )
    }

    if(postojiLi === -1){
        return res.status(404).send(
            `Oglas s id-om ${id} ne postoji.`
        )
    }

    if(Object.keys(podaci).length === 0){
        return res.status(400).send(
            `Niste promjenili niti jedno polje.`
        )
    }

    if(podaci.cijena <= 0){
        return res.status(400).send(
            `Cijena mora biti veća od nule.`
        )
    }

    oglasi[postojiLi] = {
        ...oglasi[postojiLi],
        ...podaci,
        id: oglasi[postojiLi].id
    }

    return res.status(200).send(
        `Uspješno ste ažurirali oglas.`
    )
});

app.delete("/oglasi/:id", (req,res) => {
    const id = Number(req.params.id);

    if(Number.isNaN(id)){
        return res.status(400).send(
            `ID mora biti broj.`
        )
    }

    const postojiLi = oglasi.findIndex( o => o.id === id);

    if(postojiLi === -1){
        return res.status(404).send(
            `Oglas s id-om ${id} ne postoji.`
        )
    }

    oglasi.splice(postojiLi, 1);

    return res.status(200).send(
        `Oglas je uspješno izbrisan.`
    )
});

app.listen(PORT, () => {
    console.log(`GlancGO server je pokrenut na http://localhost:${PORT}`);
});