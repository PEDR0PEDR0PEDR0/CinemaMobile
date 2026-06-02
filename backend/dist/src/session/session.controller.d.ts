import { SessionService } from './session.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';
export declare class SessionController {
    private readonly sessionService;
    constructor(sessionService: SessionService);
    create(createSessionDto: CreateSessionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        startTime: Date;
        movieId: string;
        roomId: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        room: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            capacity: number;
        };
        movie: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            durationMinutes: number;
            synopsis: string;
            genreId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        startTime: Date;
        movieId: string;
        roomId: string;
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__SessionClient<({
        room: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            capacity: number;
        };
        movie: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            durationMinutes: number;
            synopsis: string;
            genreId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        startTime: Date;
        movieId: string;
        roomId: string;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateSessionDto: UpdateSessionDto): import("@prisma/client").Prisma.Prisma__SessionClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        startTime: Date;
        movieId: string;
        roomId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__SessionClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        startTime: Date;
        movieId: string;
        roomId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
