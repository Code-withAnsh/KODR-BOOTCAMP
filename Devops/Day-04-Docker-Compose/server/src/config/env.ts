interface Env {
    MONGO_URI: string;
    REDIS_URI: string;
}
const ENV:Readonly<Env>= {
    MONGO_URI:process.env.MONGO_URI as string,
    REDIS_URI:process.env.REDIS_URI as string
}
export default ENV