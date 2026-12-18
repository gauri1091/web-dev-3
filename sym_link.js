import fs from 'fs'

fs.symlink("notes.txt", "link.txt", (err)=>{
   if(err){
     console.log(err);
     return
 }
 console.log("symbolic link created");
})
 fs.lstat("link.txt",(err, stats)=>{
if(err){
   console.log(err);
        return;
     }
         console.log(stats.isSymbolicLink());
 })
       fs.rename("notes.txt", "new_notes.txt", (err)=>{
        if(err){
        console.log(err);
         return;
     }
     console.log("file renamed")
 })
fs,truncate()