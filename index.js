let src = "https://catfact.ninja/fact";
async function arr(){
    let p = await axios.get(src);
    return p.data.fact;
};

let b = document.querySelector("button");
let c = document.querySelector("p");
b.addEventListener("click",async ()=>{
    let z = await arr();
    c.textContent = z ;
});