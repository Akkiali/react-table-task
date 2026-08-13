import { useState } from "react";
import * as XLSX from "xlsx";
import { useSelector } from "react-redux";

function AccountList() {

   // Get account data from the global Redux store
   const accounts = useSelector((state) => state.accounts);



   // Stores the search text
   const [searchTerm, setSearchTerm] = useState("");

   // Stores which column is being sorted
   const [sortConfig, setSortConfig] = useState({
      key: null,
      direction: "asc",
   });

   // Stores the current page number
   const [currentPage, setCurrentPage] = useState(1);

   // Number of records displayed on each page
   const recordsPerPage = 10;

   // Handles ascending and descending sorting
   const handleSort = (key) => {
      setSortConfig((current) => ({
         key,
         direction:
            current.key === key && current.direction === "asc"
               ? "desc"
               : "asc",
      }));
   };

   // Filter accounts based on the search text
   // Filter accounts based on search text
   let filteredAccounts = accounts.filter((account) =>
      Object.values(account).some((value) =>
         String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
   );

   // Sort the filtered accounts
   if (sortConfig.key) {
      filteredAccounts.sort((a, b) => {
         const valueA = String(a[sortConfig.key]).toLowerCase();
         const valueB = String(b[sortConfig.key]).toLowerCase();

         if (valueA < valueB) {
            return sortConfig.direction === "asc" ? -1 : 1;
         }

         if (valueA > valueB) {
            return sortConfig.direction === "asc" ? 1 : -1;
         }

         return 0;
      });
   }

   // Download the currently filtered data as an Excel file
   const handleDownload = () => {
      const worksheet = XLSX.utils.json_to_sheet(filteredAccounts);

      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(
         workbook,
         worksheet,
         "Accounts"
      );

      XLSX.writeFile(
         workbook,
         "accounts.xlsx"
      );
   };



   // Calculate the total number of pages
   const totalPages = Math.ceil(filteredAccounts.length / recordsPerPage);

   // Calculate the starting index of the current page
   const startIndex = (currentPage - 1) * recordsPerPage;

   // Get only the records required for the current page
   const currentAccounts = filteredAccounts.slice(
      startIndex,
      startIndex + recordsPerPage
   );

   return (
      <div className="mt-3 align-items-center gap-3">

         <h1 className="mb-2">Account Lists</h1>

         <p>Here's a list of your accounts.</p>

         <button
            className="btn btn-primary mb-3 me-2"
            onClick={() => window.location.href = "/accounts/add"}
         >
            Add Account
         </button>

         <button
            className="btn btn-success mb-3"
            onClick={handleDownload}
         >
            Download Excel
         </button>

         <div className="mb-3" style={{ width: "350px" }}>
            <input
               type="text"
               className="form-control"
               placeholder="Search accounts..."
               value={searchTerm}
               onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
               }}
            />
         </div>

         <table className="table table-striped table-hover table-bordered">

            <thead>
               <tr>
                  <th onClick={() => handleSort("name")} style={{ cursor: "pointer" }}>
                     Name
                  </th>
                  <th onClick={() => handleSort("email")} style={{ cursor: "pointer" }}>
                     Email
                  </th>
                  <th onClick={() => handleSort("phone")} style={{ cursor: "pointer" }}>
                     Phone No.
                  </th>
                  <th onClick={() => handleSort("website")} style={{ cursor: "pointer" }}>
                     Website
                  </th>
                  <th onClick={() => handleSort("industry")} style={{ cursor: "pointer" }}>
                     Industry
                  </th>
                  <th onClick={() => handleSort("status")} style={{ cursor: "pointer" }}>
                     Account Status
                  </th>
                  <th onClick={() => handleSort("remark")} style={{ cursor: "pointer" }}>
                     Remark
                  </th>
               </tr>
            </thead>

            <tbody>

               {/* Display only the records for the current page */}
               {currentAccounts.map((account) => (

                  <tr key={account.id}>

                     <td>{account.name}</td>

                     <td>{account.email}</td>

                     <td>{account.phone}</td>

                     <td>{account.website}</td>

                     <td>{account.industry}</td>

                     <td>{account.status}</td>

                     <td>{account.remark}</td>

                  </tr>

               ))}

            </tbody>

         </table>

         {/* Pagination controls */}
         <div className="mt-3 d-flex align-items-center gap-3">

            {/* Previous button */}
            <button
               className="btn btn-primary"
               disabled={currentPage === 1}
               onClick={() => setCurrentPage(currentPage - 1)}
            >
               Previous
            </button>

            <span>
               Page {currentPage} of {totalPages}
            </span>

            {/* Next button */}
            <button
               className="btn btn-primary"
               disabled={currentPage === totalPages}
               onClick={() => setCurrentPage(currentPage + 1)}
            >
               Next
            </button>

         </div>

      </div>
   );
}

export default AccountList;