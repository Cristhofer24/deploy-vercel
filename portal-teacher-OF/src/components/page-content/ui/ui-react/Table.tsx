import React from "react";

type Props = {
  children: React.ReactNode;
  maxHeight?: string;
  loading?: boolean;
};

const Table = ({ children, maxHeight = "500px", loading = false }: Props) => {
  const headers: React.ReactNode[] = [];
  const rows: React.ReactNode[] = [];

  React.Children.forEach(children, (child: any) => {
    if (child?.props?.slot === "headers") {
      headers.push(child);
    } else if (child?.props?.slot === "rows") {
      rows.push(child);
    }
  });

  return (
    <>
      <div
        className="table-scroll overflow-auto rounded-lg border-2 border-cyan-800"
        style={{ maxHeight }}
      >
        <table className="w-full text-lg text-left rtl:text-right text-gray-500">
          <thead className="text-xs text-cyan-200 uppercase bg-cyan-800 sticky top-0 z-10">
            {headers}
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={100}>
                  <div className="flex flex-row gap-2 p-6 justify-center">
                    <div className="w-4 h-4 rounded-full bg-cyan-700 animate-bounce [animation-delay:.7s]"></div>
                    <div className="w-4 h-4 rounded-full bg-cyan-700 animate-bounce [animation-delay:.3s]"></div>
                    <div className="w-4 h-4 rounded-full bg-cyan-700 animate-bounce [animation-delay:.7s]"></div>
                  </div>
                </td>
              </tr>
            ) : rows.length > 0 ? (
              rows
            ) : (
              <tr>
                <td className="p-4 text-center text-gray-500" colSpan={100}>
                  No hay datos disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <style>{`
        
  .table-scroll {
    scrollbar-width: thin;
    scrollbar-color: #06b6d4 transparent; /* cyan-500 */
  }

  .table-scroll::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  .table-scroll::-webkit-scrollbar-track {
    background: transparent;
  }

  .table-scroll::-webkit-scrollbar-thumb {
    background-color: #06b6d4; /* cyan-500 */
    border-radius: 4px;
    border: 2px solid transparent;
    background-clip: content-box;
  }

  .table-scroll::-webkit-scrollbar-button {
    display: none; /* oculta las flechas */
    height: 0;
    width: 0;
  }
      `}</style>
    </>
  );
};

export default Table;
