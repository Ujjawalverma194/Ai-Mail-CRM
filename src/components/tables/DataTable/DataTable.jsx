import React from 'react';
import './DataTable.css';

const getHeader = (col) => col.header ?? col.label ?? '';

const getCellValue = (col, row) => {
  if (typeof col.cell === 'function') return col.cell(row);
  if (typeof col.render === 'function') return col.render(row);
  if (col.accessorKey) return row[col.accessorKey];
  if (col.key) return row[col.key];
  return null;
};

const DataTable = ({ columns, data, loading }) => {
  if (loading) {
    return (
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th key={i}>{getHeader(col)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((row) => (
              <tr key={row}>
                {columns.map((_, i) => (
                  <td key={i}>
                    <div className="skeleton skeleton-row" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i}>{getHeader(col)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty-state">
                No data available.
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col, colIndex) => (
                  <td key={colIndex}>{getCellValue(col, row)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
