var data = null

function a(cb){//ajax
    setTimeout(function(){
        data = 'hello'
        cb()
    },1000)
}

function b(){
    console.log(data);
}

a(b)
