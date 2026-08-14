"use client";

import { useActionState } from "react";
import { updateProfileAction } from "../lib/actions";
import ProfileButtons from "./ProfileButtons";
import { User } from "../lib/types";

export default function ProfileForm({ user }: { user: User }) {

  const initialState = {
    user: null, // TODO: change to user object
    errors: {},
  };
  const [state, formAction] = useActionState(updateProfileAction, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-gray-900 border-b border-b-gray-500 pb-4 mb-6">
          Personal Info
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Full Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              defaultValue={user?.name!}
              required
              className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              id="phone"
              defaultValue={user?.phone!}
              required
              className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-gray-900 border-b pb-4 mb-6">
          Shipping Address
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="sm:col-span-2">
            <label
              htmlFor="street"
              className="block text-sm font-medium text-gray-700"
            >
              Street Address
            </label>
            <input
              type="text"
              name="street"
              id="street"
              placeholder="House number and street name"
              defaultValue={user?.street!}
              required
              className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="suburb"
              className="block text-sm font-medium text-gray-700"
            >
              Suburb
            </label>
            <input
              type="text"
              name="suburb"
              id="suburb"
              defaultValue={user?.suburb!}
              required
              className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="city"
              className="block text-sm font-medium text-gray-700"
            >
              City
            </label>
            <input
              type="text"
              name="city"
              id="city"
              defaultValue={user?.city!}
              required
              className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="postalCode"
              className="block text-sm font-medium text-gray-700"
            >
              Postal Code
            </label>
            <input
              type="text"
              name="postalCode"
              id="postalCode"
              defaultValue={user?.postalCode!}
              required
              className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            />
          </div>
        </div>
      </div>

      <ProfileButtons />
    </form>
  );
}

// errors;
// ("use client");

// import { useActionState } from "react";
// import { updateProfileAction } from "@/app/lib/actions";

// export default function ProfileForm() {
//   const [state, formAction] = useActionState(updateProfileAction, {
//     errors: {},
//   });

//   return (
//     <form action={formAction}>
//       <input name="name" />
//       {state?.errors?.name && (
//         <p className="text-red-500">{state.errors.name[0]}</p>
//       )}

//       <input name="phone" />
//       {state?.errors?.phone && (
//         <p className="text-red-500">{state.errors.phone[0]}</p>
//       )}

//       <input name="street" />
//       {state?.errors?.street && (
//         <p className="text-red-500">{state.errors.street[0]}</p>
//       )}

//       <input name="city" />
//       {state?.errors?.city && (
//         <p className="text-red-500">{state.errors.city[0]}</p>
//       )}

//       <input name="postalCode" />
//       {state?.errors?.postalCode && (
//         <p className="text-red-500">{state.errors.postalCode[0]}</p>
//       )}

//       <button type="submit">Save</button>
//     </form>
//   );
// }
