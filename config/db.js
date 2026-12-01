const {sequelize, Sequelize}=require('sequelize')

const sequelize=new Sequelize(
    'database_name',
    'username',
    'password',
    {
        host:'localhost',
        'port':5432,
        'dialect':'postgres',
        logging:false
    }
)
module.exports=sequelize;