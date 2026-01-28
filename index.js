import express from 'express';

const app = express();

app.get('/employees',(req,res)=>
    { res.json({message:'we are using a get route'});}

);

app.post('/employees',(req,res)=>{
    res.json({message:'we are using a post route'}
    )
})


app.patch('/employees/:id',(req,res)=>{
    res.json({message:`employee ${req.params.id} updated` })
})

app.delete('/employees/:id',(req,res)=>{
    res.json({message:`employee ${req.params.id} deleted`})
})





app.get('/Managers',(req,res)=>{
    res.json({message:'we have used the get route'})
})

app.post('/Managers',(req,res)=>{
    res.json({message:'we have used the post route'})
})


app.patch('/Managers/',(req,res)=>{
    res.json({
        message:`Mangers:${req.params.id} updated`})
})

app.delete('Managers',(req,res)=>{
    res.json({message:`Manegers${req.params.id} deleted`})
})
app.listen(2006,()=>{
    console.log('http://localhost:2006');
});