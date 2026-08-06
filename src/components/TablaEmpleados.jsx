import React from 'react';
import { NumericFormat } from 'react-number-format';
import { Link } from 'react-router-dom';

const TablaEmpleados = ({ empleados, onEliminar, loading, error, onRetry }) => {
  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
        {onRetry && (
          <button className="btn btn-primary" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    );
  }

  if (!empleados || empleados.length === 0) {
    return (
      <div className="container mt-5">
        <div className="alert alert-info">No hay empleados registrados</div>
      </div>
    );
  }

  return (
    <table className="table table-striped table-hover align-middle">
      <thead className='table-dark'>
        <tr>
          <th scope="col">Id</th>
          <th scope="col">Empleado</th>
          <th scope="col">Departamento</th>
          <th scope="col">Sueldo</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {empleados.map((empleado) => (
          <tr key={empleado.idEmpleado}>
            <th scope="row">{empleado.idEmpleado}</th>
            <td>{empleado.nombre}</td>
            <td>{empleado.departamento}</td>
            <td>
              <NumericFormat
                value={empleado.sueldo}
                displayType={'text'}
                thousandSeparator=','
                prefix={'$'}
                decimalScale={2}
                fixedDecimalScale
              />
            </td>
            <td className='text-center'>
              <div>
                <Link to={`/editar/${empleado.idEmpleado}`}
                  className='btn btn-warning btn-sm me-3'>
                  Editar
                </Link>
                <button
                  onClick={() => onEliminar(empleado.idEmpleado)}
                  className='btn btn-danger btn-sm'>
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TablaEmpleados;
