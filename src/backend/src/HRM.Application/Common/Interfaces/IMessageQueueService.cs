namespace HRM.Application.Common.Interfaces;

public interface IMessageQueueService
{
    Task SendMessageAsync<T>(string queueName, T message, CancellationToken cancellationToken = default) where T : class;
}
