import {
    BadRequestException,
    Body,
    Controller,
    Get,
    Param,
    Post,
    Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { Community, CreateCommunityInput } from './community.type';

@Controller('api/communities')
export class CommunitiesController {
    constructor(
        private readonly communitiesService: CommunitiesService,
    ) {}

    @Get()
    findAll(@Query('search') search?: string): Community[] {
        return this.communitiesService.findAll(search);
    }

    @Get(':id')
    findOne(@Param('id') id: string): Community {
        return this.communitiesService.findOne(id);
    }

    @Post()
    create(@Body() body: CreateCommunityInput): Community {
        if (
            !body ||
            typeof body.name !== 'string' ||
            !body.name.trim() ||
            typeof body.description !== 'string' ||
            !body.description.trim() ||
            typeof body.type !== 'string' ||
            !body.type.trim()
        ) {
            throw new BadRequestException(
                'Name, description and type are required.',
            );
        }

        return this.communitiesService.create({
            name: body.name.trim(),
            description: body.description.trim(),
            type: body.type.trim(),
        });
    }
}
