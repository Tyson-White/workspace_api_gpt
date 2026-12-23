import Joi from "joi";


export const envValidationSchema = Joi.object({
    NODE_ENV: Joi.string()
        .valid('development', 'production', 'test')
        .default('development'),
        
    PORT: Joi.number()
        .integer()
        .min(1)
        .max(65535)
        .default(3000)
})

export function validateEnv(config: Record<string, unknown>) {
    const { error, value } = envValidationSchema.validate(config, {
        abortEarly: false,
        allowUnknown: true
    })
    
    if (error) {
        throw new Error(error.message)
    }
    
    return value
    
}