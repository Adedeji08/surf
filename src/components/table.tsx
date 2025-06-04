import React from "react";
import { formatDateLong } from "../utils/function";

interface TableColumn {
  header: string;
  accessor: string;
  [key: string]: any;
}

interface TableRow {
  [key: string]: any;
}

interface TableProps {
  columns: TableColumn[];
  data: TableRow[];
  selectedUserId: string | null;
  currentPage?: number | null;
  onPageChange?: number | null;
  onUserClick?: (id: string) => void;
  onEditClick?: (id: string) => void;
  onRemoveClick?: (id: string) => void;
  onDeleteClick?: (id: string) => void;
}

const Table: React.FC<TableProps> = ({
  columns,
  data,
  onUserClick,
  onEditClick,
  onRemoveClick,
  onDeleteClick,
  selectedUserId,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="table mt-6 w-full  min-w-full">
        <thead className="bg-[#EEF2FF] mx-5 border border-[#EFEFFD]  h-[48px]">
          <tr className="text-[16px] text-left">
            {columns?.map((column, index) => (
              <th className="font-medium px-5" key={index}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-[14px] px-5">
          {data?.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() =>
                onUserClick && onUserClick(row["id"] || row["_id"])
              }
              className={`cursor-pointer ${
                selectedUserId === (row["id"] || row["_id"])
                  ? "bg-gray-200"
                  : ""
              }`}
            >
              {columns?.map((column, colIndex) => (
                <td
                  key={colIndex}
                  className="h-[72px] text-[#6B7280] px-5 border-t border-[#EFEFFD]"
                >
                  {column.accessor === "updatedAt" ||
                  column.accessor === "createdAt" ? (
                    formatDateLong(row[column.accessor])
                  ) : column.accessor === "profilePhoto" ? (
                    <img
                      src={
                        row[column.accessor] ||
                        `https://ui-avatars.com/api/?name=${
                          row["fullname"] || row["fullName"]
                        }&background=0979A1&color=fff`
                      }
                      className="rounded-full w-[40px] h-[40px]"
                      alt="profile"
                    />
                  ) : column.accessor === "id" || column.accessor === "_id" ? (
                    <div className="flex gap-2">
                      {onUserClick && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onUserClick(row["id"] || row["_id"]);
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M10 8.33398C9.67037 8.33398 9.34813 8.43173 9.07405 8.61487C8.79997 8.798 8.58635 9.0583 8.4602 9.36285C8.33406 9.66739 8.30105 10.0025 8.36536 10.3258C8.42967 10.6491 8.5884 10.9461 8.82149 11.1792C9.05458 11.4123 9.35155 11.571 9.67485 11.6353C9.99815 11.6996 10.3333 11.6666 10.6378 11.5405C10.9424 11.4143 11.2026 11.2007 11.3858 10.9266C11.5689 10.6525 11.6667 10.3303 11.6667 10.0007C11.6667 9.55862 11.4911 9.1347 11.1785 8.82214C10.866 8.50958 10.442 8.33398 10 8.33398ZM4.16667 8.33398C3.83703 8.33398 3.5148 8.43173 3.24072 8.61487C2.96664 8.798 2.75301 9.0583 2.62687 9.36285C2.50072 9.66739 2.46772 10.0025 2.53203 10.3258C2.59633 10.6491 2.75507 10.9461 2.98816 11.1792C3.22124 11.4123 3.51822 11.571 3.84152 11.6353C4.16482 11.6996 4.49993 11.6666 4.80447 11.5405C5.10902 11.4143 5.36931 11.2007 5.55245 10.9266C5.73559 10.6525 5.83333 10.3303 5.83333 10.0007C5.83333 9.55862 5.65774 9.1347 5.34518 8.82214C5.03262 8.50958 4.6087 8.33398 4.16667 8.33398ZM15.8333 8.33398C15.5037 8.33398 15.1815 8.43173 14.9074 8.61487C14.6333 8.798 14.4197 9.0583 14.2935 9.36285C14.1674 9.66739 14.1344 10.0025 14.1987 10.3258C14.263 10.6491 14.4217 10.9461 14.6548 11.1792C14.8879 11.4123 15.1849 11.571 15.5082 11.6353C15.8315 11.6996 16.1666 11.6666 16.4711 11.5405C16.7757 11.4143 17.036 11.2007 17.2191 10.9266C17.4023 10.6525 17.5 10.3303 17.5 10.0007C17.5 9.55862 17.3244 9.1347 17.0118 8.82214C16.6993 8.50958 16.2754 8.33398 15.8333 8.33398Z"
                              fill="#64748B"
                            />
                          </svg>
                        </button>
                      )}
                      {onEditClick && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditClick(row["id"] || row["_id"]);
                          }}
                        >
                          Edit
                        </button>
                      )}
                      {onRemoveClick && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveClick(row["id"] || row["_id"]);
                          }}
                        >
                          Remove
                        </button>
                      )}
                      {onDeleteClick && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteClick(row["id"] || row["_id"]);
                          }}
                          className="text-red-400"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  ) : column.accessor === "phone" && !row[column.accessor] ? (
                    "N/A"
                  ) : column.accessor === "status" ? (
                    <p className="-mt-1 text-center font-normal w-20 rounded-md">
                      {row[column.accessor]}
                    </p>
                  ) : (
                    row[column.accessor]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
