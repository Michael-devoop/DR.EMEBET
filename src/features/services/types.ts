export type Service = {
  slug: string;
  number: string;
  title: string;
  groupId: string;
  groupLabel: string;
  summary: string;
  intro: [string, string];
  treats: string[];
  includes: string[];
  image: string;
  imageAlt: string;
  tags: [string, string];
};

export type ServiceGroup = {
  id: string;
  index: string;
  label: string;
  title: string;
  lead: string;
  services: Service[];
};
