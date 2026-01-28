const selectCategoria = document.querySelector("#categoria");
const inputValor = document.querySelector("#valor");
const btnFiltrar = document.querySelector("#filtrar");

const btnMenu = document.querySelector("#btn-menu");
const menuLateral = document.querySelector("#menu-lateral");

btnMenu.addEventListener("click", () => {
    if(menuLateral.style.left === "" || menuLateral.style.left === "-200px") {
        menuLateral.style.left = "0";
    }
    else {
        menuLateral.style.left = "-200px"
    }

    /*console.log(menuLateral.style.left);*/
});

const produtos = [
    {
        imagem: "https://cartier.vtexassets.com/arquivos/ids/157536-800-auto?v=636960346315070000&width=800&height=auto&aspect=true",
        nome: "Anel Love Com Pavé",
        valor: 81500
    },
    {
        imagem: "https://www.cartier.com/dw/image/v2/BGTJ_PRD/on/demandware.static/-/Sites-cartier-master/default/dw8df1194f/images/large/11e360def53a513fbb060554dc0f2430.png?sw=750&sh=750&sm=fit&sfrm=png",
        nome: "Leve Bracelet Classic Model",
        valor: 58500
    },
    {
        imagem: "https://static.vhsys.com/vh-drive/produtos/28047622/2765_1_afc798f.jpg",
        nome: "Pulseira Juste Un Clou",
        valor: 375000
    },
    {
        imagem: "https://cartier.vtexassets.com/arquivos/ids/241346-800-auto?v=638751562083000000&width=800&height=auto&aspect=true",
        nome: "Colar Trinity Box, Semi-Pavé",
        valor: 57500
    },
    {
        imagem: "https://cartier.vtexassets.com/arquivos/ids/164021/B7013800_1.jpg?v=636960471080100000",
        nome: "Colar Love",
        valor: 39000
    },
    {
        imagem: "https://cartier.vtexassets.com/arquivos/ids/209200-1200-auto?v=637629229290000000&width=1200&height=auto&aspect=true",
        nome: "Colar Love de Cartier",
        valor: 123000
    },
    {
        imagem: "https://hrd-live.cdn.scayle.cloud/images/d868d0630fc67adf2e6651836a460fa0.jpg?brightness=1&width=922&height=1230&quality=75&bg=ffffff",
        nome: "Colar Juste Un Clou",
        valor: 57500
    }
];

const card = document.querySelector(".box");
const main = document.querySelector("main");

var valormaximo = 0;

produtos.forEach((produto) => {
    let novoCard = card.cloneNode(true);

    novoCard.querySelector("img").src = produto.imagem;
    novoCard.querySelector(".nome").innerHTML = produto.nome;
    novoCard.querySelector(".valor").innerHTML = "R$ " + produto.valor;
    novoCard.querySelector(".categoria").innerHTML = produto.categoria;

    main.appendChild(novoCard);

    if (produto.valor > valormaximo) {
        valormaximo = produto.valor;
    }
});

inputValor.max = valormaximo;

const busca = document.querySelector("#busca");

busca.addEventListener("keyup", () => {
    main.childNodes.forEach((box) => {
        if(box.innerHTML.contains(busca.value)){
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }
    });
});

btnFiltrar.addEventListener("click", (event) => {
    event.preventDefault();

    const catSel = selectCategoria.value;
    const valSel = inputValor.value;

    main.childNodes.forEach((box) => {
        if (box.innerHTML) {
            const boxCat = box.querySelector(".categoria").innerHTML;
            const valBox = Number(box.querySelector(".valor").innerHTML.split(" ")[1]);
            
            if (catSel === 0 && valSel == 0) {
                box.style.display = "block";
            }
            else if(boxCat === catSel && (valSel == 0 || valBox <= valSel)) {
                box.style.display = "block";
            }
            else {
                box.style.display = "none";
            }
        }

    });
});