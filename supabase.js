/*
  EHSAN NAMI - Supabase integration starter
  1) Create a Supabase project.
  2) Configure URL and anon key in a deployment-time config file or build environment.
  3) Never put service_role keys, database passwords, or other secrets in public GitHub files.
  4) Create RLS policies before exposing customer records.
*/
window.EHN_SUPABASE_CONFIG = {
  url: "",
  anonKey: ""
};
// This file intentionally does not initialize a client until valid public configuration exists.
window.EHN_SUPABASE_READY = Boolean(
  window.EHN_SUPABASE_CONFIG.url && window.EHN_SUPABASE_CONFIG.anonKey
);
