import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { useEffect, useState } from "react";
import { PropertyProps } from "@/interfaces/index";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<PropertyProps | null>(null);

  useEffect(() => {
    if (id) {
        // In a real app, this would be an API call. 
        // Here we search our static array.
        const foundProperty = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);
        if (foundProperty) {
            setProperty(foundProperty);
        }
    }
  }, [id]);

  if (!property && id) return <div className="p-10 text-center">Property not found</div>;
  if (!property) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div>
      <PropertyDetail property={property} />
    </div>
  );
}



