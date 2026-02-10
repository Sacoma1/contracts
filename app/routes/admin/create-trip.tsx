export const runtime = "nodejs";

import { ComboBoxComponent } from "@syncfusion/ej2-react-dropdowns";
import Header from "components/Header";
import type { Route } from "./+types/create-trip";
import { comboBoxItems, selectItems } from "~/constants";
import { cn, formatKey } from "lib/utils";
// import {
//   LayerDirective,
//   LayersDirective,
//   MapsComponent,
// } from "@syncfusion/ej2-react-maps";
import { useState } from "react";
import { world_map } from "~/constants/world_map";
import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { account } from "~/appwrite/client";
import { useNavigate } from "react-router";
import type { CreateTripResponse } from "~/index";

/* =======================
   Loader (countries)
======================= */
export const loader = async () => {
  const response = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flag,latlng,maps",
  );
  const data = await response.json();

  return data.map((country: any) => ({
    name: country.flag + " " + country.name.common,
    coordinates: country.latlng,
    value: country.name.common,
    openStreetMap: country.maps?.openStreetMap,
  }));
};

/* =======================
   Component
======================= */
const CreateTrip = ({ loaderData }: Route.ComponentProps) => {
  const countries = loaderData as Country[];
  const navigate = useNavigate();

  const [formData, setFormData] = useState<ContractFormData>({
    nContrato: "",
    moneda: "",
    montoIni: 0,
    estatus: "",
    paridad: 0,
    claveSap: "",
    rSocial: "",
    rfc: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /* =======================
     Handlers
  ======================= */
  const handleChange = (
    key: keyof ContractFormData,
    value: string | number,
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (
      !formData.nContrato ||
      !formData.moneda ||
      !formData.montoIni ||
      !formData.estatus ||
      !formData.paridad ||
      !formData.claveSap ||
      !formData.rSocial ||
      !formData.rfc
    ) {
      setError("Please provide values for all fields");
      setLoading(false);
      return;
    }

    const user = await account.get();
    if (!user?.$id) {
      setError("User not authenticated");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/create-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nContrato: formData.nContrato,
          moneda: formData.moneda,
          montoIni: formData.montoIni,
          estatus: formData.estatus,
          paridad: formData.paridad,
          claveSap: formData.claveSap,
          userId: user.$id,
        }),
      });

      const result: CreateTripResponse = await response.json();

      if (result?.id) {
        navigate(`/trips/${result.id}`);
      } else {
        setError("Failed to generate trip");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     Data for UI
  ======================= */
  const countryData = countries.map((country) => ({
    text: country.name,
    value: country.value,
  }));

  return (
    <main className="flex flex-col gap-10 pb-20 wrapper">
      <Header
        title="Agrega un nuevo contrato"
        description="Agrega y edita contratos existentes"
      />

      <section className="mt-2.5 wrapper-md">
        <form className="trip-form" onSubmit={handleSubmit}>
          {/* Country */}
          <div>
            <label htmlFor="country">No. orden</label>
            <ComboBoxComponent
              id="country"
              dataSource={countryData}
              fields={{ text: "text", value: "value" }}
              placeholder="Select a Country"
              className="combo-box"
              change={(e: { value?: string }) =>
                e.value && handleChange("country", e.value)
              }
              allowFiltering
              filtering={(e) => {
                const query = e.text.toLowerCase();

                e.updateData(
                  countries
                    .filter((c) => c.name.toLocaleLowerCase().includes(query))
                    .map((c) => ({
                      text: c.name,
                      value: c.value,
                    })),
                );
              }}
            />
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="duration">Monto inicial</label>
            <input
              type="number"
              id="montoIni"
              className="form-input"
              placeholder="Monto inical"
              onChange={(e) => handleChange("montoIni", Number(e.target.value))}
              min={1}
              step={10000}
            />
          </div>

          {/* Dynamic selects */}
          {selectItems.map((key) => (
            <div key={key}>
              <label htmlFor={key}>{formatKey(key)}</label>
              <ComboBoxComponent
                id={key}
                dataSource={comboBoxItems[key].map((item) => ({
                  text: item,
                  value: item,
                }))}
                fields={{ text: "text", value: "value" }}
                placeholder={`Select ${formatKey(key)}`}
                className="combo-box"
                change={(e: { value?: string }) =>
                  e.value && handleChange(key, e.value)
                }
                allowFiltering
              />
            </div>
          ))}

          {/* Map */}
          <div></div>

          {error && <p className="error">{error}</p>}

          <footer>
            <ButtonComponent
              type="submit"
              disabled={loading}
              className="button-class !h-12 !w-full"
            >
              <img
                src={`/assets/icons/${
                  loading ? "loader.svg" : "magic-star.svg"
                }`}
                className={cn("size-5", {
                  "animate-spin": loading,
                })}
              />
              <span>{loading ? "Generating..." : "Generate"}</span>
            </ButtonComponent>
          </footer>
        </form>
      </section>
    </main>
  );
};

export default CreateTrip;
