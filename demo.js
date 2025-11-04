const http = require("http")
const fs = require('fs')
const { log } = require("console")
const os = require('os')

http.createServer(function(req,res){
  res.write("hello")
  res.end()
})
.listen(3000)

fs.open('demo.txt', 'r', function(err, fd) { 
  if (err) { 
    console.error(err); 
  } 

  else { console.log("The file is opened successfully"); 
  } 


  fs.close(fd, function(err) { 
  if (err) { 
    console.error(err); 
  } 
  else { 
    console.log('The file is closed'); 
  } 
  }); 

});

fs.readFile('demo.txt',function(err,data){
    if(err){
        console.log("its a error");
        
    }else{
        console.log(data.toString());
        
    }
})


fs.appendFile('demo.txt',".................The file is working", function(err){

if(err){
    console.err('err')
  }
else{
  console.log("The file is appended")
}
})

fs.unlink('demo.txt',function(err){
if(err){
  console.err('err')
}
else{
  console.log("The file is deleted")
}
})



console.log(os.platform())
console.log(process.platform);