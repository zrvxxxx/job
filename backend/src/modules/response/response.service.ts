import ConflictError from '@/errors/ConflictError.js';
import { sendMessage } from '@/infrastructure/kafka/producer.js';

import type UserService from '../user/user.service.js';

import type { ResponseGetMine } from './dto/response-get-mine.dto.js';
import type ResponseRepository from './response.repository.js';

class ResponseService {
  constructor(
    private readonly responseRepository: ResponseRepository,
    private readonly userService: UserService
  ) { }

  async create(userId: string, vacancyId: string) {
    const isResponseExists = await this.responseRepository.existsByUserIdAndVacancyId(
      userId,
      vacancyId,
    );
    if (isResponseExists) {
      throw new ConflictError('такой отклик уже существует');
    }

    const response = await this.responseRepository.create(userId, vacancyId);

    const vacancyOwner = await this.userService.getByVacancyId(vacancyId)
    
    await sendMessage('notification-topic', {
      type: 'NEW_RESPONSE',
      payload: {
        response,
        vacancyOwner,
      }
    })
    
    return response
  }

  async getMine(options: ResponseGetMine, userId: string) {
    const responsesData = await this.responseRepository.getByOptionsAndUserId(options, userId);

    return responsesData.map((info) => {
      return {
        created_at: info.response_created_at,
        user: {
          name: info.user_name,
          email: info.user_email,
        },
        company: {
          name: info.company_name,
        },
        vacancy: {
          title: info.vacancy_title,
          location: info.vacancy_location,
        },
      };
    });
  }
}

export default ResponseService;
