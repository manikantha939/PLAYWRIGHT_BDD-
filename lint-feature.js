const glob= require('glob');
const {execSync} = require('child_process');

const files=glob.sync('tests/**/*.feature', {absolute:true});

if(files.length===0){
    console.log('No feature files found to lint.');
    process.exit(0);
}

try{
    execSync(`npx gherkin-lint ${files.join(" ")}`, {stdio:'inherit'});
}catch(error){
    process.exit(1);
}