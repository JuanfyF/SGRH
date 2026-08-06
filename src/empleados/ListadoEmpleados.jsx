import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useEmpleados from '../hooks/useEmpleados';
import { useToast } from '../components/Toast';
import ConfirmModal from '../components/ConfirmModal';
import { TableSkeleton } from '../components/Skeleton';

const ITEMS_PER_PAGE = 10;

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const DeleteIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

export default function ListadoEmpleados() {
  const {
    empleados,
    loading,
    error,
    cargarEmpleados,
    eliminarEmpleado
  } = useEmpleados();

  const { success, error: showError } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    cargarEmpleados();
  }, [cargarEmpleados]);

  const departments = useMemo(() => {
    const depts = [...new Set(empleados.map((e) => e.departamento))];
    return depts.sort();
  }, [empleados]);

  const filteredEmpleados = useMemo(() => {
    return empleados.filter((emp) => {
      const matchesSearch =
        emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.departamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(emp.idEmpleado).includes(searchTerm);
      const matchesDept = !filterDept || emp.departamento === filterDept;
      return matchesSearch && matchesDept;
    });
  }, [empleados, searchTerm, filterDept]);

  const totalPages = Math.ceil(filteredEmpleados.length / ITEMS_PER_PAGE);
  const paginatedEmpleados = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredEmpleados.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredEmpleados, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterDept]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const exportCSV = () => {
    const headers = ['ID', 'Nombre', 'Departamento', 'Sueldo'];
    const rows = filteredEmpleados.map((e) => [
      e.idEmpleado,
      e.nombre,
      e.departamento,
      e.sueldo,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `empleados_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    success('Archivo CSV descargado correctamente');
  };

  const handleDeleteClick = (emp) => {
    setDeleteId(emp.idEmpleado);
    setDeleteName(emp.nombre);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      await eliminarEmpleado(deleteId);
      success(`${deleteName} eliminado correctamente`);
    } catch {
      showError('Error al eliminar empleado');
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
      setDeleteName('');
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(totalPages - 1, currentPage + 1);
        i++
      ) {
        pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return pages.map((page, idx) =>
      page === '...' ? (
        <span key={`ellipsis-${idx}`} className="pagination-ellipsis">...</span>
      ) : (
        <button
          key={page}
          className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
          onClick={() => setCurrentPage(page)}
          aria-label={`Página ${page}`}
          aria-current={currentPage === page ? 'page' : undefined}
        >
          {page}
        </button>
      )
    );
  };

  return (
    <div className="page-content animate-in">
      <div className="page-header" style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 'var(--space-md)'
      }}>
        <div>
          <h1 className="page-title">Empleados</h1>
          <p className="page-subtitle">
            {filteredEmpleados.length} empleado{filteredEmpleados.length !== 1 ? 's' : ''} encontrado{filteredEmpleados.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={exportCSV}
            disabled={filteredEmpleados.length === 0}
            title="Exportar a CSV"
          >
            <DownloadIcon/>
            CSV
          </button>
          <Link to="/agregar" className="btn btn-primary">
            <PlusIcon/>
            Nuevo empleado
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search-input-wrapper">
            <SearchIcon/>
            <input
              type="search"
              className="search-input"
              placeholder="Buscar por nombre, departamento o ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Buscar empleados"
            />
          </div>

          <div className="filter-group">
            <label htmlFor="dept-filter" className="filter-label">Departamento:</label>
            <select
              id="dept-filter"
              className="filter-select"
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              aria-label="Filtrar por departamento"
            >
              <option value="">Todos</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Departamento</th>
                <th>Sueldo</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <TableSkeleton rows={5} cols={5} />
          </table>
        ) : error ? (
          <div className="card-body">
            <div className="alert alert-danger">{error}</div>
            <button className="btn btn-secondary" onClick={cargarEmpleados}>
              Reintentar
            </button>
          </div>
        ) : filteredEmpleados.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h3 className="empty-state-title">
              {searchTerm || filterDept ? 'Sin resultados' : 'Sin empleados registrados'}
            </h3>
            <p className="empty-state-text">
              {searchTerm || filterDept
                ? 'Intenta con otros términos de búsqueda'
                : 'Comienza agregando tu primer empleado al sistema'}
            </p>
            {!searchTerm && !filterDept && (
              <Link to="/agregar" className="btn btn-primary" style={{ marginTop: 'var(--space-lg)' }}>
                <PlusIcon/>
                Agregar empleado
              </Link>
            )}
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table" role="grid">
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Nombre</th>
                    <th scope="col">Departamento</th>
                    <th scope="col">Sueldo</th>
                    <th scope="col" style={{ textAlign: 'right' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedEmpleados.map((empleado) => (
                    <tr key={empleado.idEmpleado}>
                      <td>
                        <span className="table-id">#{empleado.idEmpleado}</span>
                      </td>
                      <td>
                        <Link
                          to={`/detalle/${empleado.idEmpleado}`}
                          className="table-name"
                          style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                          {empleado.nombre}
                        </Link>
                      </td>
                      <td>
                        <span className="table-department">{empleado.departamento}</span>
                      </td>
                      <td>
                        <span className="table-salary">{formatCurrency(empleado.sueldo)}</span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <Link
                            to={`/editar/${empleado.idEmpleado}`}
                            className="btn btn-ghost btn-icon"
                            title={`Editar ${empleado.nombre}`}
                            aria-label={`Editar ${empleado.nombre}`}
                          >
                            <EditIcon/>
                          </Link>
                          <button
                            onClick={() => handleDeleteClick(empleado)}
                            className="btn btn-ghost btn-icon"
                            title={`Eliminar ${empleado.nombre}`}
                            aria-label={`Eliminar ${empleado.nombre}`}
                            style={{ color: 'var(--color-danger)' }}
                          >
                            <DeleteIcon/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <nav className="pagination" aria-label="Paginación de empleados">
                <span className="pagination-info">
                  Página {currentPage} de {totalPages}
                </span>
                <div className="pagination-controls">
                  <button
                    className="pagination-btn"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    aria-label="Página anterior"
                  >
                    <ChevronLeft/>
                  </button>
                  {renderPageNumbers()}
                  <button
                    className="pagination-btn"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    aria-label="Página siguiente"
                  >
                    <ChevronRight/>
                  </button>
                </div>
              </nav>
            )}
          </>
        )}
      </div>

      <ConfirmModal
        isOpen={deleteId !== null}
        onClose={() => { setDeleteId(null); setDeleteName(''); }}
        onConfirm={confirmDelete}
        title="Eliminar empleado"
        message={`¿Estás seguro de que deseas eliminar a ${deleteName}? Esta acción no se puede deshacer.`}
        confirmText={isDeleting ? 'Eliminando...' : 'Eliminar'}
        variant="danger"
      />
    </div>
  );
}
