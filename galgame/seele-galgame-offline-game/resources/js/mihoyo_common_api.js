var browser=GetBrowser()

/* 移动端与PC端自适应事件绑定 */
function BoundEvent(_id, _func){
    if(browser.mobile){
        document.getElementById(_id).addEventListener("touchstart",_func,false);
    }
    else{
        document.getElementById(_id).addEventListener("click",_func,false);
    }
}

/* 获取地址串中某参数的值 */
function GetQueryString(_name)
{
    var reg = new RegExp("(^|&)"+ _name +"=([^&]*)(&|$)");
    var r = window.location.search.substr(1).match(reg);
    if(r!=null)
        return(unescape(r[2])); 
    return null;
}

/* 获取浏览器类型 */
function GetBrowser(){
    var u = navigator.userAgent, app = navigator.appVersion;
    return {         //移动终端浏览器版本信息
            trident: u.indexOf('Trident') > -1, //IE内核
            presto: u.indexOf('Presto') > -1, //opera内核
            webKit: u.indexOf('AppleWebKit') > -1, //苹果、谷歌内核
            gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') == -1, //火狐内核
            mobile: !!u.match(/AppleWebKit.*Mobile.*/), //是否为移动终端
            ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), //ios终端
            android: u.indexOf('Android') > -1 || u.indexOf('Linux') > -1, //android终端或uc浏览器
            iPhone: u.indexOf('iPhone') > -1 , //是否为iPhone或者QQHD浏览器
            iPad: u.indexOf('iPad') > -1, //是否iPad
            webApp: u.indexOf('Safari') == -1 //是否web应该程序，没有头部与底部
    };
}

/* XmlHttpRequest 实现类似Ajax的xmlhttprequest传输 */
xmlHttpRequestList = [];
function XmlHttpRequest(_method, _url, _value, _async, _callback)
{
    index = xmlHttpRequestList.push(GetXmlHttpObject()) - 1;
    if (xmlHttpRequestList[index]==null)
    {
        alert ("Browser does not support HTTP Request")
        return
    } 
    var url=_url+"?sid="+Math.random()
    if(method == "GET"){
        url =  url + "&" + _value;
    }
    xmlHttp.onreadystatechange=function(){XmlStateChanged(index,_callback)};
    xmlHttp.open(_method,url,async);
    if(method == "GET")
        xmlHttp.send(null);
    else if(method == "POST")
        xmlHttp.send(_value);
} 

function XmlStateChanged(_index, _callback) 
{ 
    if (xmlHttpRequestList[_index].readyState == 4 || xmlHttpRequestList[_index].readyState == "complete")
    { 
        //document.getElementById("content").innerHTML=xmlHttp.responseText;
        getData = xmlHttp.responseText;
        _callback(getData);
    } 
}

function GetXmlHttpObject()
{
    var xmlHttp=null;
    try
    {
        // Firefox, Opera 8.0+, Safari
        xmlHttp=new XMLHttpRequest();
    }
    catch (e)
    {
     // Internet Explorer
        try
        {
            xmlHttp=new ActiveXObject("Msxml2.XMLHTTP");
        }
        catch (e)
        {
            xmlHttp=new ActiveXObject("Microsoft.XMLHTTP");
        }
    }
    return xmlHttp;
}

/* 读取并解析XML格式文件 */
function LoadXmlFile(xmlFile){//xmlFile 是xml文件的地址
    var xmlDom = null;
    if (window.ActiveXObject){//IE浏览器中读取xml文件
            xmlDom = new ActiveXObject("Microsoft.XMLDOM");
            xmlDom.async="false";
            xmlDom.load(xmlFile);
        }
    else if(document.implementation && document.implementation.createDocument){
        //Firefox，Chrome 浏览器中读取xml文件 ,Chrome 需要开服务器才能访问
        var xmlhttp = new window.XMLHttpRequest();
        xmlhttp.open("GET", xmlFile, false);
        xmlhttp.send(null);
        xmlDom = xmlhttp.responseXML;
    }
    else{
        xmlDom = null;
    }
    return xmlDom;
}


