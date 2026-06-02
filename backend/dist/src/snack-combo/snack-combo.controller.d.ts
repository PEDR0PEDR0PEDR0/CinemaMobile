import { SnackComboService } from './snack-combo.service';
import { CreateSnackComboDto } from './dto/create-snack-combo.dto';
import { UpdateSnackComboDto } from './dto/update-snack-combo.dto';
export declare class SnackComboController {
    private readonly snackComboService;
    constructor(snackComboService: SnackComboService);
    create(createSnackComboDto: CreateSnackComboDto): import("@prisma/client").Prisma.Prisma__SnackComboClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        price: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        price: number;
    }[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__SnackComboClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        price: number;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateSnackComboDto: UpdateSnackComboDto): import("@prisma/client").Prisma.Prisma__SnackComboClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        price: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__SnackComboClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        price: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
