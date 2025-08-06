function xq(){//有三种状态 pending resloved rejected
    return new Promise((resolve,reject)=>{//默认为pending

    
    setTimeout(() => {
        console.log('相亲了')
        resolve()
    },2000)

    })
}

function marry(){
    return new Promise((resolve,reject) =>{


    setTimeout(()=>{
        console.log('结婚了')
        resolve()
    },1000)
    })
}

function baby(){
    console.log('小孩出生了')
}


xq()
.then(() => {
    return marry()
})
.then(() =>{
    baby()
})

