const app=require('express')();

app.get('/',(req,res)=>{
    res.send("<b>Hello World</b>");
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});