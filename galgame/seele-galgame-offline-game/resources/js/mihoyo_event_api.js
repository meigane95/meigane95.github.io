LOG_MODE = LOCAL_DEBUG_MODE = SHARE_DEBUG_MODE = !1;
share = {};
document.write(`
	<style>
	#share-pad {
		position: fixed;
		left: 0;
		bottom: -120px;
		width: 100%;
		height: 120px;
		background: none repeat-x;
		z-index: 999999;
	}

	#share-pad div img {
		height: 80px;
		width: auto;
		padding: 10px 10px;
	}
</style>
<div id="share-pad">
	<div style="margin:10px auto;display:table;height:100px"><img
			src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="><img
			src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" onclick="ShareTo(\'weixin\')"><img
			src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" onclick="ShareTo(\'weibo\')"><img
			src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" onclick="ShareTo(\'tieba\')"></div>
</div><img style="position:fixed;width:50%;height:auto;right:0;top:0;display:none;z-index:9999" id="weixin-hint"
	class="floating" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=">
`);
function InitShareApi(a, b, c, g, d, e, f) {
    LOCAL_DEBUG_MODE = a;
    SHARE_DEBUG_MODE = b;
    LOG_MODE = c;
    share.title = d;
    share.link = e;
    share.pic = f;
    share.signature = {};
    share.signature.noncestr = randomString(17);
    GetUrl();
    LOCAL_DEBUG_MODE || GetSignature()
}
function UpdateShareApi(a, b, c) {
    share.title = a;
    share.link = b;
    share.pic = c
}
function ShowSharePad() {
    $("#share-pad").animate({
        bottom: "0px"
    });
    setTimeout('$("#share-pad").animate({"bottom":"-120px"});', 6E3)
}
function GetUrl() {
    share.searchUrl = window.location.search ? window.location.search : "?from=other";
    share.totalUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + share.searchUrl
}
function GetFullUrl() {
    return window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search
}
function LogData(a, b) {
    if (LOG_MODE)
        if (xmlHttp = GetXmlHttpObject(), null == xmlHttp) alert("Browser does not support HTTP Request");
        else {
            if ("visit" == a) var c = b ? "./utils/mihoyo_event_api.php" + share.searchUrl + "&func=" + a + "&origin=" + b : "./utils/mihoyo_event_api.php" + share.searchUrl + "&func=" + a;
            else "share" == a && (c = b ? "./utils/mihoyo_event_api.php?func=" + a + "&origin=" + b : "./utils/mihoyo_event_api.php?func=" + a + "&origin=UNKNOWN");
            c = c + "&sid=" + Math.random();
            xmlHttp.onreadystatechange = LogDataStateChanged;
            xmlHttp.open("GET", c, !0);
            xmlHttp.send(null)
        }
}
function LogDataStateChanged() {}
function PostUserData() {
    xmlHttp = GetXmlHttpObject();
    if (null == xmlHttp) alert("Browser does not support HTTP Request");
    else {
        var a = "./utils/mihoyo_event_api.php" + share.searchUrl + "&func=event",
            a = a + "&sid=" + Math.random();
        xmlHttp.onreadystatechange = PostUserDataStateChanged;
        xmlHttp.open("GET", a, !1);
        xmlHttp.send(null)
    }
}
function PostUserDataStateChanged() {
    if (4 == xmlHttp.readyState || "complete" == xmlHttp.readyState) jsonData = eval("(" + xmlHttp.responseText + ")"), "gift" == jsonData.type && alert(jsonData.msg)
}
function GetSignature() {
    xmlHttp = GetXmlHttpObject();
    if (null == xmlHttp) alert("Browser does not support HTTP Request");
    else {
        var a = "http://event.mihoyo.com/weixin_api/getSignature.php?noncestr=" + share.signature.noncestr + "&sid=" + Math.random() + "&url=" + GetFullUrl().replace(/&/g, "replace_tag");
        xmlHttp.onreadystatechange = wxResponse;
        xmlHttp.open("GET", a, !0);
        xmlHttp.send(null)
    }
}
function wxResponse() {
    if (4 == xmlHttp.readyState || "complete" == xmlHttp.readyState) getSignature = eval("(" + xmlHttp.responseText + ")"), share.signature.timestamp = getSignature.timestamp, share.signature.signature = getSignature.signature, wx.config({
        debug: SHARE_DEBUG_MODE,
        appId: "wx281e4403d36c05ee",
        timestamp: share.signature.timestamp,
        nonceStr: share.signature.noncestr,
        signature: share.signature.signature,
        jsApiList: ["onMenuShareTimeline", "onMenuShareAppMessage", "onMenuShareQQ"]
    }), wx.ready(function () {
        wx.onMenuShareTimeline({
            title: share.title,
            link: share.link + "?origin=weixin",
            imgUrl: share.pic,
            success: function () {
                SHARE_DEBUG_MODE && alert("success!");
                LogData("share", "weixin")
            },
            cancel: function () {
                SHARE_DEBUG_MODE && alert("canceled!")
            }
        });
        wx.onMenuShareAppMessage({
            title: share.title,
            desc: "",
            link: share.link + "?origin=weixin",
            imgUrl: share.pic,
            type: "link",
            dataUrl: "",
            success: function () {
                SHARE_DEBUG_MODE && alert("success!");
                LogData("share", "weixin")
            },
            cancel: function () {
                SHARE_DEBUG_MODE && alert("canceled!")
            }
        });
        wx.onMenuShareQQ({
            title: share.title,
            desc: "",
            link: share.link + "?origin=qq",
            imgUrl: share.pic,
            success: function () {
                SHARE_DEBUG_MODE && alert("success!");
                LogData("share", "qq")
            },
            cancel: function () {
                SHARE_DEBUG_MODE && alert("canceled!")
            }
        })
    })
}
function ShareTo(a) {
    "weibo" == a && (LogData("share", "weibo"), tmpStartLink = share.link + "?origin=weibo", window.open("http://service.weibo.com/share/share.php?appkey=&title=" + share.title + "&url=" + tmpStartLink + "&pic=" + share.pic + "&searchPic=false&style=simple"));
    "tieba" == a && (LogData("share", "tieba"), tmpStartLink = share.link + "?origin=tieba", window.open("http://tieba.baidu.com/f/commit/share/openShareApi?title=" + share.title + "&url=" + tmpStartLink));
    "weixin" == a && ($("#weixin-hint").show(), setTimeout('$("#weixin-hint").fadeOut();', 6E3), wx.ready(function () {
        wx.onMenuShareTimeline({
            title: share.title,
            link: share.link + "?origin=weixin",
            imgUrl: share.pic,
            success: function () {
                SHARE_DEBUG_MODE && alert("success!");
                LogData("share", "weixin")
            },
            cancel: function () {
                SHARE_DEBUG_MODE && alert("canceled!")
            }
        });
        wx.onMenuShareAppMessage({
            title: share.title,
            desc: "",
            link: share.link + "?origin=weixin",
            imgUrl: share.pic,
            type: "link",
            dataUrl: "",
            success: function () {
                SHARE_DEBUG_MODE && alert("success!");
                LogData("share", "weixin")
            },
            cancel: function () {
                SHARE_DEBUG_MODE && alert("canceled!")
            }
        });
        wx.onMenuShareQQ({
            title: share.title,
            desc: "",
            link: share.link + "?origin=qq",
            imgUrl: share.pic,
            success: function () {
                SHARE_DEBUG_MODE && alert("success!");
                LogData("share", "qq")
            },
            cancel: function () {
                SHARE_DEBUG_MODE && alert("canceled!")
            }
        })
    }))
};