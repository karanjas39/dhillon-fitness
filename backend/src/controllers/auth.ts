import { Context } from "hono";
import { sign } from "hono/jwt";
import { getPrisma } from "../helpers/prisma";
import { z_signin } from "@singhjaskaran/dhillonfitness-common";
import { compareSync } from "bcrypt-ts";

export async function Signin(c: Context) {
  const body = await c.req.json();

  const { success, data } = z_signin.safeParse(body);

  if (!success) {
    return c.json({
      success: false,
      status: 404,
      message: "Invalid inputs are passed.",
    });
  }

  try {
    const prisma = getPrisma(c.env.DATABASE_URL);

    const isAdminExist = await prisma.admin.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!isAdminExist) throw new Error("Password or email is incorrect.");

    const isPasswordCorrect = compareSync(data.password, isAdminExist.password);

    if (!isPasswordCorrect) throw new Error("Password or email is incorrect.");

    const token = await sign(
      { admin: true, adminId: isAdminExist.id },
      c.env.JWT_SECRET
    );

    return c.json({
      success: true,
      status: 200,
      token,
    });
  } catch (error) {
    const err = error as Error;
    return c.json({
      success: false,
      status: 400,
      message: err.message ? err.message : "Error while logging in right now.",
    });
  }
}
