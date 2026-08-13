import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addAccount } from "../store/accountSlice";

function AddAccount() {

   const dispatch = useDispatch();

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm();

   const onSubmit = (data) => {
      dispatch(
         addAccount({
            id: Date.now(),
            ...data,
         })
      );

      alert("Account saved successfully!");
   };

   return (
      <div className="mt-3">

         <h1>Add Account</h1>

         <form onSubmit={handleSubmit(onSubmit)}>

            {/* Name */}
            <div className="mb-3">
               <label>Name</label>
               <input
                  type="text"
                  className="form-control"
                  {...register("name", {
                     required: "Name is required",
                  })}
               />

               {errors.name && (
                  <small className="text-danger">
                     {errors.name.message}
                  </small>
               )}
            </div>

            {/* Email */}
            <div className="mb-3">
               <label>Email</label>
               <input
                  type="email"
                  className="form-control"
                  {...register("email", {
                     required: "Email is required",
                  })}
               />

               {errors.email && (
                  <small className="text-danger">
                     {errors.email.message}
                  </small>
               )}
            </div>

            {/* Phone */}
            <div className="mb-3">
               <label>Phone No.</label>
               <input
                  type="text"
                  className="form-control"
                  {...register("phone", {
                     required: "Phone number is required",
                  })}
               />

               {errors.phone && (
                  <small className="text-danger">
                     {errors.phone.message}
                  </small>
               )}
            </div>

            {/* Website */}
            <div className="mb-3">
               <label>Website</label>
               <input
                  type="url"
                  className="form-control"
                  {...register("website", {
                     required: "Website is required",
                  })}
               />

               {errors.website && (
                  <small className="text-danger">
                     {errors.website.message}
                  </small>
               )}
            </div>

            {/* Industry */}
            <div className="mb-3">
               <label>Industry</label>
               <input
                  type="text"
                  className="form-control"
                  {...register("industry", {
                     required: "Industry is required",
                  })}
               />

               {errors.industry && (
                  <small className="text-danger">
                     {errors.industry.message}
                  </small>
               )}
            </div>

            {/* Account Status */}
            <div className="mb-3">
               <label>Account Status</label>

               <select
                  className="form-select"
                  {...register("status", {
                     required: "Account status is required",
                  })}
               >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
               </select>

               {errors.status && (
                  <small className="text-danger">
                     {errors.status.message}
                  </small>
               )}
            </div>

            {/* Remark */}
            <div className="mb-3">
               <label>Remark</label>

               <textarea
                  className="form-control"
                  {...register("remark", {
                     required: "Remark is required",
                  })}
               />

               {errors.remark && (
                  <small className="text-danger">
                     {errors.remark.message}
                  </small>
               )}
            </div>

            <button type="submit" className="btn btn-primary">
               Save Account
            </button>

         </form>

      </div>
   );
}

export default AddAccount;