var gameData = {
    "episode":[{},{id:1,title:"测试episode",desc:"测试简介"}],
    "end":[{},{episode:"1",id:"1"}],
    "cg":[{},{episode:"1",id:"1"}]
};
var game = {}
game.episode = GetQueryString("episode") || 2;

//var docRoot = "http://static-event.benghuai.com/ip_product_new/galgame";
var docRoot = "."

var charactorData = []; //存放角色信息
var bgmData = []; //存放BGM信息
var story = {}; //存放故事剧情
var now_scene = 0; //存放当前场景，存档
var now_action = 0;
var storyXml = LoadXmlFile(docRoot+"/resources/episode/"+game.episode+".xml");
var galName = storyXml.getElementsByTagName("story")[0].getAttribute("title");
var sceneList = storyXml.getElementsByTagName("scene");
var cgList = storyXml.getElementsByTagName("cg");
var cg = [""]; //存放CG信息
var winWidth=0;
var winHeight=0;
var chara_move_action="";
var thisEnd={}; //记录这次end的类型
var score=0;//存放评分
var good_id=0;

for(var i=0; i<cgList.length; i++){
    cg[Number(cgList[i].getAttribute("id"))] = cgList[i].getAttribute("src");
}

var end = {};//存放结局信息
    end["good"] = [0];
    end["bad"] = [1];
var badend=0;
var action = {"scene":0, "action":0};
var bgRatio = Number(text(storyXml.getElementsByTagName("ratio")));
var screenRatio = window.innerWidth / window.innerHeight;
var ratioSwitch = (screenRatio < bgRatio);
var isStart = 1;
init();
function init(){
    //InitShareApi(false, true, true, "160129galgame", "我刚才玩了《千影物语 - 崩坏学园2剧情Galgame》，是手机也可以玩的在线Galgame，感觉有点赞！", "http://event.benghuai.com/ip_product/galgame/index.html", "http://static-event.benghuai.com/ip_product_new/galgame/resources/menu/back.jpg");
    if(LoadResources()){
        if(LoadGameData()){
            if(ratioSwitch){
                //$(".menuscene").css("background-size", "100% 100%");
            }
            else{
                //$(".menuscene").css("background-size", "100% 100%");
            }
        }
    }
}

function LoadResources(){
    /*var resourceXml = loadXmlFile("resources/resources.xml?sid="+Math.random());
    objectList = resourceXml.getElementsByTagName("object");
    for (var i=0; i < objectList.length; i++){
        new Image().src = objectList[i].getAttribute("src");
    }*/
    return true;
}

function LoadGameData(){
    LoadConfig()
    var charactorList = storyXml.getElementsByTagName("charactor");
    for (var i=0; i < charactorList.length; i++){
        var newCharactor = {};
        newCharactor["name"] = charactorList[i].getAttribute("name");
        newCharactor["color"] = charactorList[i].getAttribute("color");
        newCharactor["avatar"] = charactorList[i].getAttribute("src");
        charactorData.push(newCharactor);
    }
    
    var bgmList = storyXml.getElementsByTagName("bgm");
    for (var i=0; i < bgmList.length; i++){
        insert = '<audio loop id="bgm-'+bgmList[i].getAttribute("name")+'">\
          <source src="'+docRoot+'/resources/sound/'+bgmList[i].getAttribute("name")+'.ogg" type="audio/ogg">\
          <source src="'+docRoot+'/resources/sound/'+bgmList[i].getAttribute("name")+'.mp3" type="audio/mpeg">\
        </audio>';
        document.body.innerHTML += insert;
    }
    endList = storyXml.getElementsByTagName("end");
    for(var i=0; i<endList.length; i++){
        if (endList[i].getAttribute("type") == "bad"){
            end["bad"][endList[i].getAttribute("id")] = 0;
        }
        else if (endList[i].getAttribute("type") == "good"){
            end["good"][endList[i].getAttribute("id")] = 0;
        }
    }
    return true;
}

function LoadFinish(){
    check_size();
    setTimeout(_ => {$("#loading").fadeOut()},1000);
}

function HideUi(){
    $(".record").hide();
    $(".home_btn").hide();
    $(".dialog1").hide();
    $(".dialog0").hide();
}
function ShowUi(){
    $(".record").show();
    $(".home_btn").show();
    $(".dialog1").show();
    $(".dialog0").show();
}

