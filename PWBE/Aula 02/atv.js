var livros = [
    {
        "titulo": "O Principe Cruel",
        "Autor": "Holly Black",
        "N_Paginas": 322,
    },

    {
        "titulo": "Continencia ao Amor",
        "Autor": "Tess Wakefield",
        "N_Paginas": 368,
    },

    {
        "titulo": "Um de nós está Mentindo",
        "Autor": "Karen M. McManus",
        "N_Paginas": 384, 
    },
];

livros.forEach( (livros) => {
    if(livros.titulo === "O Principe Cruel"){
        console.log(livros);
} );

livros.forEach( (livros, i) => {
    if(livros.titulo === "Continencia ao Amor") {
        livros.splice(i,1);
    }

} );


console.log(livros);

var novo = {
    "titulo": "Lady Klliers" , 
    "autor": "Tori Telfer",
    "N_PAginas": 382,
};

livros.push(novo);

livros.foreach( (livros, indice) => {
    if(livros.titulo === "Lady Killers") {
        livros.autor = "Tori Telfer";
    }
});