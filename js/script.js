document.addEventListener('DOMContentLoaded', () => {
    const btnTema = document.getElementById('btnTema');
    const iconTema = document.getElementById('iconTema');
    const htmlElement = document.documentElement;

    const aplicarTema = (tema) => {
        htmlElement.setAttribute('data-bs-theme', tema);
        localStorage.setItem('theme', tema);
        
        if (tema === 'dark') {
            iconTema.className = 'bi bi-sun-fill';
            btnTema.className = 'btn btn-link text-warning me-3 px-2';
        } else {
            iconTema.className = 'bi bi-moon-stars-fill';
            btnTema.className = 'btn btn-link text-white me-3 px-2';
        }
    };

    aplicarTema(localStorage.getItem('theme') || 'light');

    btnTema.addEventListener('click', () => {
        const novoTema = htmlElement.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
        aplicarTema(novoTema);
    });

    const formPedido = document.getElementById('formNovoPedido');
    
    formPedido.addEventListener('submit', (e) => {
        e.preventDefault();
        const cliente = document.getElementById('clienteNome').value;
        const valor = document.getElementById('valorPedido').value;
        const status = document.getElementById('statusPedido').value;
        const id = Math.floor(Math.random() * 1000) + 1257;

        const tabela = document.getElementById('tabelaPedidos');
        const novaLinha = `
            <tr>
                <td class="ps-4">#${id}</td>
                <td>${cliente}</td>
                <td>R$ ${parseFloat(valor).toLocaleString('pt-BR')}</td>
                <td><span class="badge bg-${status === 'Pago' ? 'success' : 'warning'} bg-opacity-10 text-${status === 'Pago' ? 'success' : 'warning'}">${status}</span></td>
            </tr>
        `;
        tabela.innerHTML += novaLinha;

        bootstrap.Modal.getInstance(document.getElementById('modalNovoPedido')).hide();
        formPedido.reset();
        alert('Pedido cadastrado com sucesso!');
    });
});