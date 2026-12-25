import { Worker } from 'bullmq';

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT || 6379),
};

export function startWorkers() {
  const reservationWorker = new Worker(
    'reservation-expiry',
    async (job) => {
      console.log(`Processing reservation expiry job ${job.id}`);
    },
    { connection },
  );

  return { reservationWorker };
}

if (require.main === module) {
  startWorkers();
  console.log('Organik Food BullMQ worker started');
}
