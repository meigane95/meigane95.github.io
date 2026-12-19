xmlData = {
	"./resources/episode/2.xml":`<data>
    <config>
        <ratio>1.7777777</ratio>
    </config>
    <bgms>
    	<bgm name="blackseele" />
		<bgm name="bronyaandseele" />
		<bgm name="inthelab" />
		<bgm name="outthelab" />
		<bgm name="peace"/>
		<bgm name="seelegodie"/>
		<bgm name="seelehahaha"/>
		<bgm name="seelesister"/>
		<bgm name="soundeffectpa"/>
		<bgm name="soundeffectzizi"/>
    </bgms>
    <charactors>
        <charactor name="雷电芽衣" color="white" id="0" src="0.png"/>       
        <charactor name="雷电芽衣" color="white" id="1" src="1.png"/>
        <charactor name="琪亚娜" color="white" id="2" src="2.png"/>
        <charactor name="琪亚娜" color="white" id="3" src="3.png"/>
		<charactor name="琪亚娜" color="white" id="4" src="4.png"/>
		<charactor name="布洛妮娅" color="white" id="5" src="5.png"/>
		<charactor name="希儿" color="white" id="6" src="6.png"/>
		<charactor name="希儿" color="white" id="7" src="7.png"/>
        <charactor name="雷电芽衣" color="white" id="8" src="8.png"/>
        <charactor name="雷电芽衣" color="white" id="9" src="9.png"/>
		<charactor name="琪亚娜" color="white" id="10" src="10.png"/>
		<charactor name="琪亚娜" color="white" id="11" src="11.png"/>
		<charactor name="琪亚娜" color="white" id="12" src="12.png"/>
		<charactor name="布洛妮娅" color="white" id="13" src="13.png"/>
		<charactor name="希儿" color="white" id="14" src="14.png"/>
		<charactor name="希儿" color="white" id="15" src="15.png"/>
        <charactor name="？？？" color="white" id="16" src="16.png"/>
        <charactor name="？？？" color="white" id="17" src="17.png"/>	
        <charactor name="？？？" color="white" id="18" src="18.png"/>
	</charactors>
    <story title="幻海密室">
        <scene id="0" background="title01.jpg" bgm="no">
			<cg src="title01.jpg" />
		    <goto goto="1" />
	    </scene>
        <scene id="1" background="inlab02.jpg" bgm="blackseele">
			<text>逐渐消失的少女，漂浮在了实验室内。</text>
			<text>首先失去知觉的是手。</text>
			<text>仿佛从未生长过那般，从大气中被抹去了。</text>
            <show chara="16" position="center"/>
			<speak chara="16">不行！</speak>
			<alpha position="center" value="0.8"/>
			<text>少女已经知道，这场实验已经失败了。</text>	
            <alpha position="center" value="1"/>		
			<speak chara="16">不能……在这里……</speak>
			<alpha position="center" value="0.8"/>
			<text>所做的一切都只是垂死挣扎。</text>
			<text>如果实验不能成功的话，自己在这里的意义也完全没有了。</text>
			<text>为了自己所爱之人牺牲自己的意义，明明已经做到了这个地步……</text>
			<text>却也不过是徒劳而已。</text>
			<text>她没有改变任何人，也没能改变任何现状。</text>
			<alpha position="center" value="1"/>
			<speak chara="16">布洛妮娅姐姐……布洛……妮娅……</speak>
			<alpha position="center" value="0.8"/>
			<text>到最后，连呼唤所爱之人名字的力气都已经失去了。</text>
			<text>少女最后的呼唤，就仿佛落入无波古井里的一滴泪。</text>
			<text>随着湮没于虚空的自我一起，化作空间的涟漪。</text>
			<text>直至——</text>
			<text>仿佛从未存在过一般。</text>
			<text>然后，从最深邃的黑暗中传来少女追寻的话语——</text>
		<goto goto="2"/>
		</scene>
	    <scene id="2" background="inlab02.jpg" bgm="seelesister">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<show chara="17" position="center"/>
			<alpha position="center" value="1"/>
			<speak chara="17">你在哪里啊，布洛妮娅姐姐？</speak>
			<goto goto="3"/>
		 </scene>
		 <scene id="3" background="title02.jpg" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="title02.jpg"/>
			<goto goto="4"/>
		</scene>
		 <scene id="4" background="outlab01.jpg" bgm="outthelab"> 
			<show chara="3" position="left"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="3">呜哇，这是什么地方啊……咳…</speak>
            <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">这里——</speak>
			<alpha position="right" value="0.8"/>
			<text>首先入目的是钢架结构的墙壁，大概是长时间无人维修的关系，上面全是斑斑的锈迹。</text>
			<text>墙壁上应急的冷光灯，似乎由于电路并不灵敏，不断闪烁着。</text>
			<alpha position="right" value="1"/>
			<speak chara="0">啊……</speak>
			<alpha position="right" value="0.8"/>
			<text>走廊的外壁，由钢化玻璃构成，走廊外的场景几乎是一览无余。</text>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="5">根据布洛妮娅的检测，我们确实在某个研究机构的实验室中……</speak>
            <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="3">实验室？可是这里……应该是在海底吧！！</speak>
			<alpha position="left" value="0.8"/>
			<text>走廊外是海。</text>
			<alpha position="left" value="1"/>
			<speak chara="3">……唔，感觉好奇怪。而且，我们到底是怎么到这个鬼地方来的？</speak>
			<alpha position="left" value="0.8"/>
			<hide position="right"/>
			<show chara="1" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="1">怎么到这里的吗……我记得我们之前是在沙滩上？</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<speak chara="5">是的，如果布洛妮娅的记忆没有丢失，我们之前确实因为检测到了非常混乱的崩坏能反应，追踪到了海边。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="3">之后呢、之后到底发生了什么——</speak>
			<alpha position="left" value="0.8"/>
			<text>从脑海中一闪而过的，没有边际的黑暗，沉沦向下的意识。</text>
			<text>不断扭曲的空间。</text>
			<text>扭曲、扭曲、扭曲、扭曲、扭曲——</text>
			<alpha position="left" value="1"/>
			<speak chara="3">呃……</speak>
            <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">布洛妮娅推测，是因为过于紊乱的崩坏能形成空间扭曲将我们传送到了这里……</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="1" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="1">崩坏能，空间扭曲，实验室……这里到底是怎么回事……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">目前还不清楚，但是布洛妮娅觉得，先找到崩坏源才是关键。</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="2" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="2">说得对！反正只要处理了崩坏源，其他的都随便啦~</speak>
			<alpha position="left" value="0.8"/>
			<hide position="right"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="0">总觉得事情没那么简单……不过，现在也没有其他办法，走吧。</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="5" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="5">……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">布洛妮娅，有什么不对吗？</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">不……没有问题，可能只是布洛妮娅的系统被崩坏能扰乱了……</speak>
			<goto goto="5"/>
		</scene>
		<scene id="5" background="title03.jpg" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
		    <cg src="title03.jpg"/>
			<goto goto="6"/>
		</scene>
		<scene id="6" background="outlab02.jpg" bgm="outthelab">
            <show chara="1" position="left"/>
			<show chara="2" position="right"/>
			<alpha position="left" value="1"/>
			<alpha position="right" value="0.8"/>
			<speak chara="1">这个是……脚印？</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
		    <speak chara="2">这里以前是实验室，有脚印有什么奇怪的？</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>			
			<speak chara="1">…但是，现在这里应该没有人才对。</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">这个脚印……很新，但是，一直朝着走廊的另一边。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="1">真难想象在这种地方还有人生活着吗？</speak>
			<hide position="right"/>
			<show chara="2" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="2">嘛！人类的生命可是很顽强的。</speak>
            <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="1">这里可是崩坏能聚集的区域，正常的人类根本活不了那么久。</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">……很熟悉。</speak>
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="1">布洛妮娅？</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">这里的构造，和以前改造布洛妮娅的实验室十分类似，但是……</speak>
			<hide position="left"/>
			<show chara="2" position="left"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">难道说，这就是那个实验室？</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">……不，不可能的。那个实验室并不在这片海域。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">可能那个实验室在全世界有很多个一模一样的啦！</speak>
			<speak chara="2">不管怎么样，先跟着这个脚步走，是人是鬼，到时候就知道了。</speak>
			<hide position="right"/>			
			<show chara="0" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">琪亚娜，你这样在恐怖片里是活不过五分钟的……</speak>
			<alpha position="right" value="0.8"/>
			<text>走廊的另一边没有光。</text>
			<text>看来只有这条走廊能够看到实验室外面，海洋的景象。</text>
			<text>当站在有光亮的地方时，就显得走廊尽头生锈而朽败的房间愈加黑暗。</text>
			<text>就在犹豫着是否进入被紧急灯的冷光照射的实验室走廊时——</text>
			<text>"嘻嘻……"</text>
			<text>走廊的另一端隐约传来了诡异的笑声。</text>
			<hide position="left"/>
			<show chara="4" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="4">谁！！谁在那里！！难道是鬼吗！哇芽衣快来救我！！</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">琪亚娜！那个不是鬼，好像……只是一个小女孩而已。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">黑色的…影子…一闪而过，呼啦一下，吓死了……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">好啦好啦，我们都在你身边，没事的。</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="5" position="left"/>	
			<alpha position="left" value="1"/>
			<speak chara="5">——！芽衣姐姐，琪亚娜，那好像是布洛妮娅以前认识的人！</speak>
			<speak chara="5">布洛妮娅，必须找到她！</speak>
			<hide position="left"/>
            <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">布洛妮娅！</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<show chara="4" position="left"/>
			<speak chara="4">这家伙，怎么又乱跑了……快点，我们快点追上去！</speak>
			<goto goto="7" />
		</scene>
		<scene id="7" background="allblack.jpg" bgm="soundeffectzizi">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
		    <text>电流声【滋——滋——】</text>
			<goto goto="8"/>
		</scene>
		<scene id="8" background="allblack.jpg" bgm="soundeffectpa">
		    <text>小小的爆炸声【啪——】</text>
			<goto goto="9"/>
		</scene>
		<scene id="9" background="inlab01.jpg" bgm="inthelab">
		    <show chara="4" position="left"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">怎么回事……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">难道说是供电出了故障吗！</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">好了我们得快点找到布洛妮娅那家伙，在这种地方走散可不是闹着玩的。</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">不对……</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">咦，怎么回事？这里……</speak>
			<alpha position="left" value="0.8"/>
			<text>昏暗的冷光灯，破碎的培养皿，就仿佛一场剧烈的扭曲和爆炸曾经在这里发生过。</text>
			<text>出现在眼前的场景，无疑可被称为是「实验室」这一概念的残骸。</text>
			<text>遭受了这等程度的毁灭，地上就算出现再多具尸体也不奇怪。</text>
			<text>但相较之下，这里却比那条走廊显得更加干净。</text>
			<alpha position="right" value="1"/>
			<speak chara="0">这里……不是我们刚刚在的地方。</speak>
			<goto goto="10"/>
		</scene>
		<scene id="10" background="title04.jpg" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="title04.jpg"/>
			<goto goto="11"/>
		</scene>
		<scene id="11" background="inlab02.jpg" bgm="bronyaandseele">
		    <text>她的手无法触及那个背影。</text>
			<text>她没法改变任何人，也没法改变任何现状。</text>
			<text>除非其中一方停止，恐怕这场追逐将如此继续下去。</text>
			<show chara="5" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="5">希儿——！</speak>
			<alpha position="left" value="0.8"/>
			<text>就像是听到了她的呼唤，眼前背影的主人怔住，然后停下了，转过身来。</text>
			<text>转过身来的女孩——</text>
			<show chara="6" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="6">姐姐…是布洛妮娅姐姐…吗？</speak>
			<alpha position="right" value="0.8"/>
			<text>她这样说道。</text>
			<alpha position="left" value="1"/>
			<speak chara="5">希儿…真的是你…</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">真的是布洛妮娅姐姐！希儿，希儿好想你！</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">布洛妮娅也是，自从半年前，你从孤儿院消失之后…我以为再也见不到你了。</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">半年…我不知道，我记得最后的事情是在一周前…</speak>
			<speak chara="6">那个时候，在进行实验，实验快要成功了…但是那之后，我怎么也想不起来。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">一周前…难道是这里的崩坏能扭曲了时间吗？</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">不知道…好像，发生了什么不好的事情，希儿每次回想起来，都会觉得头很痛。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">没关系，只要从这里出去，一切都会好起来的。</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">布洛妮娅姐姐…？</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">没事的，希儿的身边……有布洛妮娅在。</speak>
			<goto goto="12"/>
		</scene>
		<scene id="12" background="inlab02.jpg" bgm="blackseele">
		    <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">有布洛妮娅在吗…哼哼哼…你还是像以前那么天真啊，姐姐大人~</speak>
		    <goto goto="13"/>
		</scene>
		<scene id="13" background="inlab02.jpg" bgm="seelehahaha">
		    <hide position="right"/>
			<show chara="7" position="right"/>
			<speak chara="7">……哈哈哈哈哈哈……</speak>
		<goto goto="14"/>
		</scene>
		<scene id="14" background="inlab02.jpg" bgm="blackseele">
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">希儿？</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="7">真是可笑至极。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">你……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="7">诶呀，『不管如何，布洛妮娅姐姐都会在你的身边的。』真是好听呀。</speak>
			<speak chara="7">可是啊，姐姐大人，为什么，那个时候，在那个希儿最需要你的时候——</speak>
			<speak chara="7">为了拯救你，参加X-10的改造实验，注射过量崩坏能，忍受超乎常理的痛苦，</speak>
			<speak chara="7">为了通过实验动用了不该在此刻动用的圣痕的力量，甚至濒临消失。</speak>
			<speak chara="7">即使如此她还在不断呼唤着你的名字。</speak>
			<speak chara="7">即使如此，转化成了量子态，在没有观测者的情况下连自身的存在也无法持续，</speak>
			<speak chara="7">希儿也如同抱着宝箱一样维护着对你的思念。</speak>
			<speak chara="7">那么，姐姐大人，在希儿最需要你的时候——</speak>
			<goto goto="15"/>
		</scene>
		<scene id="15" background="inlab02.jpg" bgm="seelesister">
		    <speak chara="7">你在哪里呢？</speak>
			<goto goto="16"/>
		</scene>
		<scene id="16" background="title05.jpg" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="title05.jpg"/>
			<goto goto="17"/>
		</scene>
		<scene id="17" background="inlab01.jpg" bgm="inthelab">
		    <show chara="2" position="left"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">这里，以前是实验室吧……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">嗯，不过看上去像是被什么东西给毁灭了一样。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">难道说，这是制造人形兵器的实验机构，结果实验失败，兵器暴走就把这里给拆了？</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">这个玩笑可不好笑。</speak>
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">话说回来，芽衣你在找什么呢。</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">如果是实验的话，实验档案和数据都会保存在关键区域。</speak>
			<speak chara="0">这种程度的爆炸还不至于会毁掉，有了！</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">实验档案？</speak>
		    <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">…试验代号X-10…实验目的，改造人体以承载崩坏能，操控战术机甲。</speak>			
			<speak chara="0">五次实验失败，实验体……死亡。最后一次实验的实验体是希尔·芙乐艾……</speak>
			<speak chara="0">名为希儿·芙乐艾的少女完全控制了崩坏能，但是实验失败，崩坏能崩溃，实验体暴走……转化为了量子态。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">量子态，什么是量子态啊芽衣……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">如果成为了量子态的话…就意味着希儿·芙乐艾变成了概率云…</speak>
			<speak chara="0">这样她就只能在有特定的观测者的情况下存在。</speak>
			<speak chara="0">只有让她相信自己在被观测，自己依然存在，她才不会消失。</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="4" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="4">芽衣，不对，紊乱的崩坏能开始躁动起来了……</speak>
			<speak chara="4">这个地方已经快要塌掉了！</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">我知道了，我们现在赶紧赶到崩坏源那边去。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">崩坏源？难道不应该先离开这里再说嘛！</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">突然躁动的崩坏能如果和布洛妮娅有关，我们就必须得去。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">好吧…让我看看，现在整个崩坏能形成的漩涡…中心在那个方向！</speak>
			<goto goto="18"/>
		</scene>
		<scene id="18" background="title06.jpg" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="title06.jpg"/>
			<goto goto="19"/>
		</scene>
		<scene id="19" background="inlab02.jpg" bgm="blackseele">
		    <show chara="7" position="right"/>
			<show chara="5" position="left"/>
			<alpha position="right" value="1"/>
			<alpha position="left" value="0.8"/>
			<speak chara="7">只有你在这里，希儿才能够一直存在，因为姐姐大人你是特殊的……</speak>
			<speak chara="7">只要你在这里，希儿就会相信自己依然存在，希儿就不会消失了……</speak>
			<goto goto="20"/>
		</scene>
		<scene id="20" background="inlab02.jpg" bgm="seelegodie">
		    <speak chara="7">请为了希儿永远地留在这里吧~姐姐大人。</speak>
			<goto goto="21"/>
		</scene>
		<scene id="21" background="inlab02.jpg" bgm="blackseele">
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">……</speak>
			<alpha position="left" value="0.8"/>
			<text>漂浮在黑色阴影中的少女，手中的镰刀高高举起。</text>
			<text>然后，挥下——</text>
			<hide position="left"/>
			<show chara="4" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="4">住手！！</speak>
			<goto goto="22"/>
		</scene>
		<scene id="22" background="kianavsseele.jpg" bgm="blackseele">
		    <hide position="left"/>
			<hide position="right"/>
			<text>手中的枪支碰撞到了镰刀外刃上。</text>
			<text>发出了金属摩擦的声响。</text>
			<text>在一瞬间的对峙中，希儿背后的阴影涌动了一下。</text>
			<text>挥舞过来的镰刀，在一瞬间改变了方向，横向劈了过来。</text>
			<text>明明是避之不及的斩击，却未能达到预期的效果。</text>
			<text>近距离的子弹打在了镰刀的刀刃上，在最后一秒的时候以巨大的冲击力挡开了镰刀。</text>
			<text>所斩下的也不过是几丝碎发而已。</text>
		    <goto goto="23"/>
		</scene>
		<scene id="23" background="inlab02.jpg" bgm="blackseele">
			<show chara="4" position="left"/>
			<show chara="7" position="right"/>
			<alpha position="right" value="1"/>
			<alpha position="left" value="0.8"/>
			<speak chara="7">哼，居然来了帮手吗……</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">布洛妮娅，你是傻了吗！敌人的镰刀都快架到你脖子上了，动都不动一下？</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">那不是敌人，那是希儿。那是…布洛妮娅的妹妹。</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">哇现在的妹妹都是这样动不动要杀人的角色了吗，也太可怕了一点吧。</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">不，全都是因为我的错，希儿才会变成这样。</speak>
			<speak chara="5">如果，我留下来，可以让希儿活下去的话……</speak>
			<hide position="left"/>
			<show chara="0" position="left"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="0">不许说这样的话，布洛妮娅！</speak>
			<speak chara="0">你不是为了在这个时候死去，才活到现在的。</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">芽衣姐姐……</speak>
			<hide position="left"/>
			<show chara="7" position="left"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="7">只要把布洛妮娅留在这里就好了……这样的话……希儿也会得到幸福。</speak>
			<speak chara="7">这样的话，我也可以，完全得到她……</speak>
			<alpha position="left" value="0.8"/>
			<text>黑色的阴影突然扩散开来。</text>
			<text>崩坏能在那双黑色的手中旋转成漩涡，空间和维度就像是任人揉捏一般。</text>
			<text>然而，那漩涡却突然震荡起来。</text>
			<text>同时，黑色的阴影也痛苦地扭曲着。</text>
			<hide position="left"/>
			<show chara="6" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="6">不……</speak>
			<speak chara="6">不行……不能对……布洛妮娅……姐姐……</speak>
			<hide position="left"/>
			<show chara="7" position="left"/>
			<speak chara="7">可恶，偏偏是在这个时候。你真的要阻止我吗？</speak>
			<alpha position="left" value="0.8"/>
			<text>没有回答。只是，那黑色的阴影又蜷缩了几分。</text>
			<text>仅仅是这样，或许某种意志已经传达到了。</text>
			<alpha position="left" value="1"/>
			<speak chara="7">好吧…算了，布洛妮娅，看来今天只能暂时放你一马了，不过——</speak>
			<speak chara="7">总有一天，我会让你永远待在希儿身边的——</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">希儿……</speak>
			<goto goto="24"/>
		</scene>
		<scene id="24" background="allblack.jpg" bgm="peace">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<text>少女的身影沉入黑暗之中。</text>
			<text>四周躁动的崩坏能让整个实验室的残骸开始颤栗起来。</text>
			<text>空间被扭曲，身躯感觉不断地被巨大的力量拉扯着。</text>
			<text>但是比起这份痛楚来说，真正的痛苦来自于内心深处的不安。</text>
			<text>就仿佛是梦境。</text>
			<text>一场恶劣至极的梦。</text>
			<text>在醒来之后，犹有余音。</text>
		    <goto goto="25"/>
		</scene>
		<scene id="25" background="end.jpg" bgm="peace">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
		    <cg src="end.jpg"/>
		    <end id="2" type="good" good="2">游戏结束，感谢您的欣赏！</end>
		</scene>
	</story>
</data>`
}

function LoadXmlFile(xmlFile)//xmlFile 是xml文件的地址
{   
	console.log("xmlhttp-emulator: Loading "+xmlFile);
    let xmlDom = null;
	let parser = new DOMParser();
	xmlDom = parser.parseFromString(xmlData[xmlFile],"text/xml");
	return xmlDom;
}
