const dropdown=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button")
const fromcurr=document.querySelector(".From select");
const tocurr=document.querySelector(".To select");
const msg=document.querySelector(".final-msg");


for(let select of dropdown){
    for(let code in countryList){
        let opt=document.createElement("option");
        opt.innerText=code;
        opt.value=code;
        if(select.name === "From" && code === "USD"){
            opt.selected="selected";
        }
        if(select.name === "To" && code === "PKR"){
            opt.selected="selected";
        }
        select.append(opt);
    }
    select.addEventListener("change",(evt)=>{
        flag(evt.target);

    })

}

const flag=(ele)=>{
    let curr=ele.value;
    let ccode=countryList[curr];
    let src=`https://flagsapi.com/${ccode}/flat/64.png`;
    let img=ele.parentElement.querySelector("img");
    img.src=src;

}

btn.addEventListener("click",async (ect)=>{
    ect.preventDefault();
    let am=document.querySelector("form input");
    let amval=am.value;
    if(amval==="" || amval<1){
        amval=0;
        am.value="0";
    }
    const from = fromcurr.value.trim().toUpperCase();
    const to = tocurr.value.trim().toUpperCase();

    console.log("From Currency:", from);
    console.log("To Currency:", to);

    const response = await fetch(`https://v6.exchangerate-api.com/v6/a37a815cc4535cb05ae1fbb3/latest/${from}`);
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    let data = await response.json();
    const rate = data.conversion_rates[to];
    console.log(rate);

    let final=amval*rate;
    update(amval,final,from,to);

})


const update=(amval,final,from,to)=>{
    msg.innerHTML=`${amval} ${from} = ${final} ${to}</b></i>`;
}
