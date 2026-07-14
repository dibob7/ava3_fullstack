import React, { useState, useEffect } from 'react';

export default function App() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [categoria, setCategoria] = useState('');
  const [listaProdutos, setListaProdutos] = useState([]);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  
  // Estado novo: termo de busca para filtrar produtos
  const [busca, setBusca] = useState('');

  const salvarProduto = (evento) => {
    evento.preventDefault();

    if (!nome.trim() || !preco || !categoria) {
      setErro('Por favor, preencha todos os campos do formulário.');
      return;
    }

    if (nome.trim().length < 3) {
      setErro('O nome do produto precisa ter pelo menos 3 caracteres.');
      return;
    }

    if (parseFloat(preco) <= 0) {
      setErro('O preço do produto precisa ser maior que zero.');
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome: nome.trim(),
      categoria: categoria,
      preco: parseFloat(preco).toFixed(2)
    };

    setListaProdutos([...listaProdutos, novoProduto]);

    setNome('');
    setPreco('');
    setCategoria('');
    setErro('');
    setSucesso(true);
  };

  const excluirProduto = (id) => {
    const listaFiltrada = listaProdutos.filter((prod) => prod.id !== id);
    setListaProdutos(listaFiltrada);
  };

  useEffect(() => {
    if (sucesso) {
      const timer = setTimeout(() => setSucesso(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [sucesso]);

  // Cálculos automáticos para o Dashboard
  const totalItens = listaProdutos.length;
  const valorTotal = listaProdutos.reduce((soma, prod) => soma + parseFloat(prod.preco), 0).toFixed(2);
  const mediaPreco = totalItens > 0 ? (valorTotal / totalItens).toFixed(2) : '0.00';

  // Filtragem da lista em tempo real pela barra de busca
  const produtosFiltrados = listaProdutos.filter(prod => 
    prod.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    // Wrapper principal que "blinda" o aplicativo contra o modo escuro do sistema
    <div style={{ 
      backgroundColor: '#f8fafc', 
      minHeight: '100vh', 
      width: '100vw',
      position: 'absolute',
      top: 0,
      left: 0,
      padding: '40px 20px', 
      fontFamily: 'system-ui, -apple-system, sans-serif', 
      color: '#0f172a',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '28px', fontWeight: '800' }}>Controle de Estoque Pro</h1>
          <p style={{ margin: '0', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Prática 6 - Validação, UX & Organização</p>
        </header>

        {/* 📊 DASHBOARD DE MÉTRICAS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '25px' }}>
          <div style={{ background: '#ffffff', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Total Itens</span>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', marginTop: '5px' }}>{totalItens}</div>
          </div>
          <div style={{ background: '#ffffff', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Valor Total</span>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#10b981', marginTop: '5px' }}>R$ {valorTotal}</div>
          </div>
          <div style={{ background: '#ffffff', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Preço Médio</span>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#3b82f6', marginTop: '5px' }}>R$ {mediaPreco}</div>
          </div>
        </div>
        
        {/* 📝 FORMULÁRIO DE CADASTRO */}
        <form onSubmit={salvarProduto} style={{ display: 'flex', flexDirection: 'column', gap: '15px', background: '#ffffff', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#1e293b', fontSize: '18px', fontWeight: '700' }}>Novo Produto</h3>
          
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '13px', color: '#475569' }}>Nome do Produto:</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Teclado Mecânico RGB"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0f172a', boxSizing: 'border-box', fontSize: '14px' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '13px', color: '#475569' }}>Preço (R$):</label>
              <input
                type="number"
                step="0.01"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                placeholder="0.00"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0f172a', boxSizing: 'border-box', fontSize: '14px' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '13px', color: '#475569' }}>Categoria:</label>
              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0f172a', boxSizing: 'border-box', fontSize: '14px', height: '41px' }}
              >
                <option value="" style={{ color: '#0f172a', backgroundColor: '#ffffff' }}>Selecione uma categoria...</option>
                <option value="Eletrônicos" style={{ color: '#0f172a', backgroundColor: '#ffffff' }}>Eletrônicos</option>
                <option value="Móveis" style={{ color: '#0f172a', backgroundColor: '#ffffff' }}>Móveis</option>
                <option value="Vestuário" style={{ color: '#0f172a', backgroundColor: '#ffffff' }}>Vestuário</option>
                <option value="Alimentos" style={{ color: '#0f172a', backgroundColor: '#ffffff' }}>Alimentos</option>
              </select>
            </div>
          </div>

          {erro && (
            <div style={{ color: '#b91c1c', background: '#fef2f2', border: '1px solid #fca5a5', padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '500' }}>
              ⚠️ {erro}
            </div>
          )}

          {sucesso && (
            <div style={{ color: '#15803d', background: '#f0fdf4', border: '1px solid #86efac', padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '500' }}>
              ✓ Produto cadastrado com sucesso!
            </div>
          )}

          <button type="submit" style={{ padding: '12px', background: '#3b82f6', color: '#ffffff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '14px', transition: 'background 0.2s' }}>
            Adicionar ao Estoque
          </button>
        </form>

        {/* 🔍 BARRA DE BUSCA E LISTAGEM */}
        <section style={{ marginTop: '35px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontSize: '18px', color: '#0f172a', margin: 0, fontWeight: '700' }}>Itens Cadastrados</h2>
            
            {/* Input de Busca */}
            {listaProdutos.length > 0 && (
              <input 
                type="text"
                placeholder="🔍 Buscar produto..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '220px', fontSize: '13px', backgroundColor: '#ffffff', color: '#0f172a' }}
              />
            )}
          </div>
          
          {listaProdutos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', background: '#ffffff', borderRadius: '12px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '14px' }}>
              Nenhum produto em estoque. Use o formulário acima para cadastrar.
            </div>
          ) : produtosFiltrados.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', background: '#ffffff', borderRadius: '12px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '14px' }}>
              Nenhum resultado encontrado para "{busca}".
            </div>
          ) : (
            <div style={{ overflowX: 'auto', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: '600', color: '#475569' }}>Nome</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: '600', color: '#475569' }}>Categoria</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right', fontWeight: '600', color: '#475569' }}>Preço</th>
                    <th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: '600', color: '#475569', width: '80px' }}>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {produtosFiltrados.map((prod) => (
                    <tr key={prod.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500', color: '#0f172a' }}>{prod.nome}</td>
                      <td style={{ padding: '12px 16px', color: '#64748b' }}>
                        <span style={{ background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '500', color: '#475569' }}>
                          {prod.categoria}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'right', fontWeight: '600', color: '#0f172a' }}>R$ {prod.preco}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                        <button 
                          onClick={() => excluirProduto(prod.id)}
                          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '13px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px' }}
                          title="Excluir produto"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}