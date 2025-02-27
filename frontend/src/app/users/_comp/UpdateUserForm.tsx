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
    values,
    selectedRoles,
    allRoles,
    isLoading,
    errors,
    selectedService,
    allServices,
  } = useUpdateUser();

  // Affichage des erreurs globales
  const globalErrors = Object.keys(errors).map((key) => (
    <p key={key} className="text-red-600">
      {errors[key]?.message}
    </p>
  ));

  // Affichage des données envoyées
  //console.log("Erreurs actuelles : ", errors);

  //console.log("Form data submitted: ", register("firstname")); // Affiche les données envoyées (pour la validation)

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Modifier l'utilisateur</h1>

      {isLoading ? (
        <p>Chargement des données...</p>
      ) : (
        <form
          onSubmit={handleSubmit((data) => {
            //console.log("handleSubmit appelé avec :", data);
            onSubmit(data);
          })}
        >
          {/* Affichage des erreurs globales */}
          <div className="space-y-2">{globalErrors}</div>

          {/* Prénom */}
          <div>
            <label htmlFor="firstname" className="block font-medium mb-1">
              Prénom
            </label>
            <Input
              id="firstname"
              {...register("firstname")}
              name="firstname"
              placeholder="Prénom"
              autoComplete="given-name"
            />
            {errors.firstname && (
              <p className="text-red-600">{errors.firstname.message}</p>
            )}
          </div>

          {/* Nom */}
          <div>
            <label htmlFor="lastname" className="block font-medium mb-1">
              Nom
            </label>
            <Input
              id="lastname"
              {...register("lastname")}
              name="lastname"
              placeholder="Nom"
              autoComplete="family-name"
            />
            {errors.lastname && (
              <p className="text-red-600">{errors.lastname.message}</p>
            )}
          </div>

          {/* Poste */}
          <div>
            <label htmlFor="position" className="block font-medium mb-1">
              Poste
            </label>
            <Input
              id="position"
              {...register("position")}
              name="position"
              placeholder="Poste"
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
              onValueChange={(value) => setValue("service_id", value)} // ✅ Convertir en string
              defaultValue={selectedService} // ✅ Convertir en string
              name="service_id"
            >
              <SelectTrigger id="service_id">
                <SelectValue placeholder="Sélectionner un service" />
              </SelectTrigger>
              <SelectContent>
                {allServices.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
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
            Mettre à jour l'utilisateur
          </button>
        </form>
      )}
    </div>
  );
}