/* 可兼容HTML5 localStorage 与 Cookie的数据本地存储 (优先使用localStorage) */
/*---------------------------------------------------------------------------------------
GetStorage(name)：获取名称为name的本地存储
SetStorage(name,value)：设置本地存储
CookieEnable()：检查浏览器是否可以使用Cookie
-------------------------------------------------------------------------------------*/
function CookieEnable(){
    var result=false;
    if(navigator.cookiesEnabled)
        return true;
    document.cookie = "testcookie=yes;";
    var cookieSet = document.cookie;
    if (cookieSet.indexOf("testcookie=yes") > -1)
        result=true;
    document.cookie = "";
    return result;
}

function GetStorage(name){
    if(window.localStorage){
        return localStorage[name];
    }
    else if(CookieEnable()){
        return GetCookie(name);
    }
    else{
        alert("Trình duyệt của bạn đang tắt cookie. Hãy bật cookie rồi tải lại trang!")
    }
}

function SetStorage(name,value){
    if(window.localStorage){
        localStorage[name] = value;
    }
    else if(CookieEnable()){
        SetCookie(name,value);
    }
    else{
        alert("Trình duyệt của bạn đang tắt cookie. Hãy bật cookie rồi tải lại trang!")
    }
}

/* Cookie
---------------------------------------------------------------------------------------
SetCookie(name,value,time)：设置Cookie
DelCookie(name)：删除名称为name的Cookie
GetCookie(name)：然会名称为name的Cookie，如不存在返回null
-------------------------------------------------------------------------------------*/
function SetCookie(_name,_value,_time)
{
    var Days = 30;
    var exp = new Date();
    if(!_time)
        exp.setTime(exp.getTime() + Days*24*60*60*1000);
    else
        exp.setTime(exp.getTime() + _time);
    document.cookie = _name + "="+ escape (_value) + ";expires=" + exp.toGMTString();
}

function DelCookie(_name)
{
    var exp = new Date();
    exp.setTime(exp.getTime() - 1);
    var cval=GetCookie(_name);
    if(cval!=null) document.cookie= name + "="+cval+";expires="+exp.toGMTString();
}

function GetCookie(_name)
{
    var arr = document.cookie.match(new RegExp("(^| )"+_name+"=([^;]*)(;|$)"));
    if(arr != null)
    return unescape(arr[2]);
    return null;
}

/*
---------------------------------------------------------------------------------------
css(name)：访问第一匹配元素的样式属性
css(name,value)：在所有匹配的元素中，设置一个样式属性的值
css(properties)：把一个“名/值对”对象设置为所有匹配元素的样式属性
css(name,function(index,value))：在所有匹配的元素中，设置一个样式属性的值
-------------------------------------------------------------------------------------*/
function css(obj, attr, value) {
    switch (arguments.length) {
        case 2:
            if (typeof arguments[1] == "object") {    //批量设置属性
                for (var i in attr) obj.style[i] = attr[i]
            }
            else {    
            // 读取属性值
                return obj.currentStyle ? obj.currentStyle[attr] : getComputedStyle(obj, null)[attr]
            }
            break;
        case 3:
            //设置属性
            obj.style[attr] = value;
            break;
        default:
            return "";
    }
}
/*
---------------------------------------------------------------------------------------
JQuery中有addClass,removeClass,toggleClass
addClass(class)：为每个匹配的元素添加指定的类名
removeClass(class)：从所有匹配的元素中删除全部或者指定的类
toggleClass(class)：如果存在（不存在）就删除（添加）一个类
---------------------------------------------------------------------------------------*/
function hasClass(obj, cls) {
    return obj.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'));
}

function addClass(obj, cls) {
    if (!this.hasClass(obj, cls)) obj.className += " " + cls;
}

function removeClass(obj, cls) {
    if (hasClass(obj, cls)) {
        var reg = new RegExp('(\\s|^)' + cls + '(\\s|$)');
        obj.className = obj.className.replace(reg, ' ');
    }
}

/* 生成长度为Len的随机字符串 */
function randomString(len) {
    len = len || 32;
    var $chars = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678';    /****默认去掉了容易混淆的字符oOLl,9gq,Vv,Uu,I1****/
    var maxPos = $chars.length;
    var pwd = '';
    for (i = 0; i < len; i++) {
        pwd += $chars.charAt(Math.floor(Math.random() * maxPos));
    }
    return pwd;
}
