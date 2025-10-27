// ---- ELEMENTOS PRINCIPAIS ----
const content = document.querySelector(".content");
const box = document.querySelector(".box");
const busca = document.querySelector("#buscar");
const btnPagina2 = document.querySelector("#btn-pagina2");

// ---- DADOS DAS CONSULTAS ----
const consultas = [
  {
    img: "medico1.jpg",
    id: 1,
    paciente_nome: "Ana Costa",
    telefone: "(11) 99999-1234",
    medico_nome: "Dra. Camila",
    especialidade: "Cardiologia",
    data: "2024-09-25",
    hora: "14:00",
    status: "Agendada"
  },
  {
    img: "medico2.jpg",
    id: 2,
    paciente_nome: "José Silva",
    telefone: "(11) 98888-5678",
    medico_nome: "Dr. Rodrigo",
    especialidade: "Clínico Geral",
    data: "2024-09-26",
    hora: "09:30",
    status: "Finalizada"
  },
  {
    img: "medico3.jpg",
    id: 3,
    paciente_nome: "Maria Lima",
    telefone: "(11) 97777-4321",
    medico_nome: "Dra. Camila",
    especialidade: "Cardiologia",
    data: "2024-09-27",
    hora: "10:15",
    status: "Em andamento"
  },
  {
    img: "medico4.jpg",
    id: 4,
    paciente_nome: "Carlos Pereira",
    telefone: "(11) 96666-1111",
    medico_nome: "Dr. Rodrigo",
    especialidade: "Clínico Geral",
    data: "2024-09-28",
    hora: "15:00",
    status: "Agendada"
  },
  {
    img: "medico5.png",
    id: 5,
    paciente_nome: "Júlia Souza",
    telefone: "(11) 95555-8888",
    medico_nome: "Dr. Bruno",
    especialidade: "Ortopedia",
    data: "2024-09-29",
    hora: "13:45",
    status: "Agendada"
  }
];

// ---- CRIA OS CARDS ----
consultas.forEach((consulta) => {
  let novoCard = box.cloneNode(true);
  novoCard.style.display = "block";

  novoCard.querySelector("img").src = consulta.img;
  novoCard.querySelector(".nome").innerHTML = `
    <strong>Paciente:</strong> ${consulta.paciente_nome}<br>
    <strong>Médico:</strong> ${consulta.medico_nome}<br>
    <strong>Especialidade:</strong> ${consulta.especialidade}<br>
    <strong>Data:</strong> ${consulta.data}<br>
    <strong>Hora:</strong> ${consulta.hora}<br>
    <strong>Status:</strong> ${consulta.status}<br>
    <strong>Telefone:</strong> ${consulta.telefone}
  `;

  content.appendChild(novoCard);
});

// ---- BUSCA (MESMO ESTILO DO MODELO) ----
busca.addEventListener("keyup", () => {
  Array.from(content.children).forEach((node) => {
    let conteudo = node.innerHTML.toLowerCase();
    let termo = busca.value.toLowerCase();

    if (conteudo.includes(termo)) {
      node.style.display = "block";
    } else {
      node.style.display = "none";
    }
  });
});

// ---- BOTÃO PARA PÁGINA 2 ----
btnPagina2.addEventListener("click", () => {
  localStorage.setItem("consultas", JSON.stringify(consultas));
  window.location.href = "index2.html";
});




