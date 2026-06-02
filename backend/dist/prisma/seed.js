"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../.env') });
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error('DATABASE_URL não está definida no arquivo .env');
}
const pool = new pg_1.Pool({ connectionString });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    const userProfile = await prisma.profile.findFirst({
        where: { name: 'USER' },
    });
    if (!userProfile) {
        await prisma.profile.create({
            data: {
                name: 'USER',
            },
        });
        console.log('✅ Default "USER" profile created successfully!');
    }
    else {
        console.log('✅ Default "USER" profile already exists.');
    }
    const genres = [
        'Ação',
        'Animação',
        'Drama',
        'Comédia',
    ];
    const rooms = [
        { name: 'Sala 1', capacity: 60 },
        { name: 'Sala 2', capacity: 40 },
        { name: 'Sala 3', capacity: 30 },
    ];
    const movies = [
        {
            title: 'Operação Noite de Ação',
            durationMinutes: 130,
            synopsis: 'Um agente especial precisa impedir um ataque tecnológico enquanto enfrenta seu passado.',
            genre: 'Ação',
        },
        {
            title: 'O Reino dos Sonhos',
            durationMinutes: 95,
            synopsis: 'Uma aventura encantada por heróis animados que lutam para salvar seu mundo mágico.',
            genre: 'Animação',
        },
        {
            title: 'Além do Silêncio',
            durationMinutes: 115,
            synopsis: 'Uma história emocionante sobre família, perdão e o poder da música.',
            genre: 'Drama',
        },
        {
            title: 'O Grande Golpe do Riso',
            durationMinutes: 110,
            synopsis: 'Uma equipe de trapalhões planeja o roubo mais engraçado da década.',
            genre: 'Comédia',
        },
    ];
    const sessions = [
        {
            movieTitle: 'Operação Noite de Ação',
            roomName: 'Sala 1',
            startTime: new Date('2026-06-10T18:30:00Z'),
        },
        {
            movieTitle: 'O Reino dos Sonhos',
            roomName: 'Sala 2',
            startTime: new Date('2026-06-10T16:00:00Z'),
        },
        {
            movieTitle: 'Além do Silêncio',
            roomName: 'Sala 3',
            startTime: new Date('2026-06-10T20:00:00Z'),
        },
        {
            movieTitle: 'O Grande Golpe do Riso',
            roomName: 'Sala 1',
            startTime: new Date('2026-06-10T21:00:00Z'),
        },
    ];
    const snackCombos = [
        { name: 'Combo Pipoca Média + Refrigerante', price: 28.90 },
        { name: 'Combo Pipoca Grande + Refri', price: 35.50 },
        { name: 'Combo Nachos + Guacamole', price: 24.00 },
        { name: 'Combo Doce Cinema (Pipoca Doce + Suco)', price: 22.00 },
    ];
    const createdGenres = await Promise.all(genres.map(async (name) => {
        const existing = await prisma.genre.findUnique({ where: { name } });
        if (existing)
            return existing;
        return prisma.genre.create({ data: { name } });
    }));
    const createdRooms = await Promise.all(rooms.map(async (room) => {
        const existing = await prisma.room.findFirst({ where: { name: room.name } });
        if (existing)
            return existing;
        return prisma.room.create({ data: room });
    }));
    const createdMovies = await Promise.all(movies.map(async ({ title, durationMinutes, synopsis, genre }) => {
        const existing = await prisma.movie.findFirst({ where: { title } });
        if (existing)
            return existing;
        const genreRecord = createdGenres.find((g) => g.name === genre);
        if (!genreRecord) {
            throw new Error(`Genre ${genre} não encontrado`);
        }
        return prisma.movie.create({
            data: {
                title,
                durationMinutes,
                synopsis,
                genreId: genreRecord.id,
            },
        });
    }));
    await Promise.all(sessions.map(async ({ movieTitle, roomName, startTime }) => {
        const movieRecord = createdMovies.find((m) => m.title === movieTitle);
        const roomRecord = createdRooms.find((r) => r.name === roomName);
        if (!movieRecord || !roomRecord) {
            throw new Error('Filme ou sala não encontrado para criar sessão');
        }
        const existing = await prisma.session.findFirst({
            where: {
                roomId: roomRecord.id,
                startTime,
            },
        });
        if (existing)
            return existing;
        return prisma.session.create({
            data: {
                movieId: movieRecord.id,
                roomId: roomRecord.id,
                startTime,
            },
        });
    }));
    await Promise.all(snackCombos.map(async (combo) => {
        const existing = await prisma.snackCombo.findUnique({ where: { name: combo.name } });
        if (existing)
            return existing;
        return prisma.snackCombo.create({ data: combo });
    }));
    console.log('✅ Seed de filmes, sessões e combos concluída!');
}
main()
    .then(async () => {
    await prisma.$disconnect();
    await pool.end();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map