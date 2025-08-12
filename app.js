//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const amigos = [];

        function adicionarAmigo() {
            const input = document.getElementById("amigo");
            const nome = input.value.trim();

            if (nome === "") {
                alert("Digite um nome válido.");
                return;
            }

            if (amigos.includes(nome)) {
                alert("Este nome já foi adicionado.");
                return;
            }

            amigos.push(nome);
            input.value = "";
            atualizarLista();
        }

        function atualizarLista() {
            const lista = document.getElementById("listaAmigos");
            lista.innerHTML = "";

            amigos.forEach(amigo => {
                const li = document.createElement("li");
                li.textContent = amigo;
                lista.appendChild(li);
            });
        }

        function sortearAmigo() {
            if (amigos.length < 2) {
                alert("Adicione pelo menos 2 amigos para sortear.");
                return;
            }

            const sorteio = embaralhar([...amigos]);
            const resultado = document.getElementById("resultado");
            resultado.innerHTML = "";

            for (let i = 0; i < amigos.length; i++) {
                const amigo = amigos[i];
                const amigoSecreto = sorteio[(i + 1) % amigos.length];

                const li = document.createElement("li");
                li.textContent = `${amigo} tirou ${amigoSecreto}`;
                resultado.appendChild(li);
            }
        }

        function embaralhar(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }
