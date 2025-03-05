"use client";
import { useRouter } from "next/navigation";
import { useUpdateUser } from "@/app/(authenticated)/users/view-model";
import EmailInput from "@/components/ui/inputs/EmailInput";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function UpdateUserForm() {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedRoles,
    allRoles,
    isLoading,
    errors,
    selectedService,
    allServices,
    isSubmitting,
  } = useUpdateUser();

  const router = useRouter();
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-lg bg-white p-10 rounded-lg shadow-xl">
        <h1 className="text-4xl font-semibold text-gray-800 mb-8 text-center">
          Update User
        </h1>

        {isLoading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Firstname */}
            <div>
              <label htmlFor="firstname" className="block font-medium">
                Firstname
              </label>
              <Input
                id="firstname"
                {...register("firstname")}
                className="w-full h-12 text-base px-3 border rounded-md"
              />
              {errors.firstname && (
                <p className="text-red-600">{errors.firstname.message}</p>
              )}
            </div>

            {/* Lastname */}
            <div>
              <label htmlFor="lastname" className="block font-medium">
                Lastname
              </label>
              <Input
                id="lastname"
                {...register("lastname")}
                className="w-full h-12 text-base px-3 border rounded-md"
              />
              {errors.lastname && (
                <p className="text-red-600">{errors.lastname.message}</p>
              )}
            </div>

            {/* Position */}
            <div>
              <label htmlFor="position" className="block font-medium">
                Position
              </label>
              <Input
                id="position"
                {...register("position")}
                className="w-full h-12 text-base px-3 border rounded-md"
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
              <EmailInput
                id="email"
                {...register("email")}
                className="w-full h-12 text-base px-3 border rounded-md"
              />
              {errors.email && (
                <p className="text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service_id" className="block font-medium">
                Service
              </label>
              <Select
                onValueChange={(value) => setValue("service_id", Number(value))}
                value={selectedService ? String(selectedService) : ""}
              >
                <SelectTrigger className="w-full h-12 text-base px-3 border rounded-md">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {allServices.map((service) => (
                    <SelectItem key={service.id} value={String(service.id)}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service_id && (
                <p className="text-red-600">{errors.service_id.message}</p>
              )}
            </div>

            {/* Roles */}
            <div className="!mb-10">
              <label className="block font-medium">Roles</label>
              <div className="border rounded-md p-3">
                <ul className="space-y-2">
                  {allRoles.map((role) => (
                    <li key={role.id} className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedRoles.includes(role.id)}
                        onCheckedChange={(checked) =>
                          setValue(
                            "roles",
                            checked
                              ? [...selectedRoles, role.id]
                              : selectedRoles.filter((r) => r !== role.id)
                          )
                        }
                        id={`role-${role.id}`}
                      />
                      <label htmlFor={`role-${role.id}`} className="text-base">
                        {role.name}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
              {errors.roles && (
                <p className="text-red-600">{errors.roles.message}</p>
              )}
            </div>

            {/* Submit Button centré et plus petit */}
            <div className="flex justify-end space-x-3 mt-6">
              {/* Bouton Save/Create en noir avec texte blanc */}
              <Button
                type="submit"
                className="bg-black text-white hover:bg-gray-800"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving... " : "Save"}
              </Button>

              {/* Bouton Cancel en blanc avec contour noir et texte noir */}
              <Button
                type="button"
                variant="outline"
                className="border-black text-black hover:bg-gray-100"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
