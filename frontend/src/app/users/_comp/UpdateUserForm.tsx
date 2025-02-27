import { useUpdateUser } from "@/app/users/view-model";
import EmailInput from "@/components/ui/inputs/EmailInput";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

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
  } = useUpdateUser();

  // Affichage des erreurs globales

  // Affichage des données envoyées
  //console.log("Erreurs actuelles : ", errors);

  //console.log("Form data submitted: ", register("firstname")); // Affiche les données envoyées (pour la validation)

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Update User</h1>

      {isLoading ? (
        <p>loading...</p>
      ) : (
        <form
          onSubmit={handleSubmit((data) => {
            //console.log("handleSubmit appelé avec :", data);
            onSubmit(data);
          })}
        >
          {/* firstname */}
          <div>
            <label htmlFor="firstname" className="block font-medium mb-1">
              firstname
            </label>
            <Input
              id="firstname"
              {...register("firstname")}
              name="firstname"
              placeholder="firstname"
              autoComplete="given-name"
            />
            {errors.firstname && (
              <p className="text-red-600">{errors.firstname.message}</p>
            )}
          </div>

          {/* Nom */}
          <div>
            <label htmlFor="lastname" className="block font-medium mb-1">
              lastname
            </label>
            <Input
              id="lastname"
              {...register("lastname")}
              name="lastname"
              placeholder="lastname"
              autoComplete="family-name"
            />
            {errors.lastname && (
              <p className="text-red-600">{errors.lastname.message}</p>
            )}
          </div>

          {/* Poste */}
          <div>
            <label htmlFor="position" className="block font-medium mb-1">
              Position
            </label>
            <Input
              id="position"
              {...register("position")}
              name="position"
              placeholder="Position"
              autoComplete="organization-title"
            />
            {errors.position && (
              <p className="text-red-600">{errors.position.message}</p>
            )}
          </div>

          {/* Service */}
          <div>
            <label htmlFor="service_id" className="block font-medium mb-2">
              Service :
            </label>
            <Select
              onValueChange={(value) => setValue("service_id", Number(value))}
              value={selectedService ? String(selectedService) : ""} // Correction ici
              name="service_id"
            >
              <SelectTrigger id="service_id">
                <SelectValue placeholder="Sélectionner un service" />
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

          {/* Email */}
          <div>
            <EmailInput
              id="email"
              {...register("email")}
              name="email"
              error={errors.email?.message}
              autoComplete="email"
            />
          </div>

          {/* Rôles */}
          <div>
            <p className="block font-medium mb-2">Rôles :</p>
            <ul className="space-y-2">
              {allRoles.map((role) => (
                <li key={role.id} className="flex items-center gap-2">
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
                  <label htmlFor={`role-${role.id}`} className="text-sm">
                    {role.name}
                  </label>
                </li>
              ))}
            </ul>
            {errors.roles && (
              <p className="text-red-600">{errors.roles.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            disabled={false}
          >
            Update users
          </button>
        </form>
      )}
    </div>
  );
}
