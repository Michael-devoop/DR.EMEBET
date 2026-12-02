import { SERVICE_GROUPS, SERVICES } from "@/features/services/data/services";

export function getServices() {
  return SERVICES;
}

export function getServiceGroups() {
  return SERVICE_GROUPS;
}

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(service: { slug: string; groupId: string }) {
  const sameGroup = SERVICES.filter(
    (item) => item.groupId === service.groupId && item.slug !== service.slug,
  );
  const others = SERVICES.filter(
    (item) => item.groupId !== service.groupId && item.slug !== service.slug,
  );

  return [...sameGroup, ...others].slice(0, 3);
}
