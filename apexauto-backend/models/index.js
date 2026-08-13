import sequelize from "../config/db.js";
import PRODUCT from "./Products.js";
import USER from "./User.js";

USER.hasMany(PRODUCT)
PRODUCT.belongsTo(USER)

    sequelize.sync({force : false})
    .then(()=>console.log("database synced successfully"))
    .catch((err)=>console.error("error syncing database:",err))

    export{
        sequelize,
        USER,
        PRODUCT
    }