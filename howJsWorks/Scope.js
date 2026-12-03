function c(){
    b();
    function b(){
    console.log(a);
}
}
var a=10;c();
