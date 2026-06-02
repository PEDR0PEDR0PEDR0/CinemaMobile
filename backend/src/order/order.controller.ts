import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Request,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('order')
@UseGuards(JwtAuthGuard)
@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  create(@Request() req: any, @Body() createOrderDto: CreateOrderDto) {
    const userId = req.user?.sub;
    return this.orderService.create({ ...createOrderDto, userId });
  }

  @Get()
  @ApiOperation({ summary: 'List all orders' })
  findAll() {
    return this.orderService.findAll();
  }

  // ========================================================
  // NOVA ROTA: Busca os pedidos de um usuário específico
  // ========================================================
  @Get('user/:userId')
  @ApiOperation({ summary: 'List all orders for a specific user' })
  findAllByUserId(@Request() req: any, @Param('userId', ParseUUIDPipe) userId: string) {
    if (req.user?.sub !== userId) {
      throw new UnauthorizedException('Acesso negado a pedidos de outro usuário.');
    }
    return this.orderService.findAllByUserId(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.orderService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an order by ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.orderService.update(id, updateOrderDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an order by ID' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.orderService.remove(id);
  }
}