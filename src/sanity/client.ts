import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // The CDN is fast and fine here: pages refresh themselves every minute.
  useCdn: true,
});
