
const from=document.getElementById('from');
const to=document.getElementById('to');

async function loadCurrencies(){
 const data=await fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json());
 const currencies=Object.keys(data.rates);

 currencies.forEach(c=>{
   from.innerHTML+=`<option>${c}</option>`;
   to.innerHTML+=`<option>${c}</option>`;
 });

 from.value='USD';
 to.value='INR';
}

async function convert(){
 let amount=document.getElementById('amount').value;
 let data=await fetch(`https://open.er-api.com/v6/latest/${from.value}`).then(r=>r.json());
 let rate=data.rates[to.value];
 let total=(amount*rate).toFixed(2);

 document.getElementById('result').innerText=`${amount} ${from.value} = ${total} ${to.value}`;

 let li=document.createElement('li');
 li.innerText=document.getElementById('result').innerText;
 document.getElementById('history').prepend(li);
}

function swapCurrencies(){
 let temp=from.value;
 from.value=to.value;
 to.value=temp;
}

loadCurrencies();
