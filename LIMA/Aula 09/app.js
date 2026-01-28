let count = 0;

const valor = document.querySelector("#valor");
const btns = document.querySelectorAll(".btn");

btns.forEach(function (btn) {
    btn.addEventListener("click", function (e){
        const styles = e.currentTarget.classList; 

        if(styles.contains("menos")) {
            count--;
        }
        else if(styles.contains("mais")) {
            count++;
        }
        else {
            count = 0;
        }
        if(count > 0){
            valor.style.color = "green";
        }
        else if(count < 0){
            valor.style.color = "red";
        }
        else{
            valor.style.color = "#222";
        }
        if (count >= 0 && count <= 50 && count % 10 === 0) {
            const cores = ["orange", "yellow", "purple", "pink", "blue"];
            const indice = count / 10;
            document.body.style.backgroundColor = cores[indice];
        }
        valor.textContent = count;
    });
});

