import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UseFormRegister, FieldErrors, UseFormSetValue } from "react-hook-form";
import SelectComponent from "@/components/Selectcomponents";
import { UserData } from "@/lib/definitions/ModelUser";

interface UserFormFieldsProps {
  register: UseFormRegister<UserData>;
  errors: FieldErrors<UserData>;
  setValue: UseFormSetValue<UserData>;
  selectedService: number | null;
  allServices: { id: number; name: string }[];
}

const UserFormFields = ({
  register,
  errors,
  setValue,
  selectedService,
  allServices,
}: UserFormFieldsProps) => {
  return (
    <>
      <div className="w-full space-y-6">
        {/* Première ligne - 3 champs pleine largeur */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          <div className="space-y-2 w-full">
            <Label htmlFor="registration_number">Registration Number</Label>
            <Input
              id="registration_number"
              {...register("registration_number")}
              className={`w-full focus-visible:ring-2 h-11 ${
                errors.registration_number
                  ? "focus-visible:ring-destructive border-destructive"
                  : "focus-visible:ring-primary"
              }`}
            />
            {errors.registration_number && (
              <p className="text-sm font-medium text-destructive mt-1">
                {errors.registration_number.message}
              </p>
            )}
          </div>

          <div className="space-y-2 w-full">
            <Label htmlFor="firstname">Firstname*</Label>
            <Input
              id="firstname"
              {...register("firstname")}
              className={`w-full focus-visible:ring-2 h-11 ${
                errors.firstname
                  ? "focus-visible:ring-destructive border-destructive"
                  : "focus-visible:ring-primary"
              }`}
            />
            {errors.firstname && (
              <p className="text-sm font-medium text-destructive mt-1">
                {errors.firstname.message}
              </p>
            )}
          </div>

          <div className="space-y-2 w-full">
            <Label htmlFor="lastname">Lastname*</Label>
            <Input
              id="lastname"
              {...register("lastname")}
              className={`w-full focus-visible:ring-2 h-11 ${
                errors.lastname
                  ? "focus-visible:ring-destructive border-destructive"
                  : "focus-visible:ring-primary"
              }`}
            />
            {errors.lastname && (
              <p className="text-sm font-medium text-destructive mt-1">
                {errors.lastname.message}
              </p>
            )}
          </div>
        </div>

        {/* Deuxième ligne - 3 champs pleine largeur */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          <div className="space-y-2 w-full">
            <Label htmlFor="position">Position</Label>
            <Input
              id="position"
              {...register("position")}
              className={`w-full focus-visible:ring-2 h-11 ${
                errors.position
                  ? "focus-visible:ring-destructive border-destructive"
                  : "focus-visible:ring-primary"
              }`}
            />
            {errors.position && (
              <p className="text-sm font-medium text-destructive mt-1">
                {errors.position.message}
              </p>
            )}
          </div>

          <div className="space-y-2 w-full">
            <Label htmlFor="email">Email*</Label>
            <Input
              id="email"
              {...register("email")}
              className={`w-full focus-visible:ring-2 h-11 ${
                errors.email
                  ? "focus-visible:ring-destructive border-destructive"
                  : "focus-visible:ring-primary"
              }`}
            />
            {errors.email && (
              <p className="text-sm font-medium text-destructive mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2 w-full">
            <Label htmlFor="service_id">Service</Label>
            <SelectComponent
              options={allServices.map((service) => ({
                value: service.id,
                label: service.name,
              }))}
              value={selectedService}
              onChange={(value) => setValue("service_id", value as number)}
              placeholder="Select service"
              menuPortalTarget={document.body}
              menuPosition="fixed"
              className="w-full text-base"
              // styles={{
              //   control: (provided: object) => ({
              //     ...provided,
              //     minHeight: "44px",
              //     height: "44px",
              //   }),
              // }}
              error={errors.service_id?.message}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default UserFormFields;