function Action(gotoScene,gotoAction){

    $(".dialog2").html("");
    $(".dialog0").hide();  
    if(gotoScene){
        now_scene=gotoScene;
        action["scene"] = gotoScene;
        action["action"] = 0;
    }
    if(gotoAction){
        action["action"] = gotoAction;
    }
    var thisScene = sceneList[action["scene"]];
    now_action=action["action"]; 
 //  console.log("scene="+action["scene"]+" and  action="+action["action"] );
    if(action["action"] == -1){
        get_score();
    }
    else if(action["action"]<thisScene.childNodes.length){
        thisEvent = thisScene.childNodes[action["action"]];
        if(action["action"] == 0 && thisScene.getAttribute("background")){
             
            if(!thisScene.getAttribute("nochange")){
                 //淡进淡出特效
                $(".transition").fadeIn(450);
                HideUi();
                setTimeout(_ => {$(".transition").fadeOut(450);},500);
                setTimeout(_ => {NewScene(); ShowUi()},500);
                setTimeout(DoAction,500);
                if(thisScene.getAttribute("bgm") && thisScene.getAttribute("bgm")!="no" && GetStorage("miHoYo_bh2_gal_conf_bgm")=="on" || !GetStorage("miHoYo_bh2_gal_conf_bgm")){
                    if(document.getElementById("bgm-"+thisScene.getAttribute("bgm")).paused){
                        StopAllSounds();
                        PlayBGM(thisScene.getAttribute("bgm"));
                    }
                }
                else if(thisScene.getAttribute("bgm")=="no"){
                    StopAllSounds();
                }
            }else{
                NewScene();
                DoAction();
                if(thisScene.getAttribute("bgm") && thisScene.getAttribute("bgm")!="no"  && GetStorage("miHoYo_bh2_gal_conf_bgm")=="on" || !GetStorage("miHoYo_bh2_gal_conf_bgm")){
                    PlayBGM(thisScene.getAttribute("bgm"))
                }
                else if(thisScene.getAttribute("bgm")=="no"){
                    StopAllSounds();
                }
            }
        }
        else if(action["action"] == 0){
            NewScene();
            DoAction();
        }
        else{
            DoAction();
        }
    }

}

function NewScene(){
    $(".dialog_click").attr('onclick','');
    var thisScene = sceneList[action["scene"]];
    var thisEvent = thisScene.childNodes[action["action"]];
    if(thisScene.getAttribute("background")){

        if(thisScene.getAttribute("background") == "black" || thisScene.getAttribute("background") == "white"){
            $(".main").css("background", thisScene.getAttribute("background"));
        }
        else{
            $(".main").css("background", "url("+docRoot+"/resources/background/" + thisScene.getAttribute("background") + " )no-repeat"); 
            /*
            if(ratioSwitch){
                $(".main").css("background-size", "100% 100%");
            }
            else{
                $(".main").css("background-size", "100% 100%");
            }*/

            $(".main").css("background-size", "cover");
            $(".main").css("background-position", "center");
        }
    }
}

