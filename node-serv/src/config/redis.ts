import { createClient } from 'redis';

const client = createClient({
    username: 'default',
    password: "nVbd6iW6pijgua6y7EwpR3YFkCV7L7aS",
    socket: {
        host: 'redis-18815.c11.us-east-1-2.ec2.redns.redis-cloud.com',
        port: 18815
    }
});

client.on('error', err => console.log('Redis Client Error', err));


export default client


