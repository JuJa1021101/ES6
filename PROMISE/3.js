function a(cbB,cbC){
    cbB(cbC)
}
function b(cb,cbD){
    cb(cbD)
}
function c(cb){
    cb()
}
function d(){

}
a(b,c,d)