function DoAction(){
    
    $("#top_layer").html("");
    //console.log(document.getElementById("record_btn").onclick);
    //document.getElementById("record_btn").onclick =function(){add_record();}
    //document.getElementById("read_record_btn").onclick = function(){get_record();} 
    //console.log(action["action"]);
    var thisScene = sceneList[action["scene"]];
    var thisEvent = thisScene.childNodes[action["action"]];
    

    if(thisEvent.nodeName == "#text"){
            action["action"] += 1;
            Action();

        }else if(thisEvent.nodeName == "shake"){
            //震动
            if(thisEvent.getAttribute("shake")>0){
                var id=thisEvent.getAttribute("id");
                if(thisEvent.getAttribute("type")){
                    var type=thisEvent.getAttribute("type");
                }else{
                    var type="other";
                }
                var time=thisEvent.getAttribute("shake");
                if(thisEvent.getAttribute("range")){
                    var range=thisEvent.getAttribute("range");                  
                }else{
                    var range="";
                }
                startShake(time,id,type,range);
            }
            action["action"] += 1;
            Action(); 
        }
        else if(thisEvent.tagName == "text"){
            RefreshDialog(text(thisEvent), true);
            action["action"] = Number(action["action"]) + 1;
        }
        else if(thisEvent.tagName == "speak"){
            chara_name_str = charactorData[thisEvent.getAttribute("chara")]["name"];
            chara_name_html = "<p class=\"name\" style=\"color:" + charactorData[thisEvent.getAttribute("chara")]["color"] + ";\">" + chara_name_str  + "</p>";
            $(".dialog0").html(chara_name_html);
            $(".dialog0").show();
            RefreshDialog(text(thisEvent), true);
            action["action"] += 1;
        }
        else if(thisEvent.tagName == "choices"){
            choiceList = thisEvent.childNodes;
            choices = [];
            for(var i=0; i<choiceList.length; i++){
                if(choiceList[i].nodeName != "#text"){
                    if(choiceList[i].getAttribute("exit")!="no"){
                        choices.push({"text":text(choiceList[i]), "goto":choiceList[i].getAttribute("goto")});   
                    }
                }
            }
            ShowDialog(2, choices);
        }
        else if(thisEvent.tagName == "item"){
            if(thisEvent.getAttribute("size")){
                var size=thisEvent.getAttribute("size");
            }else{
                size="50%";
            }
            
            $("#top_layer").html("");
            $("#top_layer").css("background", "url("+docRoot+"/resources/item/" + thisEvent.getAttribute("src") + ") no-repeat");
            if(size=="100%"){
                $("#top_layer").css("background-size", size+" "+size);
            }else{
                $("#top_layer").css("background-size", "auto "+size);
            }
            
            $("#top_layer").css("background-position", "center"); 
            $("#top_layer").fadeIn();
            action["action"] += 1;
            $("#top_layer").attr("onclick",'$("#top_layer").hide();Action()')
        }
        else if(thisEvent.tagName == "cg"){
            $("#top_layer").html("");
            $("#top_layer").css("background","url("+docRoot+"/resources/background/" + thisEvent.getAttribute("src")+")");
            $("#top_layer").css("background-size","cover");
            $("#top_layer").css("background-position","center");
            //var newCG = "<img src=\""+docRoot+"/resources/cg/" + thisEvent.getAttribute("src")+"\" class=\"cg_pic\">";
            //$("#top_layer").html(newCG);
            $("#top_layer").fadeIn();
            if($(".cg_pic").width() > $("#top_layer").width()){
                $("#top_layer").scrollLeft(($(".cg_pic").width()-$("#top_layer").width())/2);
            }
            SetStorage("miHoYo_bh2_gal_cg_"+game.episode+"_"+thisEvent.getAttribute("id"), "1");

            action["action"] += 1;
            $("#top_layer").attr("onclick",'$("#top_layer").hide();Action()')
        }

        else if(thisEvent.tagName == "show"){                
            var position_new=thisEvent.getAttribute("position");         
                if(position_new == "most_left"){
                    $("#charactor_left").css("background", "url("+docRoot+"/resources/charactor/" + charactorData[thisEvent.getAttribute("chara")].avatar + ") no-repeat");
                    $("#charactor_left").css("background-size", "auto 100%");
                    $("#charactor_left").attr("class","charactor_frame");
                    $("#charactor_left").css("background-position", "0% 100%");  
                }else if(position_new == "most_right"){
                    $("#charactor_right").css("background", "url("+docRoot+"/resources/charactor/" + charactorData[thisEvent.getAttribute("chara")].avatar + ") no-repeat");
                    $("#charactor_right").css("background-size", "auto 100%");
                    $("#charactor_right").attr("class","charactor_frame");
                    $("#charactor_right").css("background-position", "100% 100%"); 
                }else{
                    $("#charactor_" + thisEvent.getAttribute("position")).css("background", "url("+docRoot+"/resources/charactor/" + charactorData[thisEvent.getAttribute("chara")].avatar + ") no-repeat");
                    $("#charactor_" + thisEvent.getAttribute("position")).css("background-size", "auto 100%");
                    $("#charactor_" + thisEvent.getAttribute("position")).attr("class","charactor_frame");
                    if(position_new == "left")
                      $("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "10% 100%");  
                    else if(position_new == "center")
                        $("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "bottom center");  
                    else if(position_new == "right")
                        $("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "90% 100%"); 

                    setTimeout(function(){
                        if(thisEvent.getAttribute("to")){
                            chara_move_action="move_"+thisEvent.getAttribute("position")+"_"+thisEvent.getAttribute("to")+"_"+thisEvent.getAttribute("spead");
                            position_new=thisEvent.getAttribute("to");
                            $("#charactor_" + thisEvent.getAttribute("position")).attr("class",chara_move_action);
                            //$("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "bottom center");
                        }
                     
                        if(position_new == "left")
                            $("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "10% 100%");  
                       else if(position_new == "center")
                            $("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "bottom center");  
                       else if(position_new == "right")
                            $("#charactor_" + thisEvent.getAttribute("position")).css("background-position", "90% 100%");    

                    },0.1);
                }
                action["action"] += 1;
                Action(); 
        }
        else if(thisEvent.tagName == "hide"){
                $("#charactor_" + thisEvent.getAttribute("position")).css("background", "");
                action["action"] += 1;
                Action();      
        }
        else if(thisEvent.tagName == "alpha"){
                $("#charactor_" + thisEvent.getAttribute("position")).css("opacity", thisEvent.getAttribute("value"));
                action["action"] += 1;
                Action();   
        }
        else if(thisEvent.tagName == "end"){
            $(".record").hide();
            $(".home_btn").hide();
            RefreshDialog(text(thisEvent), true);
            thisEnd.type=thisEvent.getAttribute("type");
            thisEnd.id = thisEvent.getAttribute("id");
            if(thisEvent.getAttribute("type") == "bad"){
            }
            else if(thisEvent.getAttribute("type") == "good"){
            }
            action["action"] = -1;
        }

        else if(thisEvent.tagName == "goto"){
            Action(thisEvent.getAttribute("goto"));
        }
        else if(thisEvent.tagName == "media"){
            src=docRoot+"/resources/media/"+thisEvent.getAttribute("src");
            if(navigator.userAgent.indexOf("Chrome") > -1){
                var html='<audio src="'+src+'" type="audio/mp3" autoplay="autoplay" hidden="true"></audio>';
            }else if(navigator.userAgent.indexOf("Firefox")!=-1){
                var html='<embed src="'+src+'" type="audio/mp3" hidden="true" loop="false" mastersound></embed>';
            }else if(navigator.appName.indexOf("Microsoft Internet Explorer")!=-1 && document.all){
                var html='<object classid="clsid:22D6F312-B0F6-11D0-94AB-0080C74C7E95"><param name="AutoStart" value="1" /><param name="Src" value="'+src+'" /></object>';
            }else if(navigator.appName.indexOf("Opera")!=-1){
                var html='<embed src="'+src+'" type="audio/mpeg"   loop="false"></embed>';
            }else{
                var html='<embed src="'+src+'" type="audio/mp3" hidden="true" loop="false" mastersound></embed>';
            }
           // console.log(str);
            $("#media").html(html);
            action["action"] += 1;
            Action(); 
        }
        else if(thisEvent.tagName == "play"  && GetStorage("miHoYo_bh2_gal_conf_bgm")=="on" || !GetStorage("miHoYo_bh2_gal_conf_bgm")){
            if(document.getElementById("bgm-"+thisEvent.getAttribute("name")).paused){
                StopAllSounds();
                PlayBGM(thisEvent.getAttribute("name"));
            }
            
            action["action"] += 1;
            Action();
        }
}
function PlaySound(soundName){
    document.getElementById("sound-"+soundName).play();
}
function PlayBGM(bgmName){
    StopAllSounds();
    document.getElementById("bgm-"+bgmName).play();
}
function StopAllSounds(){
    audios = document.getElementsByTagName("audio");
    for(i=0;i<audios.length;i++){
        audios[i].pause();
        audios[i].currentTime = 0;
    }
}
function ClearCharas(){
    $("#charactor_left").attr("class", "charactor_frame");
    $("#charactor_center").attr("class", "charactor_frame");
    $("#charactor_right").attr("class", "charactor_frame");
    $("#charactor_left").css("background", "");
    $("#charactor_center").css("background", "");
    $("#charactor_right").css("background", "");
}

function ShowDialog(mode, content){
    if (mode == 1){
        $(".dialog1").show()
    }
    else if(mode == 2){
        newDialog = "<ul>";
        for(var i=0; i<content.length; i++){
            newDialog += ("<li class=\"choice radius shadow\" onclick='Action(" + content[i]["goto"] + ");$(\".dialog2\").hide();$(\".dialog2\").html(\"\")'>" + content[i]["text"] + "</li>"); 
        }
        newDialog += "</ul>";
        $(".dialog2").html(newDialog);
        $(".dialog2").show();
    }
    else if(mode == 3){
        $(".dialog3").show()
    }
}

function RefreshAlbum(){

}

function LoadConfig(){
    if(GetStorage("miHoYo_bh2_gal_conf_bgm")){
        SelConfig("bgm", GetStorage("miHoYo_bh2_gal_conf_bgm"));
    }
    else{
        SelConfig("bgm", "on");
    }
    if(GetStorage("miHoYo_bh2_gal_conf_speed")){
        SelConfig("speed", GetStorage("miHoYo_bh2_gal_conf_speed"))
    }
    else{
        SelConfig("speed", "normal");
    }

}

function SelConfig(config, value){
    if(config == "bgm"){
        if(value == "on"){
            SetStorage("miHoYo_bh2_gal_conf_bgm",value);
            $(".config-btn-bgm")[0].className = "config-btn config-btn-bgm on";
            $(".config-btn-bgm")[1].className = "config-btn config-btn-bgm";
        }
        else{
            SetStorage("miHoYo_bh2_gal_conf_bgm",value);
            $(".config-btn-bgm")[0].className = "config-btn config-btn-bgm";
            $(".config-btn-bgm")[1].className = "config-btn config-btn-bgm on";
            StopAllSounds();
        }
    }
    else if(config == "speed"){
        if(value == "fast"){
            SetStorage("miHoYo_bh2_gal_conf_speed",value);
            $(".config-btn-speed")[0].className = "config-btn config-btn-speed on";
            $(".config-btn-speed")[1].className = "config-btn config-btn-speed";
            $(".config-btn-speed")[2].className = "config-btn config-btn-speed";
        }
        else if(value == "normal"){
            SetStorage("miHoYo_bh2_gal_conf_speed",value);
            $(".config-btn-speed")[0].className = "config-btn config-btn-speed";
            $(".config-btn-speed")[1].className = "config-btn config-btn-speed on";
            $(".config-btn-speed")[2].className = "config-btn config-btn-speed";
        }
        else{
            SetStorage("miHoYo_bh2_gal_conf_speed",value);
            $(".config-btn-speed")[0].className = "config-btn config-btn-speed";
            $(".config-btn-speed")[1].className = "config-btn config-btn-speed";
            $(".config-btn-speed")[2].className = "config-btn config-btn-speed on";
        }
    }
}


function ToggleWindow(mode){
    if (mode == "rules"){
        $(".rules").toggle();
    }
    if (mode == "album"){
        $(".album").toggle(0,ToggleCloseButton("album"));
        $(".album_list").css("background", "url("+docRoot+"/resources/common/config_dialog.png) no-repeat");
        $(".album_list").css("background-size", "auto 100%");
        $(".album_list").css("background-position", "center");
        RefreshAlbum();
    }
    if (mode == "menuscene"){
        $(".transition").fadeIn(450);
        setTimeout(_ => {$(".menuscene").toggle()},450);
        setTimeout(_ => {$(".home_btn").toggle()},450);
        setTimeout(_ => {$(".record").toggle()},450);//存档读档*********************
        setTimeout(_ => {$(".transition").fadeOut(450);},500); 
        if(isStart){
            Action();
            isStart = 0;
        }    
    }
    if (mode == "backToMenu"){
        $(".transition").fadeIn(450);
        $(".menu_btn_1").attr("onclick", "ToggleWindow(\"backToGame\")");
        setTimeout(_ => {$(".menuscene").toggle()},450);
        setTimeout(_ => {$(".home_btn").toggle()},450);
        setTimeout(_ => {$(".record").toggle()},450);//存档读档*********************
        setTimeout(_ => {$(".transition").fadeOut(450);},500); 
    }
    if (mode == "backToGame"){
        $(".transition").fadeIn(450);
        $(".menu_btn_1").attr("onclick", "ToggleWindow(\"menuscene\")");
        setTimeout(_ => {$(".menuscene").toggle()},450);
        setTimeout(_ => {$(".home_btn").toggle()},450);
        setTimeout(_ => {$(".record").toggle()},450);//存档读档*********************
        setTimeout(_ => {$(".transition").fadeOut(450);},500); 
    }
}  

function ToggleCloseButton(close_obj){
    var close_btn_data = $(".close_btn").attr("data");
    if(close_btn_data){
        $(".close_btn").toggle();
        $(".close_btn").attr("data","");
        $("." + close_btn_data).hide();
    }
    else{
        $(".close_btn").attr("data",close_obj);
        $(".close_btn").toggle();
    }
}

function RefreshDialog(content, ifAction){
    $(".dialog1").show();
    $(".dialog1").html('');
    $(".dialog1").html('<div style="padding:16px 40px;font-family: YouYuan;">'+content+'</div>');
    $(".dialog1").autotype(ifAction);
}
/*
function ShowCG(id){
    //var newCG = "<img src=\""+docRoot+"/resources/cg/" + cg[id]+"\" class=\"cg_pic\">";
    //$("#cg_layer").html(newCG);
    $("#cg_layer")[0].style["background"] = 'url('+docRoot+"/resources/cg/1.jpg" + cg[id]+')';
    $("#cg_layer")[0].style["background-size"] = "cover";
    $("#cg_layer").fadeIn();
    if($(".cg_pic").width() > $("#cg_layer").width()){
        $("#cg_layer").scrollLeft(($(".cg_pic").width()-$("#cg_layer").width())/2);
    }
    $("#cg_layer").attr("onclick",'$("#cg_layer").hide();')
}*/

function text(e){ 
    var t=""; 
    e=e.childNodes || e;//如果传入的是元素，则继续遍历其子元素；否则假定它是一个数组 
    for(var i=0;i<e.length;i++){ 
        //如果不是元素，追回其文本值； 
        //否则，递归遍历所有元素的子节点； 
        t += e[i].nodeType != 1 ? e[i].nodeValue : text(e[i].childNodes); 
    } 
    return t; 
} 


//读档存档
function add_record(){
    $("#confirm_1").html('<div class="cancel" onclick="CloseConfirmDialog()"></div><div class="submit" onclick="add_record_submit()"></div>');
    $("#confirm_1").css("background", "url("+docRoot+"/resources/common/quicksave.png?v=2) no-repeat");
    $("#confirm_1").css("background-size", "auto 100%");
    $("#confirm_1").css("background-position", "center"); 
    $("#confirm").fadeIn();

}

function get_record(){
    $("#confirm_1").html('<div class="cancel" onclick="CloseConfirmDialog()"></div><div class="submit" onclick="get_record_submit()"></div>');
    $("#confirm_1").css("background", "url("+docRoot+"/resources/common/quickload.png?v=2) no-repeat");
    $("#confirm_1").css("background-size", "auto 100%");
    $("#confirm_1").css("background-position", "center"); 
    $("#confirm").fadeIn();

}
function CloseConfirmDialog(){
    $("#confirm").fadeOut();
}
function add_record_submit(){
    qrecord = {};
    qrecord.scene = action["scene"];
    qrecord.action = action["action"];
    SetStorage("miHoYo_bh2_gal_qrecord_"+game.episode,$.toJSON(qrecord));
    CloseConfirmDialog();
}
function get_record_submit(){
    CloseConfirmDialog();
    if(GetStorage("miHoYo_bh2_gal_qrecord_"+game.episode)){
        var record=$.parseJSON(GetStorage("miHoYo_bh2_gal_qrecord_"+game.episode));
        action["scene"] = record.scene;
        action["action"] = 0;
        //action["action"] = record.action;
        Action(record.scene);
    }
}

function get_score(){
    if(thisEnd.type=="bad" || GetStorage("miHoYo_bh2_gal_end_"+game.episode+"_"+thisEnd.id)){
        score_CloseConfirmDialog();
    }else{
        $("#confirm_1").html('<div class="score_cancel" onclick="score_CloseConfirmDialog()"></div> <div class="starts"><ul id="pingStar"><li rel="1" ></li><li rel="2" ></li><li rel="3" ></li><li rel="4" ></li><li rel="5" ></li></ul><input type="hidden" value="" id="startP"></div><div class="score-submit" onclick="score_submit()"></div>');
        $("#confirm_1").css("background", "url("+docRoot+"/resources/common/feedback.png?v=2) no-repeat");
        $("#confirm_1").css("background-size", "auto 100%");
        $("#confirm_1").css("background-position", "center");
        score_real();
        $("#confirm").fadeIn();
    }
}

function get_share(){
    $("#confirm_1").html('<div class="score_cancel" onclick="score_CloseConfirmDialog()"></div> <div class="cancel" onclick="share_submit()"></div><div class="submit" onclick="share()"></div>');
    $("#confirm_1").css("background", "url("+docRoot+"/resources/common/share.png?v=2) no-repeat");
    $("#confirm_1").css("background-size", "auto 100%");
    $("#confirm_1").css("background-position", "center");
    $("#confirm").fadeIn();
}

function score_CloseConfirmDialog(){
    $("#confirm").fadeOut();
    ClearCharas();
    ToggleWindow("menuscene");
    setTimeout(_ => {$(".home_btn").toggle()},450);
    setTimeout(_ => {$(".record").toggle()},450);//存档读档*********************
    action["scene"] = 0;
    action["action"] = 0;
    Action();
}
function score_submit(){
    SetStorage("miHoYo_bh2_gal_score_"+game.episode+"_"+thisEnd.id, "1");
    addScore(score,game.episode,thisEnd.id)
    $("#confirm").fadeOut();
    get_share();
}

function share_submit(){
    $("#confirm").fadeOut();
    ClearCharas();
    ToggleWindow("menuscene");
    setTimeout(_ => {$(".home_btn").toggle()},450);
    setTimeout(_ => {$(".record").toggle()},450);//存档读档*********************
    action["scene"] = 0;
    action["action"] = 0;
    StopAllSounds();
    isStart = 1;
}
 function score_real() {
 var s = document.getElementById("pingStar"),
  n = s.getElementsByTagName("li"),
  input = document.getElementById('startP'); //保存所选值
 clearAll = function () {
  for (var i = 0; i < n.length; i++) {
   n[i].className = '';
  }
 }
 for (var i = 0; i < n.length; i++) {
  n[i].onclick = function () {
   var q = this.getAttribute("rel");
   score=q;  
   clearAll();
   input.value = q;
   for (var i = 0; i < q; i++) {
    n[i].className = 'on';
   }
  }
  n[i].onmouseover = function () {
   var q = this.getAttribute("rel");
   clearAll();
   for (var i = 0; i < q; i++) {
    n[i].className = 'on';
   }
  }
  n[i].onmouseout = function () {
   clearAll();
   for (var i = 0; i < input.value; i++) {
    n[i].className = 'on';
   }
  }
 }
}

function skip(ifAction){
    clearInterval(timer);
    //$(".dialog1").attr('onclick','Action();$(this).attr(\'onclick\',\'\')');
    $(".dialog_click").attr('onclick','Action();$(this).attr(\'onclick\',\'skip()\')');
    $(".dialog1").css("cursor", "pointer");
    $(".dialog1").html(content);
}

var timer;
var content;
$.fn.autotype = function(ifAction) {
    //console.log("test");
    $(".dialog_click").attr('onclick','');
    //$(".dialog_click").attr("onclick","skip()");
    var $tt = $(this);
    var str = $tt.html();
    content=str;
    var index = 0;
    $(this).html('');
    if(!GetStorage("miHoYo_bh2_gal_conf_speed")){speed=25;}
    else if (GetStorage("miHoYo_bh2_gal_conf_speed") == "fast"){speed = 15;}
    else if (GetStorage("miHoYo_bh2_gal_conf_speed") == "normal"){speed = 25;}
    else if (GetStorage("miHoYo_bh2_gal_conf_speed") == "slow"){speed = 50;}
    timer = setInterval(function() {
        var current = str.substr(index, 1);
  
        if (current == '<') 
            index = str.indexOf('>', index) + 1;
        else 
            index++;
                
        $tt.html(str.substring(0, index));
                
        if (index >= str.length){
            clearInterval(timer);
            if(ifAction){
                //$(".dialog1").attr('onclick','Action();$(".dialog1").attr(\'onclick\',\'\')');
                $(".dialog_click").attr('onclick','Action();$(".dialog_click").attr(\'onclick\',\'\')');
                $(".dialog1").css("cursor", "pointer");
            }
        }
    }, speed);
};


//js震动

var rector=5;
var stopit=0 ;
var a=1;
var shake=0;
var shake_id="";

function startShake(time,id,type,range){
    if(range){
        rector=parseInt(range);
    }
    shake_id="";
    shake_id=id;
    init_new(shake_id);
    if(type=="updown"){
        rattleimage_updown();
        setTimeout(stoprattle,time*1000,shake_id);
    }else if(type=="leftright"){
        rattleimage_leftright();
        setTimeout(stoprattle,time*1000,shake_id);
    }else if(type="other"){
       rattleimage();
        setTimeout(stoprattle,time*1000,shake_id);
   }
}
function init_new(id){
    stopit=0;
    a=1;
    shake=document.getElementById(id);
    shake.style.left="0px";
    shake.style.top="0px";
    //console.log(shake.style.height+" and "+shake.style.width);
    shake.style.height="102%";
    shake.style.width="101%";
}

function rattleimage(){
if ((!document.all&&!document.getElementById)||stopit==1){
    return;    
}
if (a==1){
    shake.style.top=parseInt(shake.style.top)-rector+"px";
}
else if (a==2){
shake.style.left=parseInt(shake.style.left)-rector+"px";
}
else if (a==3){
shake.style.top=parseInt(shake.style.top)+rector+"px";
}
else if(a==4){
shake.style.left=parseInt(shake.style.left)+rector+"px";
}
if (a<4){
a++;
}else{
a=1;
}
setTimeout(rattleimage,50)
}

function rattleimage_updown(){
if ((!document.all&&!document.getElementById)||stopit==1){
return;    
}
if (a==1){
shake.style.top=parseInt(shake.style.top)-rector+"px";
}
else if (a==2){
shake.style.top=parseInt(shake.style.top)+rector+"px";
}
if (a<2){
a++;
}else{
a=1;
}
//console.log(shake.style.top);
    setTimeout(rattleimage_updown,50);
}

function rattleimage_leftright(){
if ((!document.all&&!document.getElementById)||stopit==1){
return;    
}
if (a==1){
shake.style.left=parseInt(shake.style.left)-rector+"px";
}
else if (a==2){
shake.style.left=parseInt(shake.style.left)+rector+"px";
}
if (a<2){
a++;
}else{
a=1;
}
setTimeout(rattleimage_leftright,50)
}

function stoprattle(id){
which=document.getElementById(id);
stopit=1
rector=5
which.style.left="0px";
which.style.top="0px";
which.style.height="100%";
which.style.width="100%";
}


var image_id=0;
function gotoLink(){
    if(image_id==0){
        window.open('http://wap.benghuai.com/','target','');
    }else if(image_id==1){
        window.open('http://event.benghuai.com/ip_product/index.php','target','');
    }
}

function tab(){  
    if(image_id==0){
        $(".album_list").css("background", "url("+docRoot+"/resources/common/intro_comic.png) no-repeat");     
        image_id=1;
    }else if(image_id==1){
        $(".album_list").css("background", "url("+docRoot+"/resources/common/intro_game.png) no-repeat");
        image_id=0;
    }
    $(".album_list").css("background-size", "auto 100%");
    $(".album_list").css("background-position", "center");
    
}

function share(){
    
    // 更新分享内容 UpdateShareApi(_shareTitle, _shareLink, _shareAvatar)


    ShowSharePad();
}

document.getElementById("loading").addEventListener("touchstart",function(event){event.preventDefault();return;});




window.onresize = function(){
    check_size();
}
function check_size(){
    var winWidth;
    var winHeight;
    //获取窗口宽度
   if (window.innerWidth)
   winWidth = window.innerWidth;
   else if ((document.body) && (document.body.clientWidth))
   winWidth = document.body.clientWidth;
   //获取窗口高度
   if (window.innerHeight)
   winHeight = window.innerHeight;
   else if ((document.body) && (document.body.clientHeight))
   winHeight = document.body.clientHeight;
   //通过深入Document内部对body进行检测，获取窗口大小
   if (document.documentElement && document.documentElement.clientHeight && document.documentElement.clientWidth)
   {
   winHeight = document.documentElement.clientHeight;
   winWidth = document.documentElement.clientWidth;
   }
   //alert($(".menuscene").height()+" "+$(".menuscene").width());
   if(winWidth<winHeight){
     $(".bottom").css("display", "");
   }else{
     $(".bottom").css("display", "none");
   }
 }

// Danh sách chương
function ToggleChapters(open){
    if(open){ $("#chapters").fadeIn(200); } else { $("#chapters").fadeOut(200); }
}
function JumpChapter(scene){
    ToggleChapters(false);
    clearInterval(timer);
    StopAllSounds();
    ClearCharas();
    $(".charactor_frame").css("opacity", 1);
    $(".dialog_click").attr("onclick", "");
    action["scene"] = scene;
    action["action"] = 0;
    isStart = 0;
    ToggleWindow("menuscene");
    $(".menu_btn_1").attr("onclick", "ToggleWindow(\"menuscene\")");
    Action();
}
