// src/components/UserFormFields.tsx
import { Input } from "@/components/ui/input";
import { UseFormRegister, FieldErrors, UseFormSetValue } from "react-hook-form";
import SelectComponent from "@/components/Selectcomponents";

interface UserFormFieldsProps {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  setValue: UseFormSetValue<any>;
  selectedService: number | null;
  allServices: any[];
  handleServiceChange: (value: number | null) => void;
}

const UserFormFields = ({
  register,
  errors,
  setValue,
  selectedService,
  allServices,
  handleServiceChange,
}: UserFormFieldsProps) => {
  return (
    <>
      {/* Registration Number */}
      <div>
        <label htmlFor="registration_number" className="block font-medium">
          Registration Number
        </label>
        <Input
          id="registration_number"
          {...register("registration_number")}
          className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
            ${
              errors.registration_number
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-gray-300"
            } 
            focus:border-gray-500`}
        />
        {errors.registration_number && (
          <p className="text-red-600">{errors.registration_number.message}</p>
        )}
      </div>

      {/* Firstname and Lastname */}
      <div className="flex space-x-4">
        <div className="flex-1">
          <label htmlFor="firstname" className="block font-medium">
            Firstname
          </label>
          <Input
            id="firstname"
            {...register("firstname")}
            className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
              ${
                errors.firstname
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-gray-300"
              } 
              focus:border-gray-500`}
          />
          {errors.firstname && (
            <p className="text-red-600">{errors.firstname.message}</p>
          )}
        </div>

        <div className="flex-1">
          <label htmlFor="lastname" className="block font-medium">
            Lastname
          </label>
          <Input
            id="lastname"
            {...register("lastname")}
            className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
              ${
                errors.lastname
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-gray-300"
              } 
              focus:border-gray-500`}
          />
          {errors.lastname && (
            <p className="text-red-600">{errors.lastname.message}</p>
          )}
        </div>
      </div>

      {/* Position */}
      <div>
        <label htmlFor="position" className="block font-medium">
          Position
        </label>
        <Input
          id="position"
          {...register("position")}
          className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
            ${
              errors.position
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-gray-300"
            } 
            focus:border-gray-500`}
        />
        {errors.position && (
          <p className="text-red-600">{errors.position.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block font-medium">
          Email
        </label>
        <Input
          id="email"
          {...register("email")}
          className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
            ${
              errors.email
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-gray-300"
            } 
            focus:border-gray-500`}
        />
        {errors.email && <p className="text-red-600">{errors.email.message}</p>}
      </div>

      {/* Service Selector */}
      <SelectComponent
  options={allServices.map((service) => ({
    value: service.id,
    label: service.name,
  }))}
  value={selectedService}
  onChange={(value) => setValue("service_id", value)}
  label="Service"
  error={errors.service_id?.message}
/>
    </>
  );
};

export default UserFormFields;