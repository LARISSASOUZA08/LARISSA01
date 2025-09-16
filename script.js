document.addEventListener('DOMContentLoaded', () => { 
    const form = document.getElementById('form-cadastro'); 
    const tabelaCorpo = document.querySelector('#tabela-alunos tbody'); 
    const mensagemStatus = document.getElementById('mensagem-status'); 
    const nomeInput = document.getElementById('nome'); 
    const emailInput = document.getElementById('email'); 
    const escolaInput = document.getElementById('escola'); 
 
        let alunoId = 1; 
    function exibirMensagem(mensagem, tipo) { 
        mensagemStatus.textContent = mensagem; 
        mensagemStatus.className = ''; // Limpa as classes anteriores 
        mensagemStatus.classList.add(tipo); 
        mensagemStatus.style.display = 'block'; // Exibe a mensagem 
 
        // Oculta a mensagem após 3 segundos 
        setTimeout(() => { 
            mensagemStatus.style.display = 'none'; 
        }, 3000); 
    } 
    form.addEventListener('submit', (evento) => { 
        evento.preventDefault(); 
        const nome = nomeInput.value; 
        const email = emailInput.value; 
        const escola = escolaInput.value; 
 
        const novaLinha = document.createElement('tr'); 
        novaLinha.setAttribute('data-id', alunoId); // Atribui o ID ao atributo de dados 
 
        novaLinha.innerHTML = ` 
            <td>${alunoId}</td> 
            <td>${nome}</td> 
            <td>${email}</td> 
            <td>${escola}</td> 
            <td><button class="btn-remover">Remover</button></td>`; 
 
        tabelaCorpo.appendChild(novaLinha);         
        exibirMensagem(`Aluno(a) ${nome} cadastrado(a) com sucesso!`, 'sucesso'); 
         
                form.reset(); 
        alunoId++; 
    }); 
 
    tabelaCorpo.addEventListener('click', (evento) => { 
        if (evento.target.classList.contains('btn-remover')) { 
            const linhaParaRemover = evento.target.closest('tr'); 
            const idRemovido = linhaParaRemover.getAttribute('data-id'); 
            const nomeRemovido = linhaParaRemover.cells[1].textContent;  
 
            linhaParaRemover.remove(); 
            // Exibe a mensagem de remoção 
            exibirMensagem(`Aluno(a) ${nomeRemovido} (ID: ${idRemovido}) removido(a) com 
sucesso.`, 'removido'); 
        } 
    }); 
}); 
 
 
