'use server';

import prisma from '@/lib/prisma';

export async function getUsers() {
  return await prisma.users.findMany();
}

export async function createUser(name: string, age: number) {
  return await prisma.users.create({
    data: {
      name,
      age,
    },
  });
}
