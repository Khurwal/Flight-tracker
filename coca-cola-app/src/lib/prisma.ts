import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const prismaClientSingleton = () => {
    const adapter = new PrismaLibSql({
        url: process.env.DATABASE_URL || 'file:./dev.db',
    });

    return new PrismaClient({ adapter });
};

// With the factory pattern, the constructor is synchronous again.
declare global {
    // eslint-disable-next-line no-var
    var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

const prisma = globalThis.prisma ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;
