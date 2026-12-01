const User =require('./user')
const Task =require('./task')

User.hasMany(Task,{
    foreignKey:'userId',
    tablename:"tasks"
})
Task.belongsTo(User,{
    foreignKey:"userId",
    tablename:"users"

})
module.exports={User,Task}