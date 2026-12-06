/**
 * Created by Tw93 on 2017/1/31.
 */

document.addEventListener("DOMContentLoaded", function () {

  var zoomImgs = document.querySelectorAll('.entry-content img');
  (zoomImgs && zoomImgs.length > 0) && loadScript("https://gw.alipayobjects.com/os/k/s3/lightense.min.js", function () {
    Lightense && Lightense(zoomImgs,{
      background: 'rgba(255, 255, 255, .8)',
    });
  });

  if (!isPC()) {
    return;
  }
  var beforeScrollTop = document.documentElement.scrollTop;
  document.addEventListener("scroll", function () {
    var afterScrollTop = document.documentElement.scrollTop;
    var delta = afterScrollTop - beforeScrollTop;
    document.getElementById("J_header").setAttribute('class', (delta > 0 && afterScrollTop > 0) ? 'header-menu header-menu-overflow' : 'header-menu');
    beforeScrollTop = afterScrollTop;
  });

  var qrTextEl = document.getElementById('J_qr_text');
  var isShowQr = qrTextEl && qrTextEl.offsetParent;
  isShowQr && loadScript('https://gw.alipayobjects.com/os/k/qa/qrcode.min.js', function () {
    QRCode && new QRCode(document.getElementById("J_qr_code"), {
      width: 128,
      height: 128,
      useSVG: true,
      text: window.location.href,
      correctLevel: QRCode.CorrectLevel.L
    });
  });

}, false);

function isPC() {
  var userAgentInfo = navigator.userAgent;
  var Agents = ["Android", "iPhone", "Windows Phone", "iPad", "iPod"];
  var flag = true;
  for (var v = 0; v < Agents.length; v++) {
    if (userAgentInfo.indexOf(Agents[v]) > 0) {
      flag = false;
      break;
    }
  }
  return flag;
}

function loadScript(url, callback) {
  var script = document.createElement("script")
  script.type = "text/javascript";
  if (script.readyState) {
    script.onreadystatechange = function () {
      if (script.readyState == "loaded" ||
        script.readyState == "complete") {
        script.onreadystatechange = null;
        callback();
      }
    };
  } else {
    script.onload = function () {
      callback();
    };
  }
  script.src = url;
  document.body.appendChild(script);
}
