import Script from "next/script";

export interface ActionSchemaProps {
  name: string;
  description?: string;
  target: string;
  actionType?: "SubscribeAction" | "SearchAction" | "ConsumeAction" | "InteractAction";
}

export const ActionSchema = ({
  name,
  description,
  target,
  actionType = "InteractAction",
}: ActionSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": actionType,
    name,
    ...(description && { description }),
    target: {
      "@type": "EntryPoint",
      urlTemplate: target,
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
  };

  return (
    <Script
      id={`action-schema-${name.toLowerCase().replace(/\s+/g, "-")}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export interface CTASchemaProps {
  ctas: Array<{
    name: string;
    href: string;
    description?: string;
  }>;
}

export const CTASchema = ({ ctas }: CTASchemaProps) => {
  return (
    <>
      {ctas.map((cta) => (
        <ActionSchema
          key={cta.name}
          name={cta.name}
          description={cta.description}
          target={cta.href.startsWith("http") ? cta.href : `https://growpath.digital${cta.href}`}
        />
      ))}
    </>
  );
};
