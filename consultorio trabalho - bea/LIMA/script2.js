    const consultas = JSON.parse(localStorage.getItem("consultas")) || [];

        const total = document.querySelector("#total");
        const porStatus = document.querySelector("#por-status");
        const porEspecialidade = document.querySelector("#por-especialidade");
        const voltar = document.querySelector("#voltar");

        total.textContent = consultas.length;

        
        const statusContagem = {};
        consultas.forEach(c => {
            statusContagem[c.status] = (statusContagem[c.status] || 0) + 1;
        });

        porStatus.innerHTML = "";
        for (let status in statusContagem) {
            porStatus.innerHTML += `<li>${status}: ${statusContagem[status]}</li>`;
        }

        const espContagem = {};
        consultas.forEach(c => {
            espContagem[c.especialidade] = (espContagem[c.especialidade] || 0) + 1;
        });

        porEspecialidade.innerHTML = "";
        for (let esp in espContagem) {
            porEspecialidade.innerHTML += `<li>${esp}: ${espContagem[esp]}</li>`;
        }

        voltar.addEventListener("click", () => {
            window.location.href = "index.html";
        });