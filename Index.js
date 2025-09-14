<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DARK Panel</title>
<style>
body { font-family: Arial; background: #1c1c1c; color: #fff; display: flex; flex-direction: column; align-items: center; }
#qr { margin: 20px; }
#logs { margin-top: 20px; width: 90%; max-width: 600px; height: 200px; overflow-y: scroll; background: #000; padding: 10px; border-radius: 8px; }
input, button { margin: 5px; padding: 8px; border-radius: 4px; border: none; }
button { cursor: pointer; background: #4caf50; color: #fff; }
</style>
</head>
<body>
<h1>DARKEST Bot Panel</h1>
<p>Owner code required:</p>
<input type="text" id="codeInput" placeholder="Enter your code"/>
<button onclick="verifyCode()">Activate</button>
<div id="qr"></div>
<div id="logs"></div>

<script>
const ws = new WebSocket(`ws://${location.host}`);
const logsDiv = document.getElementById('logs');
const qrDiv = document.getElementById('qr');

function verifyCode(){
    const code = document.getElementById('codeInput').value;
    ws.send(JSON.stringify({ type: 'verify', code }));
}

ws.onmessage = (msg)=>{
    const data = JSON.parse(msg.data);
    if(data.type === 'log'){
        logsDiv.innerHTML += data.message + '<br>';
        logsDiv.scrollTop = logsDiv.scrollHeight;
    } else if(data.type === 'qr'){
        qrDiv.innerHTML = '<pre>'+data.qr+'</pre>';
    }
}
</script>
</body>
</html>
