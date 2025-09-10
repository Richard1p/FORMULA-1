import fastify from "fastify";
import cors from "@fastify/cors";

const serve = fastify({ logger: true });

serve.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercede", base: "Brackley, United Kingdom" },
  { id: 3, name: "d Bull Racing", base: "Woking, United Kingdom" },
];

const drivers = [
  { id: 1, name: "Max Versatppen", team: "Red Bull Racing" },
  { id: 2, name: "Lewis Hamilton", team: "Mercedes" },
  { id: 3, name: "Lando Norris", team: "McLaren" },
];

serve.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

serve.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
};

serve.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver not found!" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  }
);




serve.listen({ port: 3333 }, () => {
  console.log("Server inti");
});
