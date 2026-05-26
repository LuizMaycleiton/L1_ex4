const express = require("express");
const router = express.Router();

router.get("/", (req, res)=>{
      res.render("pages/index",{"resultado":null,"valores":{"nota":""}});  
});


router.post("/classificar", (req, res)=>{

    let nota = parseFloat(req.body.nota);


    if(nota >= 9.0 && nota <= 10.0){
        var conceito = "A";
    } else if(nota >= 7.5 && nota <= 9){
        var conceito = "B";
    } else if(nota >= 6 && nota < 7.5){
        var conceito = "C";
    } else if(nota >= 4.0 && nota < 6.0){
        var conceito = "D";
    }else if(nota <= 4.0){
        var conceito = "E";
    }else{
        var conceito = "Não classificada";
    }

    let objJson = {"conceito":conceito}

    res.render("pages/index", {"resultado":objJson,"valores":{"nota":req.body.nota}})

});


module.exports = router;






