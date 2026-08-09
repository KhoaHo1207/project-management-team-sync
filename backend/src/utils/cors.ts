export const corsSplit = (corsOrigins: string) => {
  return corsOrigins.split(",").map((origin) => origin.trim());
};

export const corsOptions = (corsOrigins: string) => {
  return {
    origin: corsSplit(corsOrigins),
    credentials: true,
  };
};
