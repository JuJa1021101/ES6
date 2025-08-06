function a(){
    return new Promise()(function(){
        setTimeout(function(){
            console.log('a is ok')
            data = 'hello'
        },1000)
    })
}


function b(){

}

a().
then((res) =>{
    console.log(res + '-----')
})
.catch((err) =>{
    console.log(err,'xxxxx')
